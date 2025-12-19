// src/firebase/client.ts
import { initializeApp } from 'firebase/app';
// 1. IMPORTAMOS FIRESTORE
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyA3L2dKPqSZ48RaYNsdIJZqzGuYhO9MJXk',
  authDomain: 'caty-aae17.firebaseapp.com',
  projectId: 'caty-aae17',
  storageBucket: 'caty-aae17.firebasestorage.app',
  messagingSenderId: '930526638626',
  appId: '1:930526638626:web:c1237996578d0725b9507b',
  measurementId: 'G-VEV6M9GNZK',
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);

// 2. INICIALIZAMOS Y EXPORTAMOS LA BASE DE DATOS (DB)
export const db = getFirestore(app);

// Nota: He comentado Analytics por ahora.
// A veces Analytics da error en Astro al compilar (porque no encuentra 'window' en el servidor).
// import { getAnalytics } from 'firebase/analytics';
// const analytics = getAnalytics(app);
