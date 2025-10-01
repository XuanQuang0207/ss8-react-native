import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect, useState } from 'react';
import { Alert, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const KEY_TASKS= "TASKS";

interface Task{
  id: number,
  name: string,
  status: boolean
}

export default function Bai5() {
  const [inputValue, setInputValue]=useState<string>("")
  const [tasks, setTasks]=useState<Task[]>([]);

  useEffect(()=>{
    const loadTasks = async()=>{
      const storedTasks = await AsyncStorage.getItem(KEY_TASKS) 
      if(storedTasks){
        setTasks(JSON.parse(storedTasks))
      }
    }
  },[])

  const handleAddTask = async() => {
    try {
      const newTask:Task={
        id: Math.ceil(Math.random()*100000),
        name: inputValue,
        status: false
      }
      const taskClones = [...tasks, newTask];
      setTasks(taskClones);
      // luu du lieu len storage
      AsyncStorage.setItem(KEY_TASKS, JSON.stringify(taskClones))
      Alert.alert("Thanh cong", "Them cong viec thanh cong")
      setInputValue("")
    } catch (error) {
      Alert.alert("Loi", "That bai")
    }
  }

  const deleteTask =(id:number) =>{
    try {
      // loc ra danh sach cac cong viec khac voi id can xoa
      const deleted = tasks.filter(t=>t.id !== id);
      setTasks(deleted)
      AsyncStorage.setItem(KEY_TASKS, JSON.stringify(deleted))
      Alert.alert("Thanh cong", "xoa cong viec thanh cong")
      setInputValue("")
    } catch (error) {
      Alert.alert("Loi", "That bai")
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        <TextInput
          value={inputValue}
          placeholder="Thêm công việc mới..."
          style={styles.input}
          onChangeText={(value)=>setInputValue(value)}
        />
        <TouchableOpacity onPress={handleAddTask} style={styles.addButton}>
          <Text style={styles.addButtonText}>THÊM</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.todoItem}>
            <Text style={styles.todoText}>{item.name}</Text>
            <TouchableOpacity onPress={()=>deleteTask(item.id)}>
              <Text style={styles.deleteButton}>✕</Text>
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={<Text>Chua co cong viec nao</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  inputContainer: {
    flexDirection: "row",
    marginBottom: 16,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 4,
    paddingHorizontal: 10,
    height: 40,
  },
  addButton: {
    marginLeft: 8,
    backgroundColor: "#2e6ef7",
    borderRadius: 4,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 12,
  },
  addButtonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  todoItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 6,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  todoText: {
    fontSize: 16,
  },
  deleteButton: {
    fontSize: 20,
    color: "red",
    fontWeight: "bold",
  },
});