# MejoramosTuLuz – Guía de despliegue

## Estructura del proyecto
```
mi-web/
├── index.html          ← entrada HTML
├── package.json        ← dependencias
├── vite.config.js      ← configuración del bundler
├── .gitignore
└── src/
    ├── main.jsx        ← punto de entrada React
    └── App.jsx         ← TODO el código de la web (este es el que editas)
```

---

## PASO 1 – Subir a GitHub

1. Entra en https://github.com y crea una cuenta (si no tienes)
2. Haz clic en **"New repository"**
3. Ponle nombre: `mejoramostuluz`
4. Déjalo en **Public** (necesario para Vercel gratis)
5. Haz clic en **"Create repository"**
6. Sube los archivos: en la página del repo vacío verás el botón **"uploading an existing file"** → arrastra toda la carpeta `mi-web`

---

## PASO 2 – Conectar con Vercel (hosting gratuito)

1. Entra en https://vercel.com y regístrate **con tu cuenta de GitHub**
2. Haz clic en **"Add New Project"**
3. Selecciona el repositorio `mejoramostuluz`
4. Vercel detecta Vite automáticamente → haz clic en **Deploy**
5. En ~1 minuto tendrás tu web en una URL tipo: `mejoramostuluz.vercel.app`

---

## PASO 3 – Añadir tu dominio (opcional, de pago)

Puedes comprar el dominio directamente en Vercel:
1. En tu proyecto en Vercel → **Settings → Domains**
2. Escribe tu dominio (ej: `mejoramostuluz.es`) → Vercel te lo vende desde ~10€/año
3. O si ya tienes dominio en otro registrador (GoDaddy, Namecheap...), añádelo aquí y Vercel te da las DNS a configurar

---

## PASO 4 – Hacer modificaciones con Claude

Cada vez que quieras cambiar algo en la web:
1. Habla con Claude y pídele los cambios → te dará el archivo `App.jsx` actualizado
2. Descarga el archivo nuevo
3. En GitHub, entra en `src/App.jsx` → haz clic en el icono del lápiz ✏️ → pega el contenido nuevo → **"Commit changes"**
4. Vercel detecta el cambio automáticamente y redespliega la web en ~30 segundos ✅

---

## Probar en local (opcional)

Si tienes Node.js instalado:
```bash
npm install
npm run dev
```
Abre http://localhost:5173 en el navegador.
