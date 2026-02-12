import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCHGob3qzmUrvrf6B4LjQFcI_Kqpi8qm3s",
  authDomain: "musica-4e74f.firebaseapp.com",
  projectId: "musica-4e74f",
  storageBucket: "musica-4e74f.firebasestorage.app",
  messagingSenderId: "977846202345",
  appId: "1:977846202345:web:7649ffcb1bfd5bf69da578",
  measurementId: "G-CRZMWWENSE"
};

const app = !getApps().length
  ? initializeApp(firebaseConfig)
  : getApp();
export const auth = getAuth(app);
export const db = getFirestore(app);