import {collection,doc,getDocFromServer,getDocsFromServer,query,where,type Firestore} from 'firebase/firestore';
import type {Vehicle} from '../types/vehicle';
export async function retryRead<T>(read:()=>Promise<T>,timeoutMs=5000,attempts=3):Promise<T>{
 if(!Number.isFinite(timeoutMs)||timeoutMs<=0||!Number.isInteger(attempts)||attempts<1||attempts>5)throw Error('Invalid retry configuration');
 for(let i=0;;i++){
 let timer:ReturnType<typeof setTimeout>|undefined;
 try{return await Promise.race([read(),new Promise<never>((_,reject)=>{timer=setTimeout(()=>reject(Object.assign(Error('Catalogue read timed out'),{code:'deadline-exceeded'})),timeoutMs);})]);}
 catch(e){const code=(e as {code?:string})?.code;if(i+1>=attempts||!['deadline-exceeded','unavailable','aborted'].includes(code??''))throw e;}
 finally{if(timer!==undefined)clearTimeout(timer);}
 await new Promise(resolve=>setTimeout(resolve,100*2**i));
 }
}
export async function loadCatalogue(db:Firestore,timeoutMs=5000):Promise<Vehicle[]>{
 return retryRead(async()=>{
 const pointer=doc(db,'publicConfig/catalogue');
 const before=await getDocFromServer(pointer);
 if(!before.exists())return [];
 const version=before.data().activeVersion;
 if(typeof version!=='string'||!/^[a-zA-Z0-9_-]{1,80}$/.test(version))throw Error('Invalid active catalogue');
 const rows=await getDocsFromServer(query(collection(db,'catalogueVersions',version,'vehicles'),where('dataStatus','==','approved')));
 const after=await getDocFromServer(pointer);
 if(after.data()?.activeVersion!==version||after.data()?.revision!==before.data().revision)throw Object.assign(Error('Catalogue changed during read'),{code:'aborted'});
 return rows.docs.map(d=>{const r=d.data();if(r.id!==d.id||r.dataStatus!=='approved'||typeof r.brand!=='string'||typeof r.name!=='string'||typeof r.variant!=='string'||!r.priorityScores||typeof r.priorityScores!=='object')throw Error('Invalid catalogue record');return r as Vehicle;});
 },timeoutMs);
}
