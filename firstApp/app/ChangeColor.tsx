import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function ChangeColor() {
  const [bgColor, setBgColor] = useState("#3498db"); 

  
  const getRandomColor = () => {
    const randomColor =
      "#" + Math.floor(Math.random() * 16777215).toString(16);
    setBgColor(randomColor);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}> Đổi màu nền</Text>


      <View style={[styles.colorBox, { backgroundColor: bgColor }]} />

    
      <TouchableOpacity style={styles.button} onPress={getRandomColor}>
        <Text style={styles.buttonText}>Đổi màu</Text>
      </TouchableOpacity>

      <Text style={styles.colorText}>Màu hiện tại: {bgColor}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 20,
  },
  colorBox: {
    width: 200,
    height: 200,
    borderRadius: 15,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#ccc",
  },
  button: {
    paddingVertical: 10,
    paddingHorizontal: 30,
    backgroundColor: "#2ecc71",
    borderRadius: 10,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  colorText: {
    marginTop: 15,
    fontSize: 16,
    color: "#333",
  },
});
