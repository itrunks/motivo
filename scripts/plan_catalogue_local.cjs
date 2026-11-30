const crypto=require('node:crypto');
const fs=require('node:fs');
function planImport(records,version){
 if(!/^[a-zA-Z0-9_-]{1,80}$/.test(version))throw Error('Invalid version');
 if(!Array.isArray(records))throw Error('Expected records array');
 const ids=new Set();
 const docs=records.map(r=>{
 if(!r||typeof r.id!=='string'||! /^[a-zA-Z0-9_-]{1,120}$/.test(r.id)||ids.has(r.id))throw Error('Invalid or duplicate ID');
 if(r.dataStatus!=='approved'||r.publicationApproved!==true||r.sourceRightsApproved!==true)throw Error('Publication gate failed');
 ids.add(r.id);return {path:'catalogueVersions/'+version+'/vehicles/'+r.id,data:r};
 }).sort((a,b)=>a.path.localeCompare(b.path));
 return {mode:'offline-dry-run',version,count:docs.length,checksum:crypto.createHash('sha256').update(JSON.stringify(docs)).digest('hex'),activationAllowed:false,activationCandidate:docs.length>0,productionWrites:0,documents:docs};
}
function planRollback(current,previous){
 if(!current||!previous||! /^[a-zA-Z0-9_-]{1,80}$/.test(current.version||'')||current.version===previous.version||previous.validated!==true||!Number.isSafeInteger(previous.count)||previous.count<=0||! /^[a-f0-9]{64}$/.test(previous.checksum||'')||! /^[a-zA-Z0-9_-]{1,80}$/.test(previous.version))throw Error('Invalid rollback target');
 return {mode:'offline-dry-run',path:'publicConfig/catalogue',expectedActiveVersion:current.version,proposedActiveVersion:previous.version,requiresOwnerApproval:true,productionWrites:0};
}
module.exports={planImport,planRollback};
if(require.main===module){try{const [mode,file,version]=process.argv.slice(2);const input=JSON.parse(fs.readFileSync(file,'utf8'));if(mode==='import')console.log(JSON.stringify(planImport(input,version),null,2));else if(mode==='rollback')console.log(JSON.stringify(planRollback(input.current,input.previous),null,2));else throw Error('Expected import or rollback');}catch(e){console.error(e.message);process.exitCode=1;}}
