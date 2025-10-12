import React from "react";
import { Text, StyleSheet, TouchableOpacity } from "react-native";

const CustomButton = ({
  onPress,
  text,
  type = "PRIMARY",
  bgColor,
  fgColor,
  disabled,
  onPressOut,
  onPressIn,
}) => {
  return (
    <TouchableOpacity
      disabled={disabled}
      onPress={onPress}
      onPressOut={onPressOut}
      onPressIn={onPressIn}
      style={[
        styles.container,
        styles[`container_${type}`],
        bgColor ? { backgroundColor: bgColor } : {},
      ]}
    >
      <Text
        style={[
          styles.text,
          styles[`text_${type}`],
          fgColor ? { color: fgColor } : {},
        ]}
      >
        {text}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "25%",
    marginVertical: 5,
    alignItems: "center",
    borderRadius: 5,
    justifyContent: "center",
  },

  container_PRIMARY: {
    backgroundColor: "#3B71F3",
    elevation: 17,
  },

  container_SECONDARY: {
    borderColor: "#3B71F3",
    borderWidth: 2,
  },

  container_TERTIARY: {},

  text: {
    fontWeight: "700",
    color: "white",
    paddingHorizontal: 5
  },

  text_SECONDARY: {
    color: "#3B71F3",
  },

  text_TERTIARY: {
    color: "gray",
  },
});

export default CustomButton;
