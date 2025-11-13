import { Ionicons } from '@expo/vector-icons';
import NetInfo from "@react-native-community/netinfo";
import * as Speech from 'expo-speech';
import { useContext, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert, Image,
  Modal,
  ScrollView, Share,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';
import { API_SERVER, appMainColor, globalImages, green, lightAppMainColor, textSpeeches } from '../../../assets/constants';
import List2 from "../../../components/list/List2";
import List3 from "../../../components/list/List3";
import Diapo from "../../../components/other/Diapo";
import ProsContactsSelection from "../../../components/other/ProsContactsSelection";
import { chooseRandomlyFromTextList } from '../../../custom-functions/algos';
import { AuthContext } from "../_layout";
import { router } from 'expo-router';

const MyPros = ({}) => {
  const {selectedPros, setSelectedPros, updateSelectedPros, contacts, setContacts, updateContacts,
    hasTriedToLoadContacts, setHasTriedToLoadContacts, updateHasTriedToLoadContacts, 
    userData, setUserData, preferredBoutiques, setPreferredBoutiques, appData, setAppData,
    hasTriedToLoadPros, setHasTriedToLoadPros, updateHasTriedToLoadPros,
    hasFilteredPros, setHasFilteredPros, updateHasFilteredPros,
    hasSearchedProsOnZDP, setHasSearchedProsOnZDP, updateHasSearchedProsOnZDP,
    isProsContactsSelectionModalVisible, setIsProsContactsSelectionModalVisible, updateProsContactsSelectionModalVisible,
    isLoadingMyProScreen, setIsLoadingMyProScreen,
    hasRedirectedToMap, setHasRedirectedToMap, updateHasRedirectedToMap,
    speechEventsOccurred, setSpeechEventsOccurred, updateSpeechEventsOccurred
  } = useContext(AuthContext);

  const [myProContacts, setMyProContacts] = useState([]);
  const [adjustedContacts, setAdjustedContacts] = useState([]);
  const [notFoundProsContactsOnZDP, setNotFoundProsContactsOnZDP] = useState([]);
  
  const [data, setData] = useState({});
  const [page, setPage] = useState(0);
  const [size, setsize] = useState(50);
  const [activePays, setActivePays] = useState(userData && userData.pays);

  const [isInternetReachable, setIsInternetReachable] = useState(true);
  const [unavailableService, setUnavailableService] = useState(false);
  const [toLoad, setToLoad] = useState("");
  const [isLoadingTag, setIsLoadingTag] = useState(true);

  const [isLoading2, setIsLoading2] = useState(false);

  const [isAtelierModalVisible, setIsAtelierModalVisible] = useState(false);
  const [isPaysModalVisible, setIsPaysModalVisible] = useState(false);
  const [paysToRender, setPaysToRender] = useState([]);


  const [isLightOn, setIsLightOn] = useState(false);

  useEffect(() => {
        const intervalId = setInterval(() => {
          setIsLightOn(prevState => !prevState);
        }, 2000); // 2000ms = 2 seconds
    
        // Clean up the interval on component unmount
        return () => clearInterval(intervalId);
      
       }, []
  );


  useEffect(() => {
    // Check if selectedPros and contacts are not empty and the function hasn't run yet
    if (
      contacts &&
      contacts.length > 0 &&
      selectedPros && 
      selectedPros.length > 0 &&
      !hasSearchedProsOnZDP
    ) {
      treatMyProContacts();
      setHasSearchedProsOnZDP(true); // Set to true after running the function
    }

  }, [selectedPros, contacts, hasSearchedProsOnZDP]);


  useEffect(() => {
      if(data?.boutiques?.content?.length > 0 ){
        if (speechEventsOccurred && speechEventsOccurred.my_pros_boutiques_liste_pros == false) {
            let text = chooseRandomlyFromTextList(textSpeeches["myProsBoutiques"]["listePros"]).trim();
            console.log(text);
            if (text) {
              Speech.speak(text, {"language": "fr-FR", rate: 1, pitch: 1, volume: 2
                , "onDone" : () => {
                setSpeechEventsOccurred((s) => {
                  console.log("Doooooooooooonnnnnnnnnnnnnnneeeeeeeeeeeee!!");
                  return {...s, my_pros_boutiques_liste_pros : true}; 
                });
              }

              });
            }
        }
      }
  }, [data]);


  useEffect(() => {
      if((hasTriedToLoadContacts && ((selectedPros && selectedPros.length == 0) && (hasTriedToLoadPros)) && (!hasRedirectedToMap))
          || 
        (hasTriedToLoadContacts && hasTriedToLoadPros && hasFilteredPros && 
          hasSearchedProsOnZDP && (data && data.boutiques && data.boutiques.content && (data.boutiques.content.length == 0)) && (!hasRedirectedToMap)))
      {
          console.log("redirectiooooooooooonnnnnnnnnnnnnnnnnn to map");
          setHasRedirectedToMap(true);
          router.navigate("/(tabs)/all_boutiques/map_show");
      }
  }, [hasSearchedProsOnZDP, data, hasRedirectedToMap, contacts, selectedPros, hasTriedToLoadContacts, hasTriedToLoadPros, hasFilteredPros]);


  useEffect(() => {
    // Check if selectedPros and contacts are not empty and the function hasn't run yet
    if (isProsContactsSelectionModalVisible)
    {
      let text = chooseRandomlyFromTextList(textSpeeches["myProsBoutiques"]["selectionPros"]).trim();
      console.log(text);
      if (text) {
        Speech.speak(text, {"language": "fr-FR", rate: 1, pitch: 1, volume: 2});
      }
    }
    
  }, [isProsContactsSelectionModalVisible]);


  const getMostPresentIndicatorOnPhoneNumbers = (indicators) => {
    let occurrences = [];
    for(let i=0; i<indicators.length; i++) {
      let counter = 0;
      if(indicators[i]) {
        for(let j=0; j<indicators.length; j++) {
          if(indicators[i] == indicators[j]) {
            counter = counter + 1;
          }
        }
        occurrences.push(counter);
      } else {
        occurrences.push(0);
      }
    }
    let maxOccurrencesIndex = 0;
    for (let i=1; i<occurrences; i++) {
      if (occurrences[i] > occurrences[maxOccurrencesIndex]) {
        maxOccurrencesIndex = i;
      }
    }
    return indicators[maxOccurrencesIndex];
  }

  const adjustPhoneNumbersIndicatorWhenNecessary = (fullPhoneNumbers) => {
      let numbersWithIndicator = fullPhoneNumbers.filter((f) => f && f.includes("+"));
      let numbersWithoutIndicator = fullPhoneNumbers.filter((f) => f && (!f.includes("+")));
      
      let sizeNumbersWithIndicator = numbersWithIndicator.map((n) => (n && n.length));
      let sizeNumbersWithoutIndicator = numbersWithoutIndicator.map((n) => (n && n.Length));

      let nbOccurrences1 = [];
      for (let i = 0; i < sizeNumbersWithIndicator.length; i++) {
        let counter = 0;
        let n = sizeNumbersWithIndicator[i];
        for (let j = 0; j < sizeNumbersWithIndicator.length; j++) {
          if (n == sizeNumbersWithIndicator[j]) {
            counter = counter + 1;
          }
        }
        nbOccurrences1.push(counter);
      }
      let maxNbOccurrences1 = nbOccurrences1[0];
      for (let i = 1; i < nbOccurrences1.length; i++)
      {
        if(maxNbOccurrences1 < nbOccurrences1[i])
        {
          maxNbOccurrences1 = nbOccurrences1[i];
        }
      }
      let representant1 = "";
      for (let i = 0; i < nbOccurrences1.length; i++)
      {
        if (nbOccurrences1[i] == maxNbOccurrences1)
        {
          representant1 = numbersWithIndicator[i];
          break;
        }
      }

      let nbOccurrences2 = [];
      for (let i = 0; i < sizeNumbersWithoutIndicator.length; i++) {
        let counter = 0;
        let n = sizeNumbersWithoutIndicator[i];
        for (let j = 0; j < sizeNumbersWithoutIndicator.length; j++) {
          if (n == sizeNumbersWithoutIndicator[j]) {
            counter = counter + 1;
          }
        }
        nbOccurrences2.push(counter);
      }
      let maxNbOccurrences2 = nbOccurrences2[0];
      for (let i = 1; i < nbOccurrences2.length; i++)
      {
        if(maxNbOccurrences2 < nbOccurrences2[i])
        {
          maxNbOccurrences2 = nbOccurrences2[i];
        }
      }
      let representant2 = "";
      for (let i = 0; i < nbOccurrences2.length; i++)
      {
        if (nbOccurrences2[i] == maxNbOccurrences2)
        {
          representant2 = numbersWithoutIndicator[i];
          break;
        }
      }

      let potentialIndicator = "";
      if (representant1.length > representant2.length)
      {
        potentialIndicator = representant1.substring(0, (representant1.length - representant2.length));
      }

      /*console.log("ççççççççççççççççççççççç");
      console.log(numbersWithIndicator);
      console.log(numbersWithoutIndicator.map((n) => potentialIndicator + n));*/

      return numbersWithIndicator.concat(numbersWithoutIndicator.map((n) => potentialIndicator + n));
  }

  const treatMyProContacts = () => {
        setContacts((cont) => {

            setMyProContacts((m) => {
                  let filtered = cont && cont.filter((c) => c && c.id && selectedPros && selectedPros.includes(c.id));

                  console.log(filtered.map((f) => f && f.phoneNumbers[0]?.number));

                  console.log("éééééééééééééééééééééééééééééééè_ ");

                  filtered = filtered.map((f) => f && f.phoneNumbers[0]?.number 
                    && {...f, fullPhoneNumber: f.phoneNumbers[0]?.number.replace(/\s/g, "")}
                  );

                  let fullPhoneNumbers = filtered.map((f) => f && f.fullPhoneNumber);
                  console.log(fullPhoneNumbers);

                  console.log("|||||||||||||||||||||||||||||||");
                  let allNumbers = adjustPhoneNumbersIndicatorWhenNecessary(fullPhoneNumbers);
                  console.log(allNumbers);


                  //requêter boutiques
                  searchRegistredProsOnZDP(allNumbers, filtered);

                  setAdjustedContacts(allNumbers);
             
                  return [...filtered];
            });

            return [...cont];
        });

        setHasFilteredPros(true);

    };



  const onShare = async () => {
        let message = "";
    
        message += "Télécharges l'app ZoneDesPros. \n\nL'application des Couturiers Pros et Cordonniers Pros. \nApp bou Tailleurs you makk yi ak Oudés you makk yi.\n\n";
        if (appData && appData.GOOGLE_PLAY_STORE_LINK && appData.GOOGLE_PLAY_STORE_LINK.trim()) { 
          message += "=> Play Store: "+ appData.GOOGLE_PLAY_STORE_LINK.trim() + "\n\n";
        }else{
          message += "=> Disponible sur Play Store!\n\n";
        }
    
        if (appData && appData.APPLE_STORE_LINK && appData.APPLE_STORE_LINK.trim()) {
          message += "=> App Store: "+ appData.APPLE_STORE_LINK.trim() + "\n\n";
        }else{
          message += "=> Disponible sur App Store!\n\n";
        }
    
        message += "=> Site web : https://www.zonedespros.com \n\n";
    
        try {
          const result = await Share.share({
            message: message,
          });
    
        } catch (error) {
          Alert.alert(error.message);
        }
    }



  const searchRegistredProsOnZDP = (numbers, filteredProsContacts) => {
    //https://www.zonedespros.com/api/public/boutiques/list-number?listPhoneNumber=7756664999, 782454433
    console.log("EEEEENNNNNNNNNNTTTTTTTTTTEEEEEEEEEEERRRRRRRRRRRRRR");
    tagSearch({endpoint:"/api/public/boutiques/list-number", listPhoneNumber: numbers, page: page, size: size, filteredProsContacts: filteredProsContacts});
  }


  const tagSearch = async ({endpoint="", listPhoneNumber = [], page = -1, size = 7, filteredProsContacts = []}) => {
    //console.log(API_SERVER + endpoint);
    //console.log(listPhoneNumber);
    fetch(API_SERVER + endpoint /* + "&pays=" + activePays.id*/, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
          isActivated: true,
          listPhoneNumber: listPhoneNumber,
          size: size,
          page: page
       }),
    })
      .then((res) => res.json())
      .then((resJson) => {
        console.log(resJson); 
        setData(resJson);
        setUnavailableService(false);

        if (resJson && resJson.contacts && (resJson.contacts.length > 0)) {
          //console.log("aeorpzeorrrrrrrrrrrrrrroooooooooooooo");
          //console.log(resJson.contacts);
          setNotFoundProsContactsOnZDP(
            filteredProsContacts.filter((contact) =>
              contact && contact.fullPhoneNumber && resJson.contacts.includes(contact.fullPhoneNumber)
            )
          );
        } 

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
      .finally(() => {setIsLoadingMyProScreen(false); setToLoad("");});
  };



  if((contacts && (contacts.length>0) && (!(selectedPros && selectedPros.length>0))) || (!(contacts && contacts.length>0))) {
    return(
      <View style={styles.container}>
        <View style={{backgroundColor: appMainColor, width: "100%"}}>
          <View style={{flexDirection: "row", alignItems: "center", justifyContent: "space-around", paddingVertical: 10}}>
            <Image source={require('../../../assets/images/wish_checklist.png')} style={{height: 70, width: 70}} resizeMode="cover" />
            <Text style={{...styles.title, fontFamily: "OpenSansBold", fontSize: 25}}>Mes Contacts Pros</Text>
          </View>

        </View>
        <ScrollView style={{flex: 1}}>
          <View style={{flexDirection: "column", alignItems: "center", justifyContent: "center", marginVertical: 20}}>

              <Diapo
                    adjustmentIndex={0}
                    celebrity={null}
                    beforeCelebrityShow={[]}
                    afterCelebrityShow={[{
                          imageSource: (globalImages?.find((im) => im.id == "couture-1")?.image),
                          text: "Découvres les modèles pour homme de vos tailleurs préférés",
                          imageStyle: {width: 240, height: 240},
                          imageResizeMode: "contain"
                      }, {
                          imageSource: (globalImages?.find((im) => im.id == "couture-2")?.image),
                          text: "Découvres les modèles pour femme de vos tailleurs préférés",
                          imageStyle: {width: 240, height: 240},
                          imageResizeMode: "contain"
                      },{
                          imageSource: (globalImages?.find((im) => im.id == "chaussure-1")?.image),
                          text: "Découvres les chaussures pour homme de vos coordonniers préférés",
                          imageStyle: {width: 240, height: 240},
                          imageResizeMode: "contain"
                      }, {
                          imageSource: (globalImages?.find((im) => im.id == "chaussure-2")?.image),
                          text: "Découvres les chaussures pour femme de vos coordonniers préférés",
                          imageStyle: {width: 240, height: 240},
                          imageResizeMode: "contain"
                      }, {
                          imageSource: (globalImages?.find((im) => im.id == "montre-1")?.image),
                          text: "Découvres les montres de vos horlogiers préférés",
                          imageStyle: {width: 240, height: 240},
                          imageResizeMode: "contain"
                      }]}
              />

              <Text style={{...styles.normalText, textAlign: "center", paddingHorizontal: 20, fontFamily: "OpenSansRegular", fontSize: 18}}>
                  Sélectionnes tes contacts ayant des ateliers ou boutiques (tes contacts Pros) pour découvrir les produits qu'ils exposent dans leurs boutiques. {"\n\n"}<Text style={{fontSize: 15, color: "gray"}}>Vos contacts ne sont pas stockés dans nos serveurs.</Text>
              </Text>

              <TouchableOpacity style={{...styles.btn, backgroundColor: (isLightOn ? appMainColor : "black")}}
                  onPress = {() => {setIsProsContactsSelectionModalVisible(true)}}>
                  <Text style={{...styles.btnText, fontFamily: "OpenSansRegular", fontSize: 18
                    , color: (isLightOn ? "black" : appMainColor)}}>
                      Sélectionner mes pros
                  </Text>
              </TouchableOpacity>

          </View>
        </ScrollView>


        {isProsContactsSelectionModalVisible &&
                    <View style={{position: "absolute", flex:1, elevation: 2000, zIndex: 2000, backgroundColor: "white"}}>
                      <Modal 
                          visible={isProsContactsSelectionModalVisible} 
                          onRequestClose = {() => {
                            setIsProsContactsSelectionModalVisible(false); 
                            setHasSearchedProsOnZDP(false);
                          }}
                          animationType="slide"
                          transparent={true}
                      >
                          <View style={{...styles.centeredView, backgroundColor: "white"}}>
            
                              <ProsContactsSelection/> 
                                
                          </View>
                      </Modal>
                    </View>

        }

      </View>
    );
  }

  

  
  return (
      <View style={styles.container}>
        <View style={{backgroundColor: appMainColor, width: "100%"}}>
          <View style={{flexDirection: "row", alignItems: "center", justifyContent: "flex-start", paddingVertical: 10}}>
            <Image source={require('../../../assets/images/wish_checklist.png')} style={{height: 70, width: 70, marginLeft: 20}} resizeMode="cover" />
            <Text style={{...styles.title, fontFamily: "OpenSansBold", fontSize: 25}}>Mes Contacts Pros</Text>
          </View>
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

        {isLoadingMyProScreen ? (
          <View style={{flex: 1, justifyContent: "center", alignItems: "center"}}>
              <ActivityIndicator size={30} color={appMainColor}/>
              <Text style={{color: "black", fontFamily: "OpenSansRegular", fontSize: 18}}>Chargement Boutiques ...</Text>
          </View>
        ) : (
          <ScrollView style={{flex: 1}}>
        
            {data?.boutiques?.content?.length > 0 ? (
                <View style={{flex: 1}}>

                  <List2
                    boutiques={data?.boutiques}
                    size={size}
                    page={page}
                    setPage={setPage}
                    endPoint={"/api/public/boutiques/list-number"}
                    listPhoneNumber={adjustedContacts}
                    requestPaginatedBoutiques={tagSearch}
                    setIsLoadingMyProScreen={setIsLoadingMyProScreen}
                  /> 

                  <TouchableOpacity style={{...styles.btn, backgroundColor: (isLightOn ? appMainColor : "black")}}
                        onPress = {() => {
                            let text = chooseRandomlyFromTextList(textSpeeches["myProsBoutiques"]["partage"]).trim();
                            console.log(text);
                            if (text) {
                              Speech.speak(text, {"language": "fr-FR", rate: 1, pitch: 1, volume: 2});
                            }

                            onShare();
                        }}>
                        <Text style={{...styles.btnText, color: (isLightOn ? "black" : appMainColor)
                          , fontFamily: "OpenSansRegular", fontSize: 18
                        }}>
                            Envoyer l'app à d'autres pros
                        </Text>
                  </TouchableOpacity>

                  <TouchableOpacity style={{...styles.btn, marginTop: 10, backgroundColor: green}}
                        onPress = {() => setIsProsContactsSelectionModalVisible(true)}>
                        <Ionicons name='add-circle-outline' color={"black"} size={30} />
                        <Text style={{...styles.btnText, color: "black"
                          , fontFamily: "OpenSansMedium", fontSize: 18}}>
                            {" "}Sélectionner mes Contacts Pros
                        </Text>
                  </TouchableOpacity>

                  {notFoundProsContactsOnZDP && (notFoundProsContactsOnZDP.length > 0) &&
                        <View style={{ flexDirection : "column", marginHorizontal: 10, marginVertical : 20
                          , backgroundColor: appMainColor, borderColor: appMainColor, borderWidth: 1
                          }}>
                          <View style={{ justifyContent: "center", alignItems: "center", marginVertical: 10 }}>
                            <Text style={{...styles.normalText, fontFamily: "OpenSansRegularItalic", fontSize: 18
                              , textAlign: "center"}}>
                              Pour découvrir l'univers magique des modéles et produits de vos Contacts Pros ci-dessous, <Text style={{fontFamily: "OpenSansBoldItalic", fontSize: 18}}>invites-les à rejoindre ZoneDesPros</Text>. 
                            </Text>
                          </View>
                          
                          <List3
                            contacts={notFoundProsContactsOnZDP}
                          />
                        </View>
                    }

                </View>
                ) : ((!isInternetReachable) ? 
                <View style={{flexDirection: "column", justifyContent: "center", alignItems: "center", alignSelf: "center", marginVertical: 30, marginHorizontal: 5}}>
                    <Image source={require("../../../assets/wifi-off.png")} style={{width:200, height:200}} resizeMode="contain"/>
                    <Text style={{...styles.normalText, marginTop: 10, fontSize: 18, textAlign: "center"
                      , fontFamily: "OpenSansRegular", fontSize: 18
                    }}>
                      Veuillez vérifier votre connexion internet
                    </Text>
                </View>
              
              : (unavailableService ?
                <View style={{flexDirection: "column", justifyContent: "center", alignItems: "center", alignSelf: "center", marginVertical: 30, marginHorizontal: 5}}>
                    <Image source={require("../../../assets/unavailable-service.png")} style={{width:100, height:150}} resizeMode="contain"/>
                    <Text style={{...styles.normalText, marginTop: 10, fontSize: 18, textAlign: "center"
                      , fontFamily: "OpenSansRegular", fontSize: 18}}>
                      Le service sera disponible dans quelque temps.
                    </Text>
                </View>
              :
                <View style={{flexDirection: "column", marginVertical: 20}}>
                    <Diapo
                          adjustmentIndex={2}
                          celebrity={null}
                          beforeCelebrityShow={[]}
                          afterCelebrityShow={[{
                                imageSource: (globalImages?.find((im) => im.id == "couture-1")?.image),
                                text: "Découvres les modèles pour homme de vos tailleurs préférés",
                                imageStyle: {width: 240, height: 240},
                                imageResizeMode: "contain"
                            }, {
                                imageSource: (globalImages?.find((im) => im.id == "couture-2")?.image),
                                text: "Découvres les modèles pour femme de vos tailleurs préférés",
                                imageStyle: {width: 240, height: 240},
                                imageResizeMode: "contain"
                            },{
                                imageSource: (globalImages?.find((im) => im.id == "chaussure-1")?.image),
                                text: "Découvres les chaussures pour homme de vos coordonniers préférés",
                                imageStyle: {width: 240, height: 240},
                                imageResizeMode: "contain"
                            }, {
                                imageSource: (globalImages?.find((im) => im.id == "chaussure-2")?.image),
                                text: "Découvres les chaussures pour femme de vos coordonniers préférés",
                                imageStyle: {width: 240, height: 240},
                                imageResizeMode: "contain"
                            }, {
                                imageSource: (globalImages?.find((im) => im.id == "montre-1")?.image),
                                text: "Découvres les montres de vos horlogiers préférés",
                                imageStyle: {width: 240, height: 240},
                                imageResizeMode: "contain"
                            }]}
                    />

                    <Text style={{...styles.normalText, textAlign: "center", fontStyle: 'italic', color: "green"
                      , fontFamily: "OpenSansRegularItalic", fontSize: 18
                    }}>
                      ({selectedPros?.length} contacts Pros sélectionnés)
                    </Text>

                    <Text style={{...styles.normalText, textAlign: "center", paddingHorizontal: 10
                      , fontFamily: "OpenSansRegular", fontSize: 18
                    }}>
                      Aucun de vos contacts sélectionnés comme des pros ayant des ateliers ou boutiques, n'a encore rejoins ZoneDesPros. {"\n\n"} <Text style={{fontWeight: "bold", fontFamily: "OpenSansBold", fontSize: 18}}>Invites-les à rejoindre l'App ZoneDesPros.</Text>
                    </Text>


                    <TouchableOpacity style={{...styles.btn, backgroundColor: (isLightOn ? appMainColor : "black")}}
                        onPress = {() => onShare()}>
                        <Text style={{...styles.btnText, color: (isLightOn ? "black" : appMainColor)
                          , fontFamily: "OpenSansRegular", fontSize: 18
                        }}>
                            Envoyer l'app à mes pros
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={{...styles.btn, marginTop: 10, backgroundColor: green}}
                        onPress = {() => setIsProsContactsSelectionModalVisible(true)}>
                        <Ionicons name='add-circle-outline' color={"black"} size={30} />
                        <Text style={{...styles.btnText, color: "black"
                          , fontFamily: "OpenSansMedium", fontSize: 18
                        }}>
                            {" "}Sélectionner mes Contacts Pros
                        </Text>
                    </TouchableOpacity>

                    {myProContacts && (myProContacts.length > 0) &&
                          <View style={{ flexDirection : "column", marginHorizontal: 10, marginVertical : 20
                          , backgroundColor: appMainColor, borderColor: appMainColor, borderWidth: 1
                          }}>
                            <View style={{ justifyContent: "center", alignItems: "center", marginVertical: 10 }}>
                              <Text style={{...styles.normalText, textAlign: "center"
                                , fontFamily: "OpenSansRegularItalic", fontSize: 18
                              }}>
                                Pour découvrir l'univers magique des modéles et produits de vos Contacts Pros ci-dessous, <Text style={{fontFamily: "OpenSansBoldItalic", fontSize: 18}}>invites-les à rejoindre ZoneDesPros</Text>. 
                              </Text>
                            </View>
                            
                            <List3
                              contacts={myProContacts}
                            />
                        </View>
                    }
                </View>
                )
              )
              } 


              {isProsContactsSelectionModalVisible &&
                      <View style={{position: "absolute", flex:1, elevation: 2000, zIndex: 2000, backgroundColor: lightAppMainColor}}>
                        <SafeAreaView>
                          <Modal 
                              visible={isProsContactsSelectionModalVisible} 
                              onRequestClose = {() => {
                                setIsProsContactsSelectionModalVisible(false); 
                                setHasSearchedProsOnZDP(false);
                              }}
                              animationType="slide"
                              transparent={true}
                          >
                              <View style={{...styles.centeredView, backgroundColor: "white"}}>
                
                                  <ProsContactsSelection />
                                    
                              </View>
                          </Modal>
                        </SafeAreaView>
                      </View>

              }

            <View style={{marginBottom: 100}}></View>
            
          </ScrollView>     
        )}
      </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white"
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
    color: "gray",
  },
  title: {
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
    marginTop: 20,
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
    width: "100%"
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

export default MyPros;
