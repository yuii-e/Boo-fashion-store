window.BOOStore = window.BOOStore || {};
window.BOOStore.pages = window.BOOStore.pages || {};

window.BOOStore.pages.support = function initSupportPage() {
  const currentPage = document.body.dataset.page || "";
  const currentHref = `${currentPage}.html`;
  const contactForm = document.getElementById("contactForm");
  const contactMessage = document.getElementById("contactMessage");

  document.querySelectorAll(".support-switch-link").forEach((link) => {
    const isActive = link.getAttribute("href") === currentHref;
    link.classList.toggle("active", isActive);

    if (isActive) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  if (contactForm && contactMessage) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      contactMessage.textContent = "BOO đã nhận thông tin của bạn và sẽ phản hồi trong thời gian sớm nhất.";
      contactForm.reset();
    });
  }
};
