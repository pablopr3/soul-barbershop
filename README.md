# Soul Barber — Web

Web one-page para **Soul Barber**, barbería en La Laguna (Tenerife) desde 2008.
Hecha con **HTML + CSS + JavaScript puro** (sin frameworks ni build). Lista para subir a GitHub Pages.

## ✨ Características

- Diseño moderno, elegante, **negro + dorado**.
- **Mobile-first** y totalmente responsive.
- **Estado Abierto / Cerrado en tiempo real** calculado según la hora de Canarias (`Atlantic/Canary`), independientemente de la zona horaria del visitante.
- Día actual resaltado en la tabla de horarios.
- Secciones: inicio, servicios y precios, galería, equipo, opiniones y contacto.
- **Mapa de Google embebido** con la ubicación real.
- Botón flotante de **WhatsApp** + botones de llamada.
- Animaciones al hacer scroll y menú hamburguesa en móvil.

## 📁 Estructura

```
soul_barber/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── img/
│   ├── logo.svg
│   └── favicon.svg
└── README.md
```

## ✏️ Cómo editar lo más habitual

| Qué cambiar | Dónde |
|---|---|
| **Horario** (abre/cierra) | `js/main.js` → objeto `SCHEDULE` (y la tabla en `index.html`, sección Contacto) |
| **Teléfono / WhatsApp** | Buscar `689259752` en `index.html` |
| **Dirección y mapa** | Sección `#contacto` de `index.html` |
| **Precios y servicios** | Sección `#servicios` de `index.html` |
| **Fotos** | Reemplaza las URLs de Unsplash en `index.html` por tus imágenes (mételas en `img/`) |
| **Instagram** | Buscar `soulbarber22` en `index.html` |

> Las imágenes actuales son de **Unsplash** (de prueba). Sustitúyelas por fotos reales del local y los trabajos cuando las tengas.

## 🚀 Publicar en GitHub Pages

1. Crea un repositorio en GitHub (p. ej. `soul-barber`).
2. Sube el contenido de esta carpeta:
   ```bash
   git init
   git add .
   git commit -m "Web Soul Barber"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/soul-barber.git
   git push -u origin main
   ```
3. En GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, rama `main`, carpeta `/root`.
4. En un par de minutos estará en `https://TU_USUARIO.github.io/soul-barber/`.

## 📌 Datos del negocio

- **Dirección:** Av. de los Majuelos, 3, 38107 La Laguna, Santa Cruz de Tenerife
- **Teléfono / WhatsApp:** 689 25 97 52
- **Instagram:** [@soulbarber22](https://instagram.com/soulbarber22)
- **Horario:** L–J 9:00–20:00 · Viernes cerrado · Sábado 9:00–13:00 · Domingo cerrado

---

Hecho con orgullo en Tenerife 🌋
