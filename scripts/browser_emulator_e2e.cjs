const {chromium,firefox,webkit}=require('playwright');
const {initializeTestEnvironment}=require('@firebase/rules-unit-testing');
const {doc,setDoc}=require('firebase/firestore');
const {checksum,rollbackLocal}=require('./snapshot_local.cjs');
const fs=require('node:fs');
(async()=>{
 const env=await initializeTestEnvironment({projectId:'demo-motivo-local',firestore:{host:'127.0.0.1',port:8080,rules:fs.readFileSync('firestore.local.rules','utf8')}});

 const row={id:'qa-only',brand:'Synthetic',name:'Current fixture',variant:'Test',dataStatus:'approved',priorityScores:{},priceLakhs:10,priceLabel:'Test price',claimedMileage:null,realWorldMileage:null,engine:null,bodyStyle:'Hatchback',fuel:'Petrol',transmission:'Manual'};
 const old={...row,name:'Previous fixture'};
 try{
 await env.clearFirestore();
 for(const engine of [chromium,firefox,webkit]){
 const browser=await engine.launch();
 try{for(const width of [390,1280]){
 await env.clearFirestore();
 const page=await browser.newPage({viewport:{width,height:900}});
 try{
 let release;const gate=new Promise(r=>{release=r;});
 await page.route('**/google.firestore.v1.Firestore/**',async route=>{await gate;await route.continue();});
 await page.goto('http://127.0.0.1:8765/motivo/');
 await page.getByText('Loading catalogue…',{exact:true}).waitFor();release();
 await page.getByText('No vehicles match these filters',{exact:true}).waitFor();
 await env.withSecurityRulesDisabled(async c=>{const db=c.firestore();await setDoc(doc(db,'catalogueVersions/v2/vehicles/qa-only'),row);await setDoc(doc(db,'catalogueVersions/v1/vehicles/qa-only'),old);await setDoc(doc(db,'catalogueVersions/v1'),{sealed:true,count:1,checksum:checksum([old])});await setDoc(doc(db,'publicConfig/catalogue'),{activeVersion:'v2',revision:2});});
 const refresh=page.getByRole('button',{name:'Refresh catalogue'});
 await refresh.click();await page.getByText('Current fixture',{exact:true}).waitFor();
 await page.screenshot({path:'/tmp/motivo-live-populated-'+engine.name()+'-'+width+'.png',fullPage:true});
 await env.withSecurityRulesDisabled(async c=>{await setDoc(doc(c.firestore(),'publicConfig/catalogue'),{activeVersion:'invalid/version',revision:3});});
 await refresh.click();await page.getByText('Catalogue unavailable',{exact:true}).waitFor();
 await page.screenshot({path:'/tmp/motivo-live-error-'+engine.name()+'-'+width+'.png',fullPage:true});
 await env.withSecurityRulesDisabled(async c=>{await setDoc(doc(c.firestore(),'publicConfig/catalogue'),{activeVersion:'v2',revision:4});});
 await page.getByRole('button',{name:'Retry catalogue'}).click();await page.getByText('Current fixture',{exact:true}).waitFor();
 await env.withSecurityRulesDisabled(async c=>{await rollbackLocal(c.firestore(),{version:'v2',revision:4},{version:'v1',count:1,checksum:checksum([old])});});
 await refresh.click();await page.getByText('Previous fixture',{exact:true}).waitFor();
 await page.screenshot({path:'/tmp/motivo-live-rollback-'+engine.name()+'-'+width+'.png',fullPage:true});
 }finally{await page.close();}
 }
 }finally{await browser.close();}}
 }finally{await env.cleanup();}
})().catch(e=>{console.error(e);process.exitCode=1;});
