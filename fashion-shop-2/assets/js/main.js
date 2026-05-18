/*
  ============================================================================
  FILE: assets/js/main.js
  ----------------------------------------------------------------------------
  Vai trò:
  - Là điểm khởi động chung của toàn bộ website.
  - Đọc `data-page` trên thẻ body để biết đang ở trang nào.
  - Gọi các phần dùng chung trước, sau đó mới gọi logic riêng của từng trang.
  ============================================================================
*/

window.BOOStore = window.BOOStore || {};

document.addEventListener("DOMContentLoaded", () => {
  window.BOOStore.state.page = document.body.dataset.page || "";

  window.BOOStore.shared.updateHeaderCounts();
  window.BOOStore.shared.syncSearchForms();
  window.BOOStore.shared.highlightNavigation();

  const pageHandlers = {
    home: window.BOOStore.pages.home,
    category: window.BOOStore.pages.category,
    detail: window.BOOStore.pages.detail,
    cart: window.BOOStore.pages.cart,
    checkout: window.BOOStore.pages.checkout,
    chat: window.BOOStore.pages.chat,
    about: window.BOOStore.pages.support,
    faq: window.BOOStore.pages.support,
    contact: window.BOOStore.pages.support
  };

  const initPage = pageHandlers[window.BOOStore.state.page];

  if (typeof initPage === "function") {
    initPage();
  }
});
