// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDw8_ugavkB1VsXkJYIxgYZ7zTjaX1Sonk",
  authDomain: "e-commerce-f81b0.firebaseapp.com",
  projectId: "e-commerce-f81b0",
  storageBucket: "e-commerce-f81b0.firebasestorage.app",
  messagingSenderId: "857726341619",
  appId: "1:857726341619:web:79a3688e02511001388286",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const fireDB = getFirestore(app);
const auth = getAuth(app);

export { fireDB, auth };
