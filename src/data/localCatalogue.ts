import {initializeApp,getApps} from 'firebase/app';
import {getFirestore,connectFirestoreEmulator} from 'firebase/firestore';
import {loadCatalogue} from './catalogueRepository';
import {Platform} from 'react-native';
export const localCatalogueEnabled=process.env.EXPO_PUBLIC_MOTIVO_LOCAL_CATALOGUE==='1';
let db:ReturnType<typeof getFirestore>|undefined;
export async function loadLocalCatalogue(){
 if(!localCatalogueEnabled||Platform.OS!=='web'||typeof location==='undefined'||!['localhost','127.0.0.1'].includes(location.hostname))throw Error('Local catalogue requires loopback web origin');
 if(!db){const app=getApps().find(a=>a.name==='motivo-local')??initializeApp({projectId:'demo-motivo-local',apiKey:'demo-only',appId:'demo-only'},'motivo-local');db=getFirestore(app);connectFirestoreEmulator(db,'127.0.0.1',8080);}
 return loadCatalogue(db);
}
