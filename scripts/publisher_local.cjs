const {doc,runTransaction}=require('firebase/firestore');
const {checksum}=require('./snapshot_local.cjs');
async function publishLocal(db,version,rows){
 if(db.app.options.projectId!=='demo-motivo-local'||process.env.FIRESTORE_EMULATOR_HOST!=='127.0.0.1:8080')throw Error('Local emulator only');
 if(!/^[a-zA-Z0-9_-]{1,80}$/.test(version)||!Array.isArray(rows)||!rows.length||rows.length>400)throw Error('Invalid snapshot');
 const ids=new Set();
 for(const r of rows){if(!/^[a-zA-Z0-9_-]{1,80}$/.test(r.id)||ids.has(r.id)||r.dataStatus!=='approved')throw Error('Invalid row');ids.add(r.id);}
 const manifest=doc(db,'catalogueVersions',version);
 const refs=rows.map(r=>doc(db,'catalogueVersions',version,'vehicles',r.id));
 const digest=checksum(rows);
 await runTransaction(db,async tx=>{
 if((await tx.get(manifest)).exists())throw Error('Version already exists');
 for(const ref of refs)if((await tx.get(ref)).exists())throw Error('Version contains existing rows');
 rows.forEach((r,i)=>tx.set(refs[i],r));
 tx.set(manifest,{sealed:true,count:rows.length,checksum:digest});
 });
 return {version,count:rows.length,checksum:digest};
}
module.exports={publishLocal};
