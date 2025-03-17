import React from 'react';
import { Text, TouchableOpacity, StyleSheet } from 'react-native';
import { blue } from '../../../assets/constants';
import * as Linking from 'expo-linking';


const Link = ({url, label, styleBtn}) => {
  const handlePress = async () => {
    try{
      Linking.openURL(url);
    }catch(err){
      console.log(`Don't know how to open this URL: ${url}`);
    }
    
  };

  return (
    <TouchableOpacity style={styleBtn ? styles.btn : {}} onPress={handlePress}>
      <Text style={styleBtn ? styles.btnText : styles.link}>{label}</Text>
    </TouchableOpacity>
  );

};


export default Link;

const styles = StyleSheet.create({
  link: {
    color: 'blue',
    textDecorationLine: 'underline',
    fontSize: 18
  },
  btn:{
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
    borderColor: 'black',
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: 'black',
  },
   btnText:{
    fontSize: 18,
    color: blue
  }
});