/* Boras : onglets de la carte, statut ouvert/fermé, plan Google Maps.
   La carte (plats et prix) et les photos sont écrites directement dans index.html,
   pour que Google et les moteurs IA les lisent sans JavaScript. */

/* --- Carte : onglets construits à partir des rubriques déjà présentes dans la page --- */
const tabsEl = document.getElementById("menu-tabs");
const panels = [...document.querySelectorAll("#menu-panels .menu-panel")];
tabsEl.innerHTML = panels.map((p, i) => `<button class="menu-tab" role="tab" type="button" id="tab-${p.id}" aria-controls="${p.id}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${p.dataset.label}</button>`).join("");
panels.forEach((p, i) => {
  p.setAttribute("role", "tabpanel");
  p.setAttribute("aria-labelledby", `tab-${p.id}`);
  p.tabIndex = 0;
  p.hidden = i !== 0;
});
tabsEl.hidden = false;
document.getElementById("menu-panels").classList.add("tabbed");

const tabs = [...tabsEl.querySelectorAll(".menu-tab")];
function selectTab(tab, focus) {
  tabs.forEach((t) => {
    const on = t === tab;
    t.setAttribute("aria-selected", on);
    t.tabIndex = on ? 0 : -1;
    document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
  });
  if (focus) tab.focus();
  tab.scrollIntoView({ block: "nearest", inline: "nearest" });
}
tabsEl.addEventListener("click", (e) => { const t = e.target.closest(".menu-tab"); if (t) selectTab(t, false); });
tabsEl.addEventListener("keydown", (e) => {
  const i = tabs.indexOf(document.activeElement);
  const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
  if (i < 0 || to === undefined) return;
  e.preventDefault();
  selectTab(tabs[(to + tabs.length) % tabs.length], true);
});

/* --- Pancarte et horaires, heure de Paris --- */
const HOURS = { 0: [510, 1020], 1: [510, 1230], 2: [510, 1230], 3: [510, 1230], 4: [510, 1230], 5: [510, 1230], 6: [510, 1230] };
const hm = (m) => `${Math.floor(m / 60)}h${m % 60 ? String(m % 60).padStart(2, "0") : ""}`;
function parisNow() {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Paris", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
  const get = (t) => parts.find((p) => p.type === t)?.value;
  return { day: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday")), mins: +get("hour") * 60 + +get("minute") };
}
const status = document.getElementById("status");
function updateStatus() {
  const { day, mins } = parisNow();
  const [open, close] = HOURS[day];
  const isOpen = mins >= open && mins < close;
  document.querySelectorAll("#hours tr").forEach((tr) => tr.classList.toggle("today", +tr.dataset.day === day));
  document.getElementById("status-text").textContent = isOpen
    ? `Ouvert maintenant · jusqu'à ${hm(close)}`
    : mins < open ? `Fermé · ouvre à ${hm(open)}` : `Fermé · ouvre demain à ${hm(HOURS[(day + 1) % 7][0])}`;
  status.classList.toggle("closed", !isOpen);
}
updateStatus();
setInterval(updateStatus, 60000);

/* --- Lien du menu actif pendant le défilement --- */
const navLinks = [...document.querySelectorAll(".nav a")];
const spy = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) navLinks.forEach((a) => a.classList.toggle("active", a.hash === "#" + e.target.id)); });
}, { rootMargin: "-40% 0px -55% 0px" });
navLinks.forEach((a) => { const s = document.querySelector(a.hash); if (s) spy.observe(s); });

/* --- Plan Google Maps : chargé seulement après accord du visiteur --- */
const CONSENT_KEY = "boras-consent-google-maps";
const MAP_SRC = "https://www.google.com/maps?q=Boras,+12+Rue+Gustave+Eiffel,+77170+Brie-Comte-Robert&output=embed";
const mapBox = document.getElementById("map");
const revokeBtn = document.getElementById("map-revoke");
const stored = () => { try { return localStorage.getItem(CONSENT_KEY) === "oui"; } catch { return false; } };
function loadMap() {
  const iframe = document.createElement("iframe");
  iframe.title = "Plan d'accès à Boras, galerie Hyper U de Brie-Comte-Robert";
  iframe.referrerPolicy = "no-referrer-when-downgrade";
  iframe.src = MAP_SRC;
  mapBox.replaceChildren(iframe);
}
document.getElementById("map-accept").addEventListener("click", () => {
  if (document.getElementById("map-remember").checked) {
    try { localStorage.setItem(CONSENT_KEY, "oui"); revokeBtn.hidden = false; } catch {}
  }
  loadMap();
});
revokeBtn.addEventListener("click", () => {
  try { localStorage.removeItem(CONSENT_KEY); } catch {}
  location.reload();
});
if (stored()) { revokeBtn.hidden = false; loadMap(); }

/* --- Barre d'appel mobile : apparaît une fois les boutons du bandeau dépassés --- */
const bar = document.querySelector(".call-bar");
new IntersectionObserver(([e]) => bar.classList.toggle("visible", !e.isIntersecting && e.boundingClientRect.top < 0))
  .observe(document.querySelector(".hero-actions"));

/* --- Apparition douce au défilement (le contenu reste visible sans JS ou si l'animation est réduite) --- */
const revealEls = document.querySelectorAll(".section-head, .formule, #menu-panels, .plate-slot, .info-block, .resto-text, .faq, .acces-text, .map, .curve");
if (!matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -8% 0px" });
  revealEls.forEach((el) => { el.classList.add("reveal"); io.observe(el); });
}
