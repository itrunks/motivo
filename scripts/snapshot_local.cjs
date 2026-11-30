const {createHash}=require('node:crypto');
const {doc,collection,getDocs,runTransaction}=require('firebase/firestore');
function canonical(x){if(Array.isArray(x))return x.map(canonical);if(x&&typeof x==='object')return Object.fromEntries(Object.keys(x).sort().map(k=>[k,canonical(x[k])]));return x;}
function checksum(rows){return createHash('sha256').update(JSON.stringify(canonical([...rows].sort((a,b)=>a.id<b.id?-1:a.id>b.id?1:0)))).digest('hex');}
async function rollbackLocal(db,expected,target){
 if(db.app.options.projectId!=='demo-motivo-local'||process.env.FIRESTORE_EMULATOR_HOST!=='127.0.0.1:8080')throw Error('Local emulator only');
 if(!/^[a-zA-Z0-9_-]{1,80}$/.test(target.version)||target.version===expected.version)throw Error('Invalid target');
 const rows=(await getDocs(collection(db,'catalogueVersions',target.version,'vehicles'))).docs.map(d=>{const r=d.data();if(r.id!==d.id||r.dataStatus!=='approved')throw Error('Invalid snapshot row');return r;});
 if(!rows.length||rows.length!==target.count||checksum(rows)!==target.checksum)throw Error('Snapshot integrity mismatch');
 const pointer=doc(db,'publicConfig/catalogue');
 const manifest=doc(db,'catalogueVersions',target.version);
 await runTransaction(db,async tx=>{const current=(await tx.get(pointer)).data();const sealed=(await tx.get(manifest)).data();if(sealed?.sealed!==true||sealed.checksum!==target.checksum||sealed.count!==target.count)throw Error('Unsealed or changed snapshot manifest');if(current?.activeVersion!==expected.version||current?.revision!==expected.revision)throw Error('Stale active pointer');tx.set(pointer,{activeVersion:target.version,revision:expected.revision+1,count:target.count,checksum:target.checksum});});
}
module.exports={checksum,rollbackLocal};
