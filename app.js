/* ==========================================================================
   Koki Studio — Project Data, i18n (ES/EN), and Interactions
   Add future WebApps by appending entries to the WEBAPPS array below.
   ========================================================================== */

const KOKI_PLAY_GAMES = [
  {
    id: "mango-catcher",
    url: "https://kokiplay.site/mango-catcher.html",
    name: "Mango Catcher",
    badge: { es: "Arcade · 60s", en: "Arcade · 60s" },
    description: {
      es: "Atrapa mangos maduros antes de que termine el reloj, suma +5 con mangos dorados y esquiva cocos.",
      en: "Catch ripe mangoes before the clock runs out, grab golden mangoes for +5, and dodge coconuts.",
    },
    cta: { es: "Jugar Mango Catcher", en: "Play Mango Catcher" },
  },
  {
    id: "tropical-run",
    url: "https://kokiplay.site/tropical-runner.html",
    name: "Tropical Run",
    badge: { es: "Demo jugable", en: "Playable Demo" },
    description: {
      es: "Patina y salta por caminos serpenteantes entre las colinas y el campo caribeño.",
      en: "Skate and jump along winding hillside roads across the Caribbean countryside.",
    },
    cta: { es: "Jugar Tropical Run", en: "Play Tropical Run" },
  },
  {
    id: "dracogotchi",
    url: "https://kokiplay.site/dracogotchi.html",
    name: "DracoGotchi",
    badge: { es: "Beta", en: "Beta" },
    description: {
      es: "Incuba a Ignis, entrena su aliento de fuego y vuelve cada día para ver crecer a tu dragón de bolsillo.",
      en: "Hatch Ignis, train its fire breath, and return each day to watch your pocket dragon grow.",
    },
    cta: { es: "Jugar DracoGotchi", en: "Play DracoGotchi" },
  },
];

const WEBAPPS = [
  {
    id: "virtual-desk",
    liveUrl: "https://gabect.github.io/VirtualDesk/",
    repoUrl: "https://github.com/gabect/VirtualDesk",
    image: "assets/virtual-desk-showcase.jpg",
    imageAlt: {
      es: "Vista superior ilustrada de Virtual Desk sobre madera cálida con libreta amarilla, notas post-it, foto Polaroid y accesos rápidos.",
      en: "Top-down illustrated view of Virtual Desk on a warm wooden desk with a yellow legal pad, sticky notes, Polaroid photo, and shortcuts.",
    },
    category: { es: "Productividad · WebApp", en: "Productivity · WebApp" },
    title: "Virtual Desk",
    subtitle: { es: "Mi Escritorio Virtual", en: "My Virtual Desk" },
    description: {
      es: "Un escritorio interactivo con estética física que corre directo en tu navegador. Organiza notas rápidas, libretas, fotos Polaroid y tus accesos directos favoritos en un espacio completamente tuyo.",
      en: "A tactile interactive desk that runs right in your browser. Organize sticky notes, resizable notebooks, Polaroid photos, and your favorite web shortcuts in a space that feels yours.",
    },
    features: {
      es: [
        "Post-its arrastrables con colores y rotación libre",
        "Libretas redimensionables con papel rayado opcional",
        "Accesos directos con favicon automático y fotos Polaroid",
        "Texturas de madera, corcho y guardado automático local",
      ],
      en: [
        "Draggable sticky notes with swappable colors & rotation",
        "Resizable notebooks with optional lined paper",
        "Auto-favicon web shortcuts and editable Polaroid photos",
        "Wood, cork & board textures with automatic local saving",
      ],
    },
    primaryCta: { es: "Abrir Virtual Desk", en: "Launch Virtual Desk" },
    secondaryCta: { es: "Ver en GitHub", en: "View on GitHub" },
  },
];

const TRANSLATIONS = {
  es: {
    pageTitle: "Koki Studio — Koki Play y Virtual Desk",
    skip: "Saltar al contenido",
    "brand.sub": "Juegos y WebApps",
    "nav.studio": "Estudio",
    "nav.cta": "Ir a Koki Play",
    "nav.langLabel": "Idioma",
    "hero.eyebrow": "Estudio independiente · Web",
    "hero.title": "Juegos y WebApps hechos para abrirse <em>al instante.</em>",
    "hero.lead":
      "Koki Studio reúne nuestras creaciones interactivas en un solo punto de partida: juega gratis en el navegador con Koki Play u organiza tu espacio diario con Virtual Desk.",
    "hero.ctaPlay": "Explorar Koki Play",
    "hero.ctaDesk": "Abrir Virtual Desk",
    "hero.meta1": "Sin descargas ni cuentas",
    "hero.meta2": "Escritorio y móvil",
    "hero.meta3": "100% gratuito en el navegador",
    "hero.caption": "Koki Play · Virtual Desk",
    "kokiplay.eyebrow": "01 · Portal de juegos",
    "kokiplay.desc":
      "Nuestro portal de juegos originales hechos para el navegador. Partidas rápidas de 60 segundos, recorridos tropicales y mascotas de bolsillo — sin instalaciones, listos en computadora o teléfono.",
    "kokiplay.cta": "Entrar a Koki Play",
    "webapps.eyebrow": "02 · WebApps del estudio",
    "webapps.title": "Herramientas web ligeras",
    "webapps.subtitle":
      "Aplicaciones enfocadas y táctiles que viven en tu navegador, listas para usar en segundos.",
    "studio.eyebrow": "03 · Sobre el estudio",
    "studio.title": "Menos fricción, más juego y claridad.",
    "studio.desc":
      "Koki Studio nace con una idea sencilla: construir experiencias web directas, cálidas y útiles que respeten tu tiempo. Cada proyecto evoluciona una iteración a la vez, combinando diseño artesanal con tecnología web moderna.",
    "studio.p1Title": "Directo en el navegador",
    "studio.p1Desc":
      "Haces clic y ya estás dentro. Sin descargas, registros obligatorios ni configuraciones complejas.",
    "studio.p2Title": "Diseño táctil y ligero",
    "studio.p2Desc":
      "Cuidamos cada superficie, color e interacción para que tanto un juego como un escritorio virtual se sientan vivos y rápidos.",
    "studio.p3Title": "Un estudio en crecimiento",
    "studio.p3Desc":
      "Hoy conectamos Koki Play y Virtual Desk, y esta casa está pensada para sumar nuevas WebApps a medida que cobren vida.",
    "footer.tagline": "Estudio web independiente",
    "footer.coffee": "Apoyar con un café",
    "footer.note": "Hecho con curiosidad para la web abierta.",
    "aria.mainNav": "Navegación principal",
    "aria.openMenu": "Abrir menú",
    "aria.heroAlt": "Ilustración editorial del escritorio creativo de Koki Studio con ventana abierta hacia montañas tropicales, portátil, libreta, café y un pequeño coquí naranja.",
    "aria.openKokiPlay": "Abrir kokiplay.site",
    "aria.kokiPlayAlt": "Ilustración del universo de Koki Play mostrando colinas caribeñas, mangos dorados, pista de skate, un pequeño dragón verde y un coquí naranja.",
    "aria.kokiPlayGames": "Juegos en Koki Play",
    "aria.footerNav": "Enlaces del pie de página",
  },
  en: {
    pageTitle: "Koki Studio — Koki Play & Virtual Desk",
    skip: "Skip to content",
    "brand.sub": "Games & WebApps",
    "nav.studio": "Studio",
    "nav.cta": "Visit Koki Play",
    "nav.langLabel": "Language",
    "hero.eyebrow": "Independent Studio · Web",
    "hero.title": "Games and WebApps crafted to open <em>instantly.</em>",
    "hero.lead":
      "Koki Studio brings our interactive creations together in one home: jump into free browser games on Koki Play or arrange your daily workspace in Virtual Desk.",
    "hero.ctaPlay": "Explore Koki Play",
    "hero.ctaDesk": "Open Virtual Desk",
    "hero.meta1": "No downloads or sign-ups",
    "hero.meta2": "Desktop & mobile ready",
    "hero.meta3": "Free in your browser",
    "hero.caption": "Koki Play · Virtual Desk",
    "kokiplay.eyebrow": "01 · Game Portal",
    "kokiplay.desc":
      "Our home for original browser games. Fast 60-second arcade rounds, sunlit Caribbean skate runs, and pocket dragons — zero installs, ready on desktop or phone.",
    "kokiplay.cta": "Go to Koki Play",
    "webapps.eyebrow": "02 · Studio WebApps",
    "webapps.title": "Lightweight web tools",
    "webapps.subtitle":
      "Focused, tactile browser apps designed to feel calm, responsive, and ready in seconds.",
    "studio.eyebrow": "03 · About the Studio",
    "studio.title": "Less friction, more play and clarity.",
    "studio.desc":
      "Koki Studio started with a simple goal: craft direct, warm, and useful web experiences that respect your time. Every project grows one iteration at a time, blending tactile design with modern web craft.",
    "studio.p1Title": "Straight in the browser",
    "studio.p1Desc":
      "Click once and you are in. No installers, mandatory accounts, or setup hoops.",
    "studio.p2Title": "Tactile and lightweight",
    "studio.p2Desc":
      "Every surface, color, and interaction is tuned so both a quick arcade game and a virtual desk feel fast and alive.",
    "studio.p3Title": "Built to grow",
    "studio.p3Desc":
      "Today we connect Koki Play and Virtual Desk — with a clean home ready for future studio WebApps as they ship.",
    "footer.tagline": "Independent web studio",
    "footer.coffee": "Buy me a coffee",
    "footer.note": "Made with curiosity for the open web.",
    "aria.mainNav": "Main navigation",
    "aria.openMenu": "Open menu",
    "aria.heroAlt": "Editorial illustration of Koki Studio's creative desk facing open wooden shutters overlooking lush tropical hills, with a laptop, sketchbook, coffee cup, and a small orange coquí frog.",
    "aria.openKokiPlay": "Open kokiplay.site",
    "aria.kokiPlayAlt": "Illustration of the Koki Play world featuring Caribbean hills, ripe golden mangoes, a winding skate path, a tiny green dragon, and an orange coquí frog.",
    "aria.kokiPlayGames": "Games on Koki Play",
    "aria.footerNav": "Footer links",
  },
};

const EXTERNAL_ICON = `
  <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M6 14 14 6m0 0H7.5M14 6v6.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
  </svg>
`;

function renderKokiPlayGames(lang) {
  const container = document.getElementById("kokiplay-games");
  if (!container) return;

  container.innerHTML = KOKI_PLAY_GAMES.map(
    (game) => `
      <a
        class="game-row-link"
        id="game-link-${game.id}"
        href="${game.url}"
        target="_blank"
        rel="noopener noreferrer"
      >
        <span class="game-meta">
          <span>${game.badge[lang]}</span>
          <span aria-hidden="true">↗</span>
        </span>
        <h3>${game.name}</h3>
        <p>${game.description[lang]}</p>
        <span class="game-cta-inline">${game.cta[lang]} <span aria-hidden="true">→</span></span>
      </a>
    `
  ).join("");
}

function renderWebApps(lang) {
  const container = document.getElementById("webapps-container");
  if (!container) return;

  container.innerHTML = WEBAPPS.map(
    (app) => `
      <article class="webapp-feature reveal is-visible" id="webapp-${app.id}">
        <a
          class="webapp-media"
          href="${app.liveUrl}"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="${app.primaryCta[lang]}"
        >
          <img
            src="${app.image}"
            alt="${app.imageAlt[lang]}"
            width="1200"
            height="675"
            loading="lazy"
            decoding="async"
          />
        </a>

        <div class="webapp-body">
          <span class="webapp-tag">${app.category[lang]}</span>
          <h3>${app.title}</h3>
          <p class="webapp-subtitle">${app.subtitle[lang]}</p>
          <p class="webapp-desc">${app.description[lang]}</p>

          <ul class="feature-list">
            ${app.features[lang].map((item) => `<li>${item}</li>`).join("")}
          </ul>

          <div class="webapp-actions">
            <a
              class="btn btn-deep"
              id="cta-${app.id}"
              href="${app.liveUrl}"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>${app.primaryCta[lang]}</span>
              ${EXTERNAL_ICON}
            </a>
            <a
              class="text-link"
              id="repo-${app.id}"
              href="${app.repoUrl}"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>${app.secondaryCta[lang]}</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </article>
    `
  ).join("");
}

function applyLanguage(lang) {
  const safeLang = TRANSLATIONS[lang] ? lang : "es";
  const dict = TRANSLATIONS[safeLang];

  document.documentElement.lang = safeLang;
  document.title = dict.pageTitle;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    if (dict[key]) el.innerHTML = dict[key];
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const key = el.getAttribute("data-i18n-aria");
    if (dict[key]) el.setAttribute("aria-label", dict[key]);
  });

  document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
    const key = el.getAttribute("data-i18n-alt");
    if (dict[key]) el.setAttribute("alt", dict[key]);
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const isSelected = btn.getAttribute("data-lang") === safeLang;
    btn.setAttribute("aria-pressed", String(isSelected));
  });

  renderKokiPlayGames(safeLang);
  renderWebApps(safeLang);

  try {
    localStorage.setItem("kokistudio_lang", safeLang);
  } catch {
    // Ignore storage errors in private browsing modes
  }
}

function initMobileMenu() {
  const toggle = document.getElementById("menu-toggle");
  const drawer = document.getElementById("mobile-drawer");
  if (!toggle || !drawer) return;

  const setOpen = (open) => {
    drawer.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  };

  toggle.addEventListener("click", () => {
    const isOpen = drawer.classList.contains("is-open");
    setOpen(!isOpen);
  });

  drawer.querySelectorAll(".mobile-nav-link").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && drawer.classList.contains("is-open")) {
      setOpen(false);
      toggle.focus();
    }
  });
}

function initScrollReveal() {
  const elements = document.querySelectorAll(".reveal");
  if (!elements.length) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced || !("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -32px 0px" }
  );

  elements.forEach((el) => observer.observe(el));
}

document.addEventListener("DOMContentLoaded", () => {
  let initialLang = "es";
  try {
    const saved = localStorage.getItem("kokistudio_lang");
    if (saved === "es" || saved === "en") initialLang = saved;
  } catch {
    // Default to Spanish
  }

  applyLanguage(initialLang);

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.getAttribute("data-lang"));
    });
  });

  initMobileMenu();
  initScrollReveal();
});
