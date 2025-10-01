import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect, useState } from "react";
import { StyleSheet, Switch, Text, View } from "react-native";

export default function Bai2() {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);

  useEffect(() => {
    const loadSetting = async () => {
      try {
        const storedValue = await AsyncStorage.getItem("darkMode");
        if (storedValue !== null) {
          setIsDarkMode(JSON.parse(storedValue)); 
        }
      } catch (error) {
        console.log("Lỗi khi load darkMode:", error);
      }
    };
    loadSetting();
  }, []);

  const toggleSwitch = async (value: boolean) => {
    try {
      setIsDarkMode(value);
      await AsyncStorage.setItem("darkMode", JSON.stringify(value)); 
    } catch (error) {
      console.log("Lỗi khi lưu darkMode:", error);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: isDarkMode ? "#222" : "#fff" }]}>
      <Text style={[styles.text, { color: isDarkMode ? "#fff" : "#000" }]}>
        Chế độ ban đêm
      </Text>
      <Switch
        value={isDarkMode}
        onValueChange={toggleSwitch}
        thumbColor={isDarkMode ? "#fff" : "#000"}
        trackColor={{ false: "#767577", true: "#81b0ff" }}
      />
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
    fontSize: 20,
    marginBottom: 10,
  },
});