import { Ionicons } from '@expo/vector-icons';
import * as Linking from 'expo-linking';
import * as Speech from 'expo-speech';
import { useContext } from "react";
import {
  Alert,
  ScrollView,
  Share,
  StyleSheet,
  Text, TouchableOpacity,
  View
} from "react-native";
import { appMainColor, lightAppMainColor, textSpeeches } from "../../../assets/constants";
import { chooseRandomlyFromTextList } from '../../../custom-functions/algos';
import { AuthContext } from "../_layout";

/* <> </> */
const Home = ({}) => {

    const {userData, setUserData, appData, setAppData} = useContext(AuthContext);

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
    
    
      const  handleRedirectToUrl = async (url) => {
            
            // Create the WhatsApp URL with your business phone number
            // The URL includes the phone number and an optional pre-filled message
            
            // Check if WhatsApp is installed on the device
            const canOpen = await Linking.canOpenURL(url);
            
            if (canOpen) {
              await Linking.openURL(url);
            }
    };

    return (    
            <View style={{flex: 1, backgroundColor: "white"}}>
                <ScrollView>
                    <TouchableOpacity style={{...styles.item, flexDirection: "column", alignItems: "flex-start", justifyContent: "flex-end"
                      , backgroundColor: lightAppMainColor
                    }} 
                      onPress={() => handleRedirectToUrl("https://www.zonedespros.com")}>
                        <View style={{flexDirection: "row", width: "100%", alignItems: "center"}}>
                          <Ionicons name="storefront" color={"black"} size={35} style={styles.contentItemLeft}/>
                          <Text style={{...styles.text, color: "black"
                            , fontFamily: "OpenSansRegular", fontSize: 15}}> Rejoindre ZoneDesPros  </Text>
                          <Ionicons name="play" color="gray" size={20} style={styles.contentItemRight}/>
                        </View>
                        <Text style={{...styles.smallText, color: "black", alignSelf: "center"
                          , fontFamily: "OpenSansBold"
                        }}>{"-->"} Si tu as un atelier ou boutique </Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={{...styles.item, flexDirection: "column", alignItems: "flex-start", justifyContent: "flex-end"
                      , backgroundColor: lightAppMainColor
                    }} 
                      onPress={() => {
                            let text = chooseRandomlyFromTextList(textSpeeches["plus"]["partage"]).trim();
                            console.log(text);
                            if (text) {
                              Speech.speak(text, {"language": "fr-FR", rate: 1, pitch: 1, volume: 2});
                            }

                            onShare();
                        }}>
                        <View style={{flexDirection: "row", width: "100%", alignItems: "center"}}>
                          <Ionicons name="people" color={"black"} size={35} style={styles.contentItemLeft}/>
                          <Text style={{...styles.text, color: "black"
                            , fontFamily: "OpenSansRegular", fontSize: 15
                          }}> Partager avec la famille </Text>
                          <Ionicons name="play" color="gray" size={20} style={styles.contentItemRight}/>
                        </View>
                        <Text style={{...styles.smallText, color: "black", fontWeight: "bold", alignSelf: "center"
                          , fontFamily: "OpenSansBold"
                        }}>{"-->"} Pour les faire découvrir ZoneDesPros </Text>
                    </TouchableOpacity>

                    
                    
                    {/*{
                    (((Platform.OS == 'android') && appData && appData.GOOGLE_PLAY_STORE_LINK && APP_VERSION_IN_STORE.GOOGLE_PLAY_STORE && appVersion.GOOGLE_PLAY_STORE.trim() && APP_VERSION_IN_STORE.GOOGLE_PLAY_STORE.trim() && (appVersion.GOOGLE_PLAY_STORE.trim().toLowerCase() != APP_VERSION_IN_STORE.GOOGLE_PLAY_STORE.trim().toLowerCase()))) ?
                    (<TouchableOpacity style={{...styles.item, backgroundColor: backgroundColorOnBackgroundImage}} onPress={()=>{setToLoad(<Loading callback={() => redirectToStore('android')}/>); setIsLoading2(true);}}>
                        <Ionicons name="logo-google-playstore" color={fontColorOnBackgroundColor} size={35} style={styles.contentItemLeft}/>
                        <Text style={{...styles.text, color: fontColorOnBackgroundColor}}> Télécharger la nouvelle version de l'app </Text>
                        <Ionicons name="play" color="gray" size={20} style={styles.contentItemRight}/>
                    </TouchableOpacity>) : ''
                    }
                    {
                    (((Platform.OS == 'ios') && appVersion && APP_VERSION_IN_STORE && appVersion.APPLE_STORE && APP_VERSION_IN_STORE.APPLE_STORE && appVersion.APPLE_STORE.trim() && APP_VERSION_IN_STORE.APPLE_STORE.trim() && (appVersion.APPLE_STORE.trim().toLowerCase() != APP_VERSION_IN_STORE.APPLE_STORE.trim().toLowerCase()))) ?
                    (<TouchableOpacity style={{...styles.item, backgroundColor: backgroundColorOnBackgroundImage}} onPress={()=>{setToLoad(<Loading callback={() => redirectToStore('ios')}/>); setIsLoading2(true);}}>
                        <Ionicons name="logo-apple-appstore" color={fontColorOnBackgroundColor} size={35} style={styles.contentItemLeft}/>
                        <Text style={{...styles.text, color: fontColorOnBackgroundColor}}> Télécharger la nouvelle version de l'app </Text>
                        <Ionicons name="play" color="gray" size={20} style={styles.contentItemRight}/>
                    </TouchableOpacity>) : ''
                    }*/}




                </ScrollView>
            </View>
    );
}

const styles = StyleSheet.create({
    item: { 
        flexDirection: "row",
        alignItems: "center",
        height: 70,
        marginHorizontal: 20, 
        marginVertical: 10,
        borderRadius: 20,
    },
    text:{  
      fontSize: 16,
    },
    contentItemLeft: {
        paddingLeft: 10,
        paddingRight: 10
    },
    contentItemRight: {
        position: "absolute",
        right: 10
    },
    container: {
        flexDirection: 'column',
        backgroundColor: 'white',
        width: '98%',
        borderRadius: 10,
        paddingHorizontal: 5,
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
        color: appMainColor
      },
      centeredView: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
      },
      numero: {
        width: 25,
        height: 25,
        borderColor: "black",
        borderWidth: 1.5,
        marginRight: 10,
        backgroundColor: appMainColor,
      },
      textNumero:{
       alignSelf: "center",
      },
      normalText: {        
        fontSize:18
      },
      smallText: {
        fontSize: 13
      },
      itemList : { 
        flexDirection: "row", 
        alignItems: "flex-start", 
        marginBottom: 10,
      }

    
});
export default Home;