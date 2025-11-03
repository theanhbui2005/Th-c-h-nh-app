import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function StudentDetailScreen({ route }: any) {
  const { name, class: className } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Thông tin sinh viên</Text>
      <Text style={styles.item}>Họ và tên: {name}</Text>
      <Text style={styles.item}>Lớp: {className}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 20 },
  item: { fontSize: 16, marginBottom: 10 },
});
