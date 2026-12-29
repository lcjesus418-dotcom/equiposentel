/* ===== CONFIGURACIÓN FIREBASE ===== */
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth, GoogleAuthProvider, signInWithPopup, signInWithRedirect, signOut, onAuthStateChanged }
  from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyBYytiA8_2SJ8RLSXJeH5ldF4ct538YSWI",
  // En Netlify usamos el mismo dominio de la web (ver netlify.toml, /__/auth/*).
  authDomain: /netlify\.app$/.test(window.location.hostname)
    ? window.location.hostname
    : "precios-equipos.firebaseapp.com",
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
    if (r.ok) return { ok: true };
    let msg = "";
    try { msg = (await r.json()).error || ""; } catch (e) {}
    if (r.status === 403) msg = "Tu correo (" + user.email + ") no está en la lista de acceso. Contacta al administrador.";
    else if (r.status === 404) msg = "No se encontró la API en el servidor (revisa que el deploy en Netlify haya terminado bien).";
    else msg = (msg || "Error " + r.status) + " (código " + r.status + ")";
    return { ok: false, msg };
  } catch (e) {
    return { ok: false, msg: "No se pudo conectar con el servidor." };
  }
}

// En celulares las ventanas emergentes (popup) suelen fallar; ahí se usa redirección.
const esMovil = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);

async function loginConGoogle() {
  try {
    if (esMovil) {
      // Redirige a Google y vuelve a la app; index.html y precios.html verifican el acceso al volver.
      await signInWithRedirect(auth, provider);
      return { ok: false, error: null };
    }
    const result = await signInWithPopup(auth, provider);
    const user = result.user;
    const acc = await verificarAcceso(user);
    if (!acc.ok) {
      await signOut(auth);
      return { ok: false, error: acc.msg };
    }
    return { ok: true, user };
  } catch (e) {
    if (e.code === "auth/popup-closed-by-user") return { ok: false, error: null };
    if (e.code === "auth/unauthorized-domain") return { ok: false, error: "Este dominio no está autorizado en Firebase (Authentication → Configuración → Dominios autorizados)." };
    return { ok: false, error: "Error al iniciar sesión (" + (e.code || e.message) + ")." };
  }
}

async function cerrarSesion() {
  await signOut(auth);
  window.location.href = "/index.html";
}

function verificarSesion(callback) {
  onAuthStateChanged(auth, async (user) => {
    const acc = user ? await verificarAcceso(user) : { ok: false };
    if (user && acc.ok) {
      callback(user);
    } else {
      if (user) {
        try { sessionStorage.setItem("login-error", acc.msg || "Sin acceso"); } catch (e) {}
        try { await signOut(auth); } catch (e) {}
      }
      window.location.href = "/index.html";
    }
  });
}

export { auth, loginConGoogle, cerrarSesion, verificarSesion, verificarAcceso };
