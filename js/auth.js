"use strict";

// Демовход хранит только отметку о входе в текущей вкладке.
const accountPage = document.getElementById("demo-account");
const demoKey = "wukongDemoAccount";
if (accountPage) {
  const demoEntry = new URLSearchParams(location.search).get("demo") === "1";
  let signedIn = demoEntry;
  try {
    if (demoEntry) {
      sessionStorage.setItem(demoKey, "1");
      history.replaceState(null, "", "account.html");
    } else {
      signedIn = sessionStorage.getItem(demoKey) === "1";
    }
  } catch {
    // При недоступном хранилище кабинет открывается сразу после формы входа.
  }

  if (signedIn) {
    accountPage.hidden = false;
    document.getElementById("demo-logout").addEventListener("click", () => {
      try {
        sessionStorage.removeItem(demoKey);
      } catch {
        // В этом случае отметка о входе не сохранялась.
      }
      location.replace("login.html");
    });
  } else {
    location.replace("login.html");
  }
}

// Регистрация проверяет поля формы.
const authForm = document.getElementById("auth-form");
if (authForm) {
  const password = document.getElementById("password");
  const repeat = document.getElementById("confirm-password");
  const status = document.getElementById("auth-status");
  function checkPasswords() {
    repeat.setCustomValidity(password.value === repeat.value ? "" : "Пароли не совпадают.");
  }
  if (repeat) {
    password.addEventListener("input", checkPasswords);
    repeat.addEventListener("input", checkPasswords);
  }
  authForm.addEventListener("input", () => { status.textContent = ""; });
  authForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!repeat) {
      authForm.reset();
      location.replace("account.html?demo=1");
      return;
    }

    const name = authForm.querySelector('input[type="text"]');
    if (name && !name.value.trim()) {
      status.textContent = "Введите имя.";
      name.focus();
      return;
    }
    status.textContent = "Поля заполнены корректно. Данные не отправлены.";
    authForm.reset();
    repeat.setCustomValidity("");
  });
}
