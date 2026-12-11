"use strict";

const estimateService = byId("estimate-service");
const estimateVehicle = byId("estimate-vehicle");
fillServiceOptions(estimateService, serviceList);

function updateEstimate() {
  const service = serviceById(estimateService.value);
  const multiplier = Number(estimateVehicle.value);
  const prices = service.price.map((price) => Math.round(price * multiplier / 100) * 100);
  byId("estimate-result").textContent = formatPrice(prices);
  byId("estimate-book").dataset.book = service.id;
}

estimateService.addEventListener("change", updateEstimate);
estimateVehicle.addEventListener("change", updateEstimate);
updateEstimate();
