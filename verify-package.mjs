import {readFileSync,readdirSync} from 'node:fs';
import assert from 'node:assert/strict';
const read=p=>readFileSync(p,'utf8');
const dir='servicenow/dist/app/update/';
const pages=readdirSync(dir).filter(f=>f.startsWith('sys_ui_page_'));
assert.equal(pages.length,1);
const xml=read(dir+pages[0]);
const {scope}=JSON.parse(read('servicenow/now.config.json'));
assert.ok(xml.includes('/uxasset/externals/'+scope+'/main.jsdbx'));
assert.ok(!xml.includes('src="./main.jsx"'));
assert.ok(!xml.includes('</!doctype>'));
assert.ok(read('servicenow/dist/static/main.jsdbx').length>500);
assert.equal(read('policy.mjs').replace('./tools.mjs','./tools.js'),read('servicenow/src/client/policy.js'));
assert.equal(read('sample.json'),read('servicenow/src/client/sample.json'));

// Render each guided example against the real policy during package verification.
const {createRequire}=await import('node:module');
const require=createRequire(import.meta.url);
const ts=require('./servicenow/node_modules/typescript');
const React=require('./servicenow/node_modules/react');
const {renderToStaticMarkup}=require('./servicenow/node_modules/react-dom/server');
const {evaluate}=await import('./policy.mjs');
const ui={};
const compiled=ts.transpileModule(read('servicenow/src/client/scenario.jsx'),{compilerOptions:{
  target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.React,esModuleInterop:true
}}).outputText;
new Function('exports','require',compiled)(ui,id=>{
  if(id==='react')return React;
  if(id==='./sample.json')return JSON.parse(read('sample.json'));
  throw Error(id);
});
const expected=['DISPUTED', 'MATCH', 'STALE', 'UNKNOWN', 'MATCH'];
assert.equal(ui.examples.length,expected.length);
ui.examples.forEach(([label,input],index)=>{
  const time=Date.now();
  const result=evaluate(input,time);
  assert.equal(result.decision,expected[index],label);
  const [title,why,next,metrics]=ui.explain(input,result);
  assert.ok(title&&why&&next&&metrics.length);
  assert.match(renderToStaticMarkup(React.createElement(ui.Workspace,{input,result,time})),/<h2>/);
});
console.log('Verified',expected.length,'guided examples');
