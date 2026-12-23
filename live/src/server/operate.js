(function(request,response){
    response.setHeader('Cache-Control','no-store');
    function fail(code,message){response.setStatus(code);response.setBody({message:message})}
    if(!gs.hasRole('x_snc_wf_entitle.operator'))return fail(403,'Operator access required.');
    var data=request.body.data || {}, owner=gs.getUserName();
    function requireValue(condition,message){if(!condition)throw {validation:message}}
    function source(table,field,value){
        var gr=new GlideRecordSecure(table);
        requireValue(gr.isValid() && gr.isValidField(field),'Required source unavailable.');
        gr.addQuery(field,value);gr.setLimit(2);gr.query();
        requireValue(gr.next(),'No readable matching record.');
        return gr;
    }
    function published(kb){
        kb.addQuery('workflow_state','published');kb.addQuery('active',true);
        var date=kb.addNullQuery('valid_to');date.addOrCondition('valid_to','>=',new GlideDateTime().getDate().getValue());
    }
    function decision(reference,outcome,facts,next){
        return {reference:String(reference).slice(0,120),outcome:outcome,facts:facts,next:next};
    }
    function evaluate(v){
        function list(raw){
            var rows;
            try{rows=JSON.parse(raw)}catch(ignore){requireValue(false,'Supply a valid JSON array.')}
            requireValue(Array.isArray(rows)&&rows.length>0&&rows.length<=100&&rows.every(function(x){return x&&typeof x==='object'&&!Array.isArray(x)}),'Provide 1–100 object rows.');
            return rows;
        }
        function identifier(x){return typeof x==='string'&&/^[A-Za-z0-9][A-Za-z0-9_.:-]{0,79}$/.test(x)}
        function metric(x){return typeof x==='number'&&isFinite(x)&&x>=0&&x<86400000}
        function index(rows){
            var byKey={};
            rows.forEach(function(r){
                requireValue(identifier(r.tenant)&&identifier(r.contract)&&identifier(r.tier)&&typeof r.active==='boolean'&&typeof r.observedAt==='string'&&/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ$/.test(r.observedAt),'Check tenant, contract, tier, active and observedAt.');
                var millis=Date.parse(r.observedAt);
                requireValue(isFinite(millis)&&new Date(millis).toISOString().slice(0,19)===r.observedAt.slice(0,19),'Invalid observation timestamp.');
                var k=r.tenant+'/'+r.contract;
                requireValue(!byKey[k],'Duplicate contract within one source.');
                byKey[k]=r;
            });
            return byKey;
        }
        function compare(a,b){
            if(!a||!b)return 'Missing counterpart';
            var now=new GlideDateTime().getNumericValue();
            if([a,b].some(function(r){var age=now-Date.parse(r.observedAt);return age<0||age>86400000}))return 'Stale or future observation';
            if(a.tier!==b.tier||a.active!==b.active)return 'Coverage conflict';
            return a.active?'Covered':'Inactive';
        }
        requireValue(identifier(v[0])&&identifier(v[1]),'Use tenant and contract identifiers.');
        var k=v[0]+'/'+v[1],crm=index(list(v[2]))[k],billing=index(list(v[3]))[k];
        var outcome=compare(crm,billing);
        function describe(r){return r?r.tier+' · '+(r.active?'active':'inactive')+' · '+r.observedAt:'missing'}
        return decision(k,outcome,['CRM: '+describe(crm),'Billing: '+describe(billing)],outcome==='Covered'?'Confirm the service request against the matched tier.':'Escalate the disputed entitlement before offering service.');

    }
    function read(gr){
        return {id:gr.getUniqueValue(),created:gr.getDisplayValue('sys_created_on'),state:gr.getValue('disposition'),
            reason:gr.getValue('rationale')||'',result:JSON.parse(gr.getValue('evidence'))};
    }
    try {
        var record=new GlideRecord('x_snc_wf_entitle_case');
        if(data.action==='history'){
            record.addQuery('sys_created_by',owner);record.orderByDesc('sys_created_on');record.setLimit(20);record.query();
            var recent=[];while(record.next())recent.push(read(record));
            return response.setBody({items:recent});
        }
        if(data.action==='start'){
            requireValue(Array.isArray(data.fields)&&data.fields.length===4,'Complete the form.');
            var values=data.fields.map(function(x){
                requireValue(typeof x==='string'&&x.trim().length>0&&x.length<=12000,'Each input must contain 1 to 12000 characters.');
                return x.trim();
            });
            var result=evaluate(values),json=JSON.stringify(result);
            requireValue(json.length<15000,'Narrow the selection.');
            record.initialize();record.setValue('subject',result.reference);record.setValue('evidence',json);
            record.setValue('disposition','Pending');
            var id=record.insert();
            if(!id||!record.get(id))return fail(500,'Unable to save assessment.');
        }else if(data.action==='read'||data.action==='review'){
            if(!/^[a-f0-9]{32}$/.test(data.id)||!record.get(data.id)||record.getValue('sys_created_by')!==owner)return fail(404,'Record unavailable.');
            if(data.action==='review'){
                if(record.getValue('disposition')!=='Pending')return fail(409,'Already reviewed.');
                requireValue(['Acknowledged','Escalated'].indexOf(data.state)!==-1,'Choose a disposition.');
                requireValue(typeof data.reason==='string'&&data.reason.trim().length>2&&data.reason.length<=1000,'Add a review note.');
                var update=new GlideRecord('x_snc_wf_entitle_case');
                update.addQuery('sys_id',data.id);update.addQuery('sys_created_by',owner);update.addQuery('disposition','Pending');
                update.setValue('disposition',data.state);update.setValue('rationale',data.reason.trim());update.updateMultiple();
                if(!record.get(data.id)||record.getValue('disposition')!==data.state||record.getValue('rationale')!==data.reason.trim())return fail(409,'Reload the decision.');
            }
        }else return fail(400,'Unknown operation.');
        response.setBody(read(record));
    } catch(e){if(e.validation)return fail(422,e.validation);return fail(500,'Check source access and application configuration.')}
})(request,response);
