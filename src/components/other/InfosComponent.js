import { Ionicons } from "@expo/vector-icons";
import {
  Image,
  TouchableOpacity,
  Text,
  View,
  ScrollView,
  Modal,
  StyleSheet
} from "react-native";

const InfosComponent = ({content, closingAction}) => {
    return (
        <View style={{position: "absolute", flex:1, elevation: 3000, zIndex: 3000, backgroundColor: "rgba(0,0,0,0.3)"}}>
            <Modal 
                visible={true} 
                onRequestClose = {() => closingAction()}
                animationType="slide"
                transparent={true}
            >
                <View style={{...styles.centeredView, backgroundColor: "rgba(0,0,0,0.3)"}}>
                  <View style={styles.container}>
                    <ScrollView>
                      <View style={{flexDirection: "row", justifyContent: "space-between", alignItems: "center"}}>
                        <View style={{flexDirection: "row", alignItems: "center"}}>
                          <Image source={require('../../../assets/icon-gray-512px.png')} style={{height: 50, width: 50, borderRadius: 10}} resizeMode="cover" />
                          <Text style={{fontWeight: "bold", fontSize:20,}}>
                            {" Ecolux"}
                          </Text>
                        </View>
                        <TouchableOpacity onPress={() => closingAction()}
                            style={{
                                  justifyContent: "center",
                                  alignItems: "center",
                                  padding: 10}}>
                          <Ionicons name='close-outline' color='red' size={40} />
                        </TouchableOpacity>
                      </View>
                  
                      {content}
                   
                    </ScrollView>
                  </View>
                </View>
            </Modal>
        </View>
    );
  };



  const styles = StyleSheet.create({

    smallText: {
      fontSize: 11
    },
    normalText: {
      fontSize: 18
    },
    centeredView: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    container: {
      flexDirection: 'column',
      backgroundColor: 'white',
      width: '94%',
      borderRadius: 10,
      marginHorizontal: '3%',
      paddingHorizontal: '2%',
      borderWidth: 1,
    },
    btn:{
      height: 40,
      borderRadius: 10,
      borderColor: 'black',
      borderWidth: 1,
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: 40,
      marginBottom: 20,
      paddingHorizontal: 5
    },
     btnText:{
      fontSize: 18,
      color: 'black'
    },

  
  });

  export default InfosComponent;