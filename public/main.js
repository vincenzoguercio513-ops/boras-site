/* Boras : carte, photos, pancarte ouvert/fermé.
   Modifier la carte : tableau MENU (price: null => « en salle »).
   Ajouter des photos : voir PHOTOS et le dossier public/photos/. */

/* Seulement ce qui est vérifié (carte papier, photos et avis). À compléter avec le restaurant. */
const MENU = [
  { id: "salades", label: "Salades", intro: "", items: [
    { name: "Salade César", desc: "", price: 13.5 },
    { name: "Salade chèvre chaud", desc: "Salade, fromage au lait de chèvre chaud, pain", price: 13.5 },
    { name: "Salade composée au thon", desc: "", price: 13.5 },
    { name: "Salade pomme de terre froide", desc: "", price: 13.5 },
    { name: "Salade Boras", desc: "Salade mixte, noix, raisins secs, fromage blanc", price: 14 },
  ]},
  { id: "grillades", label: "Grillades & plats", intro: "", formule: true, items: [
    { name: "Pièce de bœuf", desc: "Frites maison, haricots verts", price: null },
    { name: "Entrecôte", desc: "Avec du riz", price: null },
    { name: "Poulet sauté aux poivrons", desc: "Avec des frites maison", price: null },
    { name: "Escalope de poulet sauce crème", desc: "Avec des frites maison", price: null },
    { name: "Omelette aux champignons", desc: "Sans viande", price: null },
  ]},
  { id: "burgers", label: "Burgers & sandwichs", intro: "", items: [
    { name: "Burger maison", desc: "Avec des frites maison", price: null },
    { name: "Sandwichs", desc: "", price: null },
  ]},
  { id: "entrees", label: "Entrées", intro: "", items: [
    { name: "Tomates mozzarella", desc: "", price: null },
  ]},
  { id: "desserts", label: "Desserts & goûter", intro: "", items: [
    { name: "Crème brûlée", desc: "", price: null },
    { name: "Chocolat chaud", desc: "", price: null },
  ]},
];

/* Déposez les photos dans public/photos/ avec ces noms de fichier.
   Tant qu'un fichier manque, le dessin doré s'affiche à sa place.
   En plus : photos/vitrine-salle.jpg = la salle vue à travers la vitrine (fond de l'enseigne, géré dans styles.css). */
const PHOTOS = [
  { file: "plat-piece-de-boeuf.jpg", label: "Pièce de bœuf, frites maison", draw: "d-steak" },
  { file: "plat-poulet-poivrons.jpg", label: "Poulet sauté aux poivrons", draw: "d-chicken" },
  { file: "plat-burger.jpg", label: "Burger maison", draw: "d-burger" },
  { file: "plat-salade-boras.jpg", label: "Salade Boras", draw: "d-salad" },
  { file: "dessert-creme-brulee.jpg", label: "Crème brûlée", draw: "d-creme" },
  { file: "gouter-chocolat-chaud.jpg", label: "Chocolat chaud", draw: "d-choco" },
];

const euro = (p) => p.toFixed(2).replace(".", ",") + " €";

/* --- Carte --- */
const tabsEl = document.getElementById("menu-tabs");
const panelsEl = document.getElementById("menu-panels");
tabsEl.innerHTML = MENU.map((c, i) => `<button class="menu-tab" role="tab" type="button" id="tab-${c.id}" aria-controls="panel-${c.id}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${c.label}</button>`).join("");
panelsEl.innerHTML = MENU.map((c, i) => `
  <section class="menu-panel" role="tabpanel" id="panel-${c.id}" aria-labelledby="tab-${c.id}" tabindex="0" ${i === 0 ? "" : "hidden"}>
    <h3 class="menu-panel-title">${c.label}</h3>
    ${c.intro ? `<p class="menu-panel-intro">${c.intro}</p>` : ""}
    <ul class="menu-list">
      ${c.items.map((it) => `
        <li class="menu-row">
          <span class="menu-name">${it.name}</span>
          <span class="menu-price${it.price == null ? " none" : ""}">${it.price == null ? "en salle" : euro(it.price)}</span>
          ${it.desc ? `<span class="menu-desc">${it.desc}</span>` : ""}
        </li>`).join("")}
    </ul>
    ${c.formule ? `<p class="menu-formule">Le midi : entrée, plat et dessert pour 19 €.</p>` : ""}
  </section>`).join("");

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

/* --- Photos (emplacements) --- */
document.getElementById("plates").innerHTML = PHOTOS.map((p) => `
  <figure class="plate-slot">
    <span class="plate-draw" aria-hidden="true"><svg><use href="#${p.draw}"/></svg><span class="slot-tag">Photo à venir</span></span>
    <img src="photos/${p.file}" alt="${p.label}" loading="lazy" decoding="async" onload="this.parentNode.classList.add('has-photo')" onerror="this.remove()">
    <figcaption>${p.label}</figcaption>
  </figure>`).join("");

/* --- Pancarte et horaires, heure de Paris --- */
const HOURS = { 0: [510, 1020], 1: [510, 1230], 2: [510, 1230], 3: [510, 1230], 4: [510, 1230], 5: [510, 1230], 6: [510, 1230] };
const hm = (m) => `${Math.floor(m / 60)}h${m % 60 ? String(m % 60).padStart(2, "0") : ""}`;
function parisNow() {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Paris", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
  const get = (t) => parts.find((p) => p.type === t)?.value;
  return { day: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday")), mins: +get("hour") * 60 + +get("minute") };
}
const sign = document.getElementById("hang-sign");
function updateSign() {
  const { day, mins } = parisNow();
  const [open, close] = HOURS[day];
  const isOpen = mins >= open && mins < close;
  document.querySelectorAll("#hours tr").forEach((tr) => tr.classList.toggle("today", +tr.dataset.day === day));
  document.getElementById("sign-word").textContent = isOpen ? "Ouvert" : "Fermé";
  document.getElementById("sign-small").textContent = isOpen
    ? `jusqu'à ${hm(close)}`
    : mins < open ? `on ouvre à ${hm(open)}` : `demain dès ${hm(HOURS[(day + 1) % 7][0])}`;
  document.getElementById("sign-hours").textContent = `${hm(open)} – ${hm(close)}`;
  sign.classList.toggle("is-closed", !isOpen);
}
updateSign();
setInterval(updateSign, 60000);
sign.addEventListener("click", () => sign.setAttribute("aria-pressed", sign.getAttribute("aria-pressed") !== "true"));

/* --- Barre d'appel : apparaît une fois la porte dépassée --- */
const bar = document.querySelector(".call-bar");
const plate = document.querySelector(".push-plate");
new IntersectionObserver(([e]) => bar.classList.toggle("visible", !e.isIntersecting && e.boundingClientRect.top < 0))
  .observe(plate);
