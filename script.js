/**
 * Configuración principal de EcoHogar
 * Cambiá únicamente `whatsappNumber` y `whatsappDisplay` con el número real del servicio.
 * Todos los botones de la landing se actualizarán automáticamente.
 */
const SITE_CONFIG = {
  // Formato internacional sin "+" ni espacios ni guiones (Argentina: 549 + código de área + número)
  whatsappNumber: "5493765114616",
  whatsappDisplay: "376 511-4616",
  defaultMessage:
    "Hola! Quiero consultar disponibilidad y valores para una ecografía a domicilio.",
};

function buildWhatsAppUrl(message) {
  const text = encodeURIComponent(message || SITE_CONFIG.defaultMessage);
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${text}`;
}

document.addEventListener("DOMContentLoaded", () => {
  // 1. Actualizar todos los links directos de WhatsApp y números visibles
  document.querySelectorAll(".js-wa-link").forEach((link) => {
    const customMsg = link.getAttribute("data-wa-message");
    link.setAttribute("href", buildWhatsAppUrl(customMsg));
  });

  document.querySelectorAll(".js-wa-display").forEach((el) => {
    el.textContent = SITE_CONFIG.whatsappDisplay;
  });

  // Año actual en el footer
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 2. Constructor interactivo de consulta para WhatsApp
  const form = document.getElementById("waBuilderForm");
  const studySelect = document.getElementById("studySelect");
  const zoneInput = document.getElementById("zoneInput");
  const urgencySelect = document.getElementById("urgencySelect");
  const previewEl = document.getElementById("waMessagePreview");

  function composeBuilderMessage() {
    const study = studySelect ? studySelect.value : "una ecografía";
    const zone = zoneInput ? zoneInput.value.trim() : "";
    const urgency = urgencySelect ? urgencySelect.value : "lo antes posible";

    const zoneText = zone ? ` en ${zone}` : "";
    if (urgency === "consultar valor y preparación") {
      return `Hola! Quiero consultar el valor y la preparación para ${study} a domicilio${zoneText}.`;
    }
    return `Hola! Quiero consultar disponibilidad y valor para ${study} a domicilio${zoneText}, idealmente para ${urgency}.`;
  }

  function updatePreview() {
    if (previewEl) {
      previewEl.textContent = `"${composeBuilderMessage()}"`;
    }
  }

  if (form) {
    [studySelect, zoneInput, urgencySelect].forEach((field) => {
      if (!field) return;
      field.addEventListener("input", updatePreview);
      field.addEventListener("change", updatePreview);
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const url = buildWhatsAppUrl(composeBuilderMessage());
      window.open(url, "_blank", "noopener,noreferrer");
    });

    updatePreview();
  }

  // 3. Filtro de estudios por categoría
  const filterButtons = document.querySelectorAll(".filter-tab");
  const studyCards = document.querySelectorAll(".study-card");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.getAttribute("data-filter");

      filterButtons.forEach((btn) => {
        const active = btn === button;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
      });

      studyCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        const shouldShow = filter === "all" || category === filter;
        card.classList.toggle("is-hidden", !shouldShow);
      });
    });
  });

  // 4. Menú móvil
  const menuToggle = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mobileNav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileNav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }
});
