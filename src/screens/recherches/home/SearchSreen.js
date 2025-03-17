import React, {useContext, useEffect, useState } from "react";
import {
  ActivityIndicator, Modal, TextInput,
  StyleSheet,
  Text,
  View,
  ScrollView, Share,
  TouchableOpacity, Alert, Image, SafeAreaView
} from "react-native";
import {Picker} from '@react-native-picker/picker';
import NetInfo from "@react-native-community/netinfo";
import {Ionicons} from '@expo/vector-icons';
import { API_SERVER, appMainColor, gray, successStatus, linkPlayStore, linkAppStore, pays } from "../../../../assets/constants";
import List from "../../../components/list/List";
import Search from "../../../components/search/Search";
import { AuthContext } from "../../../navigation/index";
import Caller from "../../../components/loading/caller";
import Loading from "../../../components/loading/loading";

const SearchScreen = ({ route, navigation }) => {
  const {userData, setUserData, preferredBoutiques, setPreferredBoutiques} = useContext(AuthContext);
  const {searchText} = route.params;
  
  const [data, setData] = useState({});
  const [previousPage, setPreviousPage] = useState("");
  const [nextPage, setNextPage] = useState("");
  const [search, setSearch] = useState((searchText && searchText.trim()) || "");
  const [activePays, setActivePays] = useState(userData && userData.pays);
  const [tag, setTag] = useState("");
  const [tagFiltering, setTagFiltering] = useState(
    {
      tags: [],
      level: "",
      niveaux: []
    }
  );
  const [isInternetReachable, setIsInternetReachable] = useState(true);
  const [unavailableService, setUnavailableService] = useState(false);
  const [isLoading, setIsloading] = useState(false);
  const [toLoad, setToLoad] = useState("");
  const [isLoadingTag, setIsLoadingTag] = useState(false);

  const [isLoading2, setIsLoading2] = useState(false);

  const [isAtelierModalVisible, setIsAtelierModalVisible] = useState(false);
  const [isPaysModalVisible, setIsPaysModalVisible] = useState(false);
  const [paysToRender, setPaysToRender] = useState([]);

  const levels = {
    firstLevelNiveaux: 1
  };


  const [form1, setForm1] = useState({
    prenom: "",
    nom: "",
    secteurActivite: "",
    autreActivite: "",
    phoneNumber: "",
    adresseAtelier: "",
    regionAtelier: ""
  });


  const [form1Error, setForm1Error] = useState({
    prenomError: false,
    nomError: false,
    secteurActiviteError: false,
    phoneNumberError: false,
    adresseAtelierError: false,
    regionAtelierError: false
  });

  const [form1ErrorMessage, setForm1ErrorMessage] = useState({
    prenomErrorMessage: "",
    nomErrorMessage: "",
    secteurActiviteErrorMessage: "",
    phoneNumberErrorMessage: "",
    adresseAtelierErrorMessage: "",
    regionAtelierErrorMessage: ""
  });



  useEffect(() => {

        setIsLoadingTag(true);
        setIsloading(true);
        setToLoad(<Caller callback={() => customizedSearch()}/>); 

  }, []);

  useEffect(() => {
      setPaysToRender([...getPaysToRender()]);
  }, []);



  const onShare = async () => {
    let message = "";

    message += "Télécharges l'app ZoneDesPros. \n\nL'application des Couturiers Pros et Cordonniers Pros. \nApp bou Tailleurs Pros yi ak Oudés Pros yi.\n\n";
    if (linkPlayStore) { 
      message += "=> Play Store: "+ linkPlayStore + "\n\n";
    }else{
      message += "=> Play Store: Bientôt disponible!\n\n";
    }

    if (linkAppStore) {
      message += "=> App Store: "+ linkAppStore + "\n\n";
    }else{
      message += "=> App Store: Bientôt disponible!\n\n";
    }

    try {
      const result = await Share.share({
        message: message,
      });

    } catch (error) {
      Alert.alert(error.message);
    }
  }


  const customizedSearch = () => {
    let endpoint = "";
    if (preferredBoutiques && (preferredBoutiques.length>0)){
      endpoint = "/api/boutiques?ids=" + JSON.stringify(preferredBoutiques);
    }

    if (endpoint) {
      tagSearch(endpoint);
    }else{
      onSearch();
    }

    /*if(tagFiltering.level != levels.levelNiveaux){
      requestNiveaux();
    }*/
  }


  const onSearch = async () => {
    var myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    fetch(API_SERVER + "/api/public/boutiques/search?textSearch=" + search + "&actif=True" /*+ "&pays=" + activePays.indicatif*/, {
      headers: myHeaders,
    })
      .then((res) => res.json())
      .then((resJson) => {
        console.log(resJson); 
        setData(resJson);
        setNextPage(resJson.next);
        setPreviousPage(resJson.previous);
        setUnavailableService(false);

      })
      .catch((error) => {
        console.log(error); setData({}); setNextPage(""); setPreviousPage("");

        NetInfo.fetch().then(state => {
          /*console.log("Connection type", state.type);
          console.log("Is connected?", state.isConnected);
          console.log("Is internet reachable?", state.isInternetReachable);
          console.log("Details", state.details);*/
          if (state.isInternetReachable && state.isConnected) {
            setUnavailableService(true); 
          }else{
            setIsInternetReachable(false);
          }
        });
      })
      .finally(() => {setIsloading(false); setToLoad("");});
  };

  const requestPaginatedBooks = async (link) => {
    var myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    fetch(link, {
      headers: myHeaders,
    })
      .then((res) => res.json())
      .then((resJson) => {
        //console.log(resJson.results);
        setData(resJson);
        setNextPage(resJson.next);
        setPreviousPage(resJson.previous);
      })
      .catch((error) => {console.log(error); setData({}); setNextPage(""); setPreviousPage("");})
      .finally(() => {setIsloading(false); setToLoad("");});
  };

  const tagSearch = async (endpoint) => {
    var myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");
    myHeaders.append("Authorization", "Token " + userData.token);
    fetch(API_SERVER + endpoint + "&actif=True" /*+ "&pays=" + activePays.id*/, {
      headers: myHeaders,
    })
      .then((res) => res.json())
      .then((resJson) => {
        //console.log(resJson.results);
        setData(resJson.results);
        setNextPage(resJson.next);
        setPreviousPage(resJson.previous);
        setSearch("");
        setUnavailableService(false);
        
      })
      .catch((error) => {
        console.log(error); setData({}); setNextPage(""); setPreviousPage(""); 
        
        NetInfo.fetch().then(state => {
          /*console.log("Connection type", state.type);
          console.log("Is connected?", state.isConnected);
          console.log("Is internet reachable?", state.isInternetReachable);
          console.log("Details", state.details);*/
          if (state.isInternetReachable && state.isConnected) {
            setUnavailableService(true); 
          }else{
            setIsInternetReachable(false);
          }
        });
      })
      .finally(() => {setIsloading(false); setToLoad("");});
  };

  const requestNiveaux = async (niveau) => {
    var myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");
    myHeaders.append("Authorization", "Token " + userData.token);
    fetch(API_SERVER + "/api/public/boutiques/niveaux/" /*+ "?pays=" + activePays.id*/ + "&niveau="+(niveau && niveau.id), {
      headers: myHeaders,
    })
      .then((res) => res.json())
      .then((resJson) => {
        console.log(resJson);
        if(resJson && (resJson.length > 0)){
          renderTagsWithNiveaux(resJson);
        }else if(niveau) {
          renderTagsWithNiveaux([niveau]);
        }
      })
      .catch((error) => console.log(error))
      .finally(() => setIsLoadingTag(false));

  };

  
  const renderTagsWithNiveaux = (niveaux) => {
    let toRender = [];
    if(niveaux && (niveaux.length > 0)) {
      toRender = niveaux.map((item) => 
      (
        <TouchableOpacity key={"niveau-"+item.id}
                          style={styles.buttonTagFilter}
                          onPress={() => {
                            setIsLoadingTag(true); 
                            setTag(item.nom); 
                            setIsloading(true); 
                            setToLoad(<Caller callback={() => {
                              tagSearch("/api/boutiques?niveaux=["+item.id+"]");
                              requestNiveaux(item);

                            }}/>);
                          }}
        >
            <Text style={styles.textTagFilter}>{item.nom}</Text>
        </TouchableOpacity>
      ));

      if((niveaux[0].niveau_parent) || (niveaux.length == 1)){
        toRender.push(<TouchableOpacity key={"niveau-reinit"}
                                    style={styles.buttonTagFilter}
                                    onPress={() => {
                                      setIsLoadingTag(true); 
                                      setTag("Tout"); 
                                      setIsloading(true); 
                                      setToLoad(<Caller callback={() => {
                                        customizedSearch();
                                      }}/>);
                                    }}
                    >
              <Ionicons name="refresh-outline" color={"black"} size={25}/>
        </TouchableOpacity>);
      }

      setTagFiltering((t) => ({...t, tags: toRender, niveaux: niveaux, ...((!niveaux[0].niveau_parent) ? {level: levels.firstLevelNiveaux} : {})}));
    }
  };


  const getPaysToRender = () => {
    let toRender = [];
    if(!pays){
      return [];
    }

    for (let i=0; i<pays.length; i++) {
      toRender.push(
        <TouchableOpacity key={"indicatif"+pays[i].indicatif} onPress={() => {
          setForm1((f) => {return {...f, pays: {...(pays[i])}}});
          setIsPaysModalVisible(false);
          
          setForm1Error((f) => {let obj = {...f, paysError: false}; return obj;});
          setForm1ErrorMessage((f) => {let obj = {...f, paysErrorMessage: ""}; return obj;});
          
          //console.log(pays[i]);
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

  const updatePrenom = (text) => {
    setForm1({...form1, prenom: text});

    if(form1Error.prenomError) {
      setForm1Error((f) => {let obj = {...f, prenomError: false}; return obj;});
      setForm1ErrorMessage((f) => {let obj = {...f, prenomErrorMessage: ""}; return obj;});
    }
  }

  const updateNom = (text) => {
    setForm1({...form1, nom: text});

    if(form1Error.nomError) {
      setForm1Error((f) => {let obj = {...f, nomError: false}; return obj;});
      setForm1ErrorMessage((f) => {let obj = {...f, nomErrorMessage: ""}; return obj;});
    }
  };

  const updateSecteurActivite = (text) => {
    setForm1({...form1, secteurActivite: text});

    if(form1Error.secteurActiviteError) {
      setForm1Error((f) => {let obj = {...f, secteurActiviteError: false}; return obj;});
      setForm1ErrorMessage((f) => {let obj = {...f, secteurActiviteErrorMessage: ""}; return obj;});
    }
     
  };

  const updateAutreActivite = (text) => {
    setForm1({...form1, autreActivite: text});

    if(form1Error.secteurActiviteError) {
      setForm1Error((f) => {let obj = {...f, secteurActiviteError: false}; return obj;});
      setForm1ErrorMessage((f) => {let obj = {...f, secteurActiviteErrorMessage: ""}; return obj;});
    }
     
  };

  const updatePhoneNumber = (text) => {
    setForm1({...form1, phoneNumber: text});

    if(form1Error.phoneNumberError) {
      setForm1Error((f) => {let obj = {...f, phoneNumberError: false}; return obj;});
      setForm1ErrorMessage((f) => {let obj = {...f, phoneNumberErrorMessage: ""}; return obj;});
    }
     
  };

  const updateRegionAtelier = (text) => {
    setForm1({...form1, regionAtelier: text});

    if(form1Error.regionAtelierError) {
      setForm1Error((f) => {let obj = {...f, regionAtelierError: false}; return obj;});
      setForm1ErrorMessage((f) => {let obj = {...f, regionAtelierErrorMessage: ""}; return obj;});
    }
  };


  const updateAdresseAtelier = (text) => {
    setForm1({...form1, adresseAtelier: text});

    if(form1Error.adresseAtelierError) {
      setForm1Error((f) => {let obj = {...f, adresseAtelierError: false}; return obj;});
      setForm1ErrorMessage((f) => {let obj = {...f, adresseAtelierErrorMessage: ""}; return obj;});
    }
  };



  const validateFormBeforeSendingIt = () => {
    let prenomErr, prenomMess;
    if(form1.prenom){
      if(form1.prenom.trim().length == 0){
        prenomErr = true;
        prenomMess = "Veuillez bien renseigner votre prénom!";        
      }else{
        prenomErr = false;
        prenomMess = "";  
      }
    }else{
      prenomErr = true;
      prenomMess = "Veuillez bien renseigner votre prénom!";  
    }
    setForm1Error((f) => {let obj = {...f, prenomError: prenomErr}; return obj;});
    setForm1ErrorMessage((f) => {let obj = {...f, prenomErrorMessage: prenomMess}; return obj;});

    
    let nomErr, nomMess;
    if(form1.nom){
      if(form1.nom.trim().length == 0){
        nomErr = true;
        nomMess = "Veuillez bien renseigner votre nom!"; 
      }else{
        nomErr = false;
        nomMess = "";
      }
    }else{
      nomErr = true;
      nomMess = "Veuillez bien renseigner votre nom!";
    }
    setForm1Error((f) => {let obj = {...f, nomError: nomErr}; return obj;});
    setForm1ErrorMessage((f) => {let obj = {...f, nomErrorMessage: nomMess}; return obj;});


    let paysErr, paysMess;
    if (form1.pays && form1.pays.indicatif) {
      paysErr = false;
      paysMess = "";
    } else {
      paysErr = true;
      paysMess = "Veuillez sélectionner le pays de l'atelier!";
    }
    setForm1Error((f) => {let obj = {...f, paysError: paysErr}; return obj;});
    setForm1ErrorMessage((f) => {let obj = {...f, paysErrorMessage: paysMess}; return obj;});


    let regionAtelierErr, regionAtelierMess;
    if(form1.regionAtelier){
      if(form1.regionAtelier.trim().length == 0){
        regionAtelierErr = true;
        regionAtelierMess = "Veuillez bien renseigner la région de l'atelier!"; 
      }else{
        regionAtelierErr = false;
        regionAtelierMess = "";
      }
    }else{
      regionAtelierErr = true;
      regionAtelierMess = "Veuillez bien renseigner la région de l'atelier!";
    }
    setForm1Error((f) => {let obj = {...f, regionAtelierError: regionAtelierErr}; return obj;});
    setForm1ErrorMessage((f) => {let obj = {...f, regionAtelierErrorMessage: regionAtelierMess}; return obj;});


    let adresseAtelierErr, adresseAtelierMess;
    if(form1.adresseAtelier){
      if(form1.adresseAtelier.trim().length == 0){
        adresseAtelierErr = true;
        adresseAtelierMess = "Veuillez bien renseigner l'adresse précise de l'atelier!"; 
      }else{
        adresseAtelierErr = false;
        adresseAtelierMess = "";
      }
    }else{
      adresseAtelierErr = true;
      adresseAtelierMess = "Veuillez bien renseigner l'adresse précise de l'atelier!";
    }
    setForm1Error((f) => {let obj = {...f, adresseAtelierError: adresseAtelierErr}; return obj;});
    setForm1ErrorMessage((f) => {let obj = {...f, adresseAtelierErrorMessage: adresseAtelierMess}; return obj;});





    let secteurActiviteErr, secteurActiviteMess;
    if (form1.secteurActivite) {
      secteurActiviteErr = false;
      secteurActiviteMess = "";
    } else {
      secteurActiviteErr = true;
      secteurActiviteMess = "Veuillez sélectionner le secteur activité de l'atelier!";
    }
    setForm1Error((f) => {let obj = {...f, secteurActiviteError: secteurActiviteErr}; return obj;});
    setForm1ErrorMessage((f) => {let obj = {...f, secteurActiviteErrorMessage: secteurActiviteMess}; return obj;});


    let phoneNumberErr, phoneNumberMess;
    if(form1.phoneNumber && form1.phoneNumber.trim()){
      if(form1.phoneNumber.trim().length == 0){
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

    if(form1.phoneNumber && form1.phoneNumber.trim()){
      if(!(form1.pays && form1.pays.indicatif && form1.pays.indicatif.trim())){
        phoneNumberErr = true;
        phoneNumberMess = "Veuillez bien renseigner l'indicatif de votre téléphone!"; 
      }
    }
    setForm1Error((f) => {let obj = {...f, phoneNumberError: phoneNumberErr}; return obj;});
    setForm1ErrorMessage((f) => {let obj = {...f, phoneNumberErrorMessage: phoneNumberMess}; return obj;});


    
    if(form1.phoneNumber && form1.phoneNumber.trim() && form1.pays && form1.pays.indicatif && form1.pays.indicatif.trim()){
      let phone = form1.phoneNumber.replace(/\s/g,"");
      let regex = new RegExp("[0-9]{" + form1.pays.tel + "}");
      if((phone.length != form1.pays.tel) || (!phone.match(regex))){
        phoneNumberErr = true;
        phoneNumberMess = "Veuillez renseigner un bon numéro!"
        setForm1Error((f) => {let obj = {...f, phoneNumberError: phoneNumberErr}; return obj;});
        setForm1ErrorMessage((f) => {let obj = {...f, phoneNumberErrorMessage: phoneNumberMess}; return obj;});
      }
    }



    if(!(nomErr || prenomErr || secteurActiviteErr || paysErr || phoneNumberErr || regionAtelierErr || adresseAtelierErr)){
      return true;
    }else{
      return false;
    }
  }   


  const requestAddPotentialAtelier = () => {
    fetch(API_SERVER + '/api/public/add-potential-client', {
      method: "POST",
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        prenom: form1.prenom && form1.prenom.trim(),
        nom: form1.nom && form1.nom.trim(),
        secteur_activite: form1.secteurActivite && form1.secteurActivite.trim(),
        autre_activite: form1.autreActivite && form1.autreActivite.trim(),
        telephone: form1.phoneNumber && form1.phoneNumber.trim(),
        indicatif: form1.pays.indicatif,
        pays: form1.pays.nom,
        region: form1.regionAtelier && form1.regionAtelier.trim(),
        adresse: form1.adresseAtelier && form1.adresseAtelier.trim(),
    
      })
    })
    .then((response) => {
      if (response.status == 200){
        Alert.alert('Success', "Vos infos transmises à ZoneDesPros avec succés! Veuillez patienter jusqu'à ce qu'on vous contacte", [
          {text: 'Ok', onPress: () => {}},
        ]);
        setIsLoading2(false);
        setToLoad('');
        setIsAtelierModalVisible(false);
        setForm1({
          prenom: "",
          nom: "",
          secteurActivite: "",
          phoneNumber: "",
          adresseAtelier: "",
          regionAtelier: ""
        });
        setForm1Error({
          prenomError: false,
          nomError: false,
          secteurActivite: false,
          phoneNumberError: false,
          adresseAtelierError: false,
          regionAtelierError: false
        });
        setForm1ErrorMessage({
          prenomErrorMessage: "",
          nomErrorMessage: "",
          secteurActiviteErrorMessage: "",
          phoneNumberErrorMessage: "",
          adresseAtelierErrorMessage: "",
          regionAtelierErrorMessage: ""
        });
      }else{
        Alert.alert('Echec', 'Oups, requête non traitée!', [
          {text: 'Ok', onPress: () => {}},
        ]);
        setIsLoading2(false);
        setToLoad('');
      }
    })
    .catch((err) => {
      Alert.alert('Echec', 'Oups, requête non traitée!', [
        {text: 'Ok', onPress: () => {}},
      ]);
      setIsLoading2(false);
      setToLoad('');
      console.log(err);
    })
  }



  const handleAddPotentialAtelier = () => {
      if(validateFormBeforeSendingIt()){
        console.log('Correct Form!');
        setIsLoading2(true);
        setToLoad(<Loading callback={() => requestAddPotentialAtelier()} />);
      }else{
        console.log('Wait! Incorrect Form!');
      }
  }

  
  return (
    <View>
      <View style={{backgroundColor: appMainColor, width: "100%"}}>
        <View style={{flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginHorizontal: 10}}>
          <Text style={styles.title}>ZoneDesPros</Text>
          <TouchableOpacity 
              onPress={() => {}} style={{borderBottomWidth: 1, marginTop: 5, marginLeft: 5}}>
                <Text style={styles.VAR}>{}</Text>
          </TouchableOpacity>
        </View>

        <Search onSearch={() => {
          setIsloading(true); 
          onSearch();
          //resetting tag filters
          /*if(tagFiltering.level != levels.firstLevelNiveaux){
            requestNiveaux();
          }*/
        }} search={search} setSearch={setSearch} />

      </View>
    

      {toLoad}

      {/*
      {isLoadingTag ? (
          (tag &&
          <View style={styles.subsearch}>
            <TouchableOpacity 
                            style={styles.buttonTagFilter}
                            onPress={() => {}}
            >
                <Text style={styles.textTagFilter}>{tag}</Text>
            </TouchableOpacity>
          </View>
          )
        ) :
          (tagFiltering.tags?  
              <View style={styles.subsearch}>
                {tagFiltering.tags}
              </View> : ''
          )
      }
      */}

      {isLoading ? (
        <ActivityIndicator style={{ justifyContent: "center", marginTop: 10 }} />
      ) : (
        <ScrollView style={{ marginBottom: 120}} >
       
          {data && (data.length > 0) ? (
          <List
            boutiques={data}
            navigation={navigation}
            previousPage={previousPage}
            nextPage={nextPage}
            requestPaginatedBooks={requestPaginatedBooks}
            setIsloading={setIsloading}
          /> ) : ((!isInternetReachable) ? 
              <View style={{flexDirection: "column", justifyContent: "center", alignItems: "center", alignSelf: "center", marginVertical: 30, marginHorizontal: 5}}>
                  <Image source={require("../../../../assets/wifi-off.png")} style={{width:200, height:200}} resizeMode="contain"/>
                  <Text style={{...styles.normalText, marginTop: 10, fontSize: 18}}>
                    Veuillez vérifier votre connexion internet
                  </Text>
              </View>
            
            : (unavailableService ?
              <View style={{flexDirection: "column", justifyContent: "center", alignItems: "center", alignSelf: "center", marginVertical: 30, marginHorizontal: 5}}>
                  <Image source={require("../../../../assets/unavailable-service.png")} style={{width:100, height:150}} resizeMode="contain"/>
                  <Text style={{...styles.normalText, marginTop: 10, fontSize: 18}}>
                    Le service sera disponible dans quelque temps.
                  </Text>
              </View>
            :
              <View style={{...styles.panel, marginTop : 30}}>
                  <Text style={styles.normalText}>
                    Aucune boutique n'a été trouvée pour cette recherche.
                  </Text>
              </View>
              )
            )
            } 

          <TouchableOpacity style={{...styles.btn}} onPress={() => onShare()}>
              <Text style={styles.btnText}>Envoyer l'app à Mon tailleur</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => setIsAtelierModalVisible(true)}>
            <Text style={{...styles.link, textAlign: "center"}}>
              <Text style={{color: "black"}}>Tu as un atelier ? </Text> {"\n"} Rejoins ZoneDesPros {"\n"} en cliquant ici! 
            </Text>
          </TouchableOpacity>

          <View style={{marginBottom: 150}}></View>
          
        </ScrollView>     
      )}

      {isAtelierModalVisible && 
      
      <View style={{position: "absolute", flex:1, elevation: 1000, zIndex: 1000, backgroundColor: "rgba(0,0,0,0.3)"}}>
          <Modal 
              visible={isAtelierModalVisible} 
              onRequestClose = {() => setIsAtelierModalVisible(false)}
              animationType="slide"
              transparent={true}
          >
              <View style={{...styles.centeredView, backgroundColor: "rgba(0,0,0,0.3)"}}>
                <View style={styles.containerModal}>
                <ScrollView>
                    <View style={{flexDirection: "row", justifyContent: "space-between", alignItems: "center"}}>
                        <Text style={{fontWeight: "bold", fontSize:20,}}>
                          {" Infos du propriétaire d'atelier"}
                        </Text>
                        <TouchableOpacity onPress={() => setIsAtelierModalVisible(false)}
                            style={{
                                  justifyContent: "center",
                                  alignItems: "center",
                                  padding: 10}}>
                          <Ionicons name='close-outline' color='red' size={40} />
                        </TouchableOpacity>
                    </View>

                    <Text style={{...styles.consigne, fontWeight: "bold"}}>Vous êtes propriétaire d’atelier ? Veuillez renseigner vos infos pour rejoindre ZoneDesPros.</Text>
                    
                    <View style={{width: '100%'}}>
                      <View style={{...styles.section}}>
                        <Text style={styles.sectionHeader}>Prénom</Text>
                        <TextInput style={styles.sectionField} onChangeText={updatePrenom} value={form1.prenom}/>
                        {form1Error.prenomError?(<Text style={styles.error}>{form1ErrorMessage.prenomErrorMessage}</Text>):''}
                      </View>
                      <View style={{...styles.section}}>
                        <Text style={styles.sectionHeader}>Nom</Text>
                        <TextInput style={styles.sectionField} onChangeText={updateNom} value={form1.nom}/>
                        {form1Error.nomError?(<Text style={styles.error}>{form1ErrorMessage.nomErrorMessage}</Text>):''}
                      </View>
                      <View style={{...styles.section}}>
                        <Text style={styles.sectionHeader}>Quelle est l'activité de l'atelier?</Text>
                        <Picker style={styles.sectionFieldChoice} 
                                selectedValue={form1.secteurActivite && form1.secteurActivite} 
                                onValueChange={(itemValue, itemIndex) => updateSecteurActivite(itemValue)}
                                itemStyle={{color: "black"}}
                        >
                          <Picker.Item label='---' value={''} key='0' />
                          <Picker.Item label='Couture' value={'couture'} key='1' />
                          <Picker.Item label='Fabrication de chaussures' value={'chaussure'} key='2' />
                          <Picker.Item label='Fabrication de montres' value={'montre'} key='3' />
                          <Picker.Item label='Autre' value={'autre'} key='4' />
                        </Picker>
                        {form1.secteurActivite && form1.secteurActivite == "autre" && 
                          <TextInput style={styles.sectionField} onChangeText={updateAutreActivite} value={form1.autreActivite} 
                          placeholder="renseigner ici"/>
                        }
                        {form1Error.secteurActiviteError?(<Text style={styles.error}>{form1ErrorMessage.secteurActiviteErrorMessage}</Text>):''}
                      </View>
                      <View style={styles.section}>
                          <Text style={styles.sectionHeader}>
                            Dans quel pays est basé l'atelier?
                          </Text>
                          <TouchableOpacity onPress={() => setIsPaysModalVisible(true)} style={styles.sectionField}>
                            <View style={{flexDirection: 'row', justifyContent: "space-between", alignItems: "center", marginHorizontal: 10, marginTop: 4}}>
                            <Text style={{fontSize: 18}}>
                              {form1.pays && form1.pays.nom
                                ? form1.pays.nom
                                : "Où est basé l'atelier? ?"}
                            </Text>
                            <Ionicons name="caret-down-outline" size={25} color="black" />
                            </View>
                          </TouchableOpacity>
                          {form1Error.paysError?(<Text style={styles.error}>{form1ErrorMessage.paysErrorMessage}</Text>):''}
                      </View>
                      <View style={{...styles.section}}>
                        <Text style={styles.sectionHeader}>Téléphone</Text>
                        <View style={{flexDirection: "row", justifyContent: 'space-between'}}>
                          <View
                          style={{flexDirection: "row", backgroundColor: "white", borderColor: 'black', borderWidth: 1, alignItems: 'center', paddingHorizontal: 5}}>
                              {(form1.pays && form1.pays.indicatif) ?
                                <View style={{flexDirection: "row"}}>
                                  <Image style={{width: 28, height: 20}} source={form1.pays.image}/>
                                  <Text style={{fontSize: 18}}> {form1.pays.indicatif}</Text>
                                </View>
                                : <Text style={{fontSize: 18}}>    --- </Text>
                              }
                          </View>
                          <View style={{flex: 1, marginLeft: 10}}>
                            <TextInput style={styles.sectionField} onChangeText={updatePhoneNumber} value={form1.phoneNumber}/>
                          </View>
                        </View>
                        {form1Error.phoneNumberError?(<Text style={styles.error}>{form1ErrorMessage.phoneNumberErrorMessage}</Text>):''}
                      </View>
                      <View style={{...styles.section}}>
                        <Text style={styles.sectionHeader}>Dans quelle région est l'atelier?</Text>
                        <TextInput style={styles.sectionField} onChangeText={updateRegionAtelier} value={form1.regionAtelier}/>
                        {form1Error.regionAtelierError?(<Text style={styles.error}>{form1ErrorMessage.regionAtelierErrorMessage}</Text>):''}
                      </View>
                      <View style={{...styles.section}}>
                        <Text style={styles.sectionHeader}>Adresse précise de l’atelier</Text>
                        <TextInput style={{...styles.sectionField, height: 100}} onChangeText={updateAdresseAtelier} value={form1.adresseAtelier} multiline={true} numberOfLines={3}/>
                        {form1Error.adresseAtelierError?(<Text style={styles.error}>{form1ErrorMessage.adresseAtelierErrorMessage}</Text>):''}
                      </View>
                      
                    </View>
                    
                    <TouchableOpacity
                              onPress={() => handleAddPotentialAtelier()}
                              style={{...styles.btn}}
                    >
                            <Text style={styles.btnText}>
                              Envoyer mes infos
                            </Text>
                    </TouchableOpacity>
                </ScrollView>
                  </View>
              </View>
          </Modal>
        </View>
      }


      {isPaysModalVisible && 
          
          <View style={{position: "absolute", flex: 1, elevation: 1000, zIndex: 1000, backgroundColor: "rgba(0,0,0,0.3)"}}>
              <Modal 
                  visible={isPaysModalVisible} 
                  onRequestClose = {() => {}}
                  animationType="slide"
                  transparent={true}
              >
                  <View style={{...styles.centeredView, backgroundColor: "rgba(0,0,0,0.3)"}}>
                    <View style={styles.containerModal}>
                      <ScrollView>
                        <View style={{flexDirection: "row", justifyContent: "space-between", alignItems: "center"}}>
                          <View style={{flexDirection: "row", alignItems: "center"}}>
                            <Ionicons name='flag' color={appMainColor} size={30} />
                            <Text style={{fontSize: 19, fontWeight: "bold"}}>
                              {" Choisissez votre pays d'étude :"}
                            </Text>
                          </View>
                          <TouchableOpacity onPress={() => {setIsPaysModalVisible(false)}}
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
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column'
  },
  containerP: {
    width: "25%",

    padding: 5,
    marginVertical: 5,

    alignItems: "center",
    borderRadius: 5,

    justifyContent: "center",
  },
  subsearch: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    marginVertical: 5
  },
  buttonTagFilter: {
    borderRadius: 5,
    marginHorizontal: 10,
    marginVertical: 5,
    justifyContent: "center",
    alignItems: "center"
  },
  textTagFilter: {
    fontWeight: "500",
    color: "gray",
    paddingHorizontal: 5,
    paddingVertical: 2
  },
  searchButton: {
    width: 100,
    color: "gray",
    width: "25%",

    padding: 5,
    marginVertical: 5,

    alignItems: "center",

    justifyContent: "center",
  },
  text: {
    fontWeight: "700",
    color: "gray",
  },
  title: {
    fontWeight: "500",
    fontSize: 26,
    color: "black",
    margin: 10,
    alignSelf: "center",
    marginTop: 15
  },
  link: {
    fontSize: 16,
    alignSelf: "center",
    textDecorationLine:  'underline',
    color: appMainColor,
    paddingHorizontal: 30,
    paddingVertical: 10
  },
  button: {
    alignSelf: "center",
    width: 150,
    height: 30,
    marginTop: 40,
  },
  panel: {
    backgroundColor: 'white',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'black',
    width: '95%',
    justifyContent: 'center',
    alignSelf: 'center',
    marginVertical: 10,
    paddingHorizontal: 10,
    paddingBottom: 10
  },
  normalText: {
    fontSize: 18,
    color: 'black'
  },
  VAR: {
    fontSize: 15,
    color: 'black',
    fontStyle: 'italic',
  },
  btn:{
    flexDirection: "row",
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: "center",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
    borderColor: 'black',
    borderWidth: 1,
    backgroundColor: 'black',
    marginTop: 40,
    marginBottom: 20
  },
   btnText:{
    fontSize: 18,
    color: appMainColor
  },
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  containerModal: {
    flexDirection: 'column',
    backgroundColor: 'white',
    width: '94%',
    borderRadius: 10,
    marginHorizontal: '3%',
    paddingHorizontal: '2%',
    borderWidth: 1,
  },
  consigne: {
    fontSize: 16,
    fontStyle: "italic",
    textAlign: "center",
    color: 'pink',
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
  sectionValue:{
    fontSize: 18
  },
  sectionField: {
    width: '100%',
    height: 40,
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: 'black',
    fontSize: 18,
    color: 'black',
    paddingHorizontal: 10
  },
  sectionFieldChoice: {
    width: '100%',
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: 'black',
    fontSize: 18,
    color: 'black',
    paddingHorizontal: 10,
    marginTop: 10
  },
  error: {
    marginTop: 5,
    color: "red",
  }
});

export default SearchScreen;
