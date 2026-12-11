"use strict";

const byId = (id) => document.getElementById(id);
const serviceById = (id) => serviceList.find((service) => service.id === id);
const rubles = new Intl.NumberFormat("ru-RU");
const formatPrice = (values) => values.map((value) => rubles.format(value)).join(" – ") + " ₽";

function fillServiceOptions(select, services, allowUnknown = false) {
  select.replaceChildren();
  if (allowUnknown) select.add(new Option("Нужна консультация", ""));
  services.forEach((service) => select.add(new Option(service.title, service.id)));
}

function setChecks(list, checks) {
  list.replaceChildren(...checks.map((check) => {
    const item = document.createElement("li");
    item.textContent = check;
    return item;
  }));
}
