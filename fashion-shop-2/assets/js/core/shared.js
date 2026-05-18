/*
============================================================================
FILE: assets/js/core/shared.js
----------------------------------------------------------------------------
Đây là file chứa các hàm dùng chung cho toàn website

Vai trò chính:
- cập nhật giỏ hàng + yêu thích trên header
- đồng bộ form tìm kiếm
- highlight menu điều hướng
- xử lý UI nhỏ dùng lại nhiều nơi
============================================================================
*/

/* =========================================================
   TẠO NAMESPACE CHUNG CHO WEBSITE
========================================================= */
window.BOOStore = window.BOOStore || {};

/*
 state = trạng thái hiện tại của website
Ví dụ:
- đang ở trang home
- đang ở category
- đang ở detail
*/
window.BOOStore.state = {
  page: "", 
  /*
     page hiện tại:
    "home" | "category" | "detail" | "about" | ...
  */

  refreshCurrentView: null 
  /*
    hàm reload lại giao diện trang hiện tại
    (dùng khi update dữ liệu động)
  */
};


/* =========================================================
    SHARED FUNCTIONS (HÀM DÙNG CHUNG)
========================================================= */
window.BOOStore.shared = {

  /* =======================================================
     1. UPDATE HEADER COUNTS
  ======================================================= */
  updateHeaderCounts() {

    /*
       tính tổng số lượng sản phẩm trong giỏ
    */
    const cartCount = window.BOOStore.storage
      .getCart()
      .reduce((sum, item) => sum + item.qty, 0);

    /*
       số lượng sản phẩm yêu thích
    */
    const favoriteCount = window.BOOStore.storage.getFavorites().length;

    /*
       update UI giỏ hàng trên header
    */
    document.querySelectorAll("[data-cart-count]").forEach((node) => {
      node.textContent = cartCount;
    });

    /*
       update UI yêu thích trên header
    */
    document.querySelectorAll("[data-favorite-count]").forEach((node) => {
      node.textContent = favoriteCount;
    });
  },


  /* =======================================================
      2. SYNC SEARCH FORM
  ======================================================= */
  syncSearchForms() {

    /*
       lấy query string từ URL
      ví dụ: ?search=ao&group=nam
    */
    const params = window.BOOStore.helpers.getParams();

    const keyword = params.get("search") || "";
    const group = params.get("group") || "all";

    /*
       đồng bộ tất cả form search trên website
    */
    document.querySelectorAll(".search-form").forEach((form) => {

      const searchInput = form.querySelector('input[name="search"]');
      const groupSelect = form.querySelector('select[name="group"]');

      /*
        set lại từ khóa search
      */
      if (searchInput) {
        searchInput.value = keyword;
      }

      /*
         set lại group (lọc sản phẩm)
      */
      if (groupSelect) {
        groupSelect.value = 
          ["all", "nu", "nam", "doi"].includes(group)
            ? group
            : "all";
      }
    });
  },


  /* =======================================================
      3. HIGHLIGHT NAVIGATION MENU
  ======================================================= */
  highlightNavigation() {

    /*
       lấy toàn bộ link menu
    */
    const links = Array.from(
      document.querySelectorAll(".navigation a")
    );

    /*
     lấy query string từ URL
    */
    const params = window.BOOStore.helpers.getParams();

    /*
      reset tất cả active trước
    */
    links.forEach((link) => link.classList.remove("active"));


    /* =====================================================
       CASE 1: HOME PAGE
    ===================================================== */
    if (window.BOOStore.state.page === "home") {
      if (links[0]) {
        /*
        luôn highlight Trang Chủ
        */
        links[0].classList.add("active");
      }
      return;
    }


    /* =====================================================
        CASE 2: CATEGORY PAGE
    ===================================================== */
    if (window.BOOStore.state.page === "category") {

      const group = params.get("group");

      /*
         tìm link đúng group
      */
      const activeLink = links.find(
        (link) =>
          link.getAttribute("href") ===
          `category.html?group=${group}`
      );

      if (activeLink) {
        activeLink.classList.add("active");
      }
      return;
    }


    /* =====================================================
        CASE 3: ABOUT / FAQ / CONTACT
    ===================================================== */
    if (
      ["about", "faq", "contact"]
      .includes(window.BOOStore.state.page)
    ) {

      const activeLink = links.find(
        (link) =>
          link.getAttribute("href") ===
          `${window.BOOStore.state.page}.html`
      );

      if (activeLink) {
        activeLink.classList.add("active");
      }
      return;
    }


    /* =====================================================
        CASE 4: DETAIL / CHAT
    ===================================================== */
    if (
      window.BOOStore.state.page === "detail" ||
      window.BOOStore.state.page === "chat"
    ) {

      /*
         lấy product id từ URL
         nếu không có thì fallback sản phẩm đầu tiên
      */
      const product =
        window.BOOStore.helpers.getProductById(
          params.get("id") ||
          params.get("product") ||
          window.BOOStore.products[0].id
        );

      /*
        tìm menu theo group của sản phẩm
      */
      const activeLink = links.find(
        (link) =>
          link.getAttribute("href") ===
          `category.html?group=${product.group}`
      );

      if (activeLink) {
        activeLink.classList.add("active");
      }
    }
  },


  /* =======================================================
      4. GROUP BUTTON FILTER (SIDEBAR)
  ======================================================= */
  activateGroupButton(buttons, value) {

    buttons.forEach((button) => {

      /*
         nếu đúng group → active
         sai group → remove active
      */
      button.classList.toggle(
        "active",
        button.dataset.homeGroup === value ||
        button.dataset.categoryGroup === value
      );
    });
  },


  /* =======================================================
     5. THUMBNAIL IMAGE SWITCH (DETAIL PAGE)
  ======================================================= */
  setupThumbButtons() {

    const mainImage =
      document.getElementById("detailMainImage");

    const buttons =
      document.querySelectorAll("[data-image]");

    buttons.forEach((button) => {

      button.addEventListener("click", () => {

        /*
           đổi ảnh chính
        */
        mainImage.src = button.dataset.image;

        /*
          reset active thumbnail
        */
        buttons.forEach((item) =>
          item.classList.remove("active")
        );

        /*
           highlight thumbnail đang chọn
        */
        button.classList.add("active");
      });
    });
  },
  /* =======================================================
     6. OPTION GROUP (COLOR / SIZE)
  ======================================================= */
  setupOptionGroup(container) {

    /*
      nếu không có container thì dừng
    */
    if (!container) return;

    container.querySelectorAll(".option-btn")
      .forEach((button) => {

        button.addEventListener("click", () => {

          /*
           chỉ cho chọn 1 option duy nhất
          */
          container.querySelectorAll(".option-btn")
            .forEach((item) =>
              item.classList.remove("active")
            );

          button.classList.add("active");
        });
      });
  }
};