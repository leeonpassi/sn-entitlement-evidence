export const policy='support-v1';
// Synthetic connector. Only case references cross the request boundary.
const facts=[
  ['north','C1','premium','premium',1],
  ['north','C2','premium','expired',3],
  ['north','C3','standard','standard',48],
  ['south','C1','standard','standard',2]
];

export function evaluate(input,asOf){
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
