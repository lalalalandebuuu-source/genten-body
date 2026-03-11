import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
const firebaseConfig = {
  apiKey: "AIzaSyDIvyglvYgJxsvAqzICn8tHZmYZjn3-Qd0",
  authDomain: "genten-body.firebaseapp.com",
  projectId: "genten-body",
  storageBucket: "genten-body.firebasestorage.app",
  messagingSenderId: "889062225729",
  appId: "1:889062225729:web:820a3fe478a75f14b8d3c0",
  measurementId: "G-10L6NGV42Y",
};
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);
