"use strict";

document.querySelectorAll("[data-icon]").forEach((element) => {
  element.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + icons[element.dataset.icon] + '</svg>';
});

const menu = document.querySelector(".menu-switch");
const navigation = byId("navigation");

function setMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
  navigation.classList.toggle("is-open", open);
}

menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") === "false"));
navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menu.focus();
  }
});

const compareDialog = byId("compare-dialog");
const serviceDialog = byId("service-dialog");

for (const dialog of [compareDialog, bookingDialog, serviceDialog]) {
  let pressedBackdrop = false;
  dialog.addEventListener("pointerdown", (event) => { pressedBackdrop = event.target === dialog; });
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog && pressedBackdrop) dialog.close();
  });
}

document.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.hasAttribute("data-book")) {
    if (serviceDialog.open) serviceDialog.close();
    setMenu(false);
    openBooking(button.dataset.book, tier);
  }
  if (button.dataset.open === "compare") compareDialog.showModal();
  if (button.hasAttribute("data-close")) button.closest("dialog").close();
  if (button.dataset.filter) selectFilter(button.dataset.filter);
  if (button.dataset.serviceInfo) openService(button.dataset.serviceInfo);
  if (button.hasAttribute("data-symptom")) selectSymptom(Number(button.dataset.symptom));
  if (button.hasAttribute("data-work-case")) selectCase(Number(button.dataset.workCase));
  if (button.dataset.tierChoice) {
    if (compareDialog.open) compareDialog.close();
    setMenu(false);
    setTier(button.dataset.tierChoice, true);
  }
});
