const GOOGLE_API_KEY = "AIzaSyB_iqfhsqfkDkGMcPWYJC_53DmHJw6JUE4";
const GOOGLE_CALENDAR_ID = "e680e3e4e2c2d89c8f4536df82e373335bc5d192b3b9aa9d2a20140dcda1c601@group.calendar.google.com";
const BRAZIL_TIMEZONE = "America/Sao_Paulo";

// =======================
// FAQ - Acordeão
// =======================
document.querySelectorAll(".faq-question").forEach((button) => {
  button.addEventListener("click", () => {
    const answer = button.nextElementSibling;

    // Fecha todos os outros abertos
    document.querySelectorAll(".faq-answer").forEach((item) => {
      if (item !== answer) {
        item.style.maxHeight = null;
        item.previousElementSibling.classList.remove("active");
      }
    });

    // Alterna o item clicado
    if (answer.style.maxHeight) {
      answer.style.maxHeight = null;
      button.classList.remove("active");
    } else {
      answer.style.maxHeight = answer.scrollHeight + "px";
      button.classList.add("active");
    }
  });
});

// =======================
// Status de funcionamento
// =======================
const statusBadge = document.getElementById("status-badge");

function getStudioStatusMessage(now) {
  const day = now.getDay(); // 0 = domingo, 1 = segunda, ... 6 = sábado
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const openAt = 13 * 60;
  const closeAt = 20 * 60;

  if (day === 0) {
    return "Fechado • Abre Segunda às 13h";
  }

  if (currentMinutes < openAt) {
    return "Fechado • Abre às 13h";
  }

  if (currentMinutes >= openAt && currentMinutes < closeAt) {
    return "Aberto • Fecha às 20h";
  }

  if (day === 6) {
    return "Fechado • Abre Segunda às 13h";
  }

  const tomorrow = (day + 1) % 7;
  if (tomorrow === 0) {
    return "Fechado • Abre Segunda às 13h";
  }

  return "Fechado • Abre amanhã às 13h";
}

function updateStatusBadge() {
  if (!statusBadge) return;

  const now = new Date();
  const statusMessage = getStudioStatusMessage(now);
  const open = statusMessage.startsWith("Aberto");

  statusBadge.textContent = statusMessage;
  statusBadge.classList.remove("status-badge--open", "status-badge--closed");
  statusBadge.classList.add(open ? "status-badge--open" : "status-badge--closed");
}

updateStatusBadge();
setInterval(updateStatusBadge, 60000);

const canvas = document.getElementById("cta-particles-canvas");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

const particles = [];
const particleCount = 60;
let particlesColor = "#b22222";

function readThemeVariable(name, fallback) {
  const value = getComputedStyle(document.body).getPropertyValue(name).trim();
  return value || fallback;
}

function buildFaviconSvgDataUrl(size, backgroundColor, accentColor) {
  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" role="img" aria-label="Red Line Tattoo">
  <rect width="${size}" height="${size}" rx="${Math.round(size * 0.2)}" fill="${backgroundColor}"/>
  <path d="M${Math.round(size * 0.28)} ${Math.round(size * 0.72)}V${Math.round(size * 0.28)}h${Math.round(size * 0.16)}c${Math.round(size * 0.11)} 0 ${Math.round(size * 0.18)} ${Math.round(size * 0.06)} ${Math.round(size * 0.18)} ${Math.round(size * 0.15)} 0 ${Math.round(size * 0.07)}-${Math.round(size * 0.04)} ${Math.round(size * 0.12)}-${Math.round(size * 0.11)} ${Math.round(size * 0.14)}l${Math.round(size * 0.12)} ${Math.round(size * 0.16)}h-${Math.round(size * 0.12)}l-${Math.round(size * 0.1)}-${Math.round(size * 0.14)}h-${Math.round(size * 0.05)}V${Math.round(size * 0.72)}h-${Math.round(size * 0.08)}Z" fill="${accentColor}"/>
  <path d="M${Math.round(size * 0.74)} ${Math.round(size * 0.24)} ${Math.round(size * 0.33)} ${Math.round(size * 0.77)}" stroke="${accentColor}" stroke-width="${Math.max(2, Math.round(size * 0.05))}" stroke-linecap="round" opacity=".95"/>
</svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function updateThemeVisualAssets() {
  particlesColor = readThemeVariable("--cta-particles-color", readThemeVariable("--color-heading", "#b22222"));

  const backgroundColor = readThemeVariable("--color-bg-primary", "#0f0f0f");
  const accentColor = readThemeVariable("--color-heading", "#b22222");

  const icon32 = document.querySelector('link[rel="icon"][sizes="32x32"]');
  const icon192 = document.querySelector('link[rel="icon"][sizes="192x192"]');
  const appleTouch = document.querySelector('link[rel="apple-touch-icon"]');

  if (icon32) {
    icon32.href = buildFaviconSvgDataUrl(32, backgroundColor, accentColor);
  }
  if (icon192) {
    icon192.href = buildFaviconSvgDataUrl(192, backgroundColor, accentColor);
  }
  if (appleTouch) {
    appleTouch.href = buildFaviconSvgDataUrl(192, backgroundColor, accentColor);
  }
}

updateThemeVisualAssets();

if (document.body) {
  const themeObserver = new MutationObserver(() => {
    updateThemeVisualAssets();
  });

  themeObserver.observe(document.body, {
    attributes: true,
    attributeFilter: ["class", "style"]
  });
}

function hexToRgb(hex) {
  const clean = hex.replace("#", "").trim();
  if (clean.length === 3) {
    const r = clean[0] + clean[0];
    const g = clean[1] + clean[1];
    const b = clean[2] + clean[2];
    return `${parseInt(r, 16)},${parseInt(g, 16)},${parseInt(b, 16)}`;
  }
  if (clean.length === 6) {
    const r = clean.slice(0, 2);
    const g = clean.slice(2, 4);
    const b = clean.slice(4, 6);
    return `${parseInt(r, 16)},${parseInt(g, 16)},${parseInt(b, 16)}`;
  }
  return "122,31,52";
}

for (let i = 0; i < particleCount; i++) {
  particles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    radius: Math.random() * 3 + 1,
    speedX: (Math.random() - 0.5) * 0.7,
    speedY: (Math.random() - 0.5) * 0.7,
    alpha: Math.random() * 0.7 + 0.3
  });
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach(p => {
    p.x += p.speedX;
    p.y += p.speedY;

    if (p.x < 0) p.x = canvas.width;
    if (p.x > canvas.width) p.x = 0;
    if (p.y < 0) p.y = canvas.height;
    if (p.y > canvas.height) p.y = 0;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    const rgb = particlesColor.startsWith("#")
      ? hexToRgb(particlesColor)
      : particlesColor;
    ctx.fillStyle = `rgba(${rgb},${p.alpha})`;
    ctx.fill();
  });

  requestAnimationFrame(animateParticles);
}

animateParticles();

const mapFrame = document.querySelector(".localizacao-mapa iframe[data-src]");
if (mapFrame) {
  const loadMap = () => {
    const src = mapFrame.getAttribute("data-src");
    if (src) {
      mapFrame.setAttribute("src", src);
      mapFrame.removeAttribute("data-src");
    }
  };

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        if (entries[0].isIntersecting) {
          loadMap();
          obs.disconnect();
        }
      },
      { rootMargin: "200px 0px" }
    );
    observer.observe(mapFrame);
  } else {
    loadMap();
  }
}

// Carrossel
const track = document.querySelector('.carousel-track');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');

if (track && prevBtn && nextBtn) {
  let items = Array.from(track.querySelectorAll('.carousel-item'));
  const gap = parseFloat(window.getComputedStyle(track).gap) || 20;

  // Detecta tipo de dispositivo
  function deviceType() {
    if (window.innerWidth <= 768) return "mobile";
    if (window.innerWidth <= 1024) return "tablet";
    return "desktop";
  }

  // Quantos cards visíveis em cada caso
  function visibleCards() {
    switch (deviceType()) {
      case "mobile": return 1;
      case "tablet": return 2;
      default: return 4; // desktop
    }
  }

  function moveCarousel(index) {
    const itemWidth = items[0].getBoundingClientRect().width;
    const shift = index * (itemWidth + gap);
    track.style.transition = "transform 0.5s ease";
    track.style.transform = `translateX(${-shift}px)`;
  }

  // Configura clones só para desktop
  function setupLoop() {
    // Remove clones antigos sempre que mudar de tamanho
    track.querySelectorAll('.clone').forEach(clone => clone.remove());

    if (deviceType() === "desktop") {
      const clones = items.slice(0, visibleCards()).map(item => {
        const clone = item.cloneNode(true);
        clone.classList.add('clone');
        track.appendChild(clone);
        return clone;
      });
      items = Array.from(track.querySelectorAll('.carousel-item'));
    } else {
      // Mobile e tablet usam apenas os itens originais
      items = Array.from(track.querySelectorAll('.carousel-item:not(.clone)'));
    }
  }

  let index = 0;
  setupLoop();
  moveCarousel(index);

  nextBtn.addEventListener('click', () => {
    index++;
    if (index > items.length - visibleCards()) {
      index = 0; // loop contínuo
    }
    moveCarousel(index);
  });

  prevBtn.addEventListener('click', () => {
    index--;
    if (index < 0) {
      index = items.length - visibleCards();
    }
    moveCarousel(index);
  });

  window.addEventListener('resize', () => {
    setupLoop();
    moveCarousel(index);
  });
}





// menu mobile
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");
  menuToggle.classList.toggle("active"); // ativa/desativa o "X"
});

navMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
    menuToggle.classList.remove("active");
  });
});

// =======================
// Modal WhatsApp
// =======================
const modal = document.getElementById("whatsapp-modal");
const modalClose = modal?.querySelector(".modal__close");
const modalForm = document.getElementById("whatsapp-form");
const serviceSelect = document.getElementById("whatsapp-service");
const dateInput = document.getElementById("whatsapp-date");
const timeSelect = document.getElementById("whatsapp-time");
let activeWaLink = null;
const eventsCache = new Map();

function gerarHorarios() {
  const horarios = [];
  for (let hour = 13; hour < 20; hour++) {
    horarios.push(`${String(hour).padStart(2, "0")}:00`);
  }
  return horarios;
}

function preencherSelectHorarios(horarios, placeholder = "Selecione o horário", disabled = false) {
  if (!timeSelect) return;

  timeSelect.innerHTML = "";

  const placeholderOption = document.createElement("option");
  placeholderOption.value = "";
  placeholderOption.selected = true;
  placeholderOption.textContent = placeholder;
  timeSelect.appendChild(placeholderOption);

  horarios.forEach((horario) => {
    const option = document.createElement("option");
    option.value = horario;
    option.textContent = horario;
    timeSelect.appendChild(option);
  });

  if (!horarios.length && placeholder !== "Selecione o horário") {
    const unavailableOption = document.createElement("option");
    unavailableOption.value = "";
    unavailableOption.disabled = true;
    unavailableOption.textContent = "Sem horários disponíveis";
    timeSelect.appendChild(unavailableOption);
  }

  timeSelect.disabled = disabled;
}

function toIsoDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getEasterDate(year) {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(year, month - 1, day);
}

function getBrazilHolidaySet(year) {
  const fixedHolidays = [
    `${year}-01-01`,
    `${year}-04-21`,
    `${year}-05-01`,
    `${year}-09-07`,
    `${year}-10-12`,
    `${year}-11-02`,
    `${year}-11-15`,
    `${year}-11-20`,
    `${year}-12-25`
  ];

  const easter = getEasterDate(year);
  const carnavalMonday = new Date(easter);
  carnavalMonday.setDate(easter.getDate() - 48);

  const carnavalTuesday = new Date(easter);
  carnavalTuesday.setDate(easter.getDate() - 47);

  const goodFriday = new Date(easter);
  goodFriday.setDate(easter.getDate() - 2);

  const corpusChristi = new Date(easter);
  corpusChristi.setDate(easter.getDate() + 60);

  return new Set([
    ...fixedHolidays,
    toIsoDate(carnavalMonday),
    toIsoDate(carnavalTuesday),
    toIsoDate(goodFriday),
    toIsoDate(corpusChristi)
  ]);
}

function isHolidayDate(value) {
  if (!value) return false;
  const year = Number(value.split("-")[0]);
  if (!year) return false;
  return getBrazilHolidaySet(year).has(value);
}

function isSundayDate(value) {
  if (!value) return false;
  const selectedDate = new Date(`${value}T00:00:00`);
  return selectedDate.getDay() === 0;
}

function isBlockedDate(value) {
  return isSundayDate(value) || isHolidayDate(value);
}

function removerHorariosOcupados(horariosPadrao, horariosOcupados) {
  return horariosPadrao.filter((horario) => !horariosOcupados.has(horario));
}

function toBrazilHourSlot(dateTimeValue) {
  const date = new Date(dateTimeValue);
  const hour = new Intl.DateTimeFormat("pt-BR", {
    timeZone: BRAZIL_TIMEZONE,
    hour: "2-digit",
    hour12: false
  }).format(date);

  return `${hour}:00`;
}

async function buscarEventos(data) {
  if (!GOOGLE_API_KEY || !GOOGLE_CALENDAR_ID || GOOGLE_API_KEY.includes("COLE_SUA") || GOOGLE_CALENDAR_ID.includes("COLE_SEU")) {
    return [];
  }

  if (eventsCache.has(data)) {
    return eventsCache.get(data);
  }

  const timeMin = `${data}T00:00:00-03:00`;
  const timeMax = `${data}T23:59:59-03:00`;

  const params = new URLSearchParams({
    key: GOOGLE_API_KEY,
    timeMin,
    timeMax,
    singleEvents: "true",
    orderBy: "startTime",
    timeZone: BRAZIL_TIMEZONE
  });

  const url = `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(GOOGLE_CALENDAR_ID)}/events?${params.toString()}`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Erro Google Calendar: ${response.status}`);
  }

  const dataResponse = await response.json();
  const horarios = (dataResponse.items || [])
    .filter((event) => event.status === "confirmed" && event.start?.dateTime)
    .map((event) => toBrazilHourSlot(event.start.dateTime));

  eventsCache.set(data, horarios);
  return horarios;
}

async function atualizarHorariosDisponiveis() {
  if (!dateInput || !timeSelect) return;

  const horariosPadrao = gerarHorarios();

  if (!dateInput.value) {
    preencherSelectHorarios(horariosPadrao, "Selecione o horário", false);
    return;
  }

  if (isSundayDate(dateInput.value)) {
    preencherSelectHorarios([], "Domingos não possuem atendimento.", true);
    return;
  }

  if (isHolidayDate(dateInput.value)) {
    preencherSelectHorarios([], "Feriado sem atendimento.", true);
    return;
  }

  preencherSelectHorarios([], "Carregando horários...", true);

  try {
    const eventos = await buscarEventos(dateInput.value);
    const ocupados = new Set(eventos.filter((hora) => horariosPadrao.includes(hora)));
    const disponiveis = removerHorariosOcupados(horariosPadrao, ocupados);

    if (!disponiveis.length) {
      preencherSelectHorarios([], "Sem horários disponíveis", true);
      return;
    }

    preencherSelectHorarios(disponiveis, "Selecione o horário", false);
  } catch (error) {
    console.error(error);
    preencherSelectHorarios(horariosPadrao, "Selecione o horário", false);
  }
}

function getNextAllowedDateISO(baseDate = new Date()) {
  const nextDate = new Date(baseDate);
  while (isBlockedDate(toIsoDate(nextDate))) {
    nextDate.setDate(nextDate.getDate() + 1);
  }
  return toIsoDate(nextDate);
}

function setTodayMinDate() {
  if (!dateInput) return;
  const localISO = getNextAllowedDateISO(new Date());
  dateInput.min = localISO;
  if (!dateInput.value) {
    dateInput.value = localISO;
  }
}

function openModal(link) {
  if (!modal) return;
  activeWaLink = link;
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  setTodayMinDate();
  atualizarHorariosDisponiveis();
}

function closeModal() {
  if (!modal) return;
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function formatDateBr(value) {
  const parts = value.split("-");
  if (parts.length !== 3) return value;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

document.querySelectorAll(".js-whatsapp-modal").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    openModal(link);
  });
});

modal?.addEventListener("click", (event) => {
  if (event.target === modal) {
    closeModal();
  }
});

modalClose?.addEventListener("click", closeModal);

dateInput?.addEventListener("change", () => {
  if (!dateInput.value) return;

  if (isSundayDate(dateInput.value)) {
    alert("Domingo é dia fechado. Selecione uma data de segunda a sábado.");
    dateInput.value = "";
    preencherSelectHorarios([], "Domingos não possuem atendimento.", true);
    return;
  }

  if (isHolidayDate(dateInput.value)) {
    alert("Feriado indisponível para agendamento. Escolha outro dia.");
    dateInput.value = "";
    preencherSelectHorarios([], "Feriado sem atendimento.", true);
    return;
  }

  atualizarHorariosDisponiveis();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal?.getAttribute("aria-hidden") === "false") {
    closeModal();
  }
});

modalForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!serviceSelect.value || !dateInput.value || !timeSelect.value) {
    return;
  }

  if (isSundayDate(dateInput.value)) {
    alert("Domingo é dia fechado. Selecione uma data de segunda a sábado.");
    dateInput.value = "";
    return;
  }

  if (isHolidayDate(dateInput.value)) {
    alert("Feriado indisponível para agendamento. Escolha outro dia.");
    dateInput.value = "";
    return;
  }

  const service = serviceSelect.value;
  const date = formatDateBr(dateInput.value);
  const time = timeSelect.value;
  const message = `Olá, gostaria de agendar ${service} no dia ${date} às ${time}.`;

  const fallback = "https://wa.me/5588993370497";
  const waHref = activeWaLink?.getAttribute("href") || fallback;
  const waUrl = new URL(waHref, window.location.origin);
  const target = `${waUrl.origin}${waUrl.pathname}?text=${encodeURIComponent(message)}`;

  window.open(target, "_blank");
  closeModal();
});


// Bloqueia clique com botão direito (desktop)
document.addEventListener("contextmenu", function(e) {
  e.preventDefault();
});

// Bloqueia arrastar imagens
document.addEventListener("dragstart", function(e) {
  e.preventDefault();
});

// Bloqueia long-press no celular
document.addEventListener("touchstart", function(e) {
  if (e.target.tagName === "IMG") {
    e.preventDefault();
  }
});