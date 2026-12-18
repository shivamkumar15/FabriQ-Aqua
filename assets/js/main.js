// shortcut: no backend — bookings are saved in localStorage; wire the fetch to your API here when one exists.
const PRICES = { fold: 77, washsteam: 117, dryclean: 59, steam: 30 }; // client-portal rates (discounted); dryclean/steam priced on a shirt
const UNITS = { fold: "Weight (kg)", washsteam: "Weight (kg)", dryclean: "Items", steam: "Items" };

const form = document.querySelector("#booking-form");
const service = document.querySelector("#service");
const qty = document.querySelector("#qty");
const estimate = document.querySelector("#estimate");
const qtyLabel = document.querySelector("#qty-label");
const msg = document.querySelector("#form-msg");

const total = () => Math.max(0, Number(qty.value) || 0) * PRICES[service.value];
const render = () => {
  qtyLabel.textContent = UNITS[service.value];
  estimate.textContent = "₹" + total().toLocaleString("en-IN");
};
service.addEventListener("change", render);
qty.addEventListener("input", render);
render();

form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!form.checkValidity()) return form.reportValidity();
  const data = Object.fromEntries(new FormData(form));
  const booking = { ...data, estimate: total(), at: new Date().toISOString() };
  const bookings = JSON.parse(localStorage.getItem("aqua-bookings") || "[]");
  bookings.push(booking);
  localStorage.setItem("aqua-bookings", JSON.stringify(bookings));
  msg.textContent = `Thanks ${data.name.split(" ")[0]}! Pickup booked for ${data.date} — estimated ₹${booking.estimate}. We'll call ${data.phone} to confirm.`;
  form.reset();
  qty.value = 5;
  render();
});

// mobile nav
const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector("#site-nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});
nav.addEventListener("click", (e) => {
  if (e.target.closest("a")) { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); }
});

document.querySelector("#year").textContent = new Date().getFullYear();
