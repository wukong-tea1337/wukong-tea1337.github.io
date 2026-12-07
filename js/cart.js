"use strict";

// Хранятся только товары, добавленные пользователем.
let cart = {};
try {
  const saved = JSON.parse(localStorage.getItem("wukongCart") || "{}");
  for (const id in saved) {
    const item = saved[id];
    if (item && typeof item.name === "string" &&
        typeof item.kind === "string" && typeof item.image === "string" &&
        Number.isFinite(item.price) && item.price > 0 &&
        Number.isInteger(item.quantity) && item.quantity > 0 && item.quantity <= 99) {
      cart[id] = item;
    }
  }
} catch (error) {
  cart = {};
}

function money(value) {
  return value.toLocaleString("ru-RU") + " ₽";
}

function saveCart() {
  localStorage.setItem("wukongCart", JSON.stringify(cart));
}

function updateCartCount() {
  let count = 0;
  for (const id in cart) {
    count += cart[id].quantity;
  }
  const icon = document.querySelector('.nav-icons a[href="cart.html"]');
  if (icon) {
    icon.setAttribute("title", `Корзина: ${count} шт.`);
    let badge = icon.querySelector(".cart-badge");
    if (!badge) {
      badge = document.createElement("span");
      badge.className = "cart-badge";
      icon.appendChild(badge);
    }
    badge.textContent = count;
  }
  return count;
}

// Добавление с главной страницы, каталога или карточки товара.
const quantityInput = document.querySelector(".product-quantity input");
const addButtons = document.querySelectorAll(".add-cart");
for (const button of addButtons) {
  button.addEventListener("click", () => {
    if (quantityInput && !quantityInput.reportValidity()) return;
    const id = button.dataset.product;
    const quantity = quantityInput ? Number(quantityInput.value) : 1;
    const card = button.closest(".tea-card, .product-detail");
    const oldQuantity = cart[id] ? cart[id].quantity : 0;
    cart[id] = {
      name: card.querySelector("h1, h3").textContent.trim(),
      price: Number(button.dataset.price),
      image: card.querySelector("img").getAttribute("src"),
      kind: button.dataset.kind,
      quantity: Math.min(99, oldQuantity + quantity)
    };
    try {
      saveCart();
      updateCartCount();
      button.textContent = "В корзине: " + cart[id].quantity;
      const status = document.getElementById("product-status");
      if (status) status.textContent = "Товар добавлен в корзину.";
    } catch (error) {
      alert("Не удалось сохранить корзину. Разрешите хранение данных сайта.");
    }
  });
}

// Отображение товаров и расчёт стоимости.
const cartItems = document.getElementById("cart-items");
const checkout = document.getElementById("checkout");
function renderCart() {
  if (!cartItems) return;
  cartItems.innerHTML = "";
  let total = 0;
  let positions = 0;
  for (const id in cart) {
    const product = cart[id];
    const quantity = product.quantity;
    const cost = product.price * quantity;
    total += cost;
    positions++;
    const item = document.createElement("article");
    item.className = "cart-item";
    item.innerHTML = `
      <img src="" alt="">
      <div class="item-name">
        <h3><a class="product-link"></a></h3>
        <p class="item-kind"></p><p class="unit-price"></p>
        <button type="button" class="remove-item">Удалить</button>
      </div>
      <div class="item-qty"><p>Количество</p>
        <div class="quantity-controls">
          <button type="button" class="minus" aria-label="Уменьшить количество">−</button>
          <span>${quantity}</span>
          <button type="button" class="plus" aria-label="Увеличить количество">+</button>
        </div>
      </div>
      <strong class="item-price">${money(cost)}</strong>`;
    const photo = item.querySelector("img");
    photo.src = product.image;
    photo.alt = product.name;
    const link = item.querySelector(".product-link");
    link.href = "product-" + id + ".html";
    link.textContent = product.name;
    item.querySelector(".item-kind").textContent = product.kind;
    item.querySelector(".unit-price").textContent = money(product.price) + " за единицу";
    item.querySelector(".minus").disabled = quantity === 1;
    item.querySelector(".plus").disabled = quantity === 99;
    item.querySelector(".minus").addEventListener("click", () => changeQuantity(id, -1));
    item.querySelector(".plus").addEventListener("click", () => changeQuantity(id, 1));
    item.querySelector(".remove-item").addEventListener("click", () => {
      delete cart[id];
      saveCart();
      renderCart();
    });
    cartItems.appendChild(item);
  }
  const count = updateCartCount();
  document.getElementById("cart-positions").textContent = "Позиций: " + positions;
  document.getElementById("cart-count").textContent = `Товары (${count} шт.)`;
  document.getElementById("cart-subtotal").textContent = money(total);
  document.getElementById("cart-total").textContent = money(total);
  document.getElementById("cart-empty").hidden = positions !== 0;
  checkout.querySelector("button").disabled = positions === 0;
  document.querySelector(".checkout-link").hidden = positions === 0;
  document.getElementById("checkout-status").textContent = "";
}

function changeQuantity(id, change) {
  cart[id].quantity = Math.max(1, Math.min(99, cart[id].quantity + change));
  saveCart();
  renderCart();
}

updateCartCount();
renderCart();
