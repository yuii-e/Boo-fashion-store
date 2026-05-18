/*
  ============================================================================
  FILE: assets/js/pages/chat.js
  ----------------------------------------------------------------------------
  Vai trò:
  - Điều khiển trang chat hỗ trợ.
  - Bao gồm:
    + hiển thị sản phẩm khách đang quan tâm
    + gửi / nhận tin nhắn mô phỏng
    + phản hồi tự động theo nội dung câu hỏi phổ biến
  ============================================================================
*/

window.BOOStore = window.BOOStore || {};
window.BOOStore.pages = window.BOOStore.pages || {};

window.BOOStore.pages.chat = function initChatPage() {
  const params = window.BOOStore.helpers.getParams();
  const product = window.BOOStore.helpers.getProductById(params.get("product") || window.BOOStore.products[0].id);
  const messages = document.getElementById("chatMessages");
  const form = document.getElementById("chatForm");
  const input = document.getElementById("chatInput");
  const productLink = document.getElementById("chatProductLink");

  productLink.href = window.BOOStore.helpers.getProductUrl(product.id);
  productLink.textContent = `Xem sản phẩm: ${product.name}`;

  addChatBubble("shop", `Chào bạn, shop đang hỗ trợ sản phẩm "${product.name}". Bạn muốn hỏi về size, màu hay chính sách đổi hàng?`);

  document.querySelectorAll(".quick-question").forEach((button) => {
    button.addEventListener("click", () => {
      input.value = button.dataset.question;
      input.focus();
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = input.value.trim();

    if (!text) {
      return;
    }

    addChatBubble("customer", text);
    input.value = "";

    window.setTimeout(() => {
      addChatBubble("shop", generateChatReply(text, product));
    }, 350);
  });

  /*
    Thêm một bong bóng chat mới vào khung hội thoại.
    `role` quyết định style hiển thị trái / phải.
  */
  function addChatBubble(role, text) {
    const bubble = document.createElement("div");
    bubble.className = `chat-bubble ${role}`;
    bubble.textContent = text;
    messages.appendChild(bubble);
    messages.scrollTop = messages.scrollHeight;
  }

  /*
    Trả về nội dung phản hồi tự động cho các câu hỏi phổ biến.
    Ưu tiên trả lời theo ngữ cảnh của sản phẩm đang được hỏi.
  */
  function generateChatReply(text, currentProduct) {
    const normalized = window.BOOStore.helpers.normalizeText(text);

    if (normalized.includes("50kg") || normalized.includes("size")) {
      return `Với sản phẩm ${currentProduct.name}, shop gợi ý bạn ưu tiên size ${currentProduct.sizes[Math.min(1, currentProduct.sizes.length - 1)]}. Nếu thích mặc rộng hơn có thể tăng thêm 1 size.`;
    }

    if (normalized.includes("doi") || normalized.includes("tra")) {
      return "Shop hỗ trợ đổi size trong 7 ngày nếu sản phẩm chưa qua sử dụng và còn đầy đủ tem mác.";
    }

    if (normalized.includes("mau")) {
      return `Sản phẩm này hiện có các màu: ${currentProduct.colors.join(", ")}. Bạn có thể chọn trực tiếp ở trang chi tiết.`;
    }

    if (normalized.includes("gia") || normalized.includes("bao nhieu")) {
      return `Giá hiện tại của sản phẩm là ${window.BOOStore.helpers.formatCurrency(currentProduct.price)}. Nếu muốn kiểm tra ưu đãi, bạn có thể nhập mã BASIC10 ở trang thanh toán.`;
    }

    return "Shop đã nhận câu hỏi của bạn. Bạn cũng có thể thêm sản phẩm vào giỏ trước rồi quay lại chat nếu cần hỗ trợ thêm.";
  }
};
