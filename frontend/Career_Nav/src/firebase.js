// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDePOfduIegsKPFVjx30Sf_mgJJUB83PdM",
  authDomain: "auth-test-1-8bdef.firebaseapp.com",
  projectId: "auth-test-1-8bdef",
  storageBucket: "auth-test-1-8bdef.firebasestorage.app",
  messagingSenderId: "1051619503853",
  appId: "1:1051619503853:web:c5ca1f010232011768e6e4",
  measurementId: "G-72TOWWB49L"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
