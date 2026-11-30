import {collection,doc,getDocFromServer,getDocsFromServer,query,where,type Firestore} from 'firebase/firestore';
import {featureKeys,type Vehicle} from '../types/vehicle';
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
export function validateVehicle(r:Record<string,unknown>,id:string):Vehicle{
 const fail=()=>{throw Error('Invalid catalogue record');};
 if(r.id!==id||r.dataStatus!=='approved'||!['brand','name','variant'].every(k=>typeof r[k]==='string'&&(r[k] as string).trim().length>0))fail();
 for(const k of ['priceLabel','claimedMileage','realWorldMileage','engine'])if(r[k]!==null&&typeof r[k]!=='string')fail();
 if(r.priceLakhs!==null&&(typeof r.priceLakhs!=='number'||!Number.isFinite(r.priceLakhs)||r.priceLakhs<0))fail();
 for(const [k,values] of Object.entries({fuel:['Petrol','Diesel','CNG','Hybrid','Electric'],transmission:['Manual','AMT','CVT','DCT','Torque Converter','Automatic'],bodyStyle:['Hatchback','Premium hatchback','Sedan','Compact SUV','Mid-size SUV','Full-size SUV','MPV','MUV','Crossover']}))if(r[k]!==null&&!values.includes(r[k] as string))fail();
 const object=(x:unknown):x is Record<string,unknown>=>!!x&&typeof x==='object'&&!Array.isArray(x);
 if(!object(r.priorityScores)||Object.entries(r.priorityScores).some(([k,v])=>!['Safety','Mileage','Performance','Comfort','Features','Reliability','Service cost','Resale value','Space'].includes(k)||typeof v!=='number'||!Number.isFinite(v)||v<0||v>100))fail();
 if(r.features!==undefined&&(!object(r.features)||Object.entries(r.features).some(([k,v])=>!(featureKeys as readonly string[]).includes(k)||(v!==null&&typeof v!=='boolean'))))fail();
 return r as unknown as Vehicle;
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
 return rows.docs.map(d=>validateVehicle(d.data(),d.id));
 },timeoutMs);
}
