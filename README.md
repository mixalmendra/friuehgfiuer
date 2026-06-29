# Canon SELPHY CP1500 — Landing Page (base de código)

Maquetación base (HTML + CSS + JS, sin frameworks) inspirada en el diseño
de referencia de la landing **SELPHY CP1500**. Pensada para subir directo
a **GitHub Pages** y usar como punto de partida.

## 📁 Estructura

```
canon-clone/
├── index.html        → estructura de toda la página (todas las secciones)
├── css/
│   └── styles.css     → variables, layout, componentes y responsive
├── js/
│   └── script.js       → menú mobile, dots de carrusel, acordeón FAQ
└── assets/             → carpeta libre para imágenes propias (vacía)
```

Todo el contenido gráfico (impresora, iconos, patrones decorativos) está
hecho con **SVG inline**, así que no depende de imágenes externas. Podés
reemplazar esos SVG por fotos reales del producto cuando quieras (ver
sección "Cómo reemplazar las imágenes" más abajo).

## 🎨 Qué incluye

- Header con nav sticky + menú hamburguesa en mobile
- Hero con título, ilustración de impresora y blobs decorativos
- Grid de 4 features con íconos tipo "sello"
- Sección "Personalizá tus fotos" (polaroid + patrones)
- 3 variantes de color (blanco / rosa / negro) con CSS variables
- Diagrama "explosionado" de componentes con callouts
- 3 pasos de uso
- Imagen grande tipo showcase + dots de carrusel
- Tarjetas de formatos de impresión
- Galería de detalles "para ver más de cerca"
- FAQ con acordeón funcional (un ítem abierto a la vez)
- CTA final
- Footer con columnas de links

Todo es **responsive** (desktop / tablet / mobile) y respeta los
tamaños y proporciones del diseño original.

## 🚀 Cómo subirlo a GitHub Pages

1. Creá un repositorio nuevo en GitHub (puede ser público o privado).
2. Subí el contenido de esta carpeta a la raíz del repo:
   ```bash
   git init
   git add .
   git commit -m "Base de código: landing SELPHY CP1500"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/TU_REPO.git
   git push -u origin main
   ```
3. En el repo, ir a **Settings → Pages**.
4. En "Branch", elegí `main` y la carpeta `/ (root)`.
5. Guardá. En un par de minutos tu sitio queda online en:
   `https://TU_USUARIO.github.io/TU_REPO/`

No necesitás build ni instalar nada: es HTML/CSS/JS puro.

## 🖼️ Cómo reemplazar las imágenes ilustrativas

Las impresoras, el diagrama de componentes y las fotos de detalle están
hechas en SVG dentro de `index.html` (al final del archivo, dentro de
`<svg class="sprite">`) para no depender de archivos de imagen ni de
fotografías con derechos de autor.

Si tenés tus propias fotos del producto:

1. Guardá las imágenes en `assets/` (por ejemplo `assets/printer-black.jpg`).
2. Reemplazá el bloque correspondiente, por ejemplo:
   ```html
   <div class="printer printer--black">
     <svg viewBox="0 0 600 260" class="printer-svg"><use href="#printer-body"/></svg>
   </div>
   ```
   por:
   ```html
   <div class="printer printer--black">
     <img src="assets/printer-black.jpg" alt="SELPHY CP1500 negra">
   </div>
   ```
3. Ajustá el `object-fit` o el tamaño en `css/styles.css` si hace falta.

## 🎛️ Personalización rápida

- **Colores**: todos los tonos están centralizados como variables CSS en
  `:root` al principio de `css/styles.css` (`--lime`, `--ink`, `--cream-1`, etc).
- **Tipografía**: se usa Google Fonts (`Plus Jakarta Sans` + `Playfair Display`),
  declarada en el `<head>` de `index.html`. Podés cambiarla ahí y en las
  variables `--ff-display` / `--ff-body` / `--ff-logo`.
- **Textos**: todo el copy está directamente en `index.html`, en español,
  listo para editar.

## ⚠️ Nota sobre la marca

Este código es una base de maquetación de uso personal/educativo. El
logotipo "Canon" se representa como texto estilizado (no es el isotipo
oficial), y las imágenes de producto son ilustraciones propias en SVG,
no fotografías originales de Canon.
