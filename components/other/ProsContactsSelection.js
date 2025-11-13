import { Ionicons } from '@expo/vector-icons';
import * as Contacts from 'expo-contacts';
import { useContext, useState } from 'react';
import { ActivityIndicator, Alert, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { AuthContext } from '../../app/(tabs)/_layout';
import { appMainColor, green, lightAppMainColor } from '../../assets/constants';
import { deleteContactOnDb, initDb, insertContactOnDb, loadContacts, loadSelectedProsFromDb } from '../../custom-functions/DatabaseInteraction';

export const ProsContactsSelection = ({}) => {
    const {selectedPros, setSelectedPros, updateSelectedPros, contacts, setContacts, updateContacts
        , filteredContacts, setFilteredContacts, updateFilteredContacts
        , hasSearchedProsOnZDP, setHasSearchedProsOnZDP, updateHasSearchedProsOnZDP
        , isProsContactsSelectionModalVisible, setIsProsContactsSelectionModalVisible, updateProsContactsSelectionModalVisible
    } = useContext(AuthContext);

    const [loading, setLoading] = useState(false);

    const [isSearchInputVisible, setIsSearchInputVisible] = useState(false);
    const [textInput, setTextInput] = useState("");
    const [isProFilteringActive, setIsProFilteringActive] = useState(false);


    const performFilterList = (filterValue) => {
        setContacts((cont) => {

            setFilteredContacts((f) => {
                let filtered = cont && cont.filter((c) => c && c.name && c.name.toLowerCase().includes(filterValue && filterValue.toLowerCase()));
                //console.log(filtered);
                return [...filtered];
            
            });

            return [...cont];
        });
    };

    const performFilterPros = (isPro) => {
        setContacts((cont) => {

            setFilteredContacts((f) => {
                let filtered = cont && cont.filter((c) => c && c.id && selectedPros && (
                    (isPro ? selectedPros.includes(c.id) : (!selectedPros.includes(c.id))) 
                ));
                //console.log(filtered);
                return [...filtered];
            
            });

            return [...cont];
        });

        setIsProFilteringActive(isPro);
    };


    const onChangeTextInput = (newValue) => {
        setTextInput(newValue);
        performFilterList(newValue);
    };



    const loadingContactsConfiguration = () => {
        (async () => {
            const { status } = await Contacts.requestPermissionsAsync();
            if (status == Contacts.PermissionStatus.GRANTED) {
                loadContacts().then((lc) => {
                    //console.log(lc);

                    setContacts([...lc]);
                    setFilteredContacts([...lc]);

                    initDb(); // Initialize database table
                
                    setSelectedPros(loadSelectedProsFromDb()); // Load existing pros on startup
                })
                .catch((error) => Alert.alert('Contacts Inaccessibles', "Pour sélectionner tes Contacts Pros, vas dans paramétres ou réglages de ton téléphone pour donner les permissions d'accéder à tes contacts."));

            } else {
                Alert.alert('Contacts Inaccessibles', "Pour sélectionner tes Contacts Pros, vas dans paramétres ou réglages de ton téléphone pour donner les permissions d'accéder à tes contacts.");
            }

            setLoading(false);
        })();
    };



    



    const toggleProSelection = (contact) => {
        try {
            const contactId = contact?.id;
            const isSelected = selectedPros.includes(contactId);
            
            console.log(isSelected);

            if (isSelected) {
                // Deselect: Remove from state and database
                setSelectedPros((prev) => {return prev.filter(id => id !== contactId);});
                deleteContactOnDb(contactId);
                
            } else {
                // Select: Add to state and database
                setSelectedPros((prev) => {return [...prev, contactId];});
                insertContactOnDb(contact);
            }
        }catch(e) {
            console.log(e);
        };
    };


    const renderContactItem = ({ item }) => {
        const isPro = selectedPros.includes(item?.id || 0);
        const phoneNumber = item && item.phoneNumbers && item.phoneNumbers.length > 0
            ? item.phoneNumbers[0].number
            : 'Pas de numéro de téléphone';

        return (
            <TouchableOpacity
                style={[
                    styles.contactItem,
                    isPro ? styles.selectedContactItem : {},
                ]}
                onPress={() => toggleProSelection(item)}
            >
                <View style={styles.contactInfo}>
                    <Text style={{...styles.contactName
                        , fontFamily: "OpenSansBold", fontSize: 18}}>{item?.name || "unknown"}</Text>
                    <Text style={{...styles.contactPhone
                        , fontFamily: "OpenSansLight", fontSize: 18
                    }}>{phoneNumber}</Text>
                </View>
                {isPro && (
                    <View style={styles.proLabelContainer}>
                        <Text style={{...styles.proLabel
                            , fontFamily: "OpenSansBold", fontSize: 18}}>PRO</Text>
                    </View>
                )}
            </TouchableOpacity>
        );
    };



    if (loading) {
        return (
            <View style={{...styles.container, alignItems: "center", justifyContent: "center", backgroundColor: "white", width: "100%"}}>
                <ActivityIndicator size={30} color={appMainColor}/>
                <Text style={{fontFamily: "OpenSansRegular", fontSize: 18}}>Chargement contacts...</Text>
            </View>
        );
    }

    return (
            <View style={styles.container}>
                <View style={{flexDirection: "column", width: "100%", height: "100%"}}>
                    <View style={{flexDirection: "column", backgroundColor: lightAppMainColor}}>
                        <TouchableOpacity onPress={() => {
                                setIsProsContactsSelectionModalVisible(false); 
                                setHasSearchedProsOnZDP(false);
                                }} style={{...styles.btn, marginBottom: 0, marginVertical: 10}}>
                                <Ionicons name='arrow-back' color={appMainColor} size={30} />
                                <Text style={{fontFamily: "OpenSansBold", fontSize:20, color: appMainColor}}>
                                {" Retour"}
                                </Text>
                        </TouchableOpacity>
                                                    
                        <View style={{paddingTop: 30, paddingBottom: 20, borderBottomWidth: 2}}>
                            <View style={{flexDirection: "row", justifyContent: "flex-start", alignItems: "center"}}>
                                <Ionicons name='people-circle' color="black" size={50} />
                                <Text style={{...styles.header2, paddingLeft: 10
                                    , fontFamily: "OpenSansBold", fontSize: 18
                                }}>Selectionnes tes contacts Pros:</Text>
                            </View>
                            <Text style={{...styles.header4
                                , fontFamily: "OpenSansBold", fontSize: 15}}>tailleurs, ateliers, boutiquiers, horlogiers</Text>
                        </View>
                    </View>

                    {isSearchInputVisible &&
                        <View style={{width: "100%", backgroundColor: "white"}}>
                            <TextInput
                                placeholder = {"écrire ici ..."}
                                value = {textInput}
                                onChangeText = {onChangeTextInput}
                                style = {{...styles.inputText, alignSelf: "center", fontFamily: "OpenSansRegular", fontSize: 18}}
                            />
                        </View>
                    }

                    <FlatList style={{flex: 1}}
                        data={(filteredContacts && (filteredContacts.length > 0) && filteredContacts)}
                        keyExtractor={(item) => item.id}
                        renderItem={renderContactItem}
                        ListEmptyComponent={(contacts && contacts.length> 0) ?
                            <Text style={{...styles.emptyList
                                , fontFamily: "OpenSansRegular", fontSize: 20}}>{"Pas de contacts trouvés."}</Text>
                            :
                            <View style={{flexDirection: "column", alignItems: "center", justifyContent: "flex-start"}}>
                                <Text style={{...styles.emptyList
                                    , fontFamily: "OpenSansRegular", fontSize: 18
                                }}>{"Pour te permettre de sélectionner tes Contacts Pros et visiter leurs boutiques ou ateliers, ZoneDesPros a besoin de te lister tes contacts. Donnes-lui l’autorisation.\n\n"} <Text style={{fontSize: 15, color: "gray"}}>Vos contacts ne sont pas stockés dans nos serveurs.</Text></Text>
                                <TouchableOpacity style={{...styles.btn, backgroundColor: green}}
                                    onPress = {() => {setLoading(true); loadingContactsConfiguration();}}>
                                    <Ionicons name='add-circle-outline' color={"black"} size={30} />
                                    <Text style={{...styles.btnText, color: "black"
                                        , fontFamily: "OpenSansBold", fontSize: 18
                                    }}>
                                        {" "}Autoriser l'affichage
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        }
                        ListFooterComponent={(filteredContacts && (filteredContacts.length > 0) ? 
                                <View style={{height: 70, width: "100%", backgroundColor: "white"}}></View> : null)}
                    />

                    

                    <View style = {{ width: "100%", height: 70 , bottom: 0, backgroundColor: lightAppMainColor
                        , flexDirection: "row", justifyContent: "space-around", alignItems: "center", borderTopWidth: 2}}>
                        <TouchableOpacity style = {styles.floatingButton} onPress = {() => {
                            if(isSearchInputVisible) {
                                setIsSearchInputVisible(false);
                                setTextInput("");
                                performFilterList("");
                            }else{
                                setIsSearchInputVisible(true);
                            }
                        }}>
                            <Ionicons name = "search-outline" size = {30} color = {appMainColor} />
                        </TouchableOpacity>

                        <TouchableOpacity style = {styles.floatingButton} onPress = {() => {isProFilteringActive ? performFilterPros(false) : performFilterPros(true) }}>
                            {isProFilteringActive ? 
                                <Ionicons name = "add-circle-outline" size = {30} color = {appMainColor} />
                                : <Text style={{fontSize: 14, color: appMainColor, fontFamily: "OpenSansBold"}}>PRO</Text> 
                            }
                        </TouchableOpacity>

                        <TouchableOpacity style = {styles.floatingButton} onPress = {() => {
                                setIsProsContactsSelectionModalVisible(false);
                                performFilterList("");
                                setHasSearchedProsOnZDP(false);
                            }}>
                            <Ionicons name = "home-outline" size = {30} color = {appMainColor} />
                        </TouchableOpacity>

                        <TouchableOpacity style = {styles.floatingButton} onPress = {() => {setLoading(true); loadingContactsConfiguration();}}>
                            <Ionicons name = "reload-outline" size = {30} color = {appMainColor} />
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
    );


    // ... rest of your component
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'white',
        width: "100%",
        height: "100%"
    },
    header: {
        fontSize: 24,
        textAlign: 'center',
        color: '#333',
    },
    header2: {
        fontSize: 20,
        textAlign: 'center',
        color: '#333',
    },
    header3: {
        fontSize: 18,
        textAlign: 'center',
        color: '#333',
    },
    header4: {
        fontSize: 15,
        textAlign: 'center',
        color: '#333',
    },
    contactItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 15,
        paddingHorizontal: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
        backgroundColor: 'white',
    },
    selectedContactItem: {
        backgroundColor: '#e6ffe6', // Light green background for selected items
        borderColor: '#00cc00',
        borderWidth: 1,
    },
    contactInfo: {
        flex: 1,
    },
    contactName: {
        fontSize: 18,
        color: '#333',
    },
    contactPhone: {
        fontSize: 14,
        color: '#666',
        marginTop: 4,
    },
    proLabelContainer: {
        marginLeft: 10,
        backgroundColor: '#00cc00', // Green background for PRO label
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 5,
    },
    proLabel: {
        color: '#fff',
        fontSize: 12,
    },
    emptyList: {
        textAlign: 'center',
        marginTop: 50,
        fontSize: 16,
        color: 'black',
        padding: 10
    },
    floatingButton: {
         padding: 10, 
         backgroundColor: "black", 
         borderRadius: 100, 
         width: 50, 
         height: 50,
         justifyContent: "center",
         alignItems: "center" 
    }, 
    inputText: { 
        width: "70%", 
        height: 50,
        backgroundColor: "white",
        borderColor: appMainColor,
        borderWidth: 2,
        borderRadius: 6,
        padding: 10,
        marginVertical: 10,
        alignSelf: "center",
        fontSize: 18
    },
    btn:{
        flexDirection: "row",
        justifyContent: 'center',
        alignItems: 'center',
        alignSelf: "center",
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 10,
        borderColor: 'black',
        borderWidth: 1,
        backgroundColor: 'black',
        marginTop: 20,
        marginBottom: 20
    },
    btnText:{
        fontSize: 18,
        color: appMainColor
    },
});



export default ProsContactsSelection;