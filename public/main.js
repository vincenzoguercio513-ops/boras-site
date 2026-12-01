/* Boras — contenu de la carte et interactions.
   Pour modifier la carte : éditer MENU ci-dessous (price: null => « Prix en salle »). */
const MENU = [
  {
    id: "entrees", label: "Entrées", icon: "i-caprese",
    intro: "Pour commencer en douceur.",
    items: [
      { name: "Tomates mozzarella", desc: "Tomates, mozzarella, filet d'huile d'olive", icon: "i-caprese", price: null },
      { name: "Salade verte", desc: "Petite salade de saison, vinaigrette maison", icon: "i-salad", price: null },
    ],
  },
  {
    id: "salades", label: "Salades", icon: "i-salad",
    intro: "Généreuses et fraîches, servies en plat.",
    items: [
      { name: "Salade César", desc: "Salade, poulet, croûtons, parmesan, sauce César", icon: "i-salad", price: 13.5 },
      { name: "Salade chèvre chaud", desc: "Salade, fromage au lait de chèvre chaud, pain", icon: "i-salad", price: 13.5 },
      { name: "Salade composée au thon", desc: "Thon, haricots verts, tomates, carottes", icon: "i-salad", price: 13.5 },
      { name: "Salade pomme de terre froide", desc: "Pommes de terre, salade, crudités", icon: "i-salad", price: 13.5 },
      { name: "Salade Boras", desc: "Salade mixte, noix, raisins secs, fromage blanc", icon: "i-salad", price: 14, badge: "La signature" },
    ],
  },
  {
    id: "plats", label: "Grillades & plats", icon: "i-steak",
    intro: "Servis avec frites maison, riz ou légumes.",
    items: [
      { name: "Pièce de bœuf", desc: "Frites maison, haricots verts, sauce au choix", icon: "i-steak", price: null, badge: "Incontournable" },
      { name: "Entrecôte grillée", desc: "Riz, crudités, sauce poivre", icon: "i-steak", price: null },
      { name: "Poulet sauté aux poivrons", desc: "Émincé de poulet, poivrons, oignons, frites maison et crudités", icon: "i-chicken", price: null },
      { name: "Escalope de poulet à la crème", desc: "Sauce crème, frites maison, salade", icon: "i-chicken", price: null },
      { name: "Omelette aux champignons", desc: "Option végétarienne, salade et frites maison", icon: "i-omelette", price: null, badge: "Végétarien" },
    ],
  },
  {
    id: "burgers", label: "Burgers", icon: "i-burger",
    intro: "Pain brioché, steak généreux, frites maison.",
    items: [
      { name: "Burger maison", desc: "Steak haché, cheddar, salade, tomate, oignons, sauce maison", icon: "i-burger", price: null },
      { name: "Portion de frites maison", desc: "Coupées et cuites sur place", icon: "i-fries", price: null },
    ],
  },
  {
    id: "desserts", label: "Desserts & goûter", icon: "i-creme",
    intro: "Faits maison, à toute heure de l'après-midi.",
    items: [
      { name: "Crème brûlée", desc: "Vanille, caramel craquant", icon: "i-creme", price: null },
      { name: "Chocolat chaud", desc: "Le favori de nos habitués", icon: "i-choco", price: null, badge: "Coup de cœur" },
      { name: "Dessert du jour", desc: "Demandez la suggestion en salle", icon: "i-creme", price: null },
    ],
  },
  {
    id: "boissons", label: "Café & boissons", icon: "i-coffee",
    intro: "Dès 8h30, le café du matin.",
    items: [
      { name: "Café, thé, infusions", desc: "Expresso, allongé, crème…", icon: "i-coffee", price: null },
      { name: "Boissons fraîches", desc: "Sodas, jus, eaux", icon: "i-coffee", price: null },
    ],
  },
];

const SIGNATURES = [
  { name: "Pièce de bœuf & frites maison", desc: "Une belle quantité de viande, bien assaisonnée, avec des frites coupées sur place.", icon: "i-steak", tag: "Incontournable" },
  { name: "Burger maison", desc: "Généreux, servi avec ses frites maison dorées et croustillantes.", icon: "i-burger" },
  { name: "Salade Boras", desc: "Notre signature : salade mixte, noix, raisins secs et fromage blanc.", icon: "i-salad", tag: "Signature" },
  { name: "Poulet sauté aux poivrons", desc: "Émincé de poulet poêlé, poivrons fondants, frites et crudités.", icon: "i-chicken" },
  { name: "Omelette aux champignons", desc: "L'option végétarienne que nos clients recommandent.", icon: "i-omelette" },
  { name: "Crème brûlée & chocolat chaud", desc: "Pour finir en douceur, ou pour l'heure du goûter.", icon: "i-creme" },
];

const fmt = (p) => p.toFixed(2).replace(".", ",") + " €";
const icon = (id) => `<svg aria-hidden="true"><use href="#${id}"/></svg>`;

/* --- Incontournables --- */
const dishes = document.getElementById("signature-dishes");
dishes.innerHTML = SIGNATURES.map((d) => `
  <article class="dish reveal">
    ${d.tag ? `<span class="tag">${d.tag}</span>` : ""}
    <div class="dish-art">${icon(d.icon)}</div>
    <h3>${d.name}</h3>
    <p>${d.desc}</p>
  </article>`).join("");

/* --- La carte --- */
const tabs = document.getElementById("menu-tabs");
const body = document.getElementById("menu-body");
const START = Math.max(0, MENU.findIndex((c) => c.id === "salades"));
tabs.innerHTML = MENU.map((c, i) => `
  <button class="menu-tab" role="tab" id="tab-${c.id}" aria-controls="panel-${c.id}" aria-selected="${i === START}" tabindex="${i === START ? 0 : -1}">${c.label}</button>`).join("");
body.innerHTML = MENU.map((c, i) => `
  <section class="menu-panel" role="tabpanel" id="panel-${c.id}" aria-labelledby="tab-${c.id}" ${i === START ? "" : "hidden"}>
    <div class="menu-panel-head">${icon(c.icon)}<div><h3>${c.label}</h3><p>${c.intro}</p></div></div>
    <ul class="menu-list">
      ${c.items.map((it) => `
        <li class="menu-item">
          ${icon(it.icon)}
          <div>
            <p class="menu-item-name">${it.name}</p>
            <p class="menu-item-desc">${it.desc}</p>
            ${it.badge ? `<span class="menu-item-badge">${it.badge}</span>` : ""}
          </div>
          <p class="menu-price${it.price == null ? " soft" : ""}">${it.price == null ? "Prix en salle" : fmt(it.price)}</p>
        </li>`).join("")}
    </ul>
    ${c.id === "plats" ? `<div class="menu-formule"><p class="eyebrow">Formule du midi</p><strong>Entrée + Plat + Dessert · 19 €</strong></div>` : ""}
  </section>`).join("");

const tabButtons = [...tabs.querySelectorAll(".menu-tab")];
function selectTab(btn, focus = true) {
  tabButtons.forEach((b) => {
    const on = b === btn;
    b.setAttribute("aria-selected", on);
    b.tabIndex = on ? 0 : -1;
    document.getElementById(b.getAttribute("aria-controls")).hidden = !on;
  });
  body.scrollTop = 0;
  if (focus) btn.focus();
  btn.scrollIntoView({ block: "nearest", inline: "nearest" });
}
tabs.addEventListener("click", (e) => { const b = e.target.closest(".menu-tab"); if (b) selectTab(b); });
tabs.addEventListener("keydown", (e) => {
  const i = tabButtons.indexOf(document.activeElement);
  if (i < 0) return;
  const map = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabButtons.length - 1 };
  if (e.key in map) { e.preventDefault(); selectTab(tabButtons[(map[e.key] + tabButtons.length) % tabButtons.length]); }
});

const dialog = document.getElementById("carte");
let lastTrigger = null;
function openMenu(trigger) {
  lastTrigger = trigger || null;
  if (!dialog.open) dialog.showModal();
  document.body.style.overflow = "hidden";
  if (location.hash !== "#carte") history.pushState(null, "", "#carte");
}
function closeMenu() { if (dialog.open) dialog.close(); }
dialog.addEventListener("close", () => {
  document.body.style.overflow = "";
  if (location.hash === "#carte") history.replaceState(null, "", location.pathname + location.search);
  lastTrigger?.focus();
});
dialog.addEventListener("click", (e) => { if (e.target === dialog) closeMenu(); });
document.querySelectorAll("[data-open-menu]").forEach((b) => b.addEventListener("click", () => openMenu(b)));
document.querySelectorAll("[data-close-menu]").forEach((b) => b.addEventListener("click", closeMenu));
window.addEventListener("popstate", () => { if (location.hash !== "#carte") closeMenu(); });
if (location.hash === "#carte") openMenu();

/* --- Horaires : jour courant + ouvert/fermé (heure de Paris) --- */
const HOURS = { 0: [510, 1020], 1: [510, 1230], 2: [510, 1230], 3: [510, 1230], 4: [510, 1230], 5: [510, 1230], 6: [510, 1230] };
const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Paris", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
const get = (t) => parts.find((p) => p.type === t)?.value;
const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
const mins = +get("hour") * 60 + +get("minute");
document.querySelector(`#hours tr[data-day="${day}"]`)?.classList.add("today");
const [o, c] = HOURS[day];
const badge = document.getElementById("open-badge");
const text = document.getElementById("open-text");
const hm = (m) => `${Math.floor(m / 60)}h${String(m % 60).padStart(2, "0")}`;
if (mins >= o && mins < c) text.textContent = `Ouvert maintenant · jusqu'à ${hm(c)}`;
else { badge.classList.add("closed"); text.textContent = mins < o ? `Fermé · ouvre à ${hm(o)}` : "Fermé · ouvre demain à 8h30"; }

/* --- Header + nav active + reveal --- */
const header = document.querySelector(".site-header");
const onScroll = () => header.classList.toggle("scrolled", scrollY > 8);
addEventListener("scroll", onScroll, { passive: true }); onScroll();

const navLinks = [...document.querySelectorAll(".nav a")];
const spy = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (en.isIntersecting) navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
navLinks.forEach((a) => { const s = document.querySelector(a.getAttribute("href")); if (s) spy.observe(s); });

document.querySelectorAll(".section-head, .value, .info-card, .gouter-grid > *").forEach((el) => el.classList.add("reveal"));
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el, i) => {
  if (reduce) return el.classList.add("in");
  el.style.transitionDelay = `${(i % 3) * 70}ms`;
  io.observe(el);
});

document.getElementById("year").textContent = new Date().getFullYear();
