"use strict";
const pageStyle = document.getElementById("page-style");
if (document.getElementById("home-page")) {
  pageStyle.href = "index.css";
} else if (document.getElementById("about-page")) {
  pageStyle.href = "about.css";
} else if (document.getElementById("cart-page")) {
  pageStyle.href = "cart.css";
} else if (document.getElementById("catalog-page")) {
  pageStyle.href = "catalog.css";
} else if (document.getElementById("ceremonies-page")) {
  pageStyle.href = "ceremonies.css";
} else if (document.getElementById("contacts-page")) {
  pageStyle.href = "contacts.css";
} else if (document.getElementById("account-page")) {
  pageStyle.href = "account.css";
} else if (document.getElementById("product-page")) {
  pageStyle.href = "product.css";
} else if (document.getElementById("tea-path-page")) {
  pageStyle.href = "tea-path.css";
}

// После возврата назад браузер может восстановить старую страницу из кэша.
window.addEventListener("pageshow", (event) => {
  if (event.persisted) location.reload();
});
