import React, { useState } from "react";
import { Button, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function StudentListScreen({ navigation }: any) {
  const [students, setStudents] = useState([
    { id: "1", name: "Nguyễn Văn A", class: "12A1" },
    { id: "2", name: "Trần Thị B", class: "11B2" },
  ]);

  const [name, setName] = useState("");
  const [className, setClassName] = useState("");

  const addStudent = () => {
    if (name.trim() === "" || className.trim() === "") return;
    const newStudent = {
      id: Math.random().toString(),
      name,
      class: className,
    };
    setStudents([...students, newStudent]);
    setName("");
    setClassName("");
  };

  return (
    <View style={styles.container}>
      {/* Form thêm sinh viên */}
      <TextInput
        style={styles.input}
        placeholder="Tên sinh viên"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholder="Lớp"
        value={className}
        onChangeText={setClassName}
      />
      <Button title="Thêm" onPress={addStudent} />

      {/* Danh sách sinh viên */}
      <FlatList
        data={students}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.item}
            onPress={() => navigation.navigate("Details", item)}
          >
            <Text style={styles.name}>{item.name}</Text>
            <Text>Lớp: {item.class}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 5,
    marginBottom: 10,
  },
  item: {
    padding: 15,
    backgroundColor: "#f1f1f1",
    borderRadius: 8,
    marginVertical: 5,
  },
  name: { fontSize: 16, fontWeight: "bold" },
});
