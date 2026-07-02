# Lago Mar Prestige — sitio web

Sitio de bienes raíces de lujo (alquiler y venta) para Lago Mar El Peñón, hecho en **HTML + CSS + JavaScript plano** (sin frameworks, sin build tools) para que sea fácil de leer y modificar.

## Cómo verlo

No necesitas instalar nada. Simplemente:

1. Descomprime la carpeta.
2. Haz doble clic en `index.html` para abrirlo en tu navegador.

También puedes servirlo con Live Server en VS Code, o subirlo tal cual a GitHub Pages / Netlify / cualquier hosting estático (no necesita backend ni base de datos).

## Estructura de archivos

```
lago-mar-prestige/
├── index.html          → Página de inicio
├── alquiler.html        → Listado de propiedades en alquiler (con filtros)
├── venta.html            → Listado de propiedades en venta (con filtros)
├── propiedad.html        → Detalle de una propiedad (imagen + zoom + specs)
├── contacto.html          → Formulario de contacto
├── css/
│   └── style.css          → Todos los estilos (colores, tipografía, layout)
└── js/
    ├── properties.js       → 👉 AQUÍ EDITAS LAS CASAS (título, precio, fotos, etc.)
    └── main.js              → Toda la lógica: filtros, galería con zoom, WhatsApp
```

Cada página HTML es independiente (no usan un framework de plantillas), así que el menú y el pie de página están repetidos en cada archivo. Es normal en un sitio estático simple.

## Lo primero que deberías cambiar

### 1. Tu número de WhatsApp
Está en **un solo lugar**: al inicio de `js/main.js`

```js
const WHATSAPP_NUMBER = "573001234567";
```

Cámbialo por el número real (código de país + número, sin espacios ni `+`).

### 2. Las propiedades
Todo vive en `js/properties.js`, en un arreglo llamado `PROPERTIES`. Cada casa es un objeto así:

```js
{
  id: 1,
  title: "Villa Paraíso",
  type: "ambas",              // "alquiler" | "venta" | "ambas"
  location: "Orilla norte...",
  bedrooms: 4,
  bathrooms: 4,
  guests: 10,
  area: 420,
  rentPricePerNight: 1500000,
  salePrice: 3200000000,
  featured: true,               // true = aparece en la página de inicio
  amenities: ["Piscina infinita", "..."],
  description: "..."
}
```

Para agregar una casa nueva, copia un objeto existente, cambia el `id` (que no se repita) y ajusta los datos. No necesitas tocar `main.js` para esto.

### 3. Las fotos
Por ahora el sitio usa **marcadores de color** (con un pequeño ícono de casa/montaña) en vez de fotos reales, para que puedas verlo funcionando sin depender de imágenes. Para poner tus fotos reales:

- La forma más simple: en `js/main.js`, busca la función `photoPlaceholder()` y reemplázala por una que devuelva una etiqueta `<img>` apuntando a tus archivos, por ejemplo:
  ```js
  function photoPlaceholder(variant, extraClass) {
    return '<img src="images/' + variant + '.jpg" class="' + extraClass + '">';
  }
  ```
- Luego crea una carpeta `images/` y sube tus fotos ahí.
- Si quieres una foto distinta por propiedad (no solo por variante de color), lo más simple es agregar un campo `photo: "villa-paraiso.jpg"` a cada objeto en `properties.js` y usarlo en vez de `photoVariant`.

### 4. El logo
Donde dice `LAGO MAR / PRESTIGE` en texto (dentro del `<header class="navbar">` de cada página) puedes reemplazarlo por tu logo real:
```html
<a href="index.html" class="brand">
  <img src="images/logo.png" alt="Lago Mar Prestige" style="height:34px;">
</a>
```

## Funcionalidades incluidas

- **Alquiler y venta**: cada propiedad tiene un `type` (`alquiler`, `venta` o `ambas`). Las páginas de listado filtran automáticamente.
- **Filtros**: búsqueda por texto, mínimo de habitaciones y orden por precio.
- **Detalle de propiedad**: imagen a la izquierda con zoom (clic abre una vista ampliada con botones + / −) y especificaciones a la derecha, tal como pediste.
- **WhatsApp**: botón flotante en todas las páginas + botón de "Consultar por WhatsApp" en cada propiedad, que abre WhatsApp con un mensaje ya redactado mencionando la casa específica.
- **Formulario de contacto**: no tiene backend (es un sitio estático), así que arma un mensaje y lo envía por WhatsApp.
- **Responsive**: se adapta a celular, con menú tipo hamburguesa.

## Próximos pasos posibles (para seguir aprendiendo)

- Subir fotos reales.
- Conectar el formulario de contacto a un servicio real (por ejemplo, Formspree o EmailJS) si más adelante quieres que también llegue un correo.
- Si el catálogo crece mucho, mover `PROPERTIES` a un archivo `.json` y cargarlo con `fetch()`.
- Agregar un mapa de Google Maps embebido en la página de contacto.
