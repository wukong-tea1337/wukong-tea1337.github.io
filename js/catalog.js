"use strict";

// Поиск и фильтрация каталога.
const filters = document.getElementById("filters");
if (filters) {
  const cards = document.querySelectorAll(".catalog-content .tea-card");
  const search = document.getElementById("search");
  const minPrice = document.getElementById("price-min");
  const maxPrice = document.getElementById("price-max");
  const priceStatus = document.getElementById("price-status");
  const filterStatus = document.getElementById("filter-status");
  let category = "all";
  let type = "all";
  let min = 0;
  let max = Infinity;

  function filterProducts() {
    const query = search.value.trim().toLowerCase();
    let count = 0;
    for (const card of cards) {
      const button = card.querySelector(".add-cart");
      const kind = button.dataset.kind;
      const price = Number(button.dataset.price);
      const ware = kind.startsWith("Чайная посуда");
      const categoryMatch =
        category === "all" || (category === "ware" ? ware : !ware);
      const typeMatch = type === "all" || kind.startsWith(type);
      const name = card.querySelector("h3").textContent;
      const taste = card.querySelector(".card-taste").textContent;
      const searchableText = (name + " " + kind + " " + taste).toLowerCase();
      const nameMatch = searchableText.includes(query);
      const priceMatch = price >= min && price <= max;
      card.hidden = !(categoryMatch && typeMatch && nameMatch && priceMatch);
      if (!card.hidden) count++;
    }
    for (const heading of document.querySelectorAll(".catalog-content h2")) {
      const description = heading.nextElementSibling;
      const grid = description.nextElementSibling;
      const visible = grid.querySelector(".tea-card:not([hidden])") !== null;
      heading.hidden = !visible;
      description.hidden = !visible;
      grid.hidden = !visible;
    }
    filterStatus.textContent = count
      ? "Найдено товаров: " + count
      : "Товары не найдены.";
  }

  filters.addEventListener("submit", (event) => {
    event.preventDefault();
    const from = minPrice.value === "" ? 0 : Number(minPrice.value);
    const to = maxPrice.value === "" ? Infinity : Number(maxPrice.value);
    if (from > to) {
      priceStatus.textContent = "Цена от не должна превышать цену до.";
      return;
    }
    min = from;
    max = to;
    type = filters.querySelector('input[name="tea"]:checked').value;
    if (type !== "all") {
      category = "tea";
      location.hash = "tea";
    }
    priceStatus.textContent = "";
    filterProducts();
  });
  search.addEventListener("input", filterProducts);
  filters.addEventListener("reset", () => {
    min = 0;
    max = Infinity;
    type = "all";
    category = "all";
    location.hash = "";
    search.value = "";
    priceStatus.textContent = "";
    for (const tab of document.querySelectorAll(".category-tabs a")) {
      tab.classList.remove("category-active");
    }
    filterProducts();
  });
  function selectCategory() {
    category =
      location.hash === "#ware"
        ? "ware"
        : location.hash === "#tea"
          ? "tea"
          : "all";
    if (category === "ware") {
      type = "all";
      filters.querySelector('input[value="all"]').checked = true;
    }
    for (const tab of document.querySelectorAll(".category-tabs a")) {
      tab.classList.toggle("category-active", tab.hash === location.hash);
    }
    filterProducts();
  }
  window.addEventListener("hashchange", selectCategory);
  selectCategory();
}
