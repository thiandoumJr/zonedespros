import React, {useEffect, useState, useContext} from "react";
import {
  Text,
  View,
  FlatList,
  SafeAreaView,
  Image, Linking,
  StyleSheet,
  TouchableOpacity, Alert, Pressable
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { appMainColor, gray } from "../../../assets/constants";
import { AuthContext } from "../../navigation";


// the filter
const List3 = ({navigation, contacts}) => {

  const {appData, setAppData} = useContext(AuthContext);

  const sendWhatsapp = async ({formattedNumber="", message=""}) => {

      message = "";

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

      message += "=> Site web : https://www.zonedespros.com \n\n";

      message += "Avec ZoneDesPros, tu peux avoir plus de clients et de commandes en exposant tes produits à tes clients et autres visiteurs. Tu peux aussi gérer facilement ton atelier.";
      
      // Create the WhatsApp URL with your business phone number
      // The URL includes the phone number and an optional pre-filled message
      const url = `https://wa.me/${formattedNumber}?text=${encodeURIComponent(message)}`;
      
      // Check if WhatsApp is installed on the device
      const canOpen = await Linking.canOpenURL(url);
      
      if (canOpen) {
        await Linking.openURL(url);
      } else {
        // WhatsApp is not installed, open in browser instead
        const browserUrl = `https://api.whatsapp.com/send?phone=${formattedNumber}&text=${encodeURIComponent(message)}`;
        await Linking.openURL(browserUrl);
      }
  };


  const renderContact = ({ item }) => (
    
    <Pressable
      onPress={() => {}}
      style={{borderBottomWidth: 1, borderColor: appMainColor}}
    >
      <View style={{...styles.item}}>
        <View style={styles.contactInfo}>
            <Text style={styles.contactName}>{item.name}</Text>
            <Text style={styles.contactPhone}>{item.fullPhoneNumber}</Text>
        </View>

        <TouchableOpacity 
            style={{flexDirection: "column", alignItems: "center", justifyContent: "center"}}
            onPress={() => sendWhatsapp({formattedNumber: item.fullPhoneNumber})}
        >
            <Image 
                source={require("../../../assets/images/whatsapp.png")}
                style={{height: 32, width: 32}} 
                resizeMode="contain"
            />
            <Text style={{fontSize: 11, color: 'white'}}>Inviter</Text>
        </TouchableOpacity>
     
      </View>
    </Pressable>
  );

  return (
    <View style={{}}>
      <FlatList
        data={contacts}
        renderItem={renderContact}
        keyExtractor={(item, index) => item?.fullPhoneNumber + "_" + index}
      />

    </View>
  );
};
const styles = StyleSheet.create({
  item : {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    backgroundColor: "black"
  },
  contactInfo: {
        flex: 1,
        color: "white"
  },
  contactName: {
        fontSize: 18,
        fontWeight: '500',
        color: 'white',
  },
  contactPhone: {
        fontSize: 14,
        color: 'white',
        marginTop: 4,
  }
});

export default List3;
