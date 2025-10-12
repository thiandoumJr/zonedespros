import { AntDesign } from "@expo/vector-icons";
import {
  Pressable,
  Text,
  View,
} from "react-native";

const Step = ({title, backward, forward}) => {
    return (
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          marginHorizontal: 20,
        }}
      >
        <Pressable style={{ marginTop: 5, paddingHorizontal: 10}} onPress={backward}>
          <AntDesign name="leftcircleo" size={25} />
        </Pressable>
        <View
          style={{
            alignSelf: "center",
          }}
        >
          <Text
            style={{
              fontWeight: "bold",
              alignSelf: "center",
              fontSize: 18,
              marginTop: 5,
            }}
          >
            {title}
          </Text>
        </View>
        <Pressable style={{ marginTop: 5, paddingHorizontal: 10}} onPress={forward}>
          <AntDesign name="rightcircleo" size={25} />
        </Pressable>
      </View>
    );
  };

  export default Step;