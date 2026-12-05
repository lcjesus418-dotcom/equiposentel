# Entel · Lista de Precios v2

## Estructura
```
index.html                 ← Login con Google
netlify.toml
app/precios.html           ← App (protegida): Precios · Calculadora · Financiables · Config
assets/
  css/  login.css  estilos.css
  js/   firebase-config.js  app.js  catalogo.js
  img/                     ← Fotos (nombre = nombre exacto del equipo, ej: "Apple Iphone 13 128GB.png")
```

## Configuración (pestaña ⚙️ Config)
- **Apariencia:** cambiar entre tema Claro y Oscuro. Se aplica al instante y se
  recuerda en el dispositivo (también se aplica a la pantalla de login).
- **Cuenta:** muestra el usuario con sesión iniciada y el botón Cerrar sesión.

## Correos autorizados
Editar `assets/js/firebase-config.js` → lista `CORREOS_AUTORIZADOS`.

## Subir a Netlify (manual, sin créditos)
Netlify → tu sitio → Deploys → arrastrar la carpeta `entel-precios-v2`.
Firebase → Authentication → Configuración → Dominios autorizados debe incluir
`entel-precios.netlify.app`.

## Actualizar precios
Botón "Cargar Excel" en la pestaña Precios.
