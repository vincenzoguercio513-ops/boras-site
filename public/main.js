/* Boras : contenu de la carte et petits comportements de la page.
   Pour changer la carte, modifier MENU. price: null => pas de prix affiché. */
const MENU = [
  {
    id: "entrees", label: "Entrées", intro: "Pour commencer.",
    items: [
      { name: "Tomates mozzarella", desc: "Tomates, mozzarella, huile d'olive", art: "d-caprese", price: null },
      { name: "Petite salade verte", desc: "Vinaigrette maison", art: "d-salad", price: null },
    ],
  },
  {
    id: "salades", label: "Salades", intro: "Servies en plat, avec du pain.",
    items: [
      { name: "Salade César", desc: "Salade, poulet, croûtons, parmesan", art: "d-salad", price: 13.5 },
      { name: "Salade chèvre chaud", desc: "Salade, fromage au lait de chèvre chaud, pain", art: "d-salad", price: 13.5 },
      { name: "Salade composée au thon", desc: "Thon, haricots verts, tomates, carottes", art: "d-salad", price: 13.5 },
      { name: "Salade pomme de terre froide", desc: "Pommes de terre, salade, crudités", art: "d-salad", price: 13.5 },
      { name: "Salade Boras", desc: "Salade mixte, noix, raisins secs, fromage blanc", art: "d-salad", price: 14 },
    ],
  },
  {
    id: "plats", label: "Plats", intro: "Avec frites maison, riz ou légumes.",
    items: [
      { name: "Pièce de bœuf", desc: "Frites maison, haricots verts", art: "d-steak", price: null },
      { name: "Entrecôte", desc: "Riz, crudités, sauce poivre", art: "d-steak", price: null },
      { name: "Poulet sauté aux poivrons", desc: "Frites maison, crudités", art: "d-chicken", price: null },
      { name: "Escalope de poulet à la crème", desc: "Frites maison, salade", art: "d-chicken", price: null },
      { name: "Omelette aux champignons", desc: "Sans viande. Salade et frites maison", art: "d-omelette", price: null },
    ],
  },
  {
    id: "burgers", label: "Burgers", intro: "Servis avec des frites maison.",
    items: [
      { name: "Burger maison", desc: "Steak haché, cheddar, salade, tomate, oignons", art: "d-burger", price: null },
      { name: "Frites maison", desc: "La portion", art: "d-fries", price: null },
    ],
  },
  {
    id: "desserts", label: "Desserts", intro: "Faits ici.",
    items: [
      { name: "Crème brûlée", desc: "", art: "d-creme", price: null },
      { name: "Chocolat chaud", desc: "", art: "d-choco", price: null },
      { name: "Dessert du jour", desc: "Demandez en salle", art: "d-creme", price: null },
    ],
  },
  {
    id: "boissons", label: "Boissons", intro: "Café servi dès 8h30.",
    items: [
      { name: "Café, thé, infusions", desc: "", art: "d-coffee", price: null },
      { name: "Sodas, jus, eaux", desc: "", art: "d-coffee", price: null },
    ],
  },
];

const SKETCHES = [
  ["d-steak", "Pièce de bœuf"],
  ["d-fries", "Frites maison"],
  ["d-burger", "Burger"],
  ["d-chicken", "Poulet aux poivrons"],
  ["d-creme", "Crème brûlée"],
  ["d-choco", "Chocolat chaud"],
];

const euro = (p) => p.toFixed(2).replace(".", ",") + " €";
const draw = (id) => `<svg aria-hidden="true"><use href="#${id}"/></svg>`;

/* Carte papier de la page d'accueil : les vraies salades */
const salads = MENU.find((c) => c.id === "salades").items;
document.getElementById("paper-salads").innerHTML = salads
  .map((s) => `<li><span>${s.name}${s.name === "Salade Boras" ? `<small>${s.desc}</small>` : ""}</span><span>${euro(s.price)}</span></li>`)
  .join("");

document.getElementById("sketches").innerHTML = SKETCHES
  .map(([id, label]) => `<li>${draw(id)}${label}</li>`).join("");

/* Fenêtre « La carte » */
const tabs = document.getElementById("menu-tabs");
const body = document.getElementById("menu-body");
const START = MENU.findIndex((c) => c.id === "salades");
tabs.innerHTML = MENU.map((c, i) =>
  `<button class="carte-tab" role="tab" id="tab-${c.id}" aria-controls="panel-${c.id}" aria-selected="${i === START}" tabindex="${i === START ? 0 : -1}">${c.label}</button>`).join("");
body.innerHTML = MENU.map((c, i) => `
  <section class="carte-panel" role="tabpanel" id="panel-${c.id}" aria-labelledby="tab-${c.id}" ${i === START ? "" : "hidden"}>
    <h3>${c.label}</h3>
    <p>${c.intro}</p>
    <ul class="carte-list">
      ${c.items.map((it) => `
        <li class="carte-item">
          ${draw(it.art)}
          <div>
            <p class="carte-item-name">${it.name}</p>
            ${it.desc ? `<p class="carte-item-desc">${it.desc}</p>` : ""}
          </div>
          <p class="carte-price${it.price == null ? " none" : ""}">${it.price == null ? "en salle" : euro(it.price)}</p>
        </li>`).join("")}
    </ul>
    ${c.id === "plats" ? `<p class="carte-formule">Le midi : entrée, plat et dessert pour 19 €</p>` : ""}
  </section>`).join("");

const tabButtons = [...tabs.querySelectorAll(".carte-tab")];
function selectTab(btn) {
  tabButtons.forEach((b) => {
    const on = b === btn;
    b.setAttribute("aria-selected", on);
    b.tabIndex = on ? 0 : -1;
    document.getElementById(b.getAttribute("aria-controls")).hidden = !on;
  });
  body.scrollTop = 0;
  btn.focus();
  btn.scrollIntoView({ block: "nearest", inline: "nearest" });
}
tabs.addEventListener("click", (e) => { const b = e.target.closest(".carte-tab"); if (b) selectTab(b); });
tabs.addEventListener("keydown", (e) => {
  const i = tabButtons.indexOf(document.activeElement);
  if (i < 0) return;
  const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabButtons.length - 1 }[e.key];
  if (to !== undefined) { e.preventDefault(); selectTab(tabButtons[(to + tabButtons.length) % tabButtons.length]); }
});

const dialog = document.getElementById("carte");
let opener = null;
function openMenu(btn) {
  opener = btn || null;
  if (!dialog.open) dialog.showModal();
  document.body.style.overflow = "hidden";
  if (location.hash !== "#carte") history.pushState(null, "", "#carte");
}
dialog.addEventListener("close", () => {
  document.body.style.overflow = "";
  if (location.hash === "#carte") history.replaceState(null, "", location.pathname + location.search);
  opener?.focus();
});
dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
document.querySelectorAll("[data-open-menu]").forEach((b) => b.addEventListener("click", () => openMenu(b)));
document.querySelectorAll("[data-close-menu]").forEach((b) => b.addEventListener("click", () => dialog.close()));
addEventListener("popstate", () => { if (location.hash !== "#carte" && dialog.open) dialog.close(); });
if (location.hash === "#carte") openMenu();

/* Aujourd'hui : ouvert ou fermé, à l'heure de Paris */
const HOURS = { 0: [510, 1020], 1: [510, 1230], 2: [510, 1230], 3: [510, 1230], 4: [510, 1230], 5: [510, 1230], 6: [510, 1230] };
const DAYS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Paris", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
const part = (t) => parts.find((p) => p.type === t)?.value;
const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(part("weekday"));
const now = +part("hour") * 60 + +part("minute");
const hm = (m) => `${Math.floor(m / 60)}h${m % 60 ? String(m % 60).padStart(2, "0") : ""}`;
const [open, close] = HOURS[day];

document.querySelector(`#hours tr[data-day="${day}"]`)?.classList.add("today");
document.getElementById("today-label").textContent = `Aujourd'hui, ${DAYS[day]}`;
const status = document.getElementById("open-text");
if (now < open) status.textContent = `On ouvre à ${hm(open)}`;
else if (now < close) status.textContent = `Ouvert jusqu'à ${hm(close)}`;
else status.textContent = `Fermé pour aujourd'hui. Demain dès ${hm(HOURS[(day + 1) % 7][0])}`;
