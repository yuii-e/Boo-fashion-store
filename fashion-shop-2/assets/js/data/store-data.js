/*
  ============================================================================
  FILE: assets/js/data/store-data.js
  ----------------------------------------------------------------------------
  Vai trò:
  - Chứa toàn bộ cấu hình cố định của cửa hàng.
  - Chứa dữ liệu sản phẩm dùng chung cho tất cả trang.
  - Không xử lý giao diện, không xử lý sự kiện người dùng.

  Ghi chú:
  - `id` dùng để quản lý nội bộ, đặt theo dạng `ten-san-pham-001`.
  - `code` là mã ngắn có thể hiển thị ra ngoài giao diện cho khách hàng.
  ============================================================================
*/

window.BOOStore = window.BOOStore || {};

window.BOOStore.config = {
  shippingFee: 30000,
  cartKey: "boo_basic_cart",
  favoriteKey: "boo_basic_favorites",
  followKey: "boo_basic_following",
  maxPrice: 700000,
  minPrice: 200000,
  bannerVideos: [
    "assets/videos/home-banner-01.mp4",
    "assets/videos/home-banner-02.mp4",
    "assets/videos/home-banner-03.mp4"
  ]
};

window.BOOStore.products = [
  {
    id: "ao-so-mi-boo-001",
    code: "SP001",
    name: "Áo sơ mi nữ BOO công sở",
    group: "nu",
    category: "Áo sơ mi",
    price: 329000,
    oldPrice: 389000,
    badge: "Mới",
    rating: 4.9,
    sold: 126,
    stock: 24,
    description: "Thiết kế thanh lịch với chất vải mềm, thoáng và đứng form tốt. Phù hợp cho môi trường công sở, gặp gỡ khách hàng hoặc mặc hằng ngày theo phong cách chỉn chu.",
    shortDescription: "Mẫu sơ mi nữ thanh lịch, dễ phối đồ mỗi ngày.",
    colors: ["Trắng", "Xanh navy"],
    sizes: ["S", "M", "L", "XL"],
    images: [
      "assets/images/products/nu/ao-so-mi-boo-001-main.jpg",
      "assets/images/products/nu/ao-so-mi-boo-001-side-01.jpg",
      "assets/images/products/nu/ao-so-mi-boo-001-side-02.jpg"
    ],
    reviews: [
      { author: "Lan Anh", meta: "Phân loại: Trắng, M", text: "Vải mát, mặc lên đứng form và khá dễ phối chân váy hoặc quần tây." },
      { author: "Phương Nhi", meta: "Phân loại: Xanh navy, L", text: "Đường may gọn, màu đẹp và hợp mặc công sở." }
    ]
  },
  {
    id: "dam-thanh-lich-002",
    code: "SP002",
    name: "Đầm thanh lịch tay ngắn",
    group: "nu",
    category: "Đầm váy",
    price: 459000,
    oldPrice: 529000,
    badge: "Bán chạy",
    rating: 4.8,
    sold: 78,
    stock: 16,
    description: "Mẫu đầm tối giản với phom dáng gọn, tôn vóc dáng và dễ ứng dụng trong nhiều dịp. Phù hợp khi đi làm, đi tiệc nhẹ hoặc hẹn gặp bạn bè cuối tuần.",
    shortDescription: "Đầm nữ tính, lên dáng gọn và dễ mix phụ kiện.",
    colors: ["Kem", "Hồng đất"],
    sizes: ["S", "M", "L"],
    images: [
      "assets/images/products/nu/dam-thanh-lich-002-side-01.jpg",
      "assets/images/products/nu/dam-thanh-lich-002-side-02.jpg"
    ],
    reviews: [
      { author: "Bảo Trâm", meta: "Phân loại: Kem, S", text: "Mặc lên khá tôn dáng và chất vải không bị quá mỏng." },
      { author: "Minh Thư", meta: "Phân loại: Hồng đất, M", text: "Màu đẹp, form gọn và hợp với giá tiền." }
    ]
  },
  {
    id: "set-do-nu-003",
    code: "SP003",
    name: "Set đồ nữ premium",
    group: "nu",
    category: "Set đồ",
    price: 519000,
    oldPrice: 599000,
    badge: "Nổi bật",
    rating: 4.7,
    sold: 65,
    stock: 12,
    description: "Set đồ nữ theo phong cách hiện đại, tôn màu da và dễ tạo điểm nhấn cho tổng thể trang phục. Thích hợp cho những buổi dạo phố, gặp gỡ bạn bè hoặc chụp hình.",
    shortDescription: "Set đồ trẻ trung, chỉn chu và tôn màu da.",
    sizes: ["S", "M", "L"],
    images: [
      "assets/images/products/nu/set-do-nu-003-main.jpg",
      "assets/images/products/nu/set-do-nu-003-side-01.jpg",
      "assets/images/products/nu/set-do-nu-003-side-02.jpg"
    ],
    reviews: [
      { author: "Khánh Linh", meta: "Phân loại: Đỏ rượu, M", text: "Set lên dáng ổn, nhìn có cảm giác cao cấp hơn mức giá." }
    ]
  },
  {
    id: "ao-polo-nam-004",
    code: "SP004",
    name: "Áo polo nam basic fit",
    group: "nam",
    category: "Áo nam",
    price: 279000,
    oldPrice: 329000,
    badge: "Giá tốt",
    rating: 4.8,
    sold: 104,
    stock: 30,
    description: "Mẫu polo nam cơ bản, phom regular fit gọn gàng và dễ phối với nhiều kiểu quần. Chất liệu thoáng, thoải mái khi mặc đi làm, đi chơi hoặc sử dụng hằng ngày.",
    shortDescription: "Áo polo nam basic, dễ mặc và dễ phối đồ.",
    sizes: ["M", "L", "XL"],
    images: [
      "assets/images/products/nam/ao-polo-nam-004-main.jpg",
      "assets/images/products/nam/ao-polo-nam-004-side-01.jpg",
      "assets/images/products/nam/ao-polo-nam-004-side-02.jpg"
    ],
    reviews: [
      { author: "Gia Huy", meta: "Phân loại: Xám, L", text: "Áo mặc thoải mái, chất ổn và form vừa người." }
    ]
  },
  {
    id: "quan-jean-nam-005",
    code: "SP005",
    name: "Quần jean nam slim straight",
    group: "nam",
    category: "Quần nam",
    price: 399000,
    oldPrice: 459000,
    badge: "Phổ biến",
    rating: 4.6,
    sold: 93,
    stock: 19,
    description: "Dáng quần jean gọn gàng, dễ mặc và phù hợp nhiều phong cách từ năng động đến lịch sự. Màu sắc cơ bản giúp kết hợp linh hoạt với polo, thun hoặc sơ mi.",
    shortDescription: "Quần jean nam dáng gọn, màu dễ mặc.",
    colors: ["Xám bạc", "Đen", "Rêu nhạt"],
    sizes: ["29", "30", "31", "32"],
    images: [
      "assets/images/products/nam/quan-jean-nam-005-main.jpg",
      "assets/images/products/nam/quan-jean-nam-005-side-01.jpg",
      "assets/images/products/nam/quan-jean-nam-005-side-02.jpg"
    ],
    reviews: [
      { author: "Đức Anh", meta: "Phân loại: Xanh denim, 31", text: "Dáng quần đẹp, đúng size và không quá bó." }
    ]
  },
  {
    id: "set-do-nam-006",
    code: "SP006",
    name: "Set đồ nam streetwear",
    group: "nam",
    category: "Set đồ",
    price: 489000,
    oldPrice: 559000,
    badge: "Mới",
    rating: 4.7,
    sold: 51,
    stock: 14,
    description: "Set đồ nam phong cách streetwear trẻ trung, tạo cảm giác năng động và dễ ghi điểm khi xuống phố. Phù hợp cho người thích sự thoải mái nhưng vẫn có cá tính riêng.",
    shortDescription: "Set đồ nam năng động cho phong cách trẻ.",
    colors: ["Đen", "Trắng","Xám"],
    sizes: ["M", "L", "XL"],
    images: [
      "assets/images/products/nam/set-do-nam-006-main.jpg",
      "assets/images/products/nam/set-do-nam-006-side-01.jpg",
      "assets/images/products/nam/set-do-nam-006-side-02.jpg"
    ],
    reviews: [
      { author: "Thành Công", meta: "Phân loại: Đen, M", text: "Bộ đồ nhìn ổn, mặc lên gọn và hợp xu hướng." }
    ]
  },
  {
    id: "outfit-doi-hoodie-007",
    code: "SP007",
    name: "Outfit đôi hoodie trẻ trung",
    group: "doi",
    category: "Đồ đôi",
    price: 639000,
    oldPrice: 729000,
    badge: "Hot",
    rating: 4.9,
    sold: 88,
    stock: 10,
    description: "Bộ đôi hoodie dành cho các cặp đôi yêu thích sự đồng điệu nhưng vẫn trẻ trung, năng động. Chất liệu dày vừa phải, phù hợp đi chơi, du lịch hoặc chụp hình cùng nhau.",
    shortDescription: "Đồ đôi hoodie trẻ trung, hợp đi chơi và chụp ảnh.",
    colors: ["Đen", "Trắng"],
    sizes: ["M", "L", "XL"],
    images: [
      "assets/images/products/doi/outfit-doi-hoodie-007-main.jpg",
      "assets/images/products/doi/outfit-doi-hoodie-007-side-01.jpg",
      "assets/images/products/doi/outfit-doi-hoodie-007-side-02.jpg"
    ],
    reviews: [
      { author: "Nhật Minh", meta: "Phân loại: Xám khói, L", text: "Mặc đôi lên ảnh đẹp, chất vải khá ổn và không quá nóng." },
      { author: "Hoài Thu", meta: "Phân loại: Kem sữa, M", text: "Màu xinh, form rộng vừa phải và hợp đi chơi." }
    ]
  },
  {
    id: "outfit-doi-so-mi-008",
    code: "SP008",
    name: "Outfit đôi sơ mi tối giản",
    group: "doi",
    category: "Đồ đôi",
    price: 579000,
    oldPrice: 649000,
    badge: "Dễ phối",
    rating: 4.8,
    sold: 57,
    stock: 11,
    description: "Outfit đôi theo hướng thanh lịch, nhẹ nhàng và dễ mặc trong nhiều hoàn cảnh. Thích hợp cho những buổi hẹn cà phê, dạo phố hoặc các dịp cần vẻ ngoài gọn gàng, tinh tế.",
    shortDescription: "Đồ đôi sơ mi tối giản, lịch sự và dễ phối.",
    sizes: ["S", "M", "L"],

    images: [
      "assets/images/products/doi/outfit-doi-so-mi-008-main.jpg",
      "assets/images/products/doi/outfit-doi-so-mi-008-side-01.jpg",
      "assets/images/products/doi/outfit-doi-so-mi-008-side-02.jpg"
    ],
    reviews: [
      { author: "Quỳnh Chi", meta: "Phân loại: Trắng, M", text: "Thiết kế nhẹ nhàng, lên ảnh đẹp và nhìn khá sạch sẽ." }
    ]
  }
];