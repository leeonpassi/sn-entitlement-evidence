(function(request,response){
 response.setHeader('Cache-Control','no-store');
 function fail(code,message){response.setStatus(code);response.setBody({message:message})}
 if(!gs.hasRole('x_snc_ai_entitle.operator'))return fail(403,'Operator role required');
 var data=request.body.data||{},owner=gs.getUserName(),row=new GlideRecord('x_snc_ai_entitle_case');
 function sources(){
 function display(r,f){return r.isValidField(f)?String(r.getDisplayValue(f)||'—').slice(0,150):'—'}
 function safe(r,f){return String(r.getValue(f)||'').replace(/<[^>]+>/g,' ').replace(/https?:\S+|\S+@\S+|\d{7,}/gi,'[removed]').replace(/\s+/g,' ').slice(0,160)}
 function ref(table,id){var g=new GlideRecordSecure(table);return id&&g.get(id)?g:null}
 var rows=[],g=new GlideRecordSecure('service_entitlement');
 g.addNotNullQuery('contract');
 g.orderByDesc('sys_updated_on');g.setLimit(12);g.query();
 while(g.next()){
   var x={id:g.getUniqueValue(),label:display(g,'number'),when:display(g,'sys_updated_on'),status:display(g,'state'),facts:[]};
   function add(name,val){x.facts.push({name:name,value:String(val||'—')})}
   x.label='Coverage '+x.id.slice(-6);x.title=display(g,'unit')+' · '+display(g,'state');var c=ref('ast_contract',g.getValue('contract'));
 add('Active',display(g,'active'));add('Coverage starts',display(g,'start_date'));add('Coverage ends',display(g,'end_date'));add('Remaining units',display(g,'remaining_units'));
 add('Contract state',c?display(c,'state'):'Unavailable');add('Contract expiration',c?display(c,'expiration'):'Unavailable');
 add('Account link',!c||!c.getValue('account')||!g.getValue('account')?'Incomplete':c.getValue('account')===g.getValue('account')?'Matched':'Conflict');
   rows.push(x);
 }
 return rows;

 }
 if(data.action==='list')return response.setBody({items:sources()});
 if(data.action==='start'){
   var source=sources().filter(function(x){return x.id===data.id})[0];
   if(!source)return fail(404,'Refresh the worklist.');
   delete source.id;
   row.initialize();row.setValue('subject',source.label);row.setValue('evidence',JSON.stringify(source));row.setValue('disposition','Requested');
   var id=row.insert();
   if(!id)return fail(500,'Unable to create review');
   var result=new sn_aia.AiAgentRuntimeUtil().startAiAgentConversation({targetRecordId:id,targetTable:'x_snc_ai_entitle_case',usecaseId:'291811dc71e657608ad52d7c715bcd48',conversationUser:gs.getUserID(),objective:'Inspect and brief the operator about review identifier '+id+'.'});
   if(!result||result.status==='error')return fail(503,'Agent could not start.');
   return response.setBody({id:id,status:result.status});
 }
 if(!/^[a-f0-9]{32}$/.test(data.id)||!row.get(data.id)||row.getValue('sys_created_by')!==owner)return fail(404,'Review unavailable');
 if(data.action==='accept'){
   if(row.getValue('disposition')!=='Ready')return fail(409,'Briefing unavailable');
   row.setValue('disposition','Accepted');row.update();
 }
 response.setBody({state:row.getValue('disposition'),briefing:row.getValue('rationale')||''});
})(request,response);
