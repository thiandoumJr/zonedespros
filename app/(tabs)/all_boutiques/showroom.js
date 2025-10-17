//import liraries
import { Ionicons } from "@expo/vector-icons";
import * as Speech from 'expo-speech';
import { useContext, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Dimensions,
  FlatList,
  Image,
  Linking,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import { API_SERVER, appMainColor, textSpeeches } from "../../../assets/constants";
import HeaderBoutique from "../../../components/header/HeaderBoutique";
import { chooseRandomlyFromTextList } from "../../../custom-functions/algos";
import { useStore } from "../../../custom-functions/zustand";
import { AuthContext } from "../_layout";

const Showroom= ({}) => {

    const {speechEventsOccurred, setSpeechEventsOccurred, updateSpeechEventsOccurred} = useContext(AuthContext);

    const boutique = useStore(state => state.selectedBoutique);

    console.log(boutique);
    console.log(boutique.id);
    console.log(boutique.adresse);

    const initialPage = 0;
    const initialSize = 7;
    
    const [data, setData] = useState(null);

    const [models, setModels] = useState([]);
    const [page, setPage] = useState(initialPage);
    const [size, setsize] = useState(initialSize);
    
    const [categories, setCategories] = useState([]);
    const [activeCategorie, setActiveCategorie] = useState(null);
    const [isLoadingCategories, setIsLoadingCategories] = useState(true);
    const [activeFiltre, setActiveFiltre] = useState(null);

    const [isShowModelVisible, setIsShowModelVisible] = useState(false);
    const [activeModel, setActiveModel] = useState(null);

    const [isLoading, setIsLoading] = useState(true);


    useEffect(() => {
      if(boutique && boutique.structure && boutique.structure.id) {
        requestCategories(boutique.structure.id);
        requestModels({idStructure: boutique.structure.id, idCategorie: 0, ordonnancement: 1, page: page, size: size})
        .then(
          () => {
              let text = chooseRandomlyFromTextList(textSpeeches["showroom"]).trim();
              console.log(text);
              if (text) {
                text = text + " " + boutique.structure.nomCommercial;
                Speech.speak(text, {"language": "fr-FR", rate: 1, pitch: 1, volume: 2});
              }
            }
        );
      }else{
        setIsLoading(false);
        setIsLoadingCategories(false);
      }
    }, []);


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

    const requestCategories = async (idStructure) => {
        //https://www.zonedespros.com/api/public/categories/structure/1101
        fetch(API_SERVER + '/api/public/categories/structure/' + idStructure, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          }
        })
        .then((res) => res.json())
        .then((resJson) => {
          //console.log(resJson);
          setCategories(resJson);
          setIsLoadingCategories(false);
        })
        .catch((error) => {
          console.log(error);
          setCategories(null);
          setIsLoadingCategories(false);
        });
    };

    const requestModels = async ({idStructure = 0, idCategorie = 0, ordonnancement = 1, page = -1, size = 7}) => {
        //https://www.zonedespros.com/api/public/modeles/params?structureId=1101&categorieId=1101&page=-1&size=20
        //console.log(API_SERVER + '/api/public/modeles/params?structureId=' + idStructure + '&categorieId=' + idCategorie + '&ordonnancement=' + ordonnancement + '&page=' + page + '&size=' + size);
        fetch(API_SERVER + '/api/public/modeles/params?structureId=' + idStructure + '&categorieId=' + idCategorie + '&ordonnancement=' + ordonnancement 
          + '&page=' + page + '&size=' + size , {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          }
        })
        .then((res) => res.json())
        .then((resJson) => {
          //console.log(resJson); 
          setData(resJson);
          setModels(resJson?.content);
          setIsLoading(false);
        })
        .catch((error) => {
          console.log(error);
          setData(null);
          setIsLoading(false);
          setModels(null);
        });
    };

    const renderCategories = ({ item }) => {
      return (
          <TouchableOpacity onPress={() => {
              setActiveCategorie(item);
              setIsLoading(true);
              requestModels({
                  idStructure: boutique && boutique.structure && boutique.structure.id,
                  idCategorie: (item && item.id) || 0,
                  ordonnancement: (activeFiltre && activeFiltre.ordre) || 1,
                  page: initialPage,
                  size: initialSize
              });

              let text = item && item.nom.trim();
              console.log(text);
              if (text) {
                text = text + " disponible";
                Speech.speak(text, {"language": "fr-FR", rate: 1, pitch: 1, volume: 2});
              }
              
          }} style={{...styles.btn, marginHorizontal: 10, marginTop: 10, marginBottom: 0}}>
              <Text style={{...styles.btnText, fontFamily: "OpenSansRegular"}}>
                  {item && item.nom}
              </Text>
          </TouchableOpacity>
      );
    };
    
    const renderFiltres = ({ item }) => {
        return (
            <TouchableOpacity onPress={() => {
                setActiveFiltre(item);
                setIsLoading(true);
                requestModels({
                    idStructure: boutique && boutique.structure && boutique.structure.id,
                    idCategorie: (activeCategorie && activeCategorie.id) || 0,
                    ordonnancement: (item && item.ordre) || 1,
                    page: initialPage,
                    size: initialSize
                });
            }} style={{...styles.btn, marginHorizontal: 5, marginTop: 15, marginBottom: 15, backgroundColor: appMainColor}}>
                <Text style={{...styles.btnText, color: 'black', fontFamily: "OpenSansRegular"}}>
                    {item && item.nom}
                </Text>
            </TouchableOpacity>
        );
    };

    const renderModels = ({ item }) => {
      return (
          <View style={{ width: Dimensions.get("window").width, flexDirection: "row", justifyContent: "space-between", alignItems: 'flex-start', paddingHorizontal: 5, marginVertical: 10}}>
              <Pressable onPress={() => {
                  setIsShowModelVisible(true);
                  setActiveModel(item);
              }} style={styles.image}>
                  <Image source={{ uri: `data:${item.photoContentType};base64,${item.photo}`}} style={styles.image} resizeMode="contain" />
              </Pressable>
              
              <View style={{ flex: 1, flexDirection: 'column', alignItems: 'flex-start', marginHorizontal: 10, marginVertical: 10 }}>
                <Text style={{...styles.h5, textAlign: "left"
                  , fontFamily: "OpenSansBold"
                }}>{item && item.categorie && item.categorie.nom} {"/"} {item.nom}</Text>
                
                <View style={{ flexDirection: 'column', backgroundColor: appMainColor, borderRadius: 50, padding: 10, marginTop: 20 }}>
                  {item.prixSansAchatTissuTTC &&
                    <Text style={{...styles.normalText, fontFamily: "OpenSansRegular"}}>
                      <Text style={{...styles.normalText, fontFamily: "OpenSansRegular"}}>
                        {item.prixSansAchatTissuTTC} {(boutique && boutique.structure && boutique.structure.pays && 
                        boutique.structure.pays.monnaie && boutique.structure.pays.monnaie.symbole) || "Fcfa"}</Text> (sans tissu)
                    </Text>
                  }

                  {item.prixAvecAchatTissuTTC &&
                    <Text style={{...styles.normalText, fontFamily: "OpenSansRegular"}}>
                      <Text style={{...styles.normalText, fontFamily: "OpenSansBold"}}>
                        {item.prixAvecAchatTissuTTC} {(boutique && boutique.structure && boutique.structure.pays && 
                        boutique.structure.pays.monnaie && boutique.structure.pays.monnaie.symbole) || "Fcfa"}</Text> (avec tissu)
                    </Text>
                  }
                </View>
              </View>
          </View>
      );
    };


    return (
      <ScrollView>
          <HeaderBoutique boutique={boutique} />
          <View style={{ flex: 1, flexDirection: "column", marginTop: 20, alignItems: "center"}}>
              {isLoadingCategories ? (
                  <ActivityIndicator style={{ alignSelf: 'center', marginTop: 20 }} size={35} color={"black"}/>
              ) : (categories && categories.length > 0 && 
                    <FlatList
                        data={[{id: 0, nom: "Tout"}, ...categories]}
                        renderItem={renderCategories}
                        keyExtractor={(item) => item.id}
                        horizontal={true}
                        showsVerticalScrollIndicator={false} showsHorizontalScrollIndicator={false}
                    />
              )}

              {categories && categories.length > 0 &&
                  <FlatList data={[{ nom: "Hazard", ordre: 1 }, { nom: "Nouveautés", ordre: 2 }, { nom: "Prix", ordre: 3 } , { nom: "Populaires", ordre: 4 }]} 
                  renderItem={renderFiltres} keyExtractor={(item) => item.ordre}
                  horizontal={true} showsVerticalScrollIndicator={false} showsHorizontalScrollIndicator={false}/>
              }

              {isLoading ? (
                  <ActivityIndicator style={{ alignSelf: 'center', marginTop: 20 }} size={35} color={"black"}/>
              ) : (models && models.length > 0 ?
                    <FlatList
                        data={models}
                        renderItem={renderModels}
                        keyExtractor={(item) => item.id}
                        style={{width: Dimensions.get("window").width}}
                    />
                  : 
                    <View style={{flexDirection: "column", alignItems: "center", justifyContent: "center", marginVertical: 20}}>
                        <Image style={{ width: 200, height: 200}} source={require('../../../assets/images/no-article.jpg')} resizeMode="contain" />
                        <Text style={{...styles.normalText, marginTop: 10, fontFamily: "OpenSansBold"}}>
                            Ce rayon ne présente pas d'articles.
                        </Text>
                    </View>
              )}

              {(!isLoading) &&
              <View style={styles.pagination}>
                  {!(data?.first) ? 
                    <TouchableOpacity onPress={() => {
                      setIsLoading(true); 
                      requestModels({
                        idStructure: boutique && boutique.structure && boutique.structure.id,
                        idCategorie: (activeCategorie && activeCategorie.id) || 0,
                        ordonnancement: (activeFiltre && activeFiltre.ordre) || 1,
                        page: page -1, size: size
                      }); 
                      setPage(page -1);
                    }} style={styles.btnPagination}>
                      <Ionicons name='chevron-back-outline' color={appMainColor} size={20}/><Text style={{color: appMainColor, fontFamily: "OpenSansRegular", fontSize: 18}}> Précédent</Text>
                    </TouchableOpacity> : <View></View>}


                  {!(data?.last)  ?
                    <TouchableOpacity onPress={() => {
                      setIsLoading(true); 
                      requestModels({
                        idStructure: boutique && boutique.structure && boutique.structure.id,
                        idCategorie: (activeCategorie && activeCategorie.id) || 0,
                        ordonnancement: (activeFiltre && activeFiltre.ordre) || 1,
                        page: page +1, size: size
                      }); 
                      setPage(page +1);
                    }} style={styles.btnPagination}>
                      <Text style={{color: appMainColor, fontFamily: "OpenSansRegular", fontSize: 18}}>Suivant </Text><Ionicons name='chevron-forward-outline' color={appMainColor} size={20}/>
                    </TouchableOpacity> : <View></View>}
              </View>
              }

          </View>

          <TouchableOpacity
                onPress={() => makeCall(boutique.telephone1 || boutique.telephone2)}
                style={{position: "absolute", padding: 2, bottom: 10, left: 10}}
          >
                <Ionicons name="call" color='black' size={40} />
          </TouchableOpacity>

          <TouchableOpacity 
                      style={{position: "absolute", padding: 2, bottom: 10, right: 10}}
                      onPress={() => sendWhatsapp({formattedNumber: boutique.telephone1 || boutique.telephone2, message: "Bonjour, je viens de visiter votre boutique dans ZoneDesPros. Je voudrais ..."})}
                    >
                      <Image 
                          source={require("../../../assets/images/whatsapp.png")}
                          style={{height: 48, width: 48}} 
                          resizeMode="contain"
                      />
          </TouchableOpacity>

          <View style={{ marginBottom: 150}}></View>

          {isShowModelVisible && activeModel && activeModel.id &&
                  <View style={{position: "absolute", flex: 1, elevation: 1000, zIndex: 1000}}>
                      <Modal 
                          visible={isShowModelVisible}
                          onRequestClose={() => setIsShowModelVisible(false)}
                          transparent={false}
                          animationType="fade"
                      >
                          <View style={{flex:1, backgroundColor: "black"}}>
                              {activeModel && activeModel.id && (
                                <Image 
                                  source={{ uri: `data:${activeModel.photoContentType};base64,${activeModel.photo}`}} 
                                  style={{flex:1}} 
                                  resizeMode="contain" 
                                />
                              )}
                              <View style={{bottom: 30, flexDirection:"row", justifyContent: "space-around"}}>
                                  <TouchableOpacity onPress={() => setIsShowModelVisible(false)} style={{paddingVertical: 10}}>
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

      </ScrollView>
    );
}


export default Showroom;

const styles = StyleSheet.create({

  panel: {
    backgroundColor: 'white',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'black',
    width: '95%',
    height: 100,
    justifyContent: 'center',
    alignSelf: 'center',
    marginVertical: 10,
    paddingHorizontal: 10,
    paddingBottom: 10
  },
  image: {
    width: parseInt(Dimensions.get("window").width / 3), 
    height: undefined,
    aspectRatio: 0.75
    //Square	1	Width and height are equal.
    //Portrait (Tall)	0.75	Example: 3:4 (common for photos).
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
  bord: {
    marginHorizontal: 10,
  },
  btn:{
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
    borderColor: 'black',
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'black',
    marginTop: 20,
    marginBottom: 20
  },
   btnText:{
    fontSize: 18,
    color: appMainColor
  },
  lightOn: {
    backgroundColor: appMainColor,
    color: 'black'
  },
  lightOff: {
    backgroundColor: 'black',
    color: appMainColor
  },
  smallText: {
    fontSize: 16, 
  },
  normalText: {
    fontSize: 18, 
    color: "black"
  },
  name: {
    fontSize: 18,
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
    color: "black",
    textAlign: "center"
  },
  h3: {
    fontSize: 26,
    color: "black",
    textAlign: "center"
  },
  h4: {
    fontSize: 21,
    color: "black",
    textAlign: "center"
  },
  h5: {
    fontSize: 18,
    color: "black",
    textAlign: "center"
  },

  

});

