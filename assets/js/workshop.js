"use strict";

function selectToggle(selector, index) {
  document.querySelectorAll(selector).forEach((button, current) => {
    button.setAttribute("aria-pressed", String(current === index));
  });
}

byId("symptoms").innerHTML = symptoms.map(([label], index) =>
  `<button type="button" aria-pressed="false" data-symptom="${index}">${label}</button>`
).join("");

function selectSymptom(index) {
  const [, id, description] = symptoms[index];
  selectToggle("[data-symptom]", index);
  byId("advisor-result").hidden = false;
  byId("advisor-title").textContent = serviceById(id).title;
  byId("advisor-text").textContent = description;
  byId("advisor-book").dataset.book = id;
}

byId("work-tabs").innerHTML = workCases.map(({ label }, index) =>
  `<button type="button" aria-pressed="false" data-work-case="${index}">${label}</button>`
).join("");

function selectCase(index) {
  const workCase = workCases[index];
  selectToggle("[data-work-case]", index);
  byId("work-image").src = "assets/images/" + workCase.image + ".jpg";
  byId("work-image").alt = workCase.alt;
  byId("work-title").textContent = workCase.title;
  byId("work-description").textContent = workCase.text;
  byId("work-book").dataset.book = workCase.service;
  setChecks(byId("work-checks"), serviceById(workCase.service).checks);
}

selectCase(0);
