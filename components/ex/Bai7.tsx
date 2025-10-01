import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect, useState } from "react";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface Product {
  productId: string;
  name: string;
}

interface CartItem extends Product {
  quantity: number;
}

const sampleProducts: Product[] = [
  { productId: "a1", name: "Laptop" },
  { productId: "a2", name: "Điện thoại" },
  { productId: "a3", name: "Tai nghe" },
];

export default function Bai7() {
  const [cart, setCart] = useState<CartItem[]>([]);

  useEffect(() => {
    const loadCart = async () => {
      try {
        const stored = await AsyncStorage.getItem("cart");
        if (stored) {
          setCart(JSON.parse(stored));
        }
      } catch (error) {
        console.log("Lỗi khi load giỏ hàng:", error);
      }
    };
    loadCart();
  }, []);

  const saveCart = async (newCart: CartItem[]) => {
    try {
      setCart(newCart);
      await AsyncStorage.setItem("cart", JSON.stringify(newCart));
    } catch (error) {
      console.log("Lỗi khi lưu giỏ hàng:", error);
    }
  };

  const addToCart = async (product: Product) => {
    try {
      let newCart = [...cart];

      const index = newCart.findIndex((item) => item.productId === product.productId);

      if (index !== -1) {
        newCart[index].quantity += 1;
      } else {
        newCart.push({ ...product, quantity: 1 });
      }

      saveCart(newCart);
    } catch (error) {
      console.log("Lỗi khi thêm vào giỏ:", error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Danh sách sản phẩm</Text>
      {sampleProducts.map((p) => (
        <TouchableOpacity
          key={p.productId}
          style={styles.addButton}
          onPress={() => addToCart(p)}
        >
          <Text style={styles.addButtonText}>+ {p.name}</Text>
        </TouchableOpacity>
      ))}

      <Text style={styles.title}>Giỏ hàng</Text>
      <FlatList
        data={cart}
        keyExtractor={(item) => item.productId}
        renderItem={({ item }) => (
          <Text style={styles.cartItem}>
            {item.name} - SL: {item.quantity}
          </Text>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginVertical: 10,
  },
  addButton: {
    backgroundColor: "#007BFF",
    padding: 10,
    marginVertical: 5,
    borderRadius: 8,
  },
  addButtonText: {
    color: "white",
    fontSize: 16,
  },
  cartItem: {
    fontSize: 16,
    marginVertical: 4,
  },
});