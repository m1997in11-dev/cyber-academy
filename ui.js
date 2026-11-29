import React from 'react';
import {Text as NativeText,TextInput as NativeTextInput,StyleSheet} from 'react-native';

const regular='Alexandria_400Regular';
const bold='Alexandria_700Bold';

function defaultFamily(style){
 const flat=StyleSheet.flatten(style)||{};
 if(flat.fontFamily)return undefined;
 const weight=flat.fontWeight;
 return weight==='bold'||(Number(weight)>=600)?bold:regular;
}

export function Text({style,...props}){
 return <NativeText {...props} style={[{fontFamily:defaultFamily(style)},style]}/>;
}

export function TextInput({style,...props}){
 return <NativeTextInput {...props} style={[{fontFamily:defaultFamily(style)},style]}/>;
}
