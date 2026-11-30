const assert=require('node:assert/strict');
const {initializeTestEnvironment}=require('@firebase/rules-unit-testing');
const {doc,setDoc,getDoc}=require('firebase/firestore');
const {loadCatalogue,retryRead,validateVehicle}=require('../.local-test/data/catalogueRepository.js');
const {checksum,rollbackLocal}=require('./snapshot_local.cjs');
const {publishLocal}=require('./publisher_local.cjs');
const fs=require('node:fs');
(async()=>{
 let attempts=0;
 assert.equal(await retryRead(async()=>{if(++attempts<2)throw Object.assign(Error('offline'),{code:'unavailable'});return 7;},50),7);
 assert.equal(attempts,2);
 await assert.rejects(retryRead(()=>new Promise(()=>{}),10,2),/timed out/);
 attempts=0;await assert.rejects(retryRead(async()=>{attempts++;throw Object.assign(Error('denied'),{code:'permission-denied'});},50));assert.equal(attempts,1);
 const env=await initializeTestEnvironment({projectId:'demo-motivo-local',firestore:{host:'127.0.0.1',port:8080,rules:fs.readFileSync('firestore.local.rules','utf8')}});
 try{
 await env.clearFirestore();
 const row={id:'qa-only',brand:'Synthetic',name:'Fixture',variant:'Test',dataStatus:'approved',priorityScores:{},priceLakhs:null,priceLabel:null,claimedMileage:null,realWorldMileage:null,engine:null,bodyStyle:null,fuel:null,transmission:null};
 assert.throws(()=>validateVehicle({...row,fuel:'invalid'},row.id));
 assert.throws(()=>validateVehicle({...row,priorityScores:{Safety:101}},row.id));
 assert.throws(()=>validateVehicle({...row,features:{ABS:'yes'}},row.id));
 const old={...row,name:'Previous'};
 await env.withSecurityRulesDisabled(async c=>{const db=c.firestore();await publishLocal(db,'sealed-test',[row]);await assert.rejects(publishLocal(db,'sealed-test',[old]),/already exists/);assert.deepEqual((await getDoc(doc(db,'catalogueVersions/sealed-test/vehicles/qa-only'))).data(),row);});
 const reader=env.unauthenticatedContext().firestore();
 assert.deepEqual(await loadCatalogue(reader),[]);
 await env.withSecurityRulesDisabled(async c=>{
 const db=c.firestore();
 await setDoc(doc(db,'catalogueVersions/v2/vehicles/qa-only'),row);
 await setDoc(doc(db,'catalogueVersions/v1/vehicles/qa-only'),old);
 await setDoc(doc(db,'publicConfig/catalogue'),{activeVersion:'v2',revision:2});
 });
 assert.deepEqual(await loadCatalogue(reader),[row]);
 await env.withSecurityRulesDisabled(async c=>{
 const db=c.firestore(),expected={version:'v2',revision:2},target={version:'v1',count:1,checksum:checksum([old])};
 await assert.rejects(rollbackLocal(db,expected,{...target,checksum:'bad'}),/integrity/);
 assert.equal((await getDoc(doc(db,'publicConfig/catalogue'))).data().activeVersion,'v2');
 await assert.rejects(rollbackLocal(db,expected,target),/Unsealed/);
 await setDoc(doc(db,'catalogueVersions/v1'),{sealed:true,count:1,checksum:target.checksum});
 await rollbackLocal(db,expected,target);
 await assert.rejects(rollbackLocal(db,expected,target),/Stale/);
 });
 assert.deepEqual(await loadCatalogue(reader),[old]);
 }finally{await env.cleanup();}
 console.log('Repository and rollback tests passed');
})().catch(e=>{console.error(e);process.exitCode=1;});
