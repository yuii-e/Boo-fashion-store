/*
  ============================================================================
  FILE: assets/js/core/renderers.js
  ----------------------------------------------------------------------------
  Vai trò:
  - Render những khối HTML dùng lại ở nhiều trang.
  - Hiện tại phần dùng chung quan trọng nhất là thẻ sản phẩm.
  - Các sự kiện gắn trên thẻ sản phẩm cũng được gom về đây.
  ============================================================================
*/

window.BOOStore = window.BOOStore || {};

window.BOOStore.renderers = {
  /*
    Render danh sách sản phẩm thành lưới card.
    Mỗi card gồm:
    - nút yêu thích
    - ảnh sản phẩm
    - badge nổi bật
    - tên, mô tả ngắn, giá
    - nút xem chi tiết và thêm vào giỏ
  */
  renderProductCards(container, products) {
    if (!container) {
      return;
    }

    container.innerHTML = products.map((product) => `
      <article class="product-card">
        <div class="product-thumb-wrap">
          <button class="favorite-btn ${window.BOOStore.storage.isFavorite(product.id) ? "active" : ""}" type="button" data-favorite-id="${product.id}" aria-label="Yêu thích">♥</button>
          <a class="product-thumb" href="${window.BOOStore.helpers.getProductUrl(product.id)}">
            <img src="${product.images[0]}" alt="${product.name}">
          </a>
          <span class="product-badge">${product.badge}</span>
        </div>
        <div class="product-content">
          <span class="product-code">Mã: ${product.code}</span>
          <h3 class="product-title"><a href="${window.BOOStore.helpers.getProductUrl(product.id)}">${product.name}</a></h3>
          <p>${product.shortDescription}</p>
          <div class="product-meta">
            <span>${product.category}</span>
            <span>Đã bán ${product.sold}</span>
          </div>
          <div class="price-row">
            <span class="price-current">${window.BOOStore.helpers.formatCurrency(product.price)}</span>
            <span class="price-old">${window.BOOStore.helpers.formatCurrency(product.oldPrice)}</span>
          </div>
          <div class="product-actions">
            <a class="product-action-btn secondary" href="${window.BOOStore.helpers.getProductUrl(product.id)}">Chi tiết</a>
            <button class="product-action-btn primary" type="button" data-add-cart-id="${product.id}">Thêm giỏ</button>
          </div>
        </div>
      </article>
    `).join("");

    this.bindProductCardEvents(container);
  },

  /*
    Gắn sự kiện cho card sản phẩm sau khi render.
    Vì HTML card được tạo động bằng JS nên cần bind lại mỗi lần render.
  */
  bindProductCardEvents(container) {
    container.querySelectorAll("[data-add-cart-id]").forEach((button) => {
      button.addEventListener("click", () => {
        const product = window.BOOStore.helpers.getProductById(button.dataset.addCartId);
        window.BOOStore.storage.addToCart(product, {
          color: product.colors[0],
          size: product.sizes[0],
          qty: 1
        });
      });
    });

    container.querySelectorAll("[data-favorite-id]").forEach((button) => {
      button.addEventListener("click", () => {
        const active = window.BOOStore.storage.toggleFavorite(button.dataset.favoriteId);
        button.classList.toggle("active", active);
      });
    });
  }
};
