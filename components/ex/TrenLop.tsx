import { default as AsyncStorage, default as AsyncStorege } from "@react-native-async-storage/async-storage";
import React from 'react';
import { Alert, Button, SafeAreaView, Text, View } from 'react-native';

const KEY_USERNAME = "USER_NAME";

// tao cac hang so la cac Key cua Storage
const KEY_USER="USER_NAME"

export default function TrenLop() {
    const saveObjectData = async(
      key:string, 
      value:{id: number, name: string, age: number}) => {
        try {
          // chuyển đổi dữ liệu từ dạng JS sang JSON
          const convertedData = JSON.stringify(value)

          await AsyncStorege.setItem(key, convertedData)
          Alert.alert("Thanh cong", "Luu du lieu thanh cong")
        } catch (error: unknown) {
          Alert.alert("Canh bao", "luu du lieu that bai")
        }
    }

    const saveStringData = async(key:string, value:string) => {
        try {
          await AsyncStorege.setItem(key, value)
          Alert.alert("Thanh cong", "Luu du lieu thanh cong")
        } catch (error: unknown) {
          Alert.alert("Canh bao", "luu du lieu that bai")
        }
    }

    const readData=async(key:string)=>{
      try {
        // lay du lieu tu storage thong qua key
        const value = await AsyncStorege.getItem(key)
        console.log("Tat ca key: ", await AsyncStorege.getItem(key));
        
        if (value!==null){
          console.log(value);
          
        }else{
          Alert.alert("Canh bao", `luu du lieu that bai: ${key}`)
        }
      } catch (error:unknown) {
          Alert.alert("Canh bao", "luu du lieu that bai: ",)
      }
    }

    // Thao tác xóa 1 dữ liệu 
    const deleteSingleData=async(key:string)=>{
      try {
        // Lấy key từ storage về 
        const keyName = (await AsyncStorage.getAllKeys()).find(k=>k === key);
        if(keyName){
          await AsyncStorage.removeItem(key)
          Alert.alert("Thành công", "xóa dữ liệu thành công");
        }else{
          Alert.alert("Lỗi", "k tìm thấy dữ liệu cần xóa");
        }
      } catch (error) {
        Alert.alert("Lỗi", "lỗi")
      }
    }

    // Thao tác xóa 1 dữ liệu 
    const deleteAllData=async()=>{
      try {
          await AsyncStorage.clear()
          Alert.alert("Thành công", "xóa tất cả dữ liệu thành công");
      } catch (error) {
        Alert.alert("Lỗi", "lỗi")
      }
    }

    // lấy tất cả các key có trong storage
    const getAllKey=()=>{
      console.log(AsyncStorage.getAllKeys());
    }

  return (
    <SafeAreaView>
        <View>
            <Text>Home</Text>
            <Button title="Luu du lieu dang chuoi" onPress={()=>saveStringData(KEY_USERNAME,"NVA")}></Button>
            <Button title="Lay du lieu" onPress={()=>readData(KEY_USERNAME)}></Button>
        
            <Button title="Luu du lieu dang Object" onPress={()=>saveObjectData(KEY_USER, {
              id: 1,
              name: "Nguyen Van A",
              age: 20
            })}></Button>

            <Button title="Xóa 1 key" onPress={()=>deleteSingleData(KEY_USER)}></Button>
            <Button title="Xóa hết" onPress={()=>deleteAllData()}></Button>
        
            <Button title="lấy tất cả key" onPress={()=>getAllKey()}></Button>
        
        
        
        
        </View>
    </SafeAreaView>
  )
}