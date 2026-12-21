import test from 'node:test';
import assert from 'node:assert/strict';
import {ledger,api} from './service.mjs';
import {readFileSync,mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {randomUUID} from 'node:crypto';
import {once} from 'node:events';
import {evaluate} from './policy.mjs';
import {runInNewContext} from 'node:vm';
const sample=JSON.parse(readFileSync('sample.json'));
const passing=sample.tenant?{tenant:'north',contract:'C1'}:sample.baseline?{...sample,candidate:sample.baseline}:sample;

test('durable replay, request conflict and one-shot approval',()=>{
  const dir=mkdtempSync(tmpdir()+'/runs-');
  const db=dir+'/db';
  let store=ledger(db);
  try{
    const result=store.submit('one',passing);
    store.close();
    store=ledger(db);
    assert.deepEqual(store.submit('one',passing),result);
    assert.equal(store.replay('one').changed,false);
    assert.throws(()=>store.submit('one',{}),/conflict/);
    const review={digest:result.digest,verdict:'accept'};
    assert.throws(()=>store.review('one',{...review,digest:'stale'}),/conflict/);
    assert.equal(store.review('one',review).queued,true);
    assert.throws(()=>store.review('one',review),/conflict/);
    if(!evaluate(sample,Date.now()).eligible){
      const blocked=store.submit('two',sample);
      assert.throws(()=>store.review('two',{digest:blocked.digest,verdict:'accept'}),/blocked/);
    }
  }finally{store.close();rmSync(dir,{recursive:true});}
});

test('ServiceNow dispatch holds by default and correlates response',()=>{
  const script=readFileSync('servicenow/src/server/dispatch.server.js','utf8');
  let enabled=false;
  const row={stage:'queued',payload:JSON.stringify(sample),getUniqueValue:()=> 'one',
    getValue:k=>row[k],get:()=>true,setValue:(k,v)=>row[k]=v,update(){}};
  const context={current:row,GlideRecord:function(){return row},gs:{getProperty:()=>String(enabled)},
    sn_ws:{RESTMessageV2:class{
      setRequestHeader(){} setHttpTimeout(){} setRequestBody(raw){assert.deepEqual(JSON.parse(raw),sample)}
      execute(){return {getHeader:()=> 'trace',getStatusCode:()=>200,
        getBody:()=>JSON.stringify({id:'one',...evaluate(sample,Date.now())})}}
    }}};
  runInNewContext(script,context);
  assert.equal(row.stage,'held');
  enabled=true;row.stage='queued';
  runInNewContext(script,context);
  assert.equal(row.stage,'complete');
});

test('separate submit and review credentials',async()=>{
  const writer=randomUUID(),reviewer=randomUUID();
  const db=ledger(':memory:');
  const server=api(db,writer,reviewer).listen(0,'127.0.0.1');
  await once(server,'listening');
  try{
    const url='http://127.0.0.1:'+server.address().port+'/v1/runs';
    const call=key=>fetch(url,{method:'POST',headers:{Authorization:'Bearer '+key,'Idempotency-Key':'one'},body:JSON.stringify(sample)});
    assert.equal((await call(reviewer)).status,403);
    assert.equal((await call(writer)).status,200);
    const replay=key=>fetch(url+'/one/replay',{headers:{Authorization:'Bearer '+key}});
    assert.equal((await replay(writer)).status,403);
    assert.equal((await replay(reviewer)).status,200);
  }finally{server.close();db.close();}
});
test('freshness, disagreement, tenant partition and missing rows',()=>{
 for(const [i,expected] of ['MATCH','DISPUTED','STALE','UNKNOWN'].entries()){
   const result=evaluate({tenant:'north',contract:'C'+(i+1)},Date.now());
   assert.equal(result.decision,expected);
   assert.equal('tier' in result.evidence,i===0);
 }
 assert.equal(evaluate({tenant:'south',contract:'C1'},Date.now()).evidence.tier,'standard');
 assert.throws(()=>evaluate({...sample,tier:'premium'},Date.now()));
});

function engineContext(roles=true){
  const ctx={Class:{create:()=>function(){}},gs:{hasRole:()=>roles,getUserID:()=> 'tester',getProperty:()=>''}};
  runInNewContext(readFileSync('servicenow/src/server/engine.server.js','utf8'),ctx);
  return ctx;
}

test('Studio script and server agree with the policy, and reject unauthorized calls',()=>{
  const script=readFileSync('servicenow/src/server/agent.server.js','utf8');
  for(const allowed of [true,false]){
    const ctx=engineContext(allowed);
    ctx.inputs={scenario:JSON.stringify(sample)};
    const result=runInNewContext(script,ctx);
    if(allowed){
      assert.equal(result.decision,evaluate(sample,Date.now()).decision);
      assert.equal(result.source,'simulation');
    }else assert.ok(result.error);
    ctx.inputs.scenario='broken';
    assert.ok(runInNewContext(script,ctx).error);
  }
});
test('fabric adapter refuses unbound, wrong-owner, stale and ambiguous evidence',()=>{
  const ctx=engineContext();
  const engine=new ctx.DecisionEngine();
  assert.throws(()=>engine.fabric('test'),/unmapped/);
  ctx.gs.getProperty=()=> 'df_lab';
  const row={subject_id:'tester',evidence_key:'test',payload_json:JSON.stringify(sample),observed_at:'fresh'};
  let copies=1;
  ctx.GlideDateTime=class{
    constructor(stamp){this.time=stamp==='old'?0:100000000}
    isValid(){return true}
    getNumericValue(){return this.time}
  };
  ctx.GlideRecordSecure=class{
    n=0;
    isValid(){return true}
    isValidField(k){return k in row}
    addQuery(){}
    setLimit(n){assert.equal(n,2)}
    query(){}
    next(){return this.n++<copies}
    getValue(k){return row[k]}
  };
  assert.equal(JSON.stringify(engine.fabric('test').input),JSON.stringify(sample));
  row.subject_id='other';
  assert.throws(()=>engine.fabric('test'),/missing/);
  row.subject_id='tester';
  row.observed_at='old';
  assert.throws(()=>engine.fabric('test'),/stale/);
  copies=2;
  assert.throws(()=>engine.fabric('test'),/ambiguous/);
});

test('native lookup refuses other owners, malformed ids and missing roles without leaking evidence',()=>{
  const code=readFileSync('servicenow/src/server/DecisionLookup.server.js','utf8');
  let allowed=true, own=true, reads=0;
  const ctx={Class:{create:()=>function(){}},gs:{hasRole:()=>allowed},
    DecisionEngine:class {read(){reads++;return {own,result:{decision:'TEST',source:'simulation',evidence:'private'}}}}};
  runInNewContext(code,ctx);
  const service=new ctx.DecisionLookup(), id='a'.repeat(32);
  assert.equal(service.lookup('bad'),'UNAVAILABLE');
  allowed=false;
  assert.equal(service.lookup(id),'UNAVAILABLE');
  assert.equal(reads,0);
  allowed=true;
  own=false;
  assert.equal(service.lookup(id),'UNAVAILABLE');
  own=true;
  assert.deepEqual(JSON.parse(JSON.stringify(service.lookup(id))),{decision:'TEST',source:'simulation',advisory:true});
});
