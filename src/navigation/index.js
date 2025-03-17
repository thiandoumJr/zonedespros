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
import { View, Text, Alert} from "react-native";
import { getUserData, saveUser } from "./UserData";
import SearchScreen from "../screens/recherches/home/SearchSreen";
import BoutiqueShowroom from '../screens/recherches/home/BoutiqueShowroom';
import { appMainColor } from '../../assets/constants';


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




const BoutiqueStack = ({navigation}) => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="rechercher" component={SearchScreen} initialParams={{searchText: ""}}/>
      <Stack.Screen name="boutique_showroom" component={BoutiqueShowroom}/>
    </Stack.Navigator>
  );
};





const Navigation = () => {
  
  const [appVersion, setAppVersion] = useState(null);
  const [userData, setUserData] = useState({user: null, token: null});
  
  const updateUserData = (newState) => {
    setUserData(newState);
  };


  const [preferredBoutiques, setPreferredBoutiques] = useState([]);

  const [isWhereToGoDetermined, setIsWhereToGoDetermined ] = useState(false);
  const [isLoading2, setIsLoading2] = useState(false);
  const [toLoad, setToLoad] = useState();

  const redirectToStore = (platform) => {
    fetch(API_SERVER + '/api/storesLink/' 
    , { 
      method: "GET",
      headers: {
        "Content-Type": "application/json"
      }
    })
    .then((response) => {
      if(response.status == 200){
        response.json()
        .then((resp) => {   
                      
            if ((platform == "android") && resp && resp.playStoreLink){
              Linking.openURL(resp.playStoreLink);
            }
            else if ((platform == "ios") && resp && resp.appStoreLink){
              Linking.openURL(resp.appStoreLink);
            }
            else{
              Alert.alert('Infos', "Veuillez aller mettre à jour votre app sur store!", [{text: 'Ok', onPress: () => {}}]);
            }
        }).catch((error) => {
            //console.log(error);
            Alert.alert('Echec', "Oups, requête non traitée!", [{text: 'Ok', onPress: () => {}}]);
        })
      }else{
        Alert.alert('Echec', "Oups, requête non traitée!", [{text: 'Ok', onPress: () => {}}]);
      }
    })
    .catch((error) => {
      Alert.alert('Echec', "Oups, requête non traitée!", [{text: 'Ok', onPress: () => {}}]);          
    })
    .finally(()  => {
      setIsLoading2(false);
      setToLoad("");
    });
  }





  useEffect(() => {

    getUserData()
    .then((response) => { 
      setIsWhereToGoDetermined(true);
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



  return (
    <AuthContext.Provider value={{userData, setUserData, updateUserData, preferredBoutiques, setPreferredBoutiques, appVersion, setAppVersion}}>
          <NavigationContainer theme={MyTheme}>
            {(userData)?
            (
              <Tab.Navigator
                initialRouteName="livre"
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
                        } /*else if (route.name == "challenge") {
                          iconName = focused ? "document-text" : "document-text-outline";
                        } */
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
        

            {isLoading2 && toLoad}

          </NavigationContainer>
    </AuthContext.Provider>
  );
};



export default Navigation;

