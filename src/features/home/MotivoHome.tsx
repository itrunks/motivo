import {LegalPanel} from '../legal/LegalPanel';
import {useEffect,useMemo,useState} from 'react';
import {ScrollView,StyleSheet,Text,TextInput,TouchableOpacity,View,useWindowDimensions} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {Ionicons} from '@expo/vector-icons';
import {colors} from '@/theme/colors';
import {demoVehicles} from '@/data/vehicles';
import {localCatalogueEnabled,loadLocalCatalogue} from '@/data/localCatalogue';
import type {Vehicle} from '@/types/vehicle';
import type {BodyStyle,FuelType,TransmissionType,PriorityKey,FeatureKey} from '@/types/vehicle';

const bodies:BodyStyle[]=['Hatchback','Premium hatchback','Sedan','Compact SUV','Mid-size SUV','Full-size SUV','MPV','MUV','Crossover'];
const fuels:Array<FuelType|'Any'>=['Any','Petrol','Diesel','CNG','Hybrid','Electric'];
const gearboxes:Array<TransmissionType|'Any'>=['Any','Manual','AMT','CVT','DCT','Torque Converter','Automatic'];
import {featureKeys} from '@/types/vehicle';
import {recommend,display,featureLabel} from './recommendations';
const priorities:PriorityKey[]=['Safety','Mileage','Performance','Comfort','Features','Reliability','Service cost','Resale value','Space'];

export function MotivoHome(){
 const [vehicles,setVehicles]=useState<Vehicle[]>(localCatalogueEnabled?[]:demoVehicles);
 const [loadState,setLoadState]=useState<'loading'|'ready'|'error'>(localCatalogueEnabled?'loading':'ready');
 const [reload,setReload]=useState(0);
 useEffect(()=>{if(!localCatalogueEnabled)return;let active=true;setLoadState('loading');setVehicles([]);loadLocalCatalogue().then(rows=>{if(active){setVehicles(rows);setLoadState('ready');}}).catch(()=>{if(active){setVehicles([]);setLoadState('error');}});return()=>{active=false;};},[reload]);
 const [budget,setBudget]=useState(15);
 const [fuel,setFuel]=useState<FuelType|'Any'>('Any');
 const [transmission,setTransmission]=useState<TransmissionType|'Any'>('Any');
 const [body,setBody]=useState<BodyStyle[]|'Any'>('Any');
 const [selectedPriorities,setSelectedPriorities]=useState<PriorityKey[]>(['Safety','Mileage','Performance']);
 const [query,setQuery]=useState('');
 const [includeUnknown,setIncludeUnknown]=useState(false);
 const [requiredFeatures,setRequiredFeatures]=useState<FeatureKey[]>([]);
 const [comparison,setComparison]=useState<string[]>([]);
 const {width}=useWindowDimensions();
 const wide=width>=960;
 const ranked=useMemo(()=>recommend(vehicles,{query,budget,fuel,transmission,body,priorities:selectedPriorities,includeUnknown,requiredFeatures}),[vehicles,query,budget,fuel,transmission,body,selectedPriorities,includeUnknown,requiredFeatures]);
 const matches=ranked.map(x=>x.vehicle);
 const compared=vehicles.filter(v=>v.dataStatus==='approved'&&comparison.includes(v.id));
 const toggleCompare=(id:string)=>setComparison(old=>old.includes(id)?old.filter(x=>x!==id):old.length<3?[...old,id]:old);
 const toggleBody=(item:BodyStyle)=>setBody(current=>{const active=current==='Any'?[]:current;const next=active.includes(item)?active.filter(x=>x!==item):[...active,item];return next.length?next:'Any';});
 const togglePriority=(item:PriorityKey)=>setSelectedPriorities(current=>current.includes(item)?current.filter(x=>x!==item):[...current,item]);
 return <SafeAreaView style={s.safe}><ScrollView contentContainerStyle={s.page}>
  <View style={s.nav}><View style={s.brand}><View style={s.logo}><Ionicons name="speedometer" size={19} color="#090b10"/></View><Text style={s.brandText}>motivo</Text></View><Text style={s.navCaption}>CAR RESEARCH, MADE CLEAR</Text></View>
  <View style={s.hero}><Text style={s.eyebrow}>THE CAR DECISION STUDIO</Text><Text style={s.heroTitle}>Find the car that{"\n"}fits your <Text style={{color:colors.accent}}>real life.</Text></Text><Text style={s.heroCopy}>Compare beyond brochures. Understand variant-level features, real-world mileage, safety and ownership before you decide.</Text><View style={s.heroFoot}><Text style={s.heroTag}>✓ Variant-first research</Text><Text style={s.heroTag}>✓ Evidence-led comparison</Text></View></View>
  <View style={[s.columns,wide&&s.columnsWide]}>
   <View style={[s.panel,wide&&{flex:1.1}]}>
    <Text style={s.eyebrow}>START WITH YOUR NEEDS</Text><Text style={s.heading}>Build your shortlist</Text>
    <Text style={s.field}>Search brand, model or variant</Text><TextInput accessibilityLabel="Search vehicles" value={query} onChangeText={setQuery} placeholder="Search cars" placeholderTextColor={colors.muted} style={s.search}/><Choice label="Include unknown filter values" active={includeUnknown} onPress={()=>setIncludeUnknown(x=>!x)}/><Text style={s.field}>Your on-road budget</Text><View style={s.budgetRow}><Text style={s.budget}>{'₹'+budget+' lakh'}</Text><Text style={s.muted}>Maximum budget</Text></View>
    <View style={s.chips}>{[7,10,12,15,18,22,30].map(n=><Choice key={n} label={String(n)} active={budget===n} onPress={()=>setBudget(n)}/>)}</View>
    <Text style={s.field}>Fuel preference</Text><View style={s.chips}>{fuels.map(x=><Choice key={x} label={x} active={fuel===x} onPress={()=>setFuel(x)}/>)}</View>
    <Text style={s.field}>Transmission</Text><View style={s.chips}>{gearboxes.map(x=><Choice key={x} label={x} active={transmission===x} onPress={()=>setTransmission(x)}/>)}</View>
    <View style={s.fieldRow}><Text style={s.field}>Body style</Text><TouchableOpacity onPress={()=>setBody('Any')}><Text style={s.link}>Any type of car</Text></TouchableOpacity></View>
    <View style={s.chips}>{bodies.map(x=><Choice key={x} label={x} active={body==='Any'||body.includes(x)} onPress={()=>toggleBody(x)}/>)}</View>
    <Text style={s.field}>Required features</Text><View style={s.chips}>{featureKeys.map(k=><Choice key={k} label={k} active={requiredFeatures.includes(k)} onPress={()=>setRequiredFeatures(old=>old.includes(k)?old.filter(x=>x!==k):[...old,k])}/>)}</View><Text style={s.muted}>All selected features must be confirmed present unless unknown values are included.</Text><Text style={s.field}>What matters most? <Text style={s.muted}>Select as many as you need</Text></Text>
    <View style={s.chips}>{priorities.map(x=><Choice key={x} label={x} active={selectedPriorities.includes(x)} onPress={()=>togglePriority(x)}/>)}</View>
    <View style={s.liveUpdate}><Ionicons name="flash" size={14} color={colors.accent}/><Text style={s.liveUpdateText}>Results update automatically when you change filters</Text></View>
    <Text style={s.disclaimer}>Only verified data from connected, openly licensed sources will appear here. No sample vehicles are displayed.</Text>
   </View>
   <View style={[s.panel,s.results,wide&&{flex:0.9}]}>
    <Text style={s.eyebrow}>YOUR MATCHING GARAGE</Text><Text style={s.heading}>{matches.length+' matching cars'}</Text>
    <Text style={s.muted}>Updates instantly · Verified data only · ranked by your selected priorities</Text>
    {localCatalogueEnabled&&loadState==='ready'&&<Choice label="Refresh catalogue" active={false} onPress={()=>setReload(x=>x+1)}/>}
    {loadState==='loading'?<Text accessibilityRole="alert" style={s.muted}>Loading catalogue…</Text>:loadState==='error'?<View><Text accessibilityRole="alert" style={s.muted}>Catalogue unavailable</Text><Choice label="Retry catalogue" active={false} onPress={()=>setReload(x=>x+1)}/></View>:matches.length?matches.map((v,index)=><View key={v.id} style={s.car}><View style={s.carTop}><View style={{flex:1}}><Text style={s.carBrand}>{v.brand}</Text><Text style={s.carName}>{v.name}</Text><Text style={s.muted}>{v.variant}</Text></View><Text style={s.price}>{display(v.priceLabel)}</Text></View><Text style={s.rankLabel}>{ranked[index].score===null?'Priority score not available':Math.round(ranked[index].score!)+' / 100 priority score'}</Text><View style={s.chips}><Tag label={display(v.bodyStyle)}/><Tag label={display(v.fuel)}/><Tag label={display(v.transmission)}/></View><View style={s.rule}/><Info label="CLAIMED MILEAGE" value={display(v.claimedMileage)}/><Info label="REAL-WORLD" value={display(v.realWorldMileage)}/><Info label="ENGINE" value={display(v.engine)}/><Choice label={comparison.includes(v.id)?"Remove from comparison":comparison.length>=3?"Comparison full (3 cars)":"Add to comparison"} active={comparison.includes(v.id)} onPress={()=>toggleCompare(v.id)}/><Text style={s.demo}>SOURCE DATA · VERIFY BEFORE PURCHASE</Text></View>):<View style={s.empty}><Text style={s.emptyTitle}>No vehicles match these filters</Text><Text style={s.mutedCenter}>No verified vehicle data is currently available from the connected free public sources. We will not display invented specifications or prices.</Text><TouchableOpacity onPress={()=>{setBody('Any');setFuel('Any');setTransmission('Any');setQuery('');setIncludeUnknown(false);setRequiredFeatures([]);setBudget(30);}} style={s.reset}><Text style={s.link}>Reset filters (₹30 lakh maximum)</Text></TouchableOpacity></View>}
   </View>
  </View>
  <View style={[s.panel,{marginTop:20}]}><Text style={s.heading}>Compare cars ({compared.length}/3)</Text>{compared.length<2?<Text style={s.muted}>Select at least two eligible cars to compare. Unknown values are not treated as absent features.</Text>:<ScrollView horizontal><View style={{flexDirection:"row",gap:12}}>{compared.map(v=><View key={v.id} style={{width:210}}><Text style={s.carName}>{v.brand} {v.name}</Text><Info label="VARIANT" value={display(v.variant)}/><Info label="PRICE" value={display(v.priceLabel)}/><Info label="FUEL" value={display(v.fuel)}/><Info label="TRANSMISSION" value={display(v.transmission)}/><Info label="BODY" value={display(v.bodyStyle)}/><Info label="ENGINE" value={display(v.engine)}/><Info label="MILEAGE" value={display(v.claimedMileage)}/><Info label="REAL WORLD" value={display(v.realWorldMileage)}/>{featureKeys.map(k=><View key={k} style={s.info}><Text style={s.infoLabel}>{k}</Text><Text style={[s.infoValue,{color:v.features?.[k]===true?'#86efac':v.features?.[k]===false?'#fca5a5':colors.muted}]}>{featureLabel(v.features?.[k])}</Text></View>)}<Choice label="Remove" active={false} onPress={()=>toggleCompare(v.id)}/></View>)}</View></ScrollView>}</View><LegalPanel onClear={()=>{setBudget(15);setFuel('Any');setTransmission('Any');setBody('Any');setSelectedPriorities(['Safety','Mileage','Performance']);setQuery('');setIncludeUnknown(false);setRequiredFeatures([]);setComparison([]);}}/><View style={s.footer}><Text style={s.footerLogo}>motivo.</Text><Text style={s.muted}>Make the next car decision a better one.</Text><Text style={s.footerSmall}>RESEARCH FIRST. DECIDE WITH CONFIDENCE.</Text></View>
 </ScrollView></SafeAreaView>;
}
function Choice({label,active,onPress}:{label:string;active:boolean;onPress:()=>void}){return <TouchableOpacity onPress={onPress} accessibilityRole="button" accessibilityState={{selected:active}} accessibilityLabel={label} testID={`choice-${label}-${active?"on":"off"}`} style={[s.choice,active&&s.choiceActive]}><Text style={[s.choiceText,active&&{color:colors.accent}]}>{label}</Text>{active&&<Ionicons name="checkmark" size={12} color={colors.accent}/>}</TouchableOpacity>;}
function Tag({label}:{label:string}){return <View style={s.tag}><Text style={s.tagText}>{label}</Text></View>;}
function Info({label,value}:{label:string;value:string}){return <View style={s.info}><Text style={s.infoLabel}>{label}</Text><Text style={s.infoValue}>{value}</Text></View>;}
const s=StyleSheet.create({
 search:{borderWidth:1,borderColor:colors.border,borderRadius:9,padding:12,color:colors.text,marginBottom:10},
 safe:{flex:1,backgroundColor:colors.background},page:{width:'100%',maxWidth:1440,alignSelf:'center',paddingHorizontal:24,paddingBottom:44},
 nav:{height:76,borderBottomWidth:1,borderBottomColor:colors.border,flexDirection:'row',alignItems:'center',justifyContent:'space-between'},
 brand:{flexDirection:'row',alignItems:'center',gap:10},logo:{width:35,height:35,borderRadius:11,backgroundColor:colors.accent,alignItems:'center',justifyContent:'center'},brandText:{fontSize:25,fontWeight:'900',color:colors.text,letterSpacing:-1},navCaption:{color:colors.muted,fontSize:9,letterSpacing:2,fontWeight:'800'},
 hero:{marginTop:26,padding:34,minHeight:270,backgroundColor:'#142019',borderRadius:22,borderWidth:1,borderColor:'#2b3c2d',justifyContent:'center'},
 eyebrow:{fontSize:9,color:colors.accent,fontWeight:'900',letterSpacing:2},heroTitle:{fontSize:48,lineHeight:54,fontWeight:'900',letterSpacing:-2,color:colors.text,marginTop:14},heroCopy:{fontSize:14,lineHeight:23,color:'#b5beca',maxWidth:620,marginTop:14},heroFoot:{flexDirection:'row',flexWrap:'wrap',gap:20,marginTop:22},heroTag:{fontSize:11,color:'#dce4dc',fontWeight:'700'},
 columns:{marginTop:22,gap:20},columnsWide:{flexDirection:'row',alignItems:'flex-start'},panel:{backgroundColor:colors.surface,borderRadius:19,borderWidth:1,borderColor:colors.border,padding:22},heading:{fontSize:22,fontWeight:'900',color:colors.text,marginTop:6,marginBottom:18},field:{fontSize:13,fontWeight:'800',color:colors.text,marginTop:19,marginBottom:10},fieldRow:{flexDirection:'row',alignItems:'center',justifyContent:'space-between'},budgetRow:{flexDirection:'row',alignItems:'baseline',justifyContent:'space-between'},budget:{fontSize:25,fontWeight:'900',color:colors.accent},muted:{fontSize:10,color:colors.muted},chips:{flexDirection:'row',flexWrap:'wrap',gap:7},choice:{minHeight:34,paddingHorizontal:10,borderRadius:9,borderWidth:1,borderColor:colors.border,backgroundColor:'#0d1118',flexDirection:'row',alignItems:'center',justifyContent:'center',gap:4},choiceActive:{borderColor:'#6d914a',backgroundColor:'#1b281b'},choiceText:{fontSize:10,fontWeight:'700',color:'#aab3c0'},link:{fontSize:10,fontWeight:'800',color:colors.accent},liveUpdate:{flexDirection:'row',alignItems:'center',gap:8,marginTop:22,padding:12,borderRadius:10,backgroundColor:'#1b281b',borderWidth:1,borderColor:'#344b2b'},liveUpdateText:{fontSize:10,color:'#d3e5c4',fontWeight:'600'},disclaimer:{fontSize:9,lineHeight:15,color:'#788291',textAlign:'center',marginTop:12},
 results:{minHeight:420},empty:{minHeight:300,alignItems:'center',justifyContent:'center',paddingHorizontal:15},emptyIcon:{height:70,width:70,borderRadius:22,backgroundColor:colors.accentDark,alignItems:'center',justifyContent:'center',marginBottom:17},emptyTitle:{fontSize:17,fontWeight:'900',color:colors.text,marginBottom:9},mutedCenter:{fontSize:11,lineHeight:19,color:colors.muted,textAlign:'center',maxWidth:270},car:{padding:14,borderRadius:13,backgroundColor:'#0c1118',borderWidth:1,borderColor:colors.border,marginBottom:11},carTop:{flexDirection:'row',justifyContent:'space-between',gap:8},rankLabel:{fontSize:9,color:colors.accent,fontWeight:'800',marginTop:7},carBrand:{fontSize:9,color:colors.muted,fontWeight:'800',letterSpacing:1},carName:{fontSize:17,color:colors.text,fontWeight:'900',marginTop:3},price:{fontSize:15,color:colors.accent,fontWeight:'900'},tag:{paddingVertical:5,paddingHorizontal:8,borderRadius:6,backgroundColor:colors.surfaceRaised},tagText:{fontSize:9,color:'#c3ccd7'},rule:{height:1,backgroundColor:colors.border,marginVertical:12},info:{flexDirection:'row',justifyContent:'space-between',gap:10,marginBottom:8},infoLabel:{fontSize:8,color:colors.muted,fontWeight:'900',letterSpacing:1},infoValue:{fontSize:10,color:colors.text,textAlign:'right',flexShrink:1},demo:{fontSize:8,color:'#d0ab62',fontWeight:'900',letterSpacing:1,marginTop:7},reset:{alignSelf:'center',padding:12},footer:{borderTopWidth:1,borderTopColor:colors.border,marginTop:32,paddingTop:22,alignItems:'center',gap:6},footerLogo:{fontSize:18,fontWeight:'900',color:colors.text},footerSmall:{fontSize:8,letterSpacing:1.5,color:'#697382',marginTop:8,fontWeight:'800'}
});
