
import { initializeApp } from "firebase/app";
import {getAuth} from "firebase/auth";
import {getFirestore} from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries


const firebaseConfig = {
 apiKey: "AIzaSyD-i_j0KQKs3aRaHQuYVu-uFs6xDDmutpI",
  authDomain: "vicky-3ms.firebaseapp.com",
  projectId: "vicky-3ms",
  storageBucket: "vicky-3ms.firebasestorage.app",
  messagingSenderId: "579193676738",
  appId: "1:579193676738:web:008aa47eae2dd9f148ac5b"
};


const firebaseApp = initializeApp(firebaseConfig);
let __AUTH=getAuth(firebaseApp);
let __DB=getFirestore(firebaseApp);
export default firebaseApp;
export {__AUTH,__DB};

//^JAIMIN personal firebase configuration 