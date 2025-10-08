import React, { useEffect, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth, db } from "./config/firebaseConfig";
import { ref, onValue } from "firebase/database";

import LoginScreen from "./screens/LoginScreen";
import RegisterScreen from "./screens/RegisterScreen";
import ProductsScreen from "./screens/ProductsScreen";
import ProductDetailScreen from "./screens/ProductDetailScreen";
import CartScreen from "./screens/CartScreen";
import { Ionicons } from "@expo/vector-icons";
import { Button, Alert } from "react-native";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function useCart() {
  const [cart, setCart] = useState({});
  const userId = auth.currentUser?.uid;

  useEffect(() => {
    if (!userId) {
      setCart({});
      return;
    }

    const cartRef = ref(db, `carts/${userId}`);
    const unsubscribe = onValue(cartRef, (snapshot) => {
      setCart(snapshot.val() || {});
    });

    return () => unsubscribe();
  }, [userId, auth.currentUser]);

  return cart;
}

function MainAppTabs() {
  const cart = useCart();
  const handleLogout = () => {
    signOut(auth).catch((error) => Alert.alert("Logout Error", error.message));
  };

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === "ProductsTab") {
            iconName = focused ? "home" : "home-outline";
          } else if (route.name === "Cart") {
            iconName = focused ? "cart" : "cart-outline";
          }
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: "#007bff",
        tabBarInactiveTintColor: "gray",
        headerStyle: { backgroundColor: "#007bff" },
        headerTintColor: "#fff",
      })}
    >
      <Tab.Screen
        name="ProductsTab"
        component={ProductsScreen}
        options={{
          title: "ShopEZ Products",
          headerRight: () => <Button onPress={handleLogout} title="Logout" color="#fff" />,
        }}
      />
      <Tab.Screen
        name="Cart"
        options={{
          title: "Your Cart",
          tabBarBadge: Object.keys(cart).length > 0 ? Object.keys(cart).length : null,
        }}
      >
        {(props) => <CartScreen {...props} cart={cart} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return unsubscribe; 
  }, []); 


  if (loading) return null;

  return (
    <NavigationContainer>
      <Stack.Navigator>
        {user ? (
          <><Stack.Screen
              name="Main"
              component={MainAppTabs}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="ProductDetail"
              component={ProductDetailScreen}
              options={{
                title: "Product Details",
                headerStyle: { backgroundColor: "#007bff" },
                headerTintColor: "#fff",
              }}
            />
          </>
        ) : (
          <>
            <Stack.Screen
              name="Login"
              component={LoginScreen}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Register"
              component={RegisterScreen}
              options={{ headerShown: false }}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
