import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect, useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function Bai4() {
  const [name, setName] = useState<string>("");
  const [savedName, setSavedName] = useState<string | null>(null);

  useEffect(() => {
    const loadName = async () => {
      try {
        const storedName = await AsyncStorage.getItem("userName");
        if (storedName) {
          setSavedName(storedName);
        }
      } catch (error) {
        console.log("Lỗi khi lấy dữ liệu:", error);
      }
    };
    loadName();
  }, []);

  const handleSave = async () => {
    if (!name.trim()) return;
    try {
      await AsyncStorage.setItem("userName", name);
      setSavedName(name);
      setName("");
    } catch (error) {
      console.log("Lỗi khi lưu dữ liệu:", error);
    }
  };

  const handleRemove = async () => {
    try {
      await AsyncStorage.removeItem("userName");
      setSavedName(null);
    } catch (error) {
      console.log("Lỗi khi xóa dữ liệu:", error);
    }
  };

  return (
    <View style={styles.container}>
      {savedName ? (
        <>
          <Text style={styles.welcome}>Chào mừng trở lại, {savedName}!</Text>
          <TouchableOpacity style={[styles.button, { backgroundColor: "red" }]} onPress={handleRemove}>
            <Text style={styles.buttonText}>Quên tôi</Text>
          </TouchableOpacity>
        </>
      ) : (
        <>
          <Text style={styles.label}>Nhập tên của bạn:</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="Nhập tên..."
          />
          <TouchableOpacity style={styles.button} onPress={handleSave}>
            <Text style={styles.buttonText}>Lưu</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  label: {
    fontSize: 18,
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: "#aaa",
    borderRadius: 8,
    width: "80%",
    padding: 10,
    marginBottom: 15,
  },
  button: {
    backgroundColor: "#007BFF",
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 8,
    marginTop: 10,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
  },
  welcome: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 15,
  },
});