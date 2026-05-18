/*
  ============================================================================
  FILE: assets/js/core/storage.js
  ----------------------------------------------------------------------------
  Vai trò:
  - Làm việc với LocalStorage.
  - Quản lý dữ liệu giỏ hàng, danh sách yêu thích và trạng thái theo dõi shop.
  - Chứa các thao tác dữ liệu, không render HTML trực tiếp.
  ============================================================================
*/

window.BOOStore = window.BOOStore || {};

window.BOOStore.storage = {
  /*
    Lấy danh sách giỏ hàng hiện tại.
    Mỗi phần tử là một phiên bản sản phẩm đã chọn màu, size và số lượng.
  */
  getCart() {
    return JSON.parse(localStorage.getItem(window.BOOStore.config.cartKey) || "[]");
  },

  /*
    Ghi lại toàn bộ giỏ hàng sau mỗi lần thay đổi.
  */
  saveCart(cart) {
    localStorage.setItem(window.BOOStore.config.cartKey, JSON.stringify(cart));
  },

  /*
    Lấy danh sách id sản phẩm mà khách đã đánh dấu yêu thích.
  */
  getFavorites() {
    return JSON.parse(localStorage.getItem(window.BOOStore.config.favoriteKey) || "[]");
  },

  /*
    Ghi lại toàn bộ danh sách yêu thích.
  */
  saveFavorites(ids) {
    localStorage.setItem(window.BOOStore.config.favoriteKey, JSON.stringify(ids));
  },

  /*
    Kiểm tra một sản phẩm có đang nằm trong danh sách yêu thích hay không.
  */
  isFavorite(productId) {
    return this.getFavorites().includes(productId);
  },

  /*
    Thêm sản phẩm vào giỏ hàng.
    Nếu cùng sản phẩm + cùng màu + cùng size đã có trước đó, cộng dồn số lượng.
  */
  addToCart(product, selection) {
    const cart = this.getCart();
    const existing = cart.find((item) => (
      item.productId === product.id &&
      item.color === selection.color &&
      item.size === selection.size
    ));

    if (existing) {
      existing.qty += selection.qty;
    } else {
      cart.push({
        productId: product.id,
        code: product.code,
        name: product.name,
        price: product.price,
        image: product.images[0],
        color: selection.color,
        size: selection.size,
        qty: selection.qty
      });
    }

    this.saveCart(cart);
    window.BOOStore.shared.updateHeaderCounts();
    alert("Đã thêm sản phẩm vào giỏ hàng.");
  },

  /*
    Cập nhật số lượng của một dòng sản phẩm trong giỏ.
    Nếu số lượng nhập sai, hệ thống tự đưa về 1 để tránh lỗi dữ liệu.
  */
  updateCartItem(index, qty) {
    const cart = this.getCart();
    cart[index].qty = Number.isInteger(qty) && qty > 0 ? qty : 1;
    this.saveCart(cart);
    window.BOOStore.shared.updateHeaderCounts();
  },

  /*
    Xóa một dòng sản phẩm khỏi giỏ hàng.
  */
  removeCartItem(index) {
    const cart = this.getCart();
    cart.splice(index, 1);
    this.saveCart(cart);
    window.BOOStore.shared.updateHeaderCounts();
  },

  /*
    Bật/tắt trạng thái yêu thích cho một sản phẩm.
    Sau khi đổi trạng thái:
    - cập nhật bộ đếm ở header
    - nếu trang hiện tại có danh sách cần render lại thì gọi refreshCurrentView
  */
  toggleFavorite(productId) {
    const favorites = this.getFavorites();
    const exists = favorites.includes(productId);
    const nextFavorites = exists
      ? favorites.filter((id) => id !== productId)
      : [...favorites, productId];

    this.saveFavorites(nextFavorites);
    window.BOOStore.shared.updateHeaderCounts();

    if (typeof window.BOOStore.state.refreshCurrentView === "function") {
      window.BOOStore.state.refreshCurrentView();
    }

    return !exists;
  },

  /*
    Lấy trạng thái theo dõi shop.
  */
  isFollowingShop() {
    return localStorage.getItem(window.BOOStore.config.followKey) === "true";
  },

  /*
    Lưu trạng thái theo dõi shop.
  */
  setFollowingShop(value) {
    localStorage.setItem(window.BOOStore.config.followKey, String(value));
  }
};
