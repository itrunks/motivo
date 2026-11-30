import type {Vehicle,BodyStyle,FuelType,TransmissionType,PriorityKey,FeatureKey} from '../../types/vehicle';
export type Filters={query:string;budget:number|null;fuel:FuelType|'Any';transmission:TransmissionType|'Any';body:BodyStyle[]|'Any';priorities:PriorityKey[];includeUnknown:boolean;requiredFeatures?:FeatureKey[]};
export function knownNumber(v:unknown):v is number{return typeof v==='number'&&Number.isFinite(v)&&v>=0;}
export function display(v:unknown):string{return v===null||v===undefined||v===''?'Not available':String(v);}
export function featureLabel(v:boolean|null|undefined):string{return v===true?'Available':v===false?'Not available (confirmed absent)':'Unknown';}
export function recommend(vehicles:Vehicle[],f:Filters){
 const q=f.query.trim().toLowerCase().split(/\s+/).filter(Boolean);
 const rows=vehicles.filter(v=>v.dataStatus==='approved'&&q.every(t=>[v.brand,v.name,v.variant].join(' ').toLowerCase().includes(t))
 &&(f.requiredFeatures??[]).every(k=>v.features?.[k]===true||(f.includeUnknown&&v.features?.[k]==null))
 &&(f.budget===null||(knownNumber(v.priceLakhs)?v.priceLakhs<=f.budget:f.includeUnknown))
 &&(f.fuel==='Any'||(v.fuel===null?f.includeUnknown:v.fuel===f.fuel))
 &&(f.transmission==='Any'||(v.transmission===null?f.includeUnknown:v.transmission===f.transmission))
 &&(f.body==='Any'||(v.bodyStyle===null?f.includeUnknown:f.body.includes(v.bodyStyle))));
 const score=(v:Vehicle)=>{const values=f.priorities.map(k=>v.priorityScores[k]);return values.length&&values.every(x=>knownNumber(x)&&x<=100)?values.reduce<number>((a,x)=>a+(x as number),0)/values.length:null;};
 return rows.map(vehicle=>({vehicle,score:score(vehicle)})).sort((a,b)=>(b.score??-1)-(a.score??-1)||a.vehicle.id.localeCompare(b.vehicle.id));
}
