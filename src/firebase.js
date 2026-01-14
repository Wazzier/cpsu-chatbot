// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

// Your Firebase config (same as in header.jsx)
const firebaseConfig = {
  apiKey: "AIzaSyB3W3hZYGFL_SXJzTqWwefyzcUniSfATDg",
  authDomain: "cpsu-chathat-b997c.firebaseapp.com",
  projectId: "cpsu-chathat-b997c",
  storageBucket: "cpsu-chathat-b997c.appspot.com",
  messagingSenderId: "70925957864",
  appId: "1:70925957864:web:dd09bfebfbc13184e2e75d",
  measurementId: "G-TTV8RVCKEG"
};

// Initialize Firebase **only once**
const app = initializeApp(firebaseConfig);
getAnalytics(app); // optional

// Export the services you need
export const auth = getAuth(app);
export const db = getFirestore(app);

// Optional: export the app itself if needed somewhere
export default app;