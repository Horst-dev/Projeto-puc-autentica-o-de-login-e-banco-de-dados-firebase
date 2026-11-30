import firebase from "firebase/app";
import "firebase/auth";
import "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCmuUyVHgB-EOgO0xe3-rma3kMt2MU2TEs",
  authDomain: "avaliativa-2-puc.firebaseapp.com",
  projectId: "avaliativa-2-puc",
  storageBucket: "avaliativa-2-puc.firebasestorage.app",
  messagingSenderId: "771133879982",
  appId: "1:771133879982:web:ef0a4a6607a4a3d02f9f3f",
  measurementId: "G-JHE2WVG1WB",
};

export const createUser = (email, senha) => {
  return firebase.auth().createUserWithEmailAndPassword(email, senha);
};

if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

export default firebase;
