
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDNtSAuU-Xd1YqsHBJsv4IX6oEFD1G-xfE",
  authDomain: "moviebooking-530b1.firebaseapp.com",
  projectId: "moviebooking-530b1",
  storageBucket: "moviebooking-530b1.firebasestorage.app",
  messagingSenderId: "185381927377",
  appId: "1:185381927377:web:45a8b788972a582b4f48f0",
  measurementId: "G-7P6H68805E" 
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
