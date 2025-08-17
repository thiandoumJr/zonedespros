import React from "react";
import {
  Text,
  View,
  FlatList,
  SafeAreaView,
  Image,
  StyleSheet,
  TouchableOpacity, Alert, Pressable
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { appMainColor, lightAppMainColor } from "../../../assets/constants";


// the filter
const List2 = ({boutiques, navigation, page, setPage, size, listPhoneNumber, endPoint, requestPaginatedBoutiques, setIsLoadingMyProScreen}) => {
  

  const Item = ({ item }) => (
    
    <Pressable
      onPress={() => {
          navigation.navigate('pro_boutique_showroom', {boutique: item, navigation: navigation});
      }}
      style={{borderBottomWidth: 1, borderColor: appMainColor}}
    >
      <View style={{ flexDirection: 'column', alignItems: 'center', justifyContent: 'center', marginHorizontal: 10, marginVertical: 10, padding: 5 }}>
        {item.structure && item.structure.logo ? 
          <Image style={{ width: 100, height: 100, borderRadius: 50 }} source={{ uri: `data:image/jpeg;base64,${item.structure.logo}` }} resizeMode="cover" />
         :
          <Image
            style={{ width: 100, height: 100, borderRadius: 50 }}
            source={require("../../../assets/boutique-ouvert.png")}
            resizeMode="cover"
          />
        }
        <Text style={styles.h4}>
          {item.structure && item.structure.nomCommercial}
        </Text>
        <Text style={{...styles.normalText, textAlign: "center"}}>
          {item.adresse}
        </Text>
        <Text style={{...styles.normalText, textAlign: "center"}}>
          {item.telephone1 || item.telephone2}
        </Text>
      </View>
    </Pressable>
  );

  return (
    <View style={{flexDirection: "column"}}>
      <FlatList
        data={boutiques?.content}
        renderItem={({item}) => <Item item={item} key={item.id}/>}
        keyExtractor={(item) =>  item.id}
      />


      <View style={styles.pagination}>
          {!(boutiques?.first) ? 
            <TouchableOpacity onPress={() => {
                setIsLoadingMyProScreen(true);
                requestPaginatedBoutiques({page: page -1, size: size, endPoint: endPoint, listPhoneNumber: listPhoneNumber});
                setPage(page -1);
              }} style={styles.btnPagination}>
                  <Ionicons name='chevron-back-outline' color={appMainColor} size={20}/><Text style={{color: appMainColor}}> Précédent</Text>
            </TouchableOpacity> : <View></View>}
      
      
          {!(boutiques?.last)  ?
            <TouchableOpacity onPress={() => {
                setIsLoadingMyProScreen(true);
                requestPaginatedBoutiques({page: page +1, size: size, endPoint: endPoint, listPhoneNumber: listPhoneNumber});
                setPage(page +1);
              }} style={styles.btnPagination}>
                  <Text style={{color: appMainColor}}>Suivant </Text><Ionicons name='chevron-forward-outline' color={appMainColor} size={20}/>
            </TouchableOpacity> : <View></View>}
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    marginTop: 10
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
    color: "black",
    textAlign: "center"
  },
  title: {
    fontSize: 18,
    color: "black",
    textAlign: "center"
  },
  h2: {
    fontSize: 30,
    fontWeight: "bold",
    color: "black",
    textAlign: "center"
  },
  h3: {
    fontSize: 26,
    fontWeight: "bold",
    color: "black",
    textAlign: "center"
  },
  h4: {
    fontSize: 21,
    fontWeight: "bold",
    color: "black",
    textAlign: "center"
  },
  image: {
    width: 110,
    height: 150
  },
  normalText: {
    fontSize: 18,
    marginBottom: 7,
  },
  header: {
    fontWeight: "bold",
  },
  smallText: {
    fontSize: 14,
    marginBottom: 7,
  },
  nomBoutique: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 7,
  },
  matieresBoutique: {
    fontSize: 18,
    fontStyle: "italic",
    marginBottom: 7,
  },
  classesBoutique: {
    fontSize: 18,
    marginBottom: 7,
  },
  content: {
    flexDirection: "column",
    paddingLeft: 10,
    marginTop: 10,
    flex: 1
  },
  item: {
    flexDirection: "row",
    marginBottom: 15,
    borderRadius: 10,
    backgroundColor: "#fff",
    padding: 10,
    marginLeft: 20,
    marginRight: 20,
  },
  pagination: {
    width: "100%",
    flexDirection: 'row',
    marginTop: 10,
    marginHorizontal: 5,
    paddingHorizontal: 10,
    justifyContent: 'space-between',
  },
  btnPagination: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderRadius: 10,
    borderWidth: 1,
    color: appMainColor,
    backgroundColor: 'black',
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginBottom: 15,
  },
});

export default List2;
