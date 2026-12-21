var DecisionEngine = Class.create();
DecisionEngine.prototype = {
    evaluate: function(input, time) {
        if (!gs.hasRole('x_snc_lp_entitle.requester')) throw Error('denied');
        const policy='support-v1';
// Synthetic connector. Only case references cross the request boundary.
const facts=[
  ['north','C1','premium','premium',1],
  ['north','C2','premium','expired',3],
  ['north','C3','standard','standard',48],
  ['south','C1','standard','standard',2]
];

function evaluate(input,asOf){
  const {tenant,contract}=input;
  if(Object.keys(input).length!==2||!['north','south'].includes(tenant)||!/^C\d{1,4}$/.test(contract)||typeof contract!=='string')throw Error('contract');
  const row=facts.find(([t,c])=>t===tenant&&c===contract);
  const sources=row?['crm','billing'].map((system,i)=>({
    ref:[tenant,contract,system].join('/'),tier:row[2+i],
    observedAt:new Date(asOf-(i?row[4]:1)*3600000).toISOString()
  })):[];
  const decision=!row?'UNKNOWN':row[4]>24?'STALE':row[2]!==row[3]?'DISPUTED':'MATCH';
  return {decision,eligible:decision==='MATCH',evidence:{tenant,contract,sources,
    route:decision==='MATCH'?'support':'contract-review',
    reason:{MATCH:'Both observations agree within 24 hours.',UNKNOWN:'No paired observations.',
      STALE:'Billing evidence exceeds 24 hours.',DISPUTED:'CRM and billing tiers disagree.'}[decision],
    ...(decision==='MATCH'?{tier:row[2]}:{})}};
}

        var result = evaluate(input, time);
        result.policy = policy;
        result.source = 'simulation';
        return result;
    },

    // Only a steward-configured projection is queried, never a caller-provided table.
    fabric: function(key) {
        var table = gs.getProperty('x_snc_lp_entitle.fabric_table', '');
        if (!/^[a-z][a-z0-9_]{1,79}$/.test(table)) throw Error('unmapped');
        var row = new GlideRecordSecure(table);
        if (!row.isValid()) throw Error('unmapped');
        ['subject_id','evidence_key','payload_json','observed_at'].forEach(function(field){
            if (!row.isValidField(field)) throw Error('unmapped');
        });
        row.addQuery('subject_id',gs.getUserID());
        row.addQuery('evidence_key',key);
        row.setLimit(2);
        row.query();
        if (!row.next() || row.getValue('subject_id') !== gs.getUserID() ||
            row.getValue('evidence_key') !== key) throw Error('missing');
        var payload = row.getValue('payload_json');
        var stamp = row.getValue('observed_at');
        if (!stamp || !payload || payload.length > 15000 || row.next()) throw Error('ambiguous');
        var observed = new GlideDateTime(stamp);
        var age = new GlideDateTime().getNumericValue() - observed.getNumericValue();
        if (!observed.isValid() || !(age >= 0 && age <= 86400000)) throw Error('stale');
        return {input:JSON.parse(payload), observed:stamp};
    },

    read: function(id) {
        var run = new GlideRecord('x_snc_lp_entitle_run');
        if (!/^[a-f0-9]{32}$/.test(id) || !run.get(id)) throw Error('missing');
        var own = run.getValue('owner_id') === gs.getUserID();
        if (!(own && gs.hasRole('x_snc_lp_entitle.requester')) && !gs.hasRole('x_snc_lp_entitle.reviewer')) throw Error('missing');
        var review = new GlideRecord('x_snc_lp_entitle_review');
        var verdict = review.get('run_id',id) ? review.getValue('verdict') : 'pending';
        return {id:id, own:own, result:JSON.parse(run.getValue('result_json')),verdict:verdict};
    },

    evaluateProjection: function(input, now) {
        var crm = input.crm, billing = input.billing;
        if (!crm || !billing || !/^[a-zA-Z0-9_-]{1,50}$/.test(input.contract)) throw Error('missing');
        var oldest = now;
        var sources = [crm,billing].map(function(row,index) {
            if (row.contract !== input.contract || ['standard','premium','expired'].indexOf(row.tier) === -1) throw Error('invalid');
            var stamp = new GlideDateTime(row.observed_at);
            var time = Number(stamp.getNumericValue());
            if (!row.observed_at || !stamp.isValid() || !(time <= now && now-time <= 86400000)) throw Error('stale');
            oldest = Math.min(oldest,time);
            return {source:index?'billing':'crm',tier:row.tier,observed:row.observed_at};
        });
        var match = crm.tier === billing.tier && crm.tier !== 'expired';
        return {policy:'support-v1',decision:match?'MATCH':'DISPUTED',eligible:match,
            evidence:{contract:input.contract,sources:sources},validUntil:oldest+86400000};
    },

    execute: function(body) {
        var uid = gs.getUserID();
        if (body.action === 'read') return this.read(body.id);
        if (body.action === 'review') {
            if (!gs.hasRole('x_snc_lp_entitle.reviewer')) throw Error('denied');
            var stored = this.read(body.id);
            if (stored.own || stored.verdict !== 'pending') throw Error('blocked');
            if (body.verdict !== 'reject' && !(body.verdict === 'accept' &&
                stored.result.eligible && stored.result.source === 'fabric' &&
                stored.result.policy === 'support-v1' &&
                Date.now() < stored.result.expires)) throw Error('blocked');
            var review = new GlideRecord('x_snc_lp_entitle_review');
            review.initialize();
            review.setValue('run_id',body.id);
            review.setValue('reviewer_id',uid);
            review.setValue('verdict',body.verdict);
            if (!review.insert()) throw Error('conflict');
            return this.read(body.id);
        }
        if (body.action !== 'submit' || !gs.hasRole('x_snc_lp_entitle.requester')) throw Error('denied');
        if (typeof body.key !== 'string' || !/^[a-zA-Z0-9_-]{1,60}$/.test(body.key)) throw Error('invalid');
        var run = new GlideRecord('x_snc_lp_entitle_run');
        var key = uid + ':' + body.key;
        var raw = JSON.stringify(body);
        if (raw.length > 15500) throw Error('invalid');
        if (run.get('key_id',key)) {
            if (JSON.parse(run.getValue('snapshot')).request !== raw) throw Error('conflict');
            return this.read(run.getUniqueValue());
        }
        var fromFabric = body.source === 'fabric';
        if (!fromFabric && body.source !== 'simulation') throw Error('invalid');
        var data = fromFabric ? this.fabric(body.key) : {input:body.input};
        var now = Date.now();
        var output = fromFabric ? this.evaluateProjection(data.input,now) : this.evaluate(data.input,now);
        output.expires = Math.min(now + 900000, output.validUntil || Infinity);
        if (fromFabric) {
            output.source = 'fabric';
            output.observed = data.observed;
            output.expires = Math.min(output.expires,Number(new GlideDateTime(data.observed).getNumericValue())+86400000);
        }
        var snapshot = JSON.stringify({request:raw, projection:fromFabric ? data : null});
        if (snapshot.length > 16000 || JSON.stringify(output).length > 8000) throw Error('invalid');
        run.initialize();
        run.setValue('owner_id',uid);
        run.setValue('key_id',key);
        run.setValue('snapshot',snapshot);
        run.setValue('result_json',JSON.stringify(output));
        var id = run.insert();
        if (!id) throw Error('conflict');
        return this.read(String(id));
    },
    type:'DecisionEngine'
};
