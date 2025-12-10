// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAeilqNlIflUEgY7Ir1l7lHn1rKeJLs4aI",
  authDomain: "ecommerce-react-17729.firebaseapp.com",
  projectId: "ecommerce-react-17729",
  storageBucket: "ecommerce-react-17729.firebasestorage.app",
  messagingSenderId: "534120294996",
  appId: "1:534120294996:web:f380833f4b977dd00cdbc1",
  measurementId: "G-XHNJG1HVTG"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);