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
import { API_SERVER, appMainColor, gray, successStatus, pays } from "../../../../assets/constants";
import List from "../../../components/list/List";
import Search from "../../../components/search/Search";
import { AuthContext } from "../../../navigation/index";
import Caller from "../../../components/loading/caller";
import Loading from "../../../components/loading/loading";

const MyProScreen = ({ route, navigation }) => {
  const {selectedPros, setSelectedPros, updateSelectedPros, contacts, setContacts, updateContacts, 
    userData, setUserData, preferredBoutiques, setPreferredBoutiques, appData, setAppData} = useContext(AuthContext);
  const {searchText} = route.params;
  
  const [data, setData] = useState({});
  const [page, setPage] = useState(0);
  const [size, setsize] = useState(7);
  const [search, setSearch] = useState((searchText && searchText.trim()) || "");
  const [activePays, setActivePays] = useState(userData && userData.pays);

  const [isInternetReachable, setIsInternetReachable] = useState(true);
  const [unavailableService, setUnavailableService] = useState(false);
  const [isLoading, setIsloading] = useState(false);
  const [toLoad, setToLoad] = useState("");
  const [isLoadingTag, setIsLoadingTag] = useState(false);

  const [isLoading2, setIsLoading2] = useState(false);

  const [isAtelierModalVisible, setIsAtelierModalVisible] = useState(false);
  const [isPaysModalVisible, setIsPaysModalVisible] = useState(false);
  const [paysToRender, setPaysToRender] = useState([]);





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

    message += "Télécharges l'app ZoneDesPros. \n\nL'application des Couturiers Pros et Cordonniers Pros. \nApp bou Tailleurs you makk yi ak Oudés you makk yi.\n\n";
    if (appData && appData.APP_VERSION_IN_STORE 
      && appData.APP_VERSION_IN_STORE.GOOGLE_PLAY_STORE_LINK && appData.APP_VERSION_IN_STORE.GOOGLE_PLAY_STORE_LINK.trim()) { 
      message += "=> Play Store: "+ appData.APP_VERSION_IN_STORE.GOOGLE_PLAY_STORE_LINK.trim() + "\n\n";
    }else{
      message += "=> Disponible sur Play Store!\n\n";
    }

    if (appData && appData.APP_VERSION_IN_STORE 
      && appData.APP_VERSION_IN_STORE.APPLE_STORE_LINK && appData.APP_VERSION_IN_STORE.APPLE_STORE_LINK.trim()) {
      message += "=> App Store: "+ appData.APP_VERSION_IN_STORE.APPLE_STORE_LINK.trim() + "\n\n";
    }else{
      message += "=> Disponible sur App Store!\n\n";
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
      onSearch({page: page, size: size});
    }

  }


  const onSearch = async ({page = -1, size = 7}) => {
    var myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");
    
    //https://www.zonedespros.com/api/public/boutiques/search?textSearch=&page=0&size=7
    fetch(API_SERVER + "/api/public/boutiques/search?textSearch=" + search + "&actif=True" + '&page=' + page + '&size=' + size /*+ "&pays=" + activePays.indicatif*/, {
      headers: myHeaders,
    })
      .then((res) => res.json())
      .then((resJson) => {
        console.log(resJson); 
        setData(resJson);
        setUnavailableService(false);

      })
      .catch((error) => {
        console.log(error); setData({});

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
        setSearch("");
        setUnavailableService(false);
        
      })
      .catch((error) => {
        console.log(error); setData({});
        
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


  
  return (
    <View>
      <View style={{backgroundColor: appMainColor, width: "100%"}}>
        <View style={{flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginHorizontal: 10}}>
          <Text style={styles.title}>Découvrir</Text>
          <TouchableOpacity 
              onPress={() => {}} style={{borderBottomWidth: 1, marginTop: 5, marginLeft: 5}}>
                <Text style={styles.VAR}>{}</Text>
          </TouchableOpacity>
        </View>

        <Search onSearch={() => {
          setIsloading(true); 
          onSearch({page: page, size: size});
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
            size={size}
            page={page}
            setPage={setPage}
            requestPaginatedBoutiques={onSearch}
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
                    <View style={{flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 10}}>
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
                                : "Où est basé l'atelier ?"}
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

export default MyProScreen;
