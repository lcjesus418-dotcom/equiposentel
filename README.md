# Entel Precios

Web privada (login con Google) con MongoDB Atlas para guardar ajustes, SKU y equipos.

## Variables en Netlify (Site configuration → Environment variables)
| Variable | Valor |
|---|---|
| `MONGODB_URI` | cadena de conexión de Atlas (mongodb+srv://...) |
| `ALLOWED_EMAILS` | correos autorizados separados por coma: `lcjesus418@gmail.com,otro@gmail.com` |
| `FIREBASE_PROJECT_ID` | `precios-equipos` (opcional, es el valor por defecto) |
| `MONGODB_DB` | `entel` (opcional) |

Después de crearlas: Deploys → Trigger deploy → Deploy site.

## Qué se guarda en MongoDB
- `settings`: speech y equipos ocultos por ventana (compartido por todos).
- `users`: tema claro/oscuro de cada correo.
- `skus`: SKU editados desde la web.
- `equipos`: equipos y precios del último Excel. Solo actualiza o agrega, nunca borra.

## Prueba local de la API (sin Mongo)
`npm install && node netlify/functions/api.test.js`
