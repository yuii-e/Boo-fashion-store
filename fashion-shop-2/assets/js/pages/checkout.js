/*
  ============================================================================
  FILE: assets/js/pages/checkout.js
  ----------------------------------------------------------------------------
  Vai trò:
  - Điều khiển trang thanh toán.
  - Bao gồm:
    + hiển thị danh sách sản phẩm sẽ thanh toán
    + tính tổng tiền
    + kiểm tra dữ liệu biểu mẫu
    + giả lập quá trình xác nhận đơn hàng
  ============================================================================
*/

window.BOOStore = window.BOOStore || {};
window.BOOStore.pages = window.BOOStore.pages || {};

window.BOOStore.pages.checkout = function initCheckoutPage() {
  const form = document.getElementById("checkoutForm");
  const message = document.getElementById("checkoutMessage");
  const itemsContainer = document.getElementById("checkoutItems");

  function renderCheckout() {
    const cart = window.BOOStore.storage.getCart();

    if (!cart.length) {
      itemsContainer.innerHTML = `
        <div class="empty-state">
          <h3>Chưa có sản phẩm để thanh toán</h3>
          <p>Hãy thêm sản phẩm vào giỏ hàng trước khi đặt hàng.</p>
        </div>
      `;
      document.getElementById("checkoutSubtotal").textContent = window.BOOStore.helpers.formatCurrency(0);
      document.getElementById("checkoutShipping").textContent = window.BOOStore.helpers.formatCurrency(0);
      document.getElementById("checkoutTotal").textContent = window.BOOStore.helpers.formatCurrency(0);
      form.querySelector('button[type="submit"]').disabled = true;
      return;
    }

    const subtotal = cart.reduce((sum, item) => sum + item.qty * item.price, 0);
    const total = subtotal + window.BOOStore.config.shippingFee;

    itemsContainer.innerHTML = cart.map((item) => `
      <div class="checkout-item">
        <img src="${item.image}" alt="${item.name}">
        <div>
          <strong>${item.name}</strong>
          <p>${item.color} / ${item.size}</p>
          <p>${item.qty} x ${window.BOOStore.helpers.formatCurrency(item.price)}</p>
        </div>
      </div>
    `).join("");

    document.getElementById("checkoutSubtotal").textContent = window.BOOStore.helpers.formatCurrency(subtotal);
    document.getElementById("checkoutShipping").textContent = window.BOOStore.helpers.formatCurrency(window.BOOStore.config.shippingFee);
    document.getElementById("checkoutTotal").textContent = window.BOOStore.helpers.formatCurrency(total);
    form.querySelector('button[type="submit"]').disabled = false;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.reportValidity()) {
      return;
    }

    const cart = window.BOOStore.storage.getCart();

    if (!cart.length) {
      message.textContent = "Giỏ hàng đang trống, không thể đặt hàng.";
      return;
    }

    const data = new FormData(form);
    const coupon = String(data.get("coupon") || "").trim().toUpperCase();
    const subtotal = cart.reduce((sum, item) => sum + item.qty * item.price, 0);
    const discount = coupon === "BASIC10" ? Math.min(100000, Math.round(subtotal * 0.1)) : 0;
    const finalTotal = subtotal + window.BOOStore.config.shippingFee - discount;
    const orderCode = `DH${Date.now().toString().slice(-6)}`;

    message.textContent = `Đặt hàng thành công. Mã đơn ${orderCode}. Tổng thanh toán ${window.BOOStore.helpers.formatCurrency(finalTotal)}.`;
    window.BOOStore.storage.saveCart([]);
    window.BOOStore.shared.updateHeaderCounts();
    form.reset();
    renderCheckout();
  });

  renderCheckout();
};
