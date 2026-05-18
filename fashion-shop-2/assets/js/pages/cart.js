/*
  ============================================================================
  FILE: assets/js/pages/cart.js
  ----------------------------------------------------------------------------
  Vai trò:
  - Điều khiển trang giỏ hàng.
  - Bao gồm:
    + render danh sách đang có trong giỏ
    + cập nhật số lượng
    + xóa từng sản phẩm hoặc xóa toàn bộ
    + tính lại phần tóm tắt đơn hàng
  ============================================================================
*/

window.BOOStore = window.BOOStore || {};
window.BOOStore.pages = window.BOOStore.pages || {};

window.BOOStore.pages.cart = function initCartPage() {
  const cartItems = document.getElementById("cartItems");
  const clearBtn = document.getElementById("clearCartBtn");

  function renderCart() {
    const cart = window.BOOStore.storage.getCart();

    if (!cart.length) {
      cartItems.innerHTML = `
        <div class="empty-state">
          <h3>Giỏ hàng đang trống</h3>
          <p>Hãy quay lại trang danh mục để thêm sản phẩm vào giỏ hàng.</p>
          <a class="main-btn" href="category.html">Đi tới danh mục</a>
        </div>
      `;
      updateCartSummary([]);
      return;
    }

    cartItems.innerHTML = cart.map((item, index) => `
      <article class="cart-item">
        <img src="${item.image}" alt="${item.name}">
        <div>
          <span class="product-code">Mã: ${item.code}</span>
          <h3>${item.name}</h3>
          <p>Màu: ${item.color}</p>
          <p>Size: ${item.size}</p>
          <p>Đơn giá: ${window.BOOStore.helpers.formatCurrency(item.price)}</p>
          <div class="toolbar-actions">
            <input class="qty-input" type="number" min="1" value="${item.qty}" data-cart-index="${index}">
            <button class="sub-btn" type="button" data-remove-index="${index}">Xóa sản phẩm</button>
          </div>
          <div class="price-row">
            <span class="price-current">${window.BOOStore.helpers.formatCurrency(item.price * item.qty)}</span>
          </div>
        </div>
      </article>
    `).join("");

    cartItems.querySelectorAll("[data-cart-index]").forEach((input) => {
      input.addEventListener("change", () => {
        window.BOOStore.storage.updateCartItem(Number(input.dataset.cartIndex), Number(input.value));
        renderCart();
      });
    });

    cartItems.querySelectorAll("[data-remove-index]").forEach((button) => {
      button.addEventListener("click", () => {
        window.BOOStore.storage.removeCartItem(Number(button.dataset.removeIndex));
        renderCart();
      });
    });

    updateCartSummary(cart);
  }

  /*
    Tính và hiển thị phần tóm tắt đơn hàng ở cột bên phải.
  */
  function updateCartSummary(cart) {
    const quantity = cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = cart.reduce((sum, item) => sum + item.qty * item.price, 0);
    const shipping = cart.length ? window.BOOStore.config.shippingFee : 0;
    const total = subtotal + shipping;

    document.getElementById("summaryQuantity").textContent = quantity;
    document.getElementById("summarySubtotal").textContent = window.BOOStore.helpers.formatCurrency(subtotal);
    document.getElementById("summaryShipping").textContent = window.BOOStore.helpers.formatCurrency(shipping);
    document.getElementById("summaryTotal").textContent = window.BOOStore.helpers.formatCurrency(total);
  }

  clearBtn.addEventListener("click", () => {
    if (!window.BOOStore.storage.getCart().length) {
      return;
    }

    if (confirm("Bạn có chắc muốn xóa toàn bộ giỏ hàng?")) {
      window.BOOStore.storage.saveCart([]);
      window.BOOStore.shared.updateHeaderCounts();
      renderCart();
    }
  });

  renderCart();
};
