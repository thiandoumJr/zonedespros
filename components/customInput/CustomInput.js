import { StyleSheet, TextInput } from "react-native";
import { appMainColor } from "../../../assets/constants";

const CustomInput = ({ value='', onChange, placeholder, secureTextEntry }) => {
  return (
      <TextInput
        placeholder={placeholder}
        value={value}
        onChangeText={onChange}
        secureTextEntry={secureTextEntry}
        style={styles.input}
      />
  );
};
const styles = StyleSheet.create({
  input: {
    width: "72%",
    backgroundColor: "white",

    borderColor: appMainColor,
    borderWidth: 1,
    borderRadius: 6,

    padding: 5,

    marginVertical: 5,
    elevation: 17,
    fontSize: 20,
    
  },
});
export default CustomInput;
