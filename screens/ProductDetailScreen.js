import React, { useState } from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet, Alert, ScrollView, ActivityIndicator } from "react-native";
import { auth, db } from "../config/firebaseConfig";
import { ref, set, get } from "firebase/database";

export default function ProductDetailScreen({ route, navigation }) {
  const { product } = route.params;
  const [isAdding, setIsAdding] = useState(false);

  const handleAddToCart = async () => {
    const userId = auth.currentUser?.uid;

    if (!userId) {
      Alert.alert("Error", "You must be logged in to add items to the cart.");
      return;
    }

    setIsAdding(true);

    try {
      const cartRef = ref(db, `carts/${userId}/${product.id}`);
      const snapshot = await get(cartRef);
      let quantity = 1;
      if (snapshot.exists()) {
        const data = snapshot.val();
        quantity = data.quantity + 1;
      }

      await set(cartRef, {
        title: product.title,
        price: product.price,
        image: product.image,
        quantity: quantity,
      });

      Alert.alert("Success", `${product.title} has been added to your cart.`);
    } catch (error) {
      Alert.alert("Error", "Could not add to cart. Try again.");
      console.error(error);
    } finally {
      setIsAdding(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.imageContainer}>
        <Image source={{ uri: product.image }} style={styles.image} />
      </View>
      <View style={styles.detailsContainer}>
        <Text style={styles.title}>{product.title}</Text>
        <Text style={styles.price}>${product.price.toFixed(2)}</Text>
        <Text style={styles.description}>{product.description}</Text>
        <TouchableOpacity style={[styles.button, isAdding && styles.buttonDisabled]} onPress={handleAddToCart} disabled={isAdding}>
          {isAdding ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Add to Cart</Text>
          )}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  imageContainer: {
    alignItems: "center",
    backgroundColor: "#fff",
    paddingVertical: 20,
  },
  image: { width: "80%", height: 300, resizeMode: "contain" },
  detailsContainer: { padding: 20 },
  title: { fontSize: 22, fontWeight: "bold", marginVertical: 10, color: "#333" },
  price: { fontSize: 20, color: "#28a745", fontWeight: "700", marginBottom: 15 },
  description: { fontSize: 16, color: "#555", lineHeight: 24, marginBottom: 30 },
  button: {
    height: 50,
    backgroundColor: "#007bff",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
  },
  buttonDisabled: {
    backgroundColor: "#a1c9f5",
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});
