
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyCbBTjmkBrILce_aan1MHXRRwuv527763Q",
  authDomain: "todoapp-ad732.firebaseapp.com",
  projectId: "todoapp-ad732",
  storageBucket: "todoapp-ad732.appspot.com",
  messagingSenderId: "189129778087",
  appId: "1:189129778087:web:e2073a918f5d137f04cc82",
};

const app = initializeApp(firebaseConfig);


const db = getFirestore(app);

export { db };
