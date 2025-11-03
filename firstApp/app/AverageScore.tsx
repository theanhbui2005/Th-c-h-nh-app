import React, { useState } from "react";
import { Button, StyleSheet, Text, TextInput, View } from "react-native";

export default function AverageScore() {
  const [math, setMath] = useState("");
  const [physics, setPhysics] = useState("");
  const [chemistry, setChemistry] = useState("");
  const [average, setAverage] = useState<string | number | null>(null);

  const calculateAverage = () => {
    if (!math || !physics || !chemistry) {
      setAverage("Vui lòng nhập đủ điểm 3 môn!");
      return;
    }

    const avg = (
      (parseFloat(math) + parseFloat(physics) + parseFloat(chemistry)) /
      3
    ).toFixed(2);

    setAverage(avg);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>TÍNH ĐIỂM TRUNG BÌNH</Text>

      <TextInput
        style={styles.input}
        placeholder="Nhập điểm Toán"
        keyboardType="numeric"
        value={math}
        onChangeText={setMath}
      />

      <TextInput
        style={styles.input}
        placeholder="Nhập điểm Lý"
        keyboardType="numeric"
        value={physics}
        onChangeText={setPhysics}
      />

      <TextInput
        style={styles.input}
        placeholder="Nhập điểm Hóa"
        keyboardType="numeric"
        value={chemistry}
        onChangeText={setChemistry}
      />

      <Button title="Tính điểm" onPress={calculateAverage} />

      {average !== null && (
        <Text style={styles.result}>
             {  average ? `Điểm trung bình: ${average}` : ""}
        </Text>

      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },


  title: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  input: {
  borderWidth: 1,
  borderColor: "#ccc",
  padding: 10,
  borderRadius: 8,
  marginBottom: 10,
  color: "#e40101ff",          
  backgroundColor: "#fff" 
},

   result: {
  fontSize: 18,
  fontWeight: "bold",
  marginTop: 10,
  color: "#dd0000ff",          
  textAlign: "center",
  },
});
