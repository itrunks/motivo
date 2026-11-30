export const notices={
 Privacy:'Motivo uses your search and filter selections to show results. Search selections stay in memory for the current session. Optional consent preferences are stored locally in your browser when storage is available; you can remove them using the privacy controls. Optional analytics and advertising are disabled. Hosting providers may process technical request information. Before launch, the operator must publish verified contact, retention, processor and rights-request details.',
 Terms:'Motivo is a research tool, not a seller or financial adviser. Prices, availability and specifications may be incomplete or change. Unknown values are not confirmed absent. Verify details independently before purchase. No purchase or payment is processed by this screen.',
 Sources:'Only approved records may appear in recommendations. Wikidata structured identity references are CC0; they do not establish India availability or variant specifications. Research-only and restricted records are excluded from public recommendations.',
 Monetization:'Future sponsored placements and affiliate links must be clearly disclosed. Payment must not influence organic recommendation scores. No advertising or affiliate provider is active.'
} as const;
export type Consent={analytics:boolean;advertising:boolean};
export const defaultConsent:Consent={analytics:false,advertising:false};
export function canActivate(kind:keyof Consent,consent:Consent,providerApproved:boolean){return providerApproved&&consent[kind]===true;}
export const providersApproved=false;

export const consentKey='motivo.consent.v1';
export function decodeConsent(raw:string|null):Consent{
 try{const v=JSON.parse(raw??'null');if(v?.version===1&&typeof v.analytics==='boolean'&&typeof v.advertising==='boolean')return {analytics:v.analytics,advertising:v.advertising};}catch{}
 return {...defaultConsent};
}
export function readConsent():Consent{try{return decodeConsent(typeof localStorage==='undefined'?null:localStorage.getItem(consentKey));}catch{return {...defaultConsent};}}
export function saveConsent(v:Consent):boolean{try{if(typeof localStorage==='undefined')return false;localStorage.setItem(consentKey,JSON.stringify({version:1,...v}));return true;}catch{return false;}}
export function clearConsent():boolean{try{if(typeof localStorage==='undefined')return false;localStorage.removeItem(consentKey);return true;}catch{return false;}}
