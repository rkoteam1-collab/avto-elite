"use strict";

let tier = "max";
let serviceFilter = "all";

function visibleServices(selectedTier = tier) {
  return selectedTier === "base" ? serviceList.slice(0, 3) : serviceList;
}

function renderServices() {
  const cards = visibleServices().filter((service) => serviceFilter === "all" || service.group === serviceFilter);
  byId("service-grid").innerHTML = cards.map((service) => `
    <article class="service-card">
      ${tier === "base" ? "" : `<div class="card-visual"><img src="assets/images/${service.image}.jpg" width="640" height="500" alt="" loading="lazy" style="object-position:${service.position}"></div>`}
      <div class="card-body">
        <h3>${service.title}</h3>
        <p>${service.description}</p>
        ${tier === "base"
          ? `<button type="button" class="text-button" data-book="${service.id}" aria-label="Записаться · ${service.title}">Записаться</button>`
          : `<button type="button" class="text-button" data-service-info="${service.id}" aria-label="Что входит · ${service.title}">Что входит</button>`}
      </div>
    </article>
  `).join("");
}

byId("service-filters").innerHTML = categories.map(([id, name]) =>
  `<button type="button" data-filter="${id}" aria-pressed="${id === "all"}">${name}</button>`
).join("");

function selectFilter(filter) {
  serviceFilter = filter;
  document.querySelectorAll("[data-filter]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.filter === filter));
  });
  renderServices();
}

function setTier(nextTier, writeHistory = false) {
  tier = Object.prototype.hasOwnProperty.call(tierNames, nextTier) ? nextTier : "max";
  document.documentElement.dataset.tier = tier;
  const [main, accent, lead, secondary, link] = heroByTier[tier];
  byId("hero-title-main").textContent = main;
  byId("hero-title-accent").textContent = accent;
  byId("hero-lead").textContent = lead;
  byId("hero-secondary").textContent = secondary;
  byId("hero-secondary").href = link;
  document.querySelectorAll("[data-only]").forEach((element) => {
    element.hidden = !element.dataset.only.split(" ").includes(tier);
  });
  document.querySelectorAll(".tiers button").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.tierChoice === tier));
  });
  document.querySelectorAll(".compare-grid button").forEach((button) => {
    button.textContent = button.dataset.tierChoice === tier ? "Текущая версия" : "Открыть версию";
    button.setAttribute("aria-label", `${button.textContent} · ${tierNames[button.dataset.tierChoice]}`);
  });
  selectFilter("all");

  if (writeHistory) {
    const url = new URL(location.href);
    url.searchParams.set("variant", tier);
    url.hash = "";
    if (location.protocol !== "file:" && url.href !== location.href) history.pushState(null, "", url);
    window.scrollTo(0, 0);
  }
}

const readTier = () => new URLSearchParams(location.search).get("variant");
setTier(readTier());
window.addEventListener("popstate", () => setTier(readTier()));

function openService(id) {
  const service = serviceById(id);
  byId("service-title").textContent = service.title;
  byId("service-description").textContent = service.description;
  byId("service-price-hint").textContent = "Демо-цена за работу · " + formatPrice(service.price);
  byId("service-book").dataset.book = id;
  setChecks(byId("service-checks"), service.checks);
  serviceDialog.showModal();
}

byId("price-list").innerHTML = serviceList.map((service) => `
  <div class="price-row">
    <button class="text-button" type="button" data-service-info="${service.id}">${service.title}</button>
    <strong>${formatPrice(service.price)}</strong>
  </div>
`).join("");
