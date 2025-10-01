import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect, useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";

export default function Bai3() {
  const [count, setCount] = useState<number>(0);

  useEffect(() => {
    const loadCount = async () => {
      try {
        const storedValue = await AsyncStorage.getItem("counter");
        if (storedValue !== null) {
          setCount(Number(storedValue)); 
        }
      } catch (error) {
        console.log("Lỗi khi load counter:", error);
      }
    };
    loadCount();
  }, []);

  const saveCount = async (value: number) => {
    try {
      await AsyncStorage.setItem("counter", value.toString());
    } catch (error) {
      console.log("Lỗi khi lưu counter:", error);
    }
  };

  const increase = () => {
    const newValue = count + 1;
    setCount(newValue);
    saveCount(newValue);
  };

  const decrease = () => {
    const newValue = count - 1;
    setCount(newValue);
    saveCount(newValue);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Giá trị hiện tại: {count}</Text>
      <View style={styles.buttonGroup}>
        <Button title="Tăng" onPress={increase} />
        <Button title="Giảm" onPress={decrease} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    fontSize: 24,
    marginBottom: 20,
  },
  buttonGroup: {
    flexDirection: "row",
    gap: 20, 
  },
});