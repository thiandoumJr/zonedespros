import {
  DefaultTheme
} from "@react-navigation/native";
import 'react-native-gesture-handler'; //Must Be at the top of imports

import { createContext, useEffect, useState } from 'react';
import { Alert, Image, Modal, Platform, StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';

import { API_SERVER, APP_VERSION_IN_STORE, appMainColor, textForNotifications } from '../../assets/constants';
import { chooseRandomlyFromTextList } from '../../custom-functions/algos';
import { initDb, loadContacts, loadSelectedProsFromDb } from '../../custom-functions/DatabaseInteraction';
import { getUserData } from "../../custom-functions/UserData";


import * as Contacts from 'expo-contacts';

import * as Notifications from 'expo-notifications';


export const AuthContext = createContext({});


const MyTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    //primary: 'rgb(255, 45, 85)',
    background:'white'
  },
};


// First, set the handler that will cause the notification
// to show the alert
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: true,
    shouldSetBadge: true,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});



export default function TabLayout() {

  const [appData, setAppData] = useState(null);
  const [userData, setUserData] = useState({user: null, token: null});
  
  const updateUserData = (newState) => {
    setUserData(newState);
  };


  const [isUpdateAppModalVisible, setIsUpdateAppModalVisible] = useState(false);

  const [isAskingAutorisationModalVisible, setIsAskingAutorisationModalVisible] = useState(false);

  const [preferredBoutiques, setPreferredBoutiques] = useState([]);

  const [isWhereToGoDetermined, setIsWhereToGoDetermined ] = useState(false);
  const [isLoading2, setIsLoading2] = useState(false);
  const [toLoad, setToLoad] = useState();

  const [isLoadingMyProScreen, setIsLoadingMyProScreen] = useState(true);

  const [selectedPros, setSelectedPros] = useState([]);
  const updateSelectedPros = (newState) => {
    setSelectedPros(newState);
  };

  const [contacts, setContacts] = useState([]);
  const updateContacts = (newState) => {
    setContacts(newState);
  };


  const [hasTriedToLoadContacts, setHasTriedToLoadContacts] = useState(false);
  const updateHasTriedToLoadContacts = (newState) => {
    setHasTriedToLoadContacts(newState);
  };

  const [filteredContacts, setFilteredContacts] = useState([]);
  const updateFilteredContacts = (newState) => {
    setFilteredContacts(newState);
  };


  const [hasTriedToLoadPros, setHasTriedToLoadPros] = useState(false);
  const updateHasTriedToLoadPros = (newState) => {
    setHasTriedToLoadPros(newState);
  };

  const [hasFilteredPros, setHasFilteredPros] = useState(false);
  const updateHasFilteredPros = (newState) => {
    setHasFilteredPros(newState);
  };


  const [hasSearchedProsOnZDP, setHasSearchedProsOnZDP] = useState(false);
  const updateHasSearchedProsOnZDP = (newState) => {
    setHasSearchedProsOnZDP(newState);
  };

  const [isProsContactsSelectionModalVisible, setIsProsContactsSelectionModalVisible] = useState(false);
  const updateProsContactsSelectionModalVisible = (newState) => {
    setIsProsContactsSelectionModalVisible(newState);
  };


  const [hasRedirectedToMap, setHasRedirectedToMap] = useState(false);
  const updateHasRedirectedToMap = (newState) => {
    setHasRedirectedToMap(newState);
  };

  const [speechEventsOccurred, setSpeechEventsOccurred] = useState ({
      all_boutiques_map_show: false,
      my_pros_boutiques_liste_pros: false
  });
  const updateSpeechEventsOccurred = (newState) => {
    setSpeechEventsOccurred(newState);
  };



  const requestAppData = () => {
    fetch(API_SERVER + "/api/public/app-data/", {
        headers: {
            "Content-Type": "application/json"
        }
    })
    .then((response) => {
      if(response.status == 200){
        response.json()
        .then((resJson) => {   
                      
          console.log(resJson);
          setAppData(resJson);

          //Existe-il une demande de mise à jour prioritaire?
          if (resJson &&
            (((Platform.OS == 'android') && APP_VERSION_IN_STORE && resJson.GOOGLE_PLAY_STORE && APP_VERSION_IN_STORE.GOOGLE_PLAY_STORE 
            && resJson.GOOGLE_PLAY_STORE.trim() && APP_VERSION_IN_STORE.GOOGLE_PLAY_STORE.trim() && (resJson.GOOGLE_PLAY_STORE.trim().toLowerCase() != APP_VERSION_IN_STORE.GOOGLE_PLAY_STORE.trim().toLowerCase())))){
            //Si Oui
            setIsUpdateAppModalVisible(true);
          } else if (resJson &&
            (((Platform.OS == 'ios') && APP_VERSION_IN_STORE && resJson.APPLE_STORE && APP_VERSION_IN_STORE.APPLE_STORE 
            && resJson.APPLE_STORE.trim() && APP_VERSION_IN_STORE.APPLE_STORE.trim() && (resJson.APPLE_STORE.trim().toLowerCase() != APP_VERSION_IN_STORE.APPLE_STORE.trim().toLowerCase())))){
            //Si Oui
            setIsUpdateAppModalVisible(true);
          }

        }).catch((error) => {
            console.log(error);
        })
      }
    }
    )
    .catch((err) => {
        console.log(err);
    });
  }


  const CheckContactsPermission = async () => {
    const { status } = await Contacts.getPermissionsAsync();
    
    console.log('Permission status:', status);
    // Possible values: 'granted', 'denied', 'undetermined'
    
    return status;
  };


  const loadingContactsConfiguration = () => {
          (async () => {
              
              const { status } = await Contacts.requestPermissionsAsync();
              if (status == Contacts.PermissionStatus.GRANTED) {
                  setIsAskingAutorisationModalVisible(false);
                  setHasTriedToLoadContacts(true);

                  loadContacts().then((lc) => {
                      //console.log(lc);
  
                      setContacts([...lc]);
                      setFilteredContacts([...lc]);
  
                      initDb(); // Initialize database table

                      setSelectedPros(loadSelectedProsFromDb()); // Load existing pros on startup
                      setHasTriedToLoadPros(true);
                  })
                  .catch((error) => {
                      Alert.alert('Contacts Inaccessibles', "Pour sélectionner tes Contacts Pros, vas dans paramétres ou réglages de ton téléphone pour donner les permissions d'accéder à tes contacts.\n\nVos contacts ne sont pas stockés dans nos serveurs.")
                    });
  
              } else {
                  Alert.alert('Contacts Inaccessibles', "Pour sélectionner tes Contacts Pros, vas dans paramétres ou réglages de ton téléphone pour donner les permissions d'accéder à tes contacts.\n\nVos contacts ne sont pas stockés dans nos serveurs.");
                  setIsLoadingMyProScreen(false);
                  setHasTriedToLoadContacts(true);
              }
  
              //setIsLoading2(false);
          })();
    };


    // Schedule a notification for 5 seconds from now
  async function schedulePushNotification() {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: "L'heure du shopping?",
        body: chooseRandomlyFromTextList(textForNotifications),
        data: { data: 'goes here' },
      },
      trigger: {type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL, seconds: 30, repeats: true},
    });
  }

  // Schedule a daily notification at a specific time
  async function scheduleDailyNotification() {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: "L'heure du shopping?",
        body: chooseRandomlyFromTextList(textForNotifications),
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DAILY,
        hour: 18,
        minute: 34, 
        repeats: true
      },
    });
  }

  // Schedule a weekly notification at a specific time
  async function scheduleWeeklyNotification() {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: "L'heure du shopping?",
        body: chooseRandomlyFromTextList(textForNotifications),
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.WEEKLY,
        weekday: 7, // 1 to 7, 1 equals sunday & 7 equals saturday
        hour: 11,
        minute: 0, 
        repeats: true
      },
    });
  }

  // Cancel all scheduled notifications
  async function cancelAllNotifications() {
    await Notifications.cancelAllScheduledNotificationsAsync();
  }


  async function requestNotificationPermissions() {
    // Set up Android notification channel (required for Android)
    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('default', {
        name: 'default',
        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: '#FF231F7C',
      });
    }
    // Request notification permissions (required for both iOS and Android)
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;
    
    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }
    
    if (finalStatus !== 'granted') {
      alert('Notification permissions not granted!');
      return;
    }
  }






  useEffect(() => {
    // Request notification permissions (required for local notifications)
    requestNotificationPermissions();

    cancelAllNotifications().finally(
      () => scheduleWeeklyNotification()
    );

    

  }, []);


  useEffect(() => {

    getUserData()
    .then((response) => { 
      setIsWhereToGoDetermined(true);

      CheckContactsPermission()
      .then((status) => {
        if(status == Contacts.PermissionStatus.GRANTED){
          loadingContactsConfiguration();
        }else{
          setIsAskingAutorisationModalVisible(true);
        }
      })
      .catch((error) => {
        loadingContactsConfiguration();
      })

      requestAppData();

      if(response && response.user && response.token){
        console.log("User Data Successfully retrieved from SecureStore!");
        console.log(response.user);
        console.log(response.token);
        setUserData((u) => {return {...u, user: response.user, token: response.token};});
        return {user: response.user, token: response.token}
      }else{
        console.log("Echec de récupèration des données de l'utilisateur dans SecureStore!");
        return null;
      }
    })
    .catch((error) => console.log(error));

     
    }, []);

    console.log("kjuhoiuerhhhhhhhhhhhhhhhhhhhhhheeeeeeeeeeeeeeeeeeeeehhhhhhhhhh");
    console.log(hasSearchedProsOnZDP);
    console.log("zzz");
    console.log();

  return (
    <AuthContext.Provider value={{userData, setUserData, updateUserData, selectedPros, setSelectedPros, updateSelectedPros
      , contacts, setContacts, updateContacts
      , hasTriedToLoadContacts, setHasTriedToLoadContacts, updateHasTriedToLoadContacts
      , filteredContacts, setFilteredContacts, updateFilteredContacts
      , hasTriedToLoadPros, setHasTriedToLoadPros, updateHasTriedToLoadPros
      , hasFilteredPros, setHasFilteredPros, updateHasFilteredPros
      , hasSearchedProsOnZDP, setHasSearchedProsOnZDP, updateHasSearchedProsOnZDP
      , isProsContactsSelectionModalVisible, setIsProsContactsSelectionModalVisible, updateProsContactsSelectionModalVisible
      , hasRedirectedToMap, setHasRedirectedToMap, updateHasRedirectedToMap
      , speechEventsOccurred, setSpeechEventsOccurred, updateSpeechEventsOccurred
      , isLoadingMyProScreen, setIsLoadingMyProScreen
      , preferredBoutiques, setPreferredBoutiques, appData, setAppData}}>
          <Tabs
            initialRouteName='(my_pros_boutiques)'
            screenOptions={({ route }) => {
              let obj = {
                headerShown: false,
                tabBarHideOnKeyboard: true,
                tabBarStyle: {
                  backgroundColor: appMainColor,
                  flexDirection: "row",
                  justifyContent: "space-around",
                  alignItems: "center"
                },
                tabBarActiveTintColor: "black",
                tabBarShowLabel: false,
                tabBarIcon: ({ focused, color, size }) => {
                    let iconName;
                    if (route.name == "all_boutiques") {
                      iconName = focused ? "globe" : "globe-outline";
                    } else if (route.name == "(my_pros_boutiques)") {
                      iconName = focused ? "home" : "home-outline";
                    } else if (route.name == "autres") {
                      iconName = focused ? "list" : "list-outline";
                    }
                    return (
                      <Ionicons
                        name={iconName}
                        color={color}
                        size={focused ? 32 : size}
                      />
                    );
                  },
              };
              
              return {...obj};
            }
          }>
            <Tabs.Screen
              name="all_boutiques"
            />
            <Tabs.Screen
              name="(my_pros_boutiques)"
            />
            <Tabs.Screen
              name="autres"
            />
          </Tabs>


          {isAskingAutorisationModalVisible &&
              
              <View style={{position: "absolute", flex:1, elevation: 1000, zIndex: 1000, backgroundColor: "rgba(0,0,0,0.3)"}}>
                <Modal 
                  visible={isAskingAutorisationModalVisible} 
                  onRequestClose = {() => {
                    setIsAskingAutorisationModalVisible(false);
                  }}
                  animationType="slide"
                  transparent={true}
                >
                <View style={{...styles.centeredView, backgroundColor: "rgba(0,0,0,0.3)"}}>
                  <View style={styles.container}>
      
                    <View style={{flexDirection: "row", justifyContent: "space-between", alignItems: "center"}}>
                      <View style={{flexDirection: "row", alignItems: "center"}}>
                        <Ionicons name='people-circle-outline' color={appMainColor} size={40} />
                        <Text style={{fontSize:17, fontFamily: "OpenSansBold"}}>
                          {" Sélectionnes tes Contacts Pros"}
                        </Text>
                      </View>
                      
                      <TouchableOpacity onPress={() => {
                        setIsAskingAutorisationModalVisible(false);
                      }} style={{justifyContent: "center", alignItems: "center", padding: 5}}>
                          <Ionicons name='close-outline' color='red' size={40} />
                      </TouchableOpacity>
                    </View>
                    <View style={{flexDirection: "column", justifyContent: "center", alignItems: "center"}}>
                      <Image
                        style={{ width: 100, height: 100, borderRadius: 50 }}
                        source={require("../../assets/images/shop-open.png")}
                        resizeMode="contain"
                      />
                      <Text style={{marginTop:10, fontSize:18, textAlign: "center", fontFamily: "OpenSansRegular"}}>
                          Pour te permettre de sélectionner tes Contacts Pros et visiter leurs boutiques ou ateliers, ZoneDesPros a besoin de te lister tes contacts. Donnes-lui l’autorisation.
                          {"\n\n"}<Text style={{fontSize: 15, color: "gray"}}>Vos contacts ne sont pas stockés dans nos serveurs.</Text>
                      </Text>
                    </View>
                    <View style={{flexDirection: "column", justifyContent: "center", alignItems: "center"}}>
                      <TouchableOpacity
                          onPress={() => {
                            loadingContactsConfiguration();
                          }}
                          style={{...styles.btn, backgroundColor: appMainColor}}
                      >
                        <Text style={{...styles.btnText, fontFamily: "OpenSansRegular"}}>
                          Autoriser à me lister
                        </Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                          onPress={() => {
                            setIsAskingAutorisationModalVisible(false);
                          }}
                          style={{padding: 2}}
                      >
                        <Text style={{fontSize: 16, textDecorationLine: 'underline', color: 'gray', fontFamily: "OpenSansRegular"}}>
                          Ne pas autoriser
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
                </Modal>
              </View>
          }



          {isUpdateAppModalVisible &&
              
              <View style={{position: "absolute", flex:1, elevation: 1000, zIndex: 1000, backgroundColor: "rgba(0,0,0,0.3)"}}>
                <Modal 
                  visible={isUpdateAppModalVisible} 
                  onRequestClose = {() => {
                    if(appData && appData.FORCE_UPDATE){
                      ;//no action
                    }else{
                      setIsUpdateAppModalVisible(false);
                    }
                  }}
                  animationType="slide"
                  transparent={true}
                >
                <View style={{...styles.centeredView, backgroundColor: "rgba(0,0,0,0.3)"}}>
                  <View style={styles.container}>
      
                    <View style={{flexDirection: "row", justifyContent: "space-between", alignItems: "center"}}>
                      <View style={{flexDirection: "row", alignItems: "center"}}>
                        {(Platform.OS == 'android') && <Ionicons name='logo-google-playstore' color='green' size={30} />}
                        {(Platform.OS == 'ios') && <Ionicons name='logo-apple-appstore' color='green' size={30} />}
                        <Text style={{fontSize: 17, fontFamily: "OpenSansBold"}}>
                          {" Une nouvelle mise à jour"}
                        </Text>
                      </View>
                      
                      <TouchableOpacity onPress={() => {
                        if(appData && appData.FORCE_UPDATE){
                          ;//no action
                        }else{
                          setIsUpdateAppModalVisible(false);
                        }
                        
                      }} style={{justifyContent: "center", alignItems: "center", padding: 10}}>
                          <Ionicons name='close-outline' color='red' size={40} />
                      </TouchableOpacity>
                    </View>
                  
                    <Text style={{marginTop:10, fontSize:18, fontFamily: "OpenSansRegular"}}>
                      Une nouvelle version de ZoneDesPros est disponible. Lances la mise à jour!
                    </Text>
                    <View style={{flexDirection: "row", justifyContent: "center"}}>
                      <TouchableOpacity
                          onPress={() => {
                            console.log('Good boy!');
                            setIsUpdateAppModalVisible(false);

                            if ((Platform.OS == "android") && appData && appData.GOOGLE_PLAY_STORE_LINK && appData.GOOGLE_PLAY_STORE_LINK.trim()) {
                              Linking.openURL(appData.GOOGLE_PLAY_STORE_LINK.trim());
                            } else if ((Platform.OS == "ios") && appData && appData.APPLE_STORE_LINK && appData.APPLE_STORE_LINK.trim()) {
                              Linking.openURL(appData.APPLE_STORE_LINK.trim());
                            }

                          }}
                          style={{...styles.btn, backgroundColor: appMainColor}}
                      >
                        <Text style={{...styles.btnText, fontFamily: "OpenSansRegular"}}>
                          Télécharger
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
                </Modal>
              </View>
          }
        

          {isLoading2 && toLoad}
    </AuthContext.Provider>
  );
}


const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    backgroundColor: 'white',
    width: '94%',
    borderRadius: 10,
    marginHorizontal: '3%',
    paddingHorizontal: '2%',
    paddingVertical: 10,
    borderWidth: 1,
  },
  btn:{
    height: 40,
    borderRadius: 10,
    borderColor: 'black',
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 20,
    paddingHorizontal: 5
  },
   btnText:{
    fontSize: 18,
    color: 'black'
  },
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  }
});

