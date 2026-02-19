// Importaciones necesarias
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// (analytics es opcional, no lo necesitas para el e-commerce)

// Configuración
const firebaseConfig = {
  apiKey: "AIzaSyA3ic52keHz3p2xxgueEtknYlQQu69Anak",
  authDomain: "navegalasrutas-3914d.firebaseapp.com",
  projectId: "navegalasrutas-3914d",
  storageBucket: "navegalasrutas-3914d.firebasestorage.app",
  messagingSenderId: "742834244154",
  appId: "1:742834244154:web:c64f430305ce4e022d4303",
  measurementId: "G-YMGK4882P7"
};

// Inicializar app
const app = initializeApp(firebaseConfig);

// 🔥 Inicializar Firestore
export const db = getFirestore(app);
