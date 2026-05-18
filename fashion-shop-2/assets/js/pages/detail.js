/*
  ============================================================================
  FILE: assets/js/pages/detail.js
  ----------------------------------------------------------------------------
  Vai trò:
  - Điều khiển trang chi tiết sản phẩm.
  - Bao gồm:
    + render nội dung chi tiết theo id sản phẩm
    + đổi ảnh thumbnail
    + chọn màu / size
    + thêm giỏ, mua ngay, yêu thích
    + hiển thị sản phẩm liên quan
  ============================================================================
*/

window.BOOStore = window.BOOStore || {};
window.BOOStore.pages = window.BOOStore.pages || {};

window.BOOStore.pages.detail = function initDetailPage() {
  const params = window.BOOStore.helpers.getParams();
  const product = window.BOOStore.helpers.getProductById(params.get("id") || window.BOOStore.products[0].id);
  const container = document.getElementById("detailPage");
  const relatedContainer = document.getElementById("relatedProducts");

  container.innerHTML = `
    <div class="page-title-card">
      <div>
        <p class="section-tag">CHI TIẾT SẢN PHẨM</p>
        <h1>${product.name}</h1>
      </div>
      <p class="section-note">Mã sản phẩm: ${product.code}. Chọn màu, kích cỡ và số lượng phù hợp trước khi thêm vào giỏ hàng.</p>
    </div>

    <section class="detail-layout">
      <div class="detail-gallery">
        <div class="detail-main-image">
          <img id="detailMainImage" src="${product.images[0]}" alt="${product.name}">
        </div>
        <div class="thumb-grid" id="detailThumbGrid">
          ${product.images.map((image, index) => `
            <button class="thumb-btn ${index === 0 ? "active" : ""}" type="button" data-image="${image}">
              <img src="${image}" alt="${product.name}">
            </button>
          `).join("")}
        </div>
      </div>

      <div class="detail-info">
        <span class="product-code">Mã: ${product.code}</span>
        <h1>${product.name}</h1>
        <div class="detail-sub">
          <span>${product.category}</span>
          <span>Đã bán ${product.sold}</span>
          <span>Còn ${product.stock} sản phẩm</span>
        </div>
        <div class="detail-rating">${"★".repeat(Math.round(product.rating))} ${product.rating}/5</div>
        <div class="detail-price-row">
          <span class="price-current">${window.BOOStore.helpers.formatCurrency(product.price)}</span>
          <span class="price-old">${window.BOOStore.helpers.formatCurrency(product.oldPrice)}</span>
        </div>
        <p>${product.description}</p>

        <div class="option-group">
          <strong>Màu sắc</strong>
          <div id="detailColorOptions" class="option-list">
            ${product.colors.map((color, index) => `<button class="option-btn ${index === 0 ? "active" : ""}" type="button" data-option-value="${color}">${color}</button>`).join("")}
          </div>
        </div>

        <div class="option-group">
          <strong>Kích cỡ</strong>
          <div id="detailSizeOptions" class="option-list">
            ${product.sizes.map((size, index) => `<button class="option-btn ${index === 0 ? "active" : ""}" type="button" data-option-value="${size}">${size}</button>`).join("")}
          </div>
        </div>

        <div class="option-group qty-box">
          <strong>Số lượng</strong>
          <input id="detailQty" class="qty-input" type="number" min="1" max="${product.stock}" value="1">
        </div>

        <div class="detail-actions">
          <button id="detailAddCart" class="detail-action-btn primary" type="button">Thêm vào giỏ</button>
          <button id="detailBuyNow" class="detail-action-btn secondary" type="button">Mua ngay</button>
          <button id="detailFavoriteBtn" class="detail-action-btn secondary ${window.BOOStore.storage.isFavorite(product.id) ? "active" : ""}" type="button">Yêu thích</button>
          <a class="detail-action-btn secondary" href="chat-shop.html?product=${encodeURIComponent(product.id)}">Chat với shop</a>
        </div>
      </div>
    </section>

    <section class="product-detail-extra">
      <div class="detail-service-list">
        <div class="service-item">
          <h3>Tư vấn chọn size</h3>
          <p>Đội ngũ chăm sóc khách hàng luôn sẵn sàng hỗ trợ chọn kích cỡ phù hợp với chiều cao và cân nặng của bạn.</p>
        </div>
        <div class="service-item">
          <h3>Đổi trả linh hoạt</h3>
          <p>Hỗ trợ đổi size trong vòng 7 ngày với sản phẩm còn nguyên tem mác và chưa qua sử dụng.</p>
        </div>
        <div class="service-item">
          <h3>Kiểm tra khi nhận hàng</h3>
          <p>Khách hàng có thể kiểm tra tình trạng sản phẩm trước khi hoàn tất thanh toán khi nhận hàng.</p>
        </div>
      </div>
    </section>

    <section class="store-note-card">
      <div class="section-head">
        <div>
          <p class="section-tag">THÔNG TIN THÊM</p>
          <h2>Mô tả và đánh giá</h2>
        </div>
      </div>
      <p>${product.description}</p>
      <div class="detail-service-list">
        <div class="service-item">
          <h3>Bảng size tham khảo</h3>
          <img src="assets/images/ui/size-guide.jpg" alt="Bảng size">
        </div>
        <div class="service-item review-list-box">
          <h3>Đánh giá gần đây</h3>
          <div class="review-list">
            ${product.reviews.map((review) => `
              <div class="review-item">
                <div class="review-head">
                  <strong>${review.author}</strong>
                  <span class="review-stars">★★★★★</span>
                </div>
                <div class="review-meta">${review.meta}</div>
                <p>${review.text}</p>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    </section>
  `;

  const related = window.BOOStore.products.filter((item) => item.group === product.group && item.id !== product.id);
  window.BOOStore.renderers.renderProductCards(relatedContainer, related.slice(0, 3));

  window.BOOStore.state.refreshCurrentView = () => {
    const favoriteButton = document.getElementById("detailFavoriteBtn");
    if (favoriteButton) {
      favoriteButton.classList.toggle("active", window.BOOStore.storage.isFavorite(product.id));
    }
  };

  window.BOOStore.shared.setupThumbButtons();
  window.BOOStore.shared.setupOptionGroup(document.getElementById("detailColorOptions"));
  window.BOOStore.shared.setupOptionGroup(document.getElementById("detailSizeOptions"));

  document.getElementById("detailAddCart").addEventListener("click", () => {
    const selection = getDetailSelection(product.stock);
    if (selection) {
      window.BOOStore.storage.addToCart(product, selection);
    }
  });

  document.getElementById("detailBuyNow").addEventListener("click", () => {
    const selection = getDetailSelection(product.stock);
    if (selection) {
      window.BOOStore.storage.addToCart(product, selection);
      window.location.href = "thanh-toan.html";
    }
  });

  document.getElementById("detailFavoriteBtn").addEventListener("click", () => {
    const active = window.BOOStore.storage.toggleFavorite(product.id);
    document.getElementById("detailFavoriteBtn").classList.toggle("active", active);
  });

  /*
    Gom dữ liệu lựa chọn ở trang chi tiết trước khi thêm vào giỏ.
    Hàm này chỉ trả về object hợp lệ khi số lượng đúng.
  */
  function getDetailSelection(stock) {
    const qtyInput = document.getElementById("detailQty");
    const qty = Number(qtyInput.value);

    if (!Number.isInteger(qty) || qty < 1 || qty > stock) {
      alert("Số lượng không hợp lệ.");
      qtyInput.focus();
      return null;
    }

    return {
      color: document.querySelector("#detailColorOptions .option-btn.active").dataset.optionValue,
      size: document.querySelector("#detailSizeOptions .option-btn.active").dataset.optionValue,
      qty
    };
  }
};
