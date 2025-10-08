import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyBl1ONRPvwP3vo6HxF8SgQr8GdmMBTHgew",
  authDomain: "shopez-ef349.firebaseapp.com",
  databaseURL: "https://shopez-ef349-default-rtdb.firebaseio.com",
  projectId: "shopez-ef349",
  storageBucket: "shopez-ef349.appspot.com",
  messagingSenderId: "1072133493429",
  appId: "1:1072133493429:web:f323cfa675d10128cfa4fc",
  measurementId: "G-L2VDMJ9D2M"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

export const auth = getAuth(app);
export const db = getDatabase(app);

export default app;
