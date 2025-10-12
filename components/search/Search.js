import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { appMainColor } from "../../assets/constants";
import CustomInput from "../customInput/CustomInput";

const Search = ({ onSearch, search, setSearch }) => {
  return (
    <View style={styles.search}>
      <CustomInput
        placeholder="n° téléphone ou nom"
        value={search}
        onChange={setSearch}
      />

      <TouchableOpacity style={styles.buttonTagFilter}
                        onPress={onSearch}
        >
            <Text style={styles.textTagFilter}>{"Rechercher"}</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  search: {
    flexDirection: "row",
    justifyContent: "space-around",
    flexWrap: "nowrap",
    marginLeft: 20,
    marginRight: 20,
    marginBottom: 5,
  },
  buttonTagFilter: {
    backgroundColor: "black",
    borderRadius: 5,
    marginHorizontal: 10,
    marginVertical: 5,
    justifyContent: "center",
    alignItems: "center",
  },
  textTagFilter: {
    fontWeight: "bold",
    color: appMainColor,
    paddingHorizontal: 5,
    paddingVertical: 2
  },
});

export default Search;
