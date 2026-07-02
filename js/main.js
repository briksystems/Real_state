/* =========================================================
   main.js
   Toda la interactividad del sitio. Está dividido en
   funciones pequeñas, una por tarea, y al final se llaman
   solo las que corresponden a la página actual (usando el
   atributo data-page del <body>).
   ========================================================= */

/* -----------------------------------------------------------
   CONFIGURACIÓN — lo más probable es que quieras cambiar esto
   ----------------------------------------------------------- */
// Reemplaza este número por el número de WhatsApp real del negocio
// (código de país + número, sin espacios ni símbolos)
const WHATSAPP_NUMBER = "573001234567";

/* -----------------------------------------------------------
   ICONOS — pequeños SVG reutilizables en toda la página
   ----------------------------------------------------------- */
const ICONS = {
  bed: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 18v-7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7"/><path d="M3 18h18"/><path d="M3 13h18"/><path d="M7 13V9a1 1 0 0 1 1-1h3"/></svg>',
  bath: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 12h16v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z"/><path d="M6 12V6a2 2 0 0 1 3-1.7"/><path d="M2 12h20"/></svg>',
  guests: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="9" cy="8" r="3"/><path d="M2 20c0-3.3 3-6 7-6s7 2.7 7 6"/><circle cx="17" cy="8" r="2.4"/><path d="M17 6.2c1.7.2 3 1.7 3 3.4"/></svg>',
  area: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3.5" y="3.5" width="17" height="17" rx="1"/><path d="M8 3.5v3M16 3.5v3M8 17.5v3M16 17.5v3M3.5 8h3M3.5 16h3M17.5 8h3M17.5 16h3"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20 10c0 5.5-8 12-8 12s-8-6.5-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="2.6"/></svg>',
  lake: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 6l4-3 4 3 4-3 4 3 4-3"/><path d="M2 12l4-3 4 3 4-3 4 3 4-3"/><path d="M2 18l4-3 4 3 4-3 4 3 4-3"/></svg>',
  dock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 2v14"/><path d="M6 8h12"/><path d="M2 22c2-2 4-2 5 0s3 2 5 0 4-2 5 0 3 2 5 0"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3l8 3v6c0 5-3.5 8.5-8 9-4.5-.5-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 5c0 8.3 6.7 15 15 15l3-4-6-3-2 2c-2.3-1.2-4.1-3-5.3-5.3l2-2-3-6z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
  whatsapp: '<svg viewBox="0 0 32 32" fill="currentColor"><path d="M16 3C9 3 3.3 8.6 3.3 15.5c0 2.4.7 4.7 1.9 6.7L3 29l7-2.1c1.9 1 4 1.6 6 1.6 7 0 12.7-5.6 12.7-12.5S23 3 16 3zm0 22.7c-1.9 0-3.7-.5-5.3-1.5l-.4-.2-4.2 1.2 1.2-4.1-.2-.4a10 10 0 0 1-1.6-5.4C5.5 9.7 10.2 5 16 5s10.5 4.7 10.5 10.5S21.8 25.7 16 25.7z"/><path d="M21.6 18.3c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.7 8.7 0 0 1-2.6-1.6 9.6 9.6 0 0 1-1.8-2.2c-.2-.3 0-.5.1-.7l.5-.5c.1-.2.2-.3.3-.5s0-.4 0-.5-.7-1.7-1-2.3-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3 2 3 4.7 4.2c.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.5-.1 1.9-.8 2.2-1.5.3-.7.3-1.3.2-1.5z"/></svg>',
};

// Icono para el marcador de foto: silueta de montaña + lago + techo de casa
const PHOTO_ICON = '<svg viewBox="0 0 200 120" fill="none" stroke="currentColor" stroke-width="2"><path d="M0 90 L35 55 L60 82 L95 40 L130 82 L160 58 L200 90" stroke-opacity=".9"/><path d="M0 100h200" stroke-opacity=".5"/><path d="M78 88 L100 68 L122 88 Z" fill="currentColor" fill-opacity=".18" stroke-opacity=".9"/><path d="M85 88v-12h30v12" stroke-opacity=".9"/></svg>';

/* -----------------------------------------------------------
   AYUDAS GENERALES
   ----------------------------------------------------------- */
function buildWhatsappLink(message) {
  return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);
}

function photoPlaceholder(variant, extraClass) {
  return '<div class="photo-placeholder ' + variant + ' ' + (extraClass || "") + '">' + PHOTO_ICON + "</div>";
}

function typeLabel(type) {
  if (type === "alquiler") return "Alquiler";
  if (type === "venta") return "Venta";
  return "Alquiler y venta";
}

/* -----------------------------------------------------------
   NAVBAR — menú móvil + resaltar el link activo
   ----------------------------------------------------------- */
function initNavbar() {
  const navbar = document.querySelector(".navbar");
  const toggle = document.querySelector(".nav-toggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      toggle.classList.toggle("open");
      navbar.classList.toggle("open");
    });
  }

  // Resalta el link del menú que corresponde a la página actual
  const current = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach(function (link) {
    if (link.getAttribute("href") === current) link.classList.add("active");
  });
}

/* -----------------------------------------------------------
   TARJETA DE PROPIEDAD — usada en Home, Alquiler y Venta
   ----------------------------------------------------------- */
function renderPropertyCard(p) {
  const priceLine = p.type === "venta"
    ? '<div class="property-price">' + formatCOP(p.salePrice) + " <small>venta</small></div>"
    : p.type === "alquiler"
      ? '<div class="property-price">' + formatCOP(p.rentPricePerNight) + " <small>/ noche</small></div>"
      : '<div class="property-price">' + formatCOP(p.rentPricePerNight) + ' <small>/ noche</small> · ' + formatCOP(p.salePrice) + " <small>venta</small></div>";

  return (
    '<article class="property-card">' +
      '<div class="property-photo-wrap">' +
        photoPlaceholder(p.photoVariant) +
        '<span class="badge badge-' + p.type + '">' + typeLabel(p.type) + "</span>" +
      "</div>" +
      '<div class="property-body">' +
        '<div class="property-loc">' + ICONS.pin + "<span>" + p.location + "</span></div>" +
        "<h3>" + p.title + "</h3>" +
        '<div class="property-specs">' +
          "<span>" + ICONS.bed + p.bedrooms + " hab.</span>" +
          "<span>" + ICONS.bath + p.bathrooms + " baños</span>" +
          "<span>" + ICONS.area + p.area + " m²</span>" +
        "</div>" +
        priceLine +
        '<a class="btn btn-ghost btn-block" href="propiedad.html?id=' + p.id + '">Ver detalles</a>' +
      "</div>" +
    "</article>"
  );
}

/* -----------------------------------------------------------
   HOME — propiedades destacadas
   ----------------------------------------------------------- */
function initHome() {
  const grid = document.getElementById("featured-grid");
  if (!grid) return;
  const featured = PROPERTIES.filter(function (p) { return p.featured; });
  grid.innerHTML = featured.map(renderPropertyCard).join("");

  const heroForm = document.getElementById("hero-search-form");
  if (heroForm) {
    heroForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const goTo = document.getElementById("hero-search-mode").value;
      window.location.href = goTo === "venta" ? "venta.html" : "alquiler.html";
    });
  }
}

/* -----------------------------------------------------------
   PÁGINAS DE LISTADO — Alquiler / Venta con filtros
   ----------------------------------------------------------- */
function initListingPage(type) {
  const grid = document.getElementById("listing-grid");
  if (!grid) return;

  const all = getPropertiesByType(type);
  const searchInput = document.getElementById("filter-search");
  const bedsSelect = document.getElementById("filter-beds");
  const sortSelect = document.getElementById("filter-sort");
  const meta = document.getElementById("results-count");

  function priceOf(p) {
    return type === "venta" ? p.salePrice : p.rentPricePerNight;
  }

  function applyFilters() {
    let list = all.slice();
    const q = (searchInput.value || "").trim().toLowerCase();
    if (q) {
      list = list.filter(function (p) {
        return p.title.toLowerCase().includes(q) || p.location.toLowerCase().includes(q);
      });
    }
    const beds = bedsSelect.value;
    if (beds) list = list.filter(function (p) { return p.bedrooms >= Number(beds); });

    const sort = sortSelect.value;
    if (sort === "price-asc") list.sort(function (a, b) { return priceOf(a) - priceOf(b); });
    if (sort === "price-desc") list.sort(function (a, b) { return priceOf(b) - priceOf(a); });

    meta.textContent = list.length + (list.length === 1 ? " propiedad encontrada" : " propiedades encontradas");

    grid.innerHTML = list.length
      ? list.map(renderPropertyCard).join("")
      : '<div class="empty-state"><h3>No encontramos propiedades con esos filtros</h3><p>Prueba ajustando la búsqueda o el número de habitaciones.</p></div>';
  }

  [searchInput, bedsSelect, sortSelect].forEach(function (el) {
    el.addEventListener("input", applyFilters);
    el.addEventListener("change", applyFilters);
  });

  applyFilters();
}

/* -----------------------------------------------------------
   DETALLE DE PROPIEDAD — imagen + zoom a la izquierda,
   especificaciones a la derecha
   ----------------------------------------------------------- */
function initDetailPage() {
  const root = document.getElementById("detail-root");
  if (!root) return;

  const params = new URLSearchParams(window.location.search);
  const property = getPropertyById(params.get("id"));

  if (!property) {
    root.innerHTML =
      '<div class="empty-state"><h3>No encontramos esta propiedad</h3>' +
      '<p>Puede que el enlace esté incompleto.</p>' +
      '<br><a class="btn btn-navy" href="index.html">Volver al inicio</a></div>';
    return;
  }

  document.title = property.title + " · Lago Mar Prestige";

  const priceItems = [];
  if (property.type !== "venta") {
    priceItems.push(
      '<div class="price-item"><div class="label">Alquiler</div><div class="value">' +
      formatCOP(property.rentPricePerNight) + " <small>/ noche</small></div></div>"
    );
  }
  if (property.type !== "alquiler") {
    priceItems.push(
      '<div class="price-item"><div class="label">Venta</div><div class="value">' +
      formatCOP(property.salePrice) + "</div></div>"
    );
  }

  const amenities = property.amenities.map(function (a) { return "<li>" + a + "</li>"; }).join("");

  const waMessage = "Hola, estoy interesado(a) en la propiedad \"" + property.title +
    "\" (" + typeLabel(property.type) + ") que vi en el sitio de Lago Mar Prestige. ¿Me pueden dar más información?";

  root.innerHTML =
    '<div class="detail-layout">' +
      '<div class="detail-gallery">' +
        '<div class="gallery-main" id="gallery-main">' +
          photoPlaceholder(property.photoVariant) +
          '<span class="zoom-hint">🔍 Clic para hacer zoom</span>' +
        "</div>" +
        '<div class="gallery-thumbs" id="gallery-thumbs"></div>' +
      "</div>" +
      '<div class="detail-panel">' +
        '<div class="detail-badges"><span class="badge badge-' + property.type + '">' + typeLabel(property.type) + "</span></div>" +
        '<h1 class="detail-title">' + property.title + "</h1>" +
        '<div class="detail-loc">' + ICONS.pin + "<span>" + property.location + "</span></div>" +
        '<div class="price-block">' + priceItems.join("") + "</div>" +
        '<div class="specs-grid">' +
          '<div class="spec-item">' + ICONS.bed + "<span><strong>" + property.bedrooms + "</strong>Habitaciones</span></div>" +
          '<div class="spec-item">' + ICONS.bath + "<span><strong>" + property.bathrooms + "</strong>Baños</span></div>" +
          '<div class="spec-item">' + ICONS.guests + "<span><strong>" + property.guests + "</strong>Huéspedes</span></div>" +
          '<div class="spec-item">' + ICONS.area + "<span><strong>" + property.area + " m²</strong>Área construida</span></div>" +
        "</div>" +
        "<h4 style='margin-bottom:12px;font-size:16px;'>Comodidades</h4>" +
        '<ul class="amenities-list">' + amenities + "</ul>" +
        '<div class="cta-block">' +
          '<a class="btn btn-whatsapp" target="_blank" rel="noopener" href="' + buildWhatsappLink(waMessage) + '">' + ICONS.whatsapp + " Consultar por WhatsApp</a>" +
          '<p class="cta-note">Respuesta en horario de oficina, todos los días</p>' +
        "</div>" +
      "</div>" +
    "</div>" +
    '<div class="description-block">' +
      "<h3>Sobre esta propiedad</h3>" +
      "<p>" + property.description + "</p>" +
    "</div>";

  initGalleryZoom(property);
}

// Genera 4 miniaturas (reutilizando el mismo marcador de foto con leves
// variaciones de color) y conecta el clic para cambiar la imagen principal,
// más el lightbox de zoom.
function initGalleryZoom(property) {
  const variants = ["v1", "v2", "v3", "v4"];
  const thumbsWrap = document.getElementById("gallery-thumbs");
  const mainWrap = document.getElementById("gallery-main");

  thumbsWrap.innerHTML = variants.map(function (v, i) {
    return '<button type="button" class="' + (v === property.photoVariant ? "active" : "") + '" data-variant="' + v + '">' +
      photoPlaceholder(v) + "</button>";
  }).join("");

  thumbsWrap.querySelectorAll("button").forEach(function (btn) {
    btn.addEventListener("click", function () {
      thumbsWrap.querySelectorAll("button").forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      const variant = btn.getAttribute("data-variant");
      mainWrap.querySelector(".photo-placeholder").className = "photo-placeholder " + variant;
      lightboxImg().className = "photo-placeholder " + variant;
    });
  });

  mainWrap.addEventListener("click", function () { openLightbox(); });

  const lightbox = document.getElementById("lightbox");
  const closeBtn = document.getElementById("lightbox-close");
  const zoomInBtn = document.getElementById("lightbox-zoom-in");
  const zoomOutBtn = document.getElementById("lightbox-zoom-out");
  let scale = 1;

  function lightboxImg() { return document.querySelector("#lightbox .photo-placeholder"); }

  function openLightbox() {
    const currentVariant = mainWrap.querySelector(".photo-placeholder").className.replace("photo-placeholder ", "").trim();
    document.getElementById("lightbox-frame").innerHTML = photoPlaceholder(currentVariant.split(" ")[0]);
    scale = 1;
    lightboxImg().style.transform = "scale(1)";
    lightbox.classList.add("open");
  }
  function closeLightbox() { lightbox.classList.remove("open"); }

  closeBtn.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", function (e) { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeLightbox(); });

  zoomInBtn.addEventListener("click", function () {
    scale = Math.min(scale + 0.3, 2.4);
    lightboxImg().style.transform = "scale(" + scale + ")";
  });
  zoomOutBtn.addEventListener("click", function () {
    scale = Math.max(scale - 0.3, 1);
    lightboxImg().style.transform = "scale(" + scale + ")";
  });
}

/* -----------------------------------------------------------
   CONTACTO — envía el mensaje por WhatsApp (no hay backend)
   ----------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("cf-name").value.trim();
    const phone = document.getElementById("cf-phone").value.trim();
    const interest = document.getElementById("cf-interest").value;
    const message = document.getElementById("cf-message").value.trim();

    const text = "Hola, soy " + name + " (tel: " + phone + "). Interés: " + interest + ". Mensaje: " + message;
    const success = document.getElementById("form-success");
    success.classList.add("show");
    success.textContent = "¡Gracias, " + name + "! Te vamos a redirigir a WhatsApp para completar tu mensaje.";

    window.open(buildWhatsappLink(text), "_blank");
    form.reset();
  });
}

/* -----------------------------------------------------------
   BOTÓN FLOTANTE DE WHATSAPP — presente en todas las páginas
   ----------------------------------------------------------- */
function initWhatsappFloat() {
  const btn = document.getElementById("whatsapp-float");
  if (!btn) return;
  const msg = "Hola, quiero más información sobre las propiedades en Lago Mar El Peñón.";
  btn.setAttribute("href", buildWhatsappLink(msg));
}

/* -----------------------------------------------------------
   ARRANQUE — se ejecuta según la página en la que estemos
   ----------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", function () {
  initNavbar();
  initWhatsappFloat();

  const page = document.body.dataset.page;
  if (page === "home") initHome();
  if (page === "alquiler") initListingPage("alquiler");
  if (page === "venta") initListingPage("venta");
  if (page === "detalle") initDetailPage();
  if (page === "contacto") initContactForm();
});
