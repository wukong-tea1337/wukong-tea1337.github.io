"use strict";

if (checkout) {
  // После любого изменения формы прежний результат проверки неактуален.
  const checkoutStatus = document.getElementById("checkout-status");
  const clearCheckoutStatus = () => { checkoutStatus.textContent = ""; };
  checkout.addEventListener("input", clearCheckoutStatus);
  checkout.addEventListener("change", clearCheckoutStatus);
  checkout.addEventListener("submit", (event) => {
    event.preventDefault();
    if (Object.keys(cart).length === 0) return;
    const name = checkout.querySelector('input[type="text"]');
    const status = document.getElementById("checkout-status");
    if (!name.value.trim()) {
      status.textContent = "Введите имя.";
      name.focus();
    } else {
      status.textContent = "Данные формы проверены.";
    }
  });
}

// Запись на церемонию и обратная связь.
const booking = document.getElementById("booking-form");
const feedback = document.getElementById("feedback-form");
if (booking) {
  const date = document.getElementById("booking-date");
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  date.min = `${year}-${month}-${day}`;
  const program = new URLSearchParams(location.search).get("program");
  const programs = { individual: 0, group: 1, tasting: 2 };
  if (
    program === "individual" ||
    program === "group" ||
    program === "tasting"
  ) {
    document.getElementById("booking-program").selectedIndex =
      programs[program];
  }
}
function checkContactForm(form, message) {
  if (!form) return;
  const status = form.querySelector(".form-status");
  form.addEventListener("input", () => {
    status.textContent = "";
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = form.querySelector('input[type="text"]');
    const text = form.querySelector("textarea[required]");
    if (!name.value.trim() || (text && !text.value.trim())) {
      status.textContent = "Заполните обязательные поля.";
      return;
    }
    if (form === booking) {
      const date = document.getElementById("booking-date").value;
      const time = form.querySelector('input[type="time"]').value;
      if (new Date(date + "T" + time) <= new Date()) {
        status.textContent = "Выберите будущие дату и время.";
        return;
      }
    }
    status.textContent = message;
    form.reset();
  });
}
checkContactForm(
  booking,
  "Данные записи проверены.",
);
checkContactForm(
  feedback,
  "Данные сообщения проверены.",
);

checkContactForm(
  document.getElementById("profile-form"),
  "Личные данные проверены. Это учебная форма.",
);
