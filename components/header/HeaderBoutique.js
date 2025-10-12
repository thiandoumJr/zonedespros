import { AntDesign, Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Alert,
  Image,
  Linking,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import { appMainColor } from "../../assets/constants";

const HeaderBoutique = ({ boutique }) => {

  const router = useRouter();
  const [isPhotoBoutiqueModalVisible, setIsPhotoBoutiqueModalVisible] = useState(false);


  const makeCall = (phoneNumber) => {
    if (phoneNumber) {
      const url = `tel:${phoneNumber}`;
      Linking.canOpenURL(url)
      .then((supported) => {
          if (!supported) {
            Alert.alert("Veuillez appeler au " +phoneNumber);
          } else {
            return Linking.openURL(url);
          }
      })
      .catch((err) => console.error("An error occurred", err));
    }
  };

  const sendWhatsapp = async ({formattedNumber="", message=""}) => {
    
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

  return (
    <View style={styles.bande}>
      <TouchableOpacity
        style={styles.left}
        onPress={() => router.back()}
      >
        <AntDesign name="left" size={35} color="black" />
      </TouchableOpacity>
      <TouchableOpacity onPress={() => setIsPhotoBoutiqueModalVisible(true)}>
        {boutique && boutique.structure && boutique.structure.logo ? (
          <Image 
            style={styles.image}
            source={{ uri: `data:image/jpeg;base64,${boutique.structure.logo}` }}
            resizeMode="cover"
          />
        ) : (
          <Image
            style={styles.image}
            source={require("../../assets/boutique-ouvert.png")}
            resizeMode="cover"
          />
        )}
      </TouchableOpacity>
      <View style={styles.content}>
        <Text numberOfLines={2} style={{...styles.titleBoutique, fontFamily: "OpenSansRegular"}}>
          {boutique?.structure ? boutique.structure.nomCommercial : "Boutique ..."}
        </Text>
        <Text numberOfLines={2} style={{...styles.smallText, fontFamily: "OpenSansRegular"}}>
          {boutique?.adresse}
        </Text>
        
        <View style={{flexDirection: "row", alignItems: "center", justifyContent: "center"}}>
          <TouchableOpacity 
            style={{paddingHorizontal: 10, paddingVertical: 5, flexDirection: "row", justifyContent: "flex-start", alignItems: "center"}}
            onPress={() => makeCall(boutique?.telephone1 || boutique?.telephone2)}
          >
            <Ionicons name="call" color={"black"} size={30}/>
            <Text style={{...styles.smallText, fontFamily: "OpenSansRegular"}}> {boutique?.telephone1 || boutique?.telephone2}</Text>
          </TouchableOpacity>
          <Text style={{...styles.smallText, fontFamily: "OpenSansRegular"}}> | </Text>
          <TouchableOpacity 
            style={{padding: 5}}
            onPress={() => sendWhatsapp({formattedNumber: boutique?.telephone1 || boutique?.telephone2, message: "Bonjour, je viens de visiter votre boutique dans ZoneDesPros. Je voudrais ..."})}
          >
            <Image 
                source={require("../../assets/images/whatsapp.png")}
                style={{height: 32, width: 32}} 
                resizeMode="contain"
            />
          </TouchableOpacity>
        </View>
      </View>

      {isPhotoBoutiqueModalVisible &&
        <View style={{position: "absolute", flex: 1, elevation: 1000, zIndex: 1000}}>
            <Modal 
                visible={isPhotoBoutiqueModalVisible}
                onRequestClose={() => setIsPhotoBoutiqueModalVisible(false)}
                transparent={false}
                animationType="fade"
            >
                <View style={{flex:1, backgroundColor: "black"}}>
                    {boutique && boutique.structure && boutique.structure.logo ? (
                      <Image 
                        source={{ uri: `data:image/jpeg;base64,${boutique.structure.logo}` }}
                        style={{flex:1}} 
                        resizeMode="contain"
                      />
                    ) : (
                      <Image
                        source={require("../../assets/boutique-ouvert.png")}
                        style={{width:"100%"}} 
                        resizeMode="contain"
                      />
                    )}
                    <View style={{bottom: 30, flexDirection:"row", justifyContent: "space-around"}}>
                        <TouchableOpacity onPress={() => setIsPhotoBoutiqueModalVisible(false)} style={{paddingVertical: 10}}>
                            <Text style={{...styles.normalText, color: "white", fontFamily: "OpenSansRegular"}}>
                                <Ionicons name="arrow-undo-outline" color="white" size={20}/>
                                {" retour"}
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </View>
        }

    </View>
  );
};

const styles = StyleSheet.create({
  bande: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: appMainColor,
    minHeight: 150,
    marginBottom: 5,
    borderBottomColor: "black",
  },
  right: {
    fontSize: 15,
  },
  titleBoutique: {
    fontSize: 21,
    marginBottom: 10,
    marginTop: 20,
    textAlign: "left"
  },
  image: {
    width: 85, 
    height: 85, 
    borderRadius: 45, 
    margin: 10,
    marginTop: 20,
  },
  normalText: {
    fontSize: 20,
  },
  smallText: {
    fontSize: 16, 
  },
  left: {
    alignSelf: "center",
    justifyContent: "center",
  },
  content: {
    flex: 1,
  }
});

export default HeaderBoutique;
