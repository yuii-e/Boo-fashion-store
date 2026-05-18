/*
  ============================================================================
  FILE: assets/js/core/helpers.js
  ----------------------------------------------------------------------------
  Vai trò:
  - Nhóm các hàm tiện ích dùng lặp lại ở nhiều nơi.
  - Không trực tiếp sửa giao diện, chỉ hỗ trợ xử lý dữ liệu.
  ============================================================================
*/

window.BOOStore = window.BOOStore || {};
window.BOOStore.helpers = {
  /*
    Chuyển số thành chuỗi tiền tệ chuẩn Việt Nam.
    Ví dụ: 329000 -> "329.000đ"
  */
  formatCurrency(value) {
    return `${Number(value || 0).toLocaleString("vi-VN")}đ`;
  },

  /*
    Chuẩn hóa chuỗi để tìm kiếm không phân biệt chữ hoa/thường và có dấu/không dấu.
    Mục đích:
    - Người dùng gõ "ao so mi" vẫn tìm được "Áo sơ mi".
  */
  normalizeText(text) {
    return String(text || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  },

  /*
    Đọc query string hiện tại của URL.
    Trả về đối tượng URLSearchParams để lấy `id`, `group`, `search`, ...
  */
  getParams() {
    return new URLSearchParams(window.location.search);
  },

  /*
    Tìm sản phẩm theo `id`.
    Nếu không tìm thấy, trả về sản phẩm đầu tiên để trang không bị lỗi trắng.
  */
  getProductById(productId) {
    return window.BOOStore.products.find((product) => product.id === productId) || window.BOOStore.products[0];
  },

  /*
    Sinh link trang chi tiết theo id sản phẩm.
  */
  getProductUrl(productId) {
    return `detail.html?id=${encodeURIComponent(productId)}`;
  },

  /*
    Đổi mã nhóm ngắn thành nhãn hiển thị cho khách hàng.
  */
  getGroupLabel(group) {
    const labels = {
      all: "tất cả",
      nu: "đồ nữ",
      nam: "đồ nam",
      doi: "đồ đôi"
    };

    return labels[group] || "tất cả";
  }
};
