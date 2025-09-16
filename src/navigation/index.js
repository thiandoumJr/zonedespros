import 'react-native-gesture-handler'; //Must Be at the top of imports
import {
  NavigationContainer, DefaultTheme
} from "@react-navigation/native";
import * as Linking from 'expo-linking';
import { DrawerItemList, createDrawerNavigator } from "@react-navigation/drawer"
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Ionicons from "@expo/vector-icons/Ionicons";
import { React, useEffect, useState, createContext, useRef } from "react";
import { View, Text, Alert, StyleSheet, Platform, Modal, TouchableOpacity, Image} from "react-native";
import { getUserData, saveUser } from "./UserData";
import SearchScreen from "../screens/recherches/home/SearchSreen";
import BoutiqueShowroom from '../screens/recherches/home/BoutiqueShowroom';
import MyProScreen from '../screens/recherches/home/MyProScreen';
import AutreScreen from '../screens/recherches/home/AutreScreen';
import { API_SERVER, appMainColor, APP_VERSION_IN_STORE } from '../../assets/constants';
import { loadContacts, initDb, loadSelectedProsFromDb, insertContactOnDb, deleteContactOnDb } from './DatabaseInteraction';
import * as Contacts from 'expo-contacts';
import * as Device from 'expo-device';
import * as Notifications from 'expo-notifications';
import Constants from 'expo-constants';


const MyTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    //primary: 'rgb(255, 45, 85)',
    background:'white'
  },
};

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();

export const AuthContext = createContext({});




const AutreStack = ({navigation}) => {
  return (
    <Stack.Navigator screenOptions={() => ({
        headerShown: true,
        headerTitle: "Plus",
        headerTitleStyle: {
          fontSize: 26,
        },
        headerStyle: {
          backgroundColor: appMainColor,
        },
      })}>
      <Stack.Screen name="autre_main" component={AutreScreen}/>
    </Stack.Navigator>
  );
};


const BoutiqueStack = ({navigation}) => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="rechercher" component={SearchScreen} initialParams={{searchText: ""}}/>
      <Stack.Screen name="boutique_showroom" component={BoutiqueShowroom}/>
    </Stack.Navigator>
  );
};



const MyProsBoutiqueStack = ({navigation}) => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="pro_boutique_main_screen" component={MyProScreen}/>
      <Stack.Screen name="pro_boutique_showroom" component={BoutiqueShowroom}/>
    </Stack.Navigator>
  );
};





const Navigation = () => {
  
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

  const [filteredContacts, setFilteredContacts] = useState([]);
  const updateFilteredContacts = (newState) => {
    setFilteredContacts(newState);
  };


  const [hasSearchedProsOnZDP, setHasSearchedProsOnZDP] = useState(false);
  const updateHasSearchedProsOnZDP = (newState) => {
    setHasSearchedProsOnZDP(newState);
  };

  const [isProsContactsSelectionModalVisible, setIsProsContactsSelectionModalVisible] = useState(false);
  const updateProsContactsSelectionModalVisible = (newState) => {
    updateProsContactsSelectionModalVisible(newState);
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
      }else{
        console.log(error);      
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
              if (status === 'granted') {
                  setIsAskingAutorisationModalVisible(false);

                  loadContacts().then((lc) => {
                      //console.log(lc);
  
                      setContacts([...lc]);
                      setFilteredContacts([...lc]);
  
                      initDb(); // Initialize database table

                      setSelectedPros(loadSelectedProsFromDb()); // Load existing pros on startup
                  })
                  .catch((error) => Alert.alert('Contacts Inaccessibles', "Pour sélectionner tes Contacts Pros, vas dans paramétres ou réglages de ton téléphone pour donner les permissions d'accéder à tes contacts.\n\nVos contacts ne sont pas stockés dans nos serveurs."));
  
              } else {
                  Alert.alert('Contacts Inaccessibles', "Pour sélectionner tes Contacts Pros, vas dans paramétres ou réglages de ton téléphone pour donner les permissions d'accéder à tes contacts.\n\nVos contacts ne sont pas stockés dans nos serveurs.");
                  setIsLoadingMyProScreen(false);
              }
  
              //setIsLoading2(false);
          })();
    };






  /*useEffect(() => {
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
  }, []);*/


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
      , contacts, setContacts, updateContacts, filteredContacts, setFilteredContacts, updateFilteredContacts
      , hasSearchedProsOnZDP, setHasSearchedProsOnZDP, updateHasSearchedProsOnZDP
      , isProsContactsSelectionModalVisible, setIsProsContactsSelectionModalVisible, updateProsContactsSelectionModalVisible
      , isLoadingMyProScreen, setIsLoadingMyProScreen
      , preferredBoutiques, setPreferredBoutiques, appData, setAppData}}>
          <NavigationContainer theme={MyTheme}>
            {(userData)?
            (
              <Tab.Navigator
                initialRouteName="my_pros_boutique"
                screenOptions={({ route }) => {
                    let obj = {
                      headerShown: false,
                      tabBarHideOnKeyboard: true,
                      tabBarStyle: {
                        backgroundColor: appMainColor,
                      },
                      tabBarActiveTintColor: "black",
                      tabBarShowLabel: false,
                      tabBarIcon: ({ focused, color, size }) => {
                        let iconName;
                        if (route.name == "boutique") {
                          iconName = focused ? "globe" : "globe-outline";
                        } else if (route.name == "my_pros_boutique") {
                          iconName = focused ? "home" : "home-outline";
                        } else if (route.name == "autre") {
                          iconName = focused ? "list" : "list-outline";
                        }
                        return (
                          <Ionicons
                            name={iconName}
                            color={color}
                            size={focused ? 35 : size}
                          />
                        );
                      },
                    };
                    
                    return {...obj};
                }
              }>
                <Tab.Screen name="boutique" component={BoutiqueStack} />
                <Tab.Screen name="my_pros_boutique" component={MyProsBoutiqueStack} />
                <Tab.Screen name="autre" component={AutreStack} />
              </Tab.Navigator>
              )
            :
            ( 
              <View style={{flex: 1, backgroundColor: appMainColor, justifyContent: "center", alignItems: "center"}}>
                <Text style={{fontSize: 32, fontWeight: "bold", color: 'white'}}>ZoneDesPros</Text>
                <Text style={{fontSize: 28, color: 'white'}}>Welcome!</Text>
              </View>
            )
          }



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
                        <Text style={{fontSize:18, fontWeight: "bold",}}>
                          {" Sélectionnes tes Contacts Pros"}
                        </Text>
                      </View>
                      
                      <TouchableOpacity onPress={() => {
                        setIsAskingAutorisationModalVisible(false);
                      }} style={{justifyContent: "center", alignItems: "center", padding: 10}}>
                          <Ionicons name='close-outline' color='red' size={40} />
                      </TouchableOpacity>
                    </View>
                    <View style={{flexDirection: "column", justifyContent: "center", alignItems: "center"}}>
                      <Image
                        style={{ width: 100, height: 100, borderRadius: 50 }}
                        source={require("../../assets/images/shop-open.png")}
                        resizeMode="contain"
                      />
                      <Text style={{marginTop:10, fontSize:18, textAlign: "center"}}>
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
                        <Text style={styles.btnText}>
                          Autoriser à me lister
                        </Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                          onPress={() => {
                            setIsAskingAutorisationModalVisible(false);
                          }}
                          style={{padding: 2}}
                      >
                        <Text style={{fontSize: 16, textDecorationLine: 'underline', color: 'gray'}}>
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
                        <Text style={{fontSize:20, fontWeight: "bold",}}>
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
                  
                    <Text style={{marginTop:10, fontSize:18}}>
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
                        <Text style={styles.btnText}>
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

          </NavigationContainer>
    </AuthContext.Provider>
  );
};



export default Navigation;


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
