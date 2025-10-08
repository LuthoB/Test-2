import React, { useEffect, useState } from "react";
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { auth, db } from "../config/firebaseConfig";
import { ref, remove, update } from "firebase/database";
import { useFocusEffect } from "@react-navigation/native";

export default function CartScreen({ cart = {} }) {
  const handleRemove = async (productId) => {
    const userId = auth.currentUser?.uid;
    if (!userId) return;
    try {
      await remove(ref(db, `carts/${userId}/${productId}`));
    } catch (error) {
      Alert.alert("Error", "Could not remove item.");
    }
  };

  const handleQuantityChange = async (productId, change) => {
    const userId = auth.currentUser?.uid;
    if (!userId) return;
    try {
      const current = cart[productId];
      const newQty = current.quantity + change;
      if (newQty <= 0) {
        return handleRemove(productId);
      }
      await update(ref(db, `carts/${userId}/${productId}`), { quantity: newQty });
    } catch (error) {
      Alert.alert("Error", "Could not update quantity.");
    }
  };

  const cartItems = Object.entries(cart);
  const total = cartItems.reduce(
    (sum, [id, item]) => sum + item.price * item.quantity,
    0
  );

  return (
    <View style={styles.container}>
      {cartItems.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Your cart is empty.</Text>
        </View>
      ) : (
        <FlatList
          data={cartItems}
          keyExtractor={([id]) => id}
          renderItem={({ item }) => {
            const [id, product] = item;
            return (
              <View style={styles.item}>
                <Image source={{ uri: product.image }} style={styles.image} />
                <View style={styles.info}>
                  <Text style={styles.title}>{product.title}</Text>
                  <Text style={styles.price}>${product.price.toFixed(2)}</Text>
                  <View style={styles.actions}>
                    <View style={styles.quantitySelector}>
                      <TouchableOpacity style={styles.quantityButton} onPress={() => handleQuantityChange(id, -1)}>
                        <Text style={styles.quantityButtonText}>-</Text>
                      </TouchableOpacity>
                      <Text style={styles.qty}>{product.quantity}</Text>
                      <TouchableOpacity style={styles.quantityButton} onPress={() => handleQuantityChange(id, 1)}>
                        <Text style={styles.quantityButtonText}>+</Text>
                      </TouchableOpacity>
                    </View>
                    <TouchableOpacity onPress={() => handleRemove(id)}>
                      <Text style={styles.removeText}>Remove</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            );
          }}
        />
      )}
      {cartItems.length > 0 && (
        <View style={styles.footer}>
          <Text style={styles.total}>Total: ${total.toFixed(2)}</Text>
          <TouchableOpacity style={styles.checkoutButton} onPress={() => Alert.alert("Checkout", "This feature is not yet implemented.")}>
            <Text style={styles.checkoutButtonText}>Proceed to Checkout</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f9fa" },
  emptyContainer: { flex: 1, justifyContent: "center", alignItems: "center" },
  emptyText: { fontSize: 18, color: "#6c757d" },
  item: {
    flexDirection: "row",
    backgroundColor: "#fff",
    marginVertical: 5,
    marginHorizontal: 10,
    padding: 15,
    borderRadius: 10,
    elevation: 1,
  },
  image: { width: 60, height: 60, resizeMode: "contain" },
  info: { flex: 1, marginLeft: 10 },
  title: { fontWeight: "bold", fontSize: 16, marginBottom: 5 },
  price: { fontSize: 16, color: "#333" },
  actions: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
  },
  quantitySelector: {
    flexDirection: "row",
    alignItems: "center",
  },
  quantityButton: {
    width: 30,
    height: 30,
    backgroundColor: "#e9ecef",
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
  },
  quantityButtonText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  qty: { marginHorizontal: 15, fontSize: 16, fontWeight: "bold" },
  removeText: {
    color: "#dc3545",
    fontSize: 14,
    fontWeight: "600",
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
    borderColor: "#ddd",
    backgroundColor: "#fff",
  },
  total: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "right",
    marginBottom: 15,
  },
  checkoutButton: {
    height: 50,
    backgroundColor: "#28a745",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
  },
  checkoutButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});
