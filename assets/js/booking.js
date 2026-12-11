"use strict";

const bookingDialog = byId("booking-dialog");
const bookingForm = byId("booking-form");
const bookingService = byId("booking-service");
const bookingCar = byId("booking-car");
const phone = bookingForm.elements.phone;
const nameField = bookingForm.elements.name;
let bookingStage = 1;
let tierAtBooking = "max";
const bookingDay = byId("booking-day");
const bookingTime = byId("booking-time");
const dayFormat = new Intl.DateTimeFormat("ru-RU", { weekday: "short", day: "numeric", month: "long" });

function fillTimes() {
  const slots = [["09:30", "12:00", "16:30"], ["10:00", "13:30", "17:00"]];
  bookingTime.replaceChildren(...slots[Number(bookingDay.value) % slots.length].map((time) => new Option(time, time)));
}

function fillDays() {
  const today = new Date();
  bookingDay.replaceChildren();
  for (let offset = 1; offset <= 6; offset += 1) {
    const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() + offset);
    bookingDay.add(new Option(dayFormat.format(date), String(offset)));
  }
  fillTimes();
}

bookingDay.addEventListener("change", fillTimes);

function renderStage(stage) {
  bookingStage = stage;
  const wizard = tierAtBooking === "max";
  const details = stage === 1;
  const schedule = wizard && stage === 2;
  const contacts = !wizard || stage === 3;
  byId("booking-step").hidden = !wizard;
  const stepLabels = ["Услуга и автомобиль", "Время визита", "Контакты"];
  byId("booking-step").textContent = `Шаг ${stage} из 3 · ${stepLabels[stage - 1]}`;
  byId("booking-details").hidden = tierAtBooking === "base" || !details;
  byId("car-field").hidden = !wizard;
  byId("booking-slot").hidden = !schedule;
  byId("booking-contact").hidden = !contacts;
  phone.disabled = !contacts;
  nameField.disabled = !contacts;
  byId("booking-back").hidden = !wizard || details;
  byId("booking-next").hidden = !wizard || contacts;
  byId("booking-submit").hidden = !contacts;
}

function openBooking(service, currentTier) {
  tierAtBooking = currentTier;
  bookingForm.hidden = false;
  bookingForm.reset();
  phone.setCustomValidity("");
  nameField.setCustomValidity("");
  byId("booking-result").hidden = true;
  const services = visibleServices(currentTier);
  fillServiceOptions(bookingService, services, true);
  bookingService.value = services.some((entry) => entry.id === service) ? service : "";
  if (tierAtBooking === "max") fillDays();
  byId("booking-title").textContent = currentTier === "base" ? "Обратный звонок" : "Запись в сервис";
  renderStage(1);
  bookingDialog.showModal();
  (currentTier === "base" ? nameField : bookingService).focus();
}

function changeBookingStage(stage) {
  renderStage(stage);
  [bookingService, bookingDay, nameField][stage - 1].focus();
}

byId("booking-next").addEventListener("click", () => changeBookingStage(bookingStage + 1));
byId("booking-back").addEventListener("click", () => changeBookingStage(bookingStage - 1));
phone.addEventListener("input", () => phone.setCustomValidity(""));
nameField.addEventListener("input", () => nameField.setCustomValidity(""));
bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (tierAtBooking === "max" && bookingStage < 3) {
    changeBookingStage(bookingStage + 1);
    return;
  }

  const digits = phone.value.replace(/\D/g, "");
  const customerName = nameField.value.trim();
  nameField.setCustomValidity(customerName ? "" : "Укажите имя.");
  phone.setCustomValidity(/^[+\d\s().-]+$/.test(phone.value) && digits.length >= 10 && digits.length <= 15
    ? "" : "Введите номер телефона из 10–15 цифр.");
  if (!bookingForm.reportValidity()) return;

  const service = serviceById(bookingService.value);
  const car = bookingCar.value.trim();
  const details = [service && service.title];
  if (tierAtBooking === "max") details.push(car, bookingDay.selectedOptions[0].text + ", " + bookingTime.value);
  const recap = details.filter(Boolean).join(" · ");
  byId("booking-title").textContent = "Демо-заявка готова";
  byId("booking-summary").textContent =
    `${customerName}, вы заполнили демо-заявку${recap ? " («" + recap + "»)" : ""}. Данные остались в этом окне.`;
  bookingForm.hidden = true;
  byId("booking-result").hidden = false;
  byId("booking-result").querySelector("button").focus();
});

bookingDialog.addEventListener("close", () => {
  bookingForm.reset();
  byId("booking-summary").textContent = "";
});
