const a=require('node:assert/strict'),{planImport,planRollback}=require('./plan_catalogue_local.cjs');
const r={id:'test-only',dataStatus:'approved',publicationApproved:true,sourceRightsApproved:true,price:null};
const p=planImport([r],'v1');
a.equal(p.count,1);a.equal(p.productionWrites,0);a.equal(p.activationAllowed,false);a.equal(p.documents[0].data.price,null);
a.equal(planImport([],'v2').activationCandidate,false);
a.throws(()=>planImport([r,r],'v1'));a.throws(()=>planImport([{...r,dataStatus:'quarantined'}],'v1'));a.throws(()=>planImport([{...r,sourceRightsApproved:false}],'v1'));a.throws(()=>planImport([r],'../bad'));
const prev={version:'v1',validated:true,count:1,checksum:p.checksum};
a.equal(planRollback({version:'v2'},prev).proposedActiveVersion,'v1');a.throws(()=>planRollback({version:'v2'},{...prev,validated:false}));a.throws(()=>planRollback({version:'v1'},prev));
console.log('Offline planner assertions passed');
