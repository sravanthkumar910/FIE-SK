import { getAnalytics } from "firebase/analytics";
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyD5nIiHGxmCGTWqgU1ikpGRp8aOoq9CRvw",
  authDomain: "sk-idea.firebaseapp.com",
  projectId: "sk-idea",
  storageBucket: "sk-idea.firebasestorage.app",
  messagingSenderId: "404658319569",
  appId: "1:404658319569:web:60b6da9fadc632e74215f0",
  measurementId: "G-X0XV3CX13G"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);
export const db = getFirestore(app);
export const auth = getAuth(app);