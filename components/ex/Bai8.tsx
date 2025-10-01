import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";

interface UserDataV2 {
  user: {
    firstName: string;
    lastName: string;
  };
  version: number;
}

export default function Bai8() {
  const [user, setUser] = useState<UserDataV2 | null>(null);

  useEffect(() => {
    const migrateData = async () => {
      try {
        const stored = await AsyncStorage.getItem("userData");

        if (stored) {
          const parsed = JSON.parse(stored);

          if (parsed.version === 2) {
            console.log("Đã ở cấu trúc V2 ✅");
            setUser(parsed);
            return;
          }

          if (parsed.name) {
            console.log("Phát hiện dữ liệu V1, tiến hành migration...");

            const parts = parsed.name.split(" ");
            const firstName = parts[0];
            const lastName = parts.slice(1).join(" ");

            const migrated: UserDataV2 = {
              user: {
                firstName,
                lastName,
              },
              version: 2,
            };

            await AsyncStorage.setItem("userData", JSON.stringify(migrated));
            setUser(migrated);

            console.log("Migration hoàn tất ✅");
            return;
          }
        } else {
          console.log("Chưa có dữ liệu user, tạo mặc định...");
          const defaultData: UserDataV2 = {
            user: { firstName: "Guest", lastName: "" },
            version: 2,
          };
          await AsyncStorage.setItem("userData", JSON.stringify(defaultData));
          setUser(defaultData);
        }
      } catch (error) {
        console.log("Lỗi khi migrate dữ liệu:", error);
      }
    };

    migrateData();
  }, []);

  return (
    <View style={styles.container}>
      {user ? (
        <Text style={styles.text}>
          Xin chào {user.user.firstName} {user.user.lastName} 👋
        </Text>
      ) : (
        <Text style={styles.text}>Đang tải dữ liệu...</Text>
      )}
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
  },
});