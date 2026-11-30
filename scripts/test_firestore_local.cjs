const {initializeTestEnvironment,assertSucceeds,assertFails}=require('@firebase/rules-unit-testing');
const {doc,setDoc,getDoc,collection,getDocs,query,where}=require('firebase/firestore');
const fs=require('node:fs');
(async()=>{
 const env=await initializeTestEnvironment({projectId:'demo-motivo-local',firestore:{host:'127.0.0.1',port:8080,rules:fs.readFileSync('firestore.local.rules','utf8')}});
 try{
 await env.withSecurityRulesDisabled(async c=>{const db=c.firestore();for(const [p,v] of [['publicConfig/catalogue',{activeVersion:'v1'}],['catalogueVersions/v1/vehicles/a',{dataStatus:'approved'}],['catalogueVersions/v1/vehicles/q',{dataStatus:'quarantined'}],['catalogueVersions/v2/vehicles/a',{dataStatus:'approved'}],['research/private',{secret:true}]])await setDoc(doc(db,p),v);});
 for(const db of [env.unauthenticatedContext().firestore(),env.authenticatedContext('test').firestore()]){
 await assertSucceeds(getDoc(doc(db,'publicConfig/catalogue')));
 await assertSucceeds(getDoc(doc(db,'catalogueVersions/v1/vehicles/a')));
 await assertSucceeds(getDocs(query(collection(db,'catalogueVersions/v1/vehicles'),where('dataStatus','==','approved'))));
 await assertFails(getDocs(collection(db,'catalogueVersions/v1/vehicles')));
 await assertFails(getDoc(doc(db,'catalogueVersions/v1/vehicles/q')));
 await assertFails(getDoc(doc(db,'catalogueVersions/v2/vehicles/a')));
 await assertFails(getDoc(doc(db,'research/private')));
 await assertFails(setDoc(doc(db,'catalogueVersions/v1/vehicles/b'),{dataStatus:'approved'}));
 await assertFails(setDoc(doc(db,'publicConfig/catalogue'),{activeVersion:'v2'}));
 }
 }finally{await env.cleanup();}
})().catch(e=>{console.error(e);process.exitCode=1;});
