import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyAR5rlNaPE7h5lnxdJkJJu_lECBhdLBMgQ",
  authDomain: "campuslostandfound-4e94d.firebaseapp.com",
  projectId: "campuslostandfound-4e94d",
  storageBucket: "campuslostandfound-4e94d.firebasestorage.app",
  messagingSenderId: "333500186508",
  appId: "1:333500186508:web:8b4948df4e332935faa0a9",
};


const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);