import React from 'react';
import {Modal, StyleSheet, Text, TouchableOpacity, View, ScrollView} from 'react-native';
import { blue, gray, green } from "../../../assets/constants";


const MyModal = ({modalVisible, setModalVisible, content}) => {
    return (
      <View style={styles.centeredView}>
        <ScrollView>
        <Modal
          animationType="slide"
          transparent={true}
          visible={modalVisible}
          onRequestClose={() => {
            setModalVisible(!modalVisible);
          }}>
          <View style={styles.centeredView}>
            <View style={styles.modalView}>
              {content}
              <TouchableOpacity
                style={[styles.button, styles.buttonClose, {marginTop: 10}]}
                onPress={() => setModalVisible(!modalVisible)}>
                <Text style={styles.textStyle}>Quitter</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
        </ScrollView>
      </View>
    );
  };
  
  const styles = StyleSheet.create({
    centeredView: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: 22,
    },
    modalView: {
      margin: 20,
      backgroundColor: 'white',
      borderRadius: 20,
      padding: 35,
      alignItems: 'center',
      elevation: 5,
    },
    button: {
      borderRadius: 10,
      padding: 10,
      elevation: 2,
    },
    buttonOpen: {
      backgroundColor: '#F194FF',
    },
    buttonClose: {
      backgroundColor: green,
    },
    textStyle: {
      color: 'white',
      textAlign: 'center',
    },
    modalText: {
      marginBottom: 15,
      textAlign: 'center',
    },
  });
  
  export default MyModal;