// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCY91n8hD9gehZSGhhQUa8jDlOOGKF7UQA",
  authDomain: "mental-wellness-recomender.firebaseapp.com",
  projectId: "mental-wellness-recomender",
  storageBucket: "mental-wellness-recomender.appspot.com",
  messagingSenderId: "463397850828",
  appId: "1:463397850828:web:c2dadd6108c6407909fc69",
  measurementId: "G-TQZB97QCFL"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);