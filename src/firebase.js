import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCCywb9VZa_7DzKlscOpNUoxs4sFAodu6c.",       
  authDomain: "task7-4d54c.firebaseapp.com",
  projectId: "task7-4d54c",
  storageBucket: "task7-4d54c.appspot.com",
  messagingSenderId: "793736359407",
  appId: "1:793736359407:web:a3546bd90af220e159a1a",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;
