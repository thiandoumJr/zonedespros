import { useContext } from "react";
import {
  FlatList,
  Image, Linking,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import { AuthContext } from "../../app/(tabs)/_layout";
import { appMainColor } from "../../assets/constants";


// the filter
const List3 = ({contacts}) => {

  const {appData, setAppData} = useContext(AuthContext);

  const sendWhatsapp = async ({formattedNumber="", message=""}) => {

      message = "";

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
            <Text style={{...styles.contactName, fontFamily: "OpenSansBold", fontSize: 18}}>{item.name}</Text>
            <Text style={{...styles.contactPhone, fontFamily: "OpenSansRegular", fontSize: 15}}>{item.fullPhoneNumber}</Text>
        </View>

        <TouchableOpacity 
            style={{flexDirection: "column", alignItems: "center", justifyContent: "center"}}
            onPress={() => sendWhatsapp({formattedNumber: item.fullPhoneNumber})}
        >
            <Image 
                source={require("../../assets/images/whatsapp.png")}
                style={{height: 32, width: 32}} 
                resizeMode="contain"
            />
            <Text style={{color: 'white', fontFamily: "OpenSansMedium", fontSize: 11}}>Inviter</Text>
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
        color: 'white',
  },
  contactPhone: {
        fontSize: 14,
        color: 'white',
        marginTop: 4,
  }
});

export default List3;
