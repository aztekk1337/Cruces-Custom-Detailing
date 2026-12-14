"use strict";
const range = document.getElementById("comparison-range");
range.addEventListener("input", () => document.getElementById("comparison").style.setProperty("--split", range.value + "%"));
const form = document.getElementById("quote-form");
for (const link of document.querySelectorAll("[data-service]")) {
  link.addEventListener("click", () => {
    const choice = [...form.elements.service].find(input => input.value === link.dataset.service);
    if(choice) choice.checked = true;
    document.getElementById("result").hidden = true;
  });
}
form.addEventListener("input", () => { document.getElementById("result").hidden = true; });
form.addEventListener("submit", event => {
  event.preventDefault();
  const service = new FormData(form).get("service");
  const model = document.getElementById("model").value.trim();
  const goals = document.getElementById("goals").value.trim();
  const summary = [
    "CRUCES CUSTOM DETAILING — SAMPLE QUOTE REQUEST",
    "Service: " + service,
    "Vehicle: " + document.getElementById("vehicle").value,
    "Paint condition: " + document.getElementById("condition").value,
    ...(model ? ["Model: " + model] : []),
    ...(goals ? ["Goals: " + goals] : []),
    "Demo only. No request was sent. Pricing to be confirmed by the business."
  ].join("\n");
  document.getElementById("summary").textContent = summary;
  document.getElementById("result").hidden = false;
  document.getElementById("feedback").textContent = "";
});
document.getElementById("copy").addEventListener("click", async () => {
  const feedback = document.getElementById("feedback");
  try { await navigator.clipboard.writeText(document.getElementById("summary").textContent); feedback.textContent="Copied to clipboard."; }
  catch { feedback.textContent="Clipboard unavailable. Select and copy the request text instead."; }
});

const films = document.querySelectorAll('.reels video');
for (const film of films) {
  film.addEventListener('play', () => {
    for (const other of films) if (other !== film) other.pause();
  });
}
