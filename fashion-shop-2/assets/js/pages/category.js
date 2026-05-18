/*
  ============================================================================
  FILE: assets/js/pages/category.js
  ----------------------------------------------------------------------------
  Vai trò:
  - Điều khiển trang danh mục sản phẩm.
  - Bao gồm:
    + lọc theo nhóm hàng
    + lọc theo giá tối đa
    + lọc theo yêu thích
    + tìm kiếm theo từ khóa
    + sắp xếp danh sách
  ============================================================================
*/

window.BOOStore = window.BOOStore || {};
window.BOOStore.pages = window.BOOStore.pages || {};

window.BOOStore.pages.category = function initCategoryPage() {
  const params = window.BOOStore.helpers.getParams();
  const searchInput = document.querySelector('.search-form input[name="search"]');
  const priceRange = document.getElementById("catalogPriceRange");
  const priceValue = document.getElementById("catalogPriceValue");
  const sortSelect = document.getElementById("catalogSort");
  const favoriteToggle = document.getElementById("favoriteOnlyToggle");
  const summary = document.getElementById("catalogSummary");
  const empty = document.getElementById("catalogEmpty");
  const container = document.getElementById("catalogProducts");
  const groupButtons = document.querySelectorAll("[data-category-group]");
  const resetBtn = document.getElementById("resetCatalogFilters");

  const state = {
    group: params.get("group") || "all",
    maxPrice: window.BOOStore.config.maxPrice,
    sort: "featured",
    favoriteOnly: params.get("view") === "favorites"
  };

  if (!["all", "nu", "nam", "doi"].includes(state.group)) {
    state.group = "all";
  }

  favoriteToggle.checked = state.favoriteOnly;
  priceValue.textContent = window.BOOStore.helpers.formatCurrency(priceRange.value);
  window.BOOStore.shared.activateGroupButton(groupButtons, state.group);

  /*
    Áp dụng toàn bộ bộ lọc rồi render danh sách sản phẩm.
    Đây là hàm trung tâm của trang danh mục.
  */
  function applyFilters() {
    const keyword = window.BOOStore.helpers.normalizeText(searchInput ? searchInput.value : "");
    const favoriteIds = window.BOOStore.storage.getFavorites();
    let products = window.BOOStore.products.filter((product) => product.price <= state.maxPrice);

    if (state.group !== "all") {
      products = products.filter((product) => product.group === state.group);
    }

    if (keyword) {
      products = products.filter((product) => (
        window.BOOStore.helpers.normalizeText(product.name).includes(keyword) ||
        window.BOOStore.helpers.normalizeText(product.id).includes(keyword) ||
        window.BOOStore.helpers.normalizeText(product.category).includes(keyword) ||
        window.BOOStore.helpers.normalizeText(product.shortDescription).includes(keyword)
      ));
    }

    if (state.favoriteOnly) {
      products = products.filter((product) => favoriteIds.includes(product.id));
    }

    switch (state.sort) {
      case "price-asc":
        products.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        products.sort((a, b) => b.price - a.price);
        break;
      case "sold-desc":
        products.sort((a, b) => b.sold - a.sold);
        break;
      case "name-asc":
        products.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        products.sort((a, b) => b.rating - a.rating);
        break;
    }

    window.BOOStore.renderers.renderProductCards(container, products);
    empty.classList.toggle("hidden", products.length > 0);
    container.classList.toggle("hidden", products.length === 0);
    summary.textContent = `Có ${products.length} sản phẩm phù hợp. Nhóm: ${window.BOOStore.helpers.getGroupLabel(state.group)}, giá đến ${window.BOOStore.helpers.formatCurrency(state.maxPrice)}${state.favoriteOnly ? ", đang lọc theo yêu thích" : ""}.`;
  }

  window.BOOStore.state.refreshCurrentView = applyFilters;
  applyFilters();

  groupButtons.forEach((button) => {
    button.addEventListener("click", () => {
      state.group = button.dataset.categoryGroup;
      window.BOOStore.shared.activateGroupButton(groupButtons, state.group);
      applyFilters();
    });
  });

  priceRange.addEventListener("input", () => {
    state.maxPrice = Number(priceRange.value);
    priceValue.textContent = window.BOOStore.helpers.formatCurrency(priceRange.value);
    applyFilters();
  });

  sortSelect.addEventListener("change", () => {
    state.sort = sortSelect.value;
    applyFilters();
  });

  favoriteToggle.addEventListener("change", () => {
    state.favoriteOnly = favoriteToggle.checked;
    applyFilters();
  });

  /*
    Đưa toàn bộ bộ lọc về trạng thái mặc định.
  */
  resetBtn.addEventListener("click", () => {
    state.group = "all";
    state.maxPrice = window.BOOStore.config.maxPrice;
    state.sort = "featured";
    state.favoriteOnly = false;
    priceRange.value = window.BOOStore.config.maxPrice;
    priceValue.textContent = window.BOOStore.helpers.formatCurrency(window.BOOStore.config.maxPrice);
    sortSelect.value = "featured";
    favoriteToggle.checked = false;
    window.BOOStore.shared.activateGroupButton(groupButtons, "all");

    if (searchInput) {
      searchInput.value = "";
    }

    window.history.replaceState({}, "", "category.html");
    applyFilters();
  });
};
