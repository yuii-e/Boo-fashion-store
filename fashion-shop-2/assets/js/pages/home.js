window.BOOStore = window.BOOStore || {};
window.BOOStore.pages = window.BOOStore.pages || {};

window.BOOStore.pages.home = function () {

  // ===== SẢN PHẨM =====
  const priceRange = document.getElementById("homePriceRange");
  const priceValue = document.getElementById("homePriceValue");
  const container = document.getElementById("homeFeaturedProducts");
  const groupButtons = document.querySelectorAll("[data-home-group]");

  let currentGroup = "all";

  function renderProducts() {

    let products = window.BOOStore.products;

    // lọc giá
    products = products.filter(
      product => product.price <= Number(priceRange.value)
    );

    // lọc nhóm
    if (currentGroup !== "all") {
      products = products.filter(
        product => product.group === currentGroup
      );
    }

    // render sản phẩm
    window.BOOStore.renderers.renderProductCards(
      container,
      products.slice(0, 6)
    );

    // hiện giá
    priceValue.textContent =
      window.BOOStore.helpers.formatCurrency(priceRange.value);
  }

  // đổi nhóm
  groupButtons.forEach(button => {

    button.addEventListener("click", () => {

      currentGroup = button.dataset.homeGroup;

      groupButtons.forEach(btn => {
        btn.classList.remove("active");
      });

      button.classList.add("active");

      renderProducts();
    });
  });

  // kéo giá
  priceRange.addEventListener("input", renderProducts);

  // chạy lần đầu
  renderProducts();

  // ===== FOLLOW =====
  const followBtn = document.getElementById("followBtn");

  followBtn.addEventListener("click", () => {

    followBtn.classList.toggle("active");

    if (followBtn.classList.contains("active")) {
      followBtn.textContent = "ĐANG THEO DÕI";
    } else {
      followBtn.textContent = "+ THEO DÕI";
    }
  });

  // ===== VIDEO =====
  const video = document.getElementById("homeBannerVideo");
  const playBtn = document.getElementById("playBannerBtn");
  const stopBtn = document.getElementById("stopBannerBtn");
  const switchBtn = document.getElementById("switchBannerBtn");

  const videos = [
    "assets/videos/home-banner-01.mp4",
    "assets/videos/home-banner-02.mp4",
    "assets/videos/home-banner-03.mp4"
  ];

  let currentVideo = 0;

  // play
  playBtn.addEventListener("click", () => {
    video.play();
  });

  // stop
  stopBtn.addEventListener("click", () => {
    video.pause();
    video.currentTime = 0;
  });

  // đổi video
  switchBtn.addEventListener("click", () => {

    currentVideo++;

    if (currentVideo >= videos.length) {
      currentVideo = 0;
    }

    video.src = videos[currentVideo];

    video.load();

    video.play();
  });

};