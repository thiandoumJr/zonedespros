import { AntDesign } from "@expo/vector-icons";
import React from "react";
import {
  Pressable, StyleSheet, Text, TouchableOpacity, View
} from "react-native";
import { appMainColor } from "../../../assets/constants";

const HeaderTitle = ({ item, navigation, title }) => {
  return (
    <View style={styles.bande}>
      <View>
        <TouchableOpacity
          style={styles.left}
          onPress={() => navigation.goBack()}
        >
          <AntDesign name="left" size={40} color="black" />
        </TouchableOpacity>
      </View>
      <View>
        <Text style={{ fontSize: 22, fontWeight: "bold" }}>{title}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  bande: {
    flexDirection: "row",
    backgroundColor: appMainColor,
    height: 80,
    marginBottom: 5,
    alignItems: "center",
    position: 'relative'
  },
  right: {
    fontSize: 15,
  },
  left: {
    alignSelf: "center",
    justifyContent: "center",
  },
  btnQuit:{
    height: 35,
    width: 100,
    borderRadius: 10,
    borderColor: 'black',
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'flex-end',
    backgroundColor: 'red',
    marginRight: 20
  },
   btnText:{
    fontSize: 18,
    color: 'black'
  }
});

export default HeaderTitle;
