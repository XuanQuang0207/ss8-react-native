import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect, useState } from "react";
import { StyleSheet, Switch, Text, TextInput, View } from "react-native";

interface Settings {
  username: string;
  email: string;
  notificationsEnabled: boolean;
}

export default function Bai6() {
  const [settings, setSettings] = useState<Settings>({
    username: "Guest",
    email: "",
    notificationsEnabled: true,
  });

  useEffect(() => {
    const loadSettings = async () => {
      try {
        const stored = await AsyncStorage.getItem("userSettings");
        if (stored) {
          setSettings(JSON.parse(stored));
        }
      } catch (error) {
        console.log("Lỗi khi load settings:", error);
      }
    };
    loadSettings();
  }, []);

  const saveSettings = async (newSettings: Settings) => {
    try {
      setSettings(newSettings);
      await AsyncStorage.setItem("userSettings", JSON.stringify(newSettings));
    } catch (error) {
      console.log("Lỗi khi lưu settings:", error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cài đặt người dùng</Text>

      <Text style={styles.label}>Tên hiển thị</Text>
      <TextInput
        style={styles.input}
        value={settings.username}
        onChangeText={(text) => saveSettings({ ...settings, username: text })}
        placeholder="Nhập tên hiển thị"
      />

      <Text style={styles.label}>Email</Text>
      <TextInput
        style={styles.input}
        value={settings.email}
        onChangeText={(text) => saveSettings({ ...settings, email: text })}
        placeholder="Nhập email"
        keyboardType="email-address"
      />

      <View style={styles.switchRow}>
        <Text style={styles.label}>Nhận thông báo</Text>
        <Switch
          value={settings.notificationsEnabled}
          onValueChange={(val) =>
            saveSettings({ ...settings, notificationsEnabled: val })
          }
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f9f9f9",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    marginTop: 15,
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    backgroundColor: "white",
  },
  switchRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 20,
  },
});