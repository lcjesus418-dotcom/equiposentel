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

/* ===== ACCESO =====
   La lista de correos autorizados vive en el servidor (variable ALLOWED_EMAILS de Netlify),
   no en este archivo. El servidor revisa tu sesión de Google y responde si tienes acceso. */
async function verificarAcceso(user) {
  try {
    const token = await user.getIdToken();
    const r = await fetch("/api/whoami", { headers: { Authorization: "Bearer " + token } });
    return r.ok;
  } catch (e) {
    return false;
  }
}

async function loginConGoogle() {
  try {
    const result = await signInWithPopup(auth, provider);
    const user = result.user;
    if (!(await verificarAcceso(user))) {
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
  onAuthStateChanged(auth, async (user) => {
    if (user && (await verificarAcceso(user))) {
      callback(user);
    } else {
      if (user) { try { await signOut(auth); } catch (e) {} }
      window.location.href = "/index.html";
    }
  });
}

export { auth, loginConGoogle, cerrarSesion, verificarSesion, verificarAcceso };
