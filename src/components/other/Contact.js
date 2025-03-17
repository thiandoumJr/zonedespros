import React, { useState, useEffect } from "react";
import {
  StyleSheet,
  Text,
  View, Image,
  ScrollView, TextInput,
  TouchableOpacity, Modal
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { blue, pays } from "../../../assets/constants";


/* <> </> */
const Contact = ({setContact, setIsLoading, setReadyToSubmit}) => {
  const [formContact, setFormContact] = useState({
        pays: null,
        phoneNumber: ""
  });

  const [formContactError, setFormContactError] = useState({
    phoneNumberError: false,
  });

  const [formContactErrorMessage, setFormContactErrorMessage] = useState({
    phoneNumberErrorMessage: "",
  });

  const [isContactModalVisible, setIsContactModalVisible] = useState(true);
  const [isPaysModalVisible, setIsPaysModalVisible] = useState(false);
  const [paysToRender, setPaysToRender] = useState([]);


  useEffect(() => {
    setPaysToRender([...getPaysToRender()]);
  }, []);



  const getPaysToRender = () => {
    let toRender = [];
    if(!pays){
      return [];
    }

    for (let i=0; i<pays.length; i++) {
      toRender.push(
        <TouchableOpacity key={"indicatif"+pays[i].indicatif} onPress={() => {
          setFormContact((f) => {return {...f, pays: {...(pays[i])}}});
          setFormContactError((f) => {let obj = {...f, phoneNumberError: false}; return obj;});
          setFormContactErrorMessage((f) => {let obj = {...f, phoneNumberErrorMessage: ""}; return obj;});
          setIsPaysModalVisible(false);
          setIsContactModalVisible(true);
          }} style={{flexDirection: "row", justifyContent: "space-between", alignItems: "center", alignSelf: "center", borderBottomWidth: 1, borderColor: "gray", width: "70%", paddingVertical: 5}}>
            <View style={{flexDirection: "row"}}>
              <Text style={{marginRight: 5, color: "gray", fontSize: 18}}>{pays[i].indicatif}</Text>     
              <Image style={{width: 28, height: 20}} source={pays[i].image}/> 
            </View>
            <Text style={{color: "gray", fontSize: 18}}>{pays[i].nom}</Text> 
            
        </TouchableOpacity>
      );
    }
    return toRender;
  }


  const updatePhoneNumber = (text) => {
    setFormContact({...formContact, phoneNumber: text});

    setFormContactError((f) => {let obj = {...f, phoneNumberError: false}; return obj;});
    setFormContactErrorMessage((f) => {let obj = {...f, phoneNumberErrorMessage: ""}; return obj;});
     
  }

  const validateContact = () => {

    let phoneNumberErr, phoneNumberMess;
    if(formContact.phoneNumber){
      if(formContact.phoneNumber.trim().length == 0){
        phoneNumberErr = true;
        phoneNumberMess = "Veuillez bien renseigner votre numéro!"; 
      }else{
        phoneNumberErr = false
        phoneNumberMess = "";
      }
    }else{
      phoneNumberErr = true;
      phoneNumberMess = "Veuillez bien renseigner votre numéro!";
    }

    if(formContact.pays && formContact.pays.indicatif){
      if(formContact.pays.indicatif.trim().length == 0){
        phoneNumberErr = true;
        phoneNumberMess = "Veuillez bien renseigner l'indicatif de votre téléphone!"; 
      }
    }else{
      phoneNumberErr = true;
      phoneNumberMess = "Veuillez bien renseigner l'indicatif de votre téléphone!";
    }
    setFormContactError((f) => {let obj = {...f, phoneNumberError: phoneNumberErr}; return obj;});
    setFormContactErrorMessage((f) => {let obj = {...f, phoneNumberErrorMessage: phoneNumberMess}; return obj;});


    if(!phoneNumberErr){
      let phone = formContact.phoneNumber.replace(/\s/g,"");
      let regex = new RegExp("[0-9]{" + formContact.pays.tel + "}");
      if((phone.length != formContact.pays.tel) || (!phone.match(regex))){
        phoneNumberErr = true;
        phoneNumberMess = "Veuillez renseigner un bon numéro!"
        setFormContactError((f) => {let obj = {...f, phoneNumberError: phoneNumberErr}; return obj;});
        setFormContactErrorMessage((f) => {let obj = {...f, phoneNumberErrorMessage: phoneNumberMess}; return obj;});
      }
    }


    if(!(phoneNumberErr)){
      return true;
    }else{
      return false;
    }
  }   


  return (
        <View>
      
        <View style={{position: "absolute", flex:1, elevation: 1000, zIndex: 1000, backgroundColor: "rgba(0,0,0,0.3)"}}>
            <Modal 
                visible={isContactModalVisible} 
                onRequestClose = {() => {}}
                animationType="slide"
                transparent={true}
            >
                <View style={{...styles.centeredView, backgroundColor: "rgba(0,0,0,0.3)"}}>
                    <View style={styles.container}>
                    <ScrollView>
                    <View style={{flexDirection: "row", justifyContent: "space-between", alignItems: "center"}}>
                        <View style={{flexDirection: "row", alignItems: "center", justifyContent: "space-around"}}>
                        <Ionicons name='key' color='black' size={30} />
                        <Text style={{fontWeight: "bold", fontSize:20,}}>
                            {" Vos contacts "}
                        </Text>
                        </View>
                        <TouchableOpacity onPress={() => {setIsContactModalVisible(false); setIsLoading(false);}}
                            style={{
                                justifyContent: "center",
                                alignItems: "center",
                                padding: 10}}>
                        <Ionicons name='close-outline' color='red' size={40} />
                        </TouchableOpacity>
                    </View>
                    
                    <View style={{width: '100%', flexDirection: "column", alignItems: "center"}}> 
                      <Text style={styles.texte}>Veuillez renseigner votre numéro de téléphone pour qu'on puisse vous joindre.</Text>  
                      
                      <View style={{...styles.section}}>
                        <Text style={styles.sectionHeader}>Téléphone</Text>
                        <View style={{flexDirection: "row", justifyContent: 'space-between'}}>
                        <TouchableOpacity onPress={() => {setIsContactModalVisible(false); setIsPaysModalVisible(true);}} 
                        style={{flexDirection: "row", backgroundColor: "white", borderColor: 'black', borderWidth: 1, alignItems: 'center', paddingHorizontal: 5, paddingVertical: 2, marginRight: 10}}>
                            {(formContact.pays && formContact.pays.indicatif) ?
                                <View style={{flexDirection: "row"}}>
                                <Image style={{width: 28, height: 20}} source={formContact.pays.image}/>
                                <Text style={{fontSize: 18}}> {formContact.pays.indicatif}</Text>
                                </View>
                                : <Text style={{fontSize: 18}}>  + ---  </Text>
                            }
                        </TouchableOpacity>
                        <View style={{flex: 1}}>
                            <TextInput style={styles.sectionField} onChangeText={updatePhoneNumber} value={formContact.phoneNumber}/>
                        </View>
                        </View>
                        {formContactError.phoneNumberError?(<Text style={styles.error}>{formContactErrorMessage.phoneNumberErrorMessage}</Text>):''}
                    </View>

                    <TouchableOpacity style={{...styles.btn}} 
                      onPress={() => {
                        if (validateContact()) {
                          setContact(formContact.pays.indicatif + formContact.phoneNumber.replace(/\s/g, ""));
                          setReadyToSubmit(true);
                        }
                      }}>
                        <Text style={styles.btnText}>Envoyer</Text>
                    </TouchableOpacity>
                    </View>

                    </ScrollView>
                    </View>
                </View>
            </Modal>
            </View>


            {isPaysModalVisible && 
                    
                <View style={{position: "absolute", flex:1, elevation: 1000, zIndex: 1000, backgroundColor: "rgba(0,0,0,0.3)"}}>
                    <Modal 
                        visible={isPaysModalVisible} 
                        onRequestClose = {() => {}}
                        animationType="slide"
                        transparent={true}
                    >
                        <View style={{...styles.centeredView, backgroundColor: "rgba(0,0,0,0.3)"}}>
                        <View style={styles.container}>
                            <ScrollView>
                            <View style={{flexDirection: "row", justifyContent: "space-between", alignItems: "center"}}>
                                <View style={{flexDirection: "row", alignItems: "center"}}>
                                <Ionicons name='flag' color={blue} size={30} />
                                <Text style={{fontSize: 19, fontWeight: "bold"}}>
                                    {" Choisissez votre indicatif:"}
                                </Text>
                                </View>
                                <TouchableOpacity onPress={() => {{setIsPaysModalVisible(false); setIsContactModalVisible(true);}}}
                                    style={{
                                        justifyContent: "center",
                                        alignItems: "center",
                                        paddingVertical: 10}}>
                                <Ionicons name='close-outline' color='red' size={40} />
                                </TouchableOpacity>
                            </View>

                            <View style={{marginVertical: 50, marginHorizontal: 10, flexDirection: "column", width: "100%"}}>
                                {paysToRender}
                            </View>
                                
                            </ScrollView>
                        </View>
                        </View>
                    </Modal>
                </View>
            }
            </View>
  )
}

export default Contact;

const styles = StyleSheet.create({

  btn:{
    paddingHorizontal: 10,
    paddingVertical: 2,
    height: 40,
    borderRadius: 10,
    borderColor: 'black',
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'black',
    marginTop: 40,
    marginBottom: 20
  },
   btnText:{
    
    fontSize: 18,
    color: blue
  },

  texte: {
    fontSize: 18
  },
  section: {
    marginTop: 20,
    width: '100%'
  },
  section2: {
    marginTop: 30,
    width: '100%'
  },
  sectionHeader:{
    fontSize: 20
  },
  sectionValue: {
    fontWeight: "bold",
    fontSize: 18,
    color: 'black'
  },
  sectionField: {
    width: '100%',
    height: 40,
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: 'black',
    fontSize: 18,
    color: 'black',
    paddingHorizontal: 10,
    alignSelf: "center"
  },
  sectionFieldChoice: {
    width: '100%',
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: 'black',
    fontSize: 18,
    color: 'black',
    paddingHorizontal: 10
  },
  sectionFieldChoiceTree: {
    width: '100%',
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: 'black',
    fontSize: 18,
    color: 'black',
    paddingHorizontal: 10,
    marginTop: 5,
  },
  sectionSharedField: {
    width: '45%',
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: 'black',
    fontSize: 18,
    color: 'black',
    paddingHorizontal: 10
  },
  error: {
    fontSize: 14,
    color: 'red'
  },
  container: {
    flexDirection: 'column',
    backgroundColor: 'white',
    width: '94%',
    borderRadius: 10,
    marginHorizontal: '3%',
    paddingHorizontal: '2%',
    borderWidth: 1
  },
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  }

});