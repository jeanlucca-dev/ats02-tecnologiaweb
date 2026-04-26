// src/services/firebase.js
// ─────────────────────────────────────────────────────────────
// ATENÇÃO: substitua os valores abaixo pelas credenciais do
// seu projeto no Firebase Console → Configurações do projeto
// ─────────────────────────────────────────────────────────────
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCfLxs1TrqcSRHpgopX2SgzjzYDX-Qzidk",
  authDomain: "ats02-pucpr.firebaseapp.com",
  projectId: "ats02-pucpr",
  storageBucket: "ats02-pucpr.firebasestorage.app",
  messagingSenderId: "674061226481",
  appId: "1:674061226481:web:42a8e8f472909e1ecf7450",
  measurementId: "G-MNS0QQT3SE",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
