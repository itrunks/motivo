import {useState} from 'react';
import {View,Text,Switch,TouchableOpacity} from 'react-native';
import {colors} from '@/theme/colors';
import {notices,defaultConsent,type Consent} from './policy';
export function LegalPanel({onClear}:{onClear:()=>void}){
 const [consent,setConsent]=useState<Consent>(defaultConsent);
 const [open,setOpen]=useState<keyof typeof notices|null>(null);
 const [cleared,setCleared]=useState(false);
 return <View style={{gap:12,padding:16,borderWidth:1,borderColor:colors.border,borderRadius:12,marginTop:20}}>
 <Text style={{color:colors.text,fontWeight:'bold'}}>Privacy & legal</Text>
 {(Object.keys(notices) as (keyof typeof notices)[]).map(k=><View key={k}><TouchableOpacity accessibilityRole="button" accessibilityState={{expanded:open===k}} onPress={()=>setOpen(open===k?null:k)}><Text style={{color:colors.accent}}>{k}</Text></TouchableOpacity>{open===k&&<Text style={{color:colors.text,marginTop:8}}>{notices[k]}</Text>}</View>)}
 <Text style={{color:colors.text}}>Optional preferences (session only; providers disabled)</Text>
 {(['analytics','advertising'] as const).map(k=><View key={k} style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}><Text style={{color:colors.text}}>{k}</Text><Switch accessibilityLabel={k} value={consent[k]} onValueChange={v=>{setConsent(old=>({...old,[k]:v}));setCleared(false);}}/></View>)}
 <TouchableOpacity accessibilityRole="button" onPress={()=>{setConsent(defaultConsent);setCleared(false);}}><Text style={{color:colors.accent}}>Reject optional preferences</Text></TouchableOpacity>
 <TouchableOpacity accessibilityRole="button" onPress={()=>{setConsent(defaultConsent);onClear();setCleared(true);}}><Text style={{color:colors.accent}}>Clear session selections and preferences</Text></TouchableOpacity>
 {cleared&&<Text accessibilityLiveRegion="polite" style={{color:colors.text}}>Session selections cleared.</Text>}
 <Text style={{color:colors.muted}}>Draft notices — operator and legal review required before launch.</Text>
 </View>;
}
