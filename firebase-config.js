// Import the functions you need from the SDKs
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-firestore.js";

// Your web app's Firebase configuration
// IMPORTANT: Replace this with the config object from your Firebase project
const firebaseConfig = {
  apiKey: "AIzaSyDr4cV09L6mgBEJJt1AdUmmDDV7dWYhCEQ",
  authDomain: "navonamesh-bharatam.firebaseapp.com",
  projectId: "navonamesh-bharatam",
  storageBucket: "navonamesh-bharatam.firebasestorage.app",
  messagingSenderId: "669729328528",
  appId: "1:669729328528:web:5bc742e264324921a93715"
  };

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export the Firebase services you want to use in other files
export const auth = getAuth(app);
export const db = getFirestore(app);