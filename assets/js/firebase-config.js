/* ===== CONFIGURACIÓN FIREBASE ===== */
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged }
  from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyBYytiA8_2SJ8RLSXJeH5ldF4ct538YSWI",
  authDomain: "precios-equipos.firebaseapp.com",
  projectId: "precios-equipos",
  storageBucket: "precios-equipos.firebasestorage.app",
  messagingSenderId: "559835405503",
  appId: "1:559835405503:web:b434051a57d272179fba0a",
  measurementId: "G-CLL8RCL8F6"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

/* ===== LISTA DE CORREOS AUTORIZADOS =====
   Agrega aquí los correos que pueden acceder a la app.
   Solo estos usuarios podrán ingresar.
*/
const CORREOS_AUTORIZADOS = [
  "lcjesus418@gmail.com"
];

function estaAutorizado(email) {
  return CORREOS_AUTORIZADOS.includes(email.toLowerCase().trim());
}

async function loginConGoogle() {
  try {
    const result = await signInWithPopup(auth, provider);
    const user = result.user;
    if (!estaAutorizado(user.email)) {
      await signOut(auth);
      return { ok: false, error: "Tu correo no tiene acceso autorizado. Contacta al administrador." };
    }
    return { ok: true, user };
  } catch (e) {
    if (e.code === "auth/popup-closed-by-user") return { ok: false, error: null };
    return { ok: false, error: "Error al iniciar sesión. Intenta nuevamente." };
  }
}

async function cerrarSesion() {
  await signOut(auth);
  window.location.href = "/index.html";
}

function verificarSesion(callback) {
  onAuthStateChanged(auth, (user) => {
    if (user && estaAutorizado(user.email)) {
      callback(user);
    } else {
      window.location.href = "/index.html";
    }
  });
}

export { auth, loginConGoogle, cerrarSesion, verificarSesion, estaAutorizado };
