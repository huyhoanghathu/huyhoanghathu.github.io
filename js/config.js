/*
 * TOÀN BỘ NỘI DUNG THIỆP NẰM Ở FILE NÀY.
 * Chỉ sửa chữ nằm trong dấu "..." rồi lưu lại. Không cần đụng tới file khác.
 * Muốn câu nào hiện tên khách thì viết {bạn} (có ngoặc nhọn). Link không có tên thì hiện chữ "bạn".
 * Dòng nào để trống "" thì thiệp tự ẩn phần đó.
 */
window.WEDDING = {
  previewGuest: "Cô Lan và gia đình", // tên khách mẫu, chỉ hiện khi xem thử trên máy

  groom: {
    name: "Huy Hoàng",   // tên đầy đủ hiển thị trong thiệp
  },
  bride: {
    name: "Hà Thu",
  },

  families: {
    groom: {
      label: "Nhà trai",
      father: "Ông. Nguyễn Văn Hanh",
      mother: "Bà. Khúc Thị Hường",
    },
    bride: {
      label: "Nhà gái",
      father: "Ông. Phạm Văn Quyết",
      mother: "Bà. Hoàng Thị Nhung",
    },
  },

  // Lời ngỏ, nằm dưới chữ "Our story". Mỗi "..." là một đoạn.
  story: [
    "Khi nhận ra rằng mình muốn dành cả quãng đời còn lại bên một người, chúng ta chỉ mong hành trình ấy bắt đầu sớm hơn một chút. Tình yêu không phải là đích đến, mà là từng bước đi cùng nhau – có lúc bình yên, có khi thử thách, nhưng mỗi chặng đường đều dạy chúng ta nhiều điều.",
    "Thời gian qua, tình yêu này đã khiến chúng mình muốn trở thành phiên bản tốt hơn, để giữ cho ngọn lửa ấy luôn ấm áp, luôn mới mẻ theo cách riêng. Và trong ngày trọng đại, chúng mình chọn cùng nhau viết tiếp một chương mới – chương của mái ấm, của hạnh phúc và những tháng ngày ngập tràn thương yêu.",
  ],

  /*
   * Tiệc cưới.
   * label:    tên ngắn, ghi vào Google Sheet khi khách xác nhận
   * datetime: "NĂM-THÁNG-NGÀYTGIỜ:PHÚT", giờ đón khách theo giờ Việt Nam. Thứ trong tuần và đếm ngược tự tính.
   * lunar:    ngày âm lịch, gõ tay
   * mapUrl:   link Google Maps. Để trống thì tự tìm theo địa chỉ.
   */
  events: [
    {
      label: "Tiệc nhà trai",
      datetime: "2026-12-27T11:00",
      lunar: "Tức ngày 19 tháng 11 năm Bính Ngọ",
      venue: "Tại tư gia nhà trai",
      address: "Lương Trạch, Vĩnh Hải, Hải Phòng",
      mapUrl: "https://maps.app.goo.gl/eS4aW9f8wUCjsP8o6",
    },
  ],

  // Album: khách vuốt ngang để xem, bấm vào ảnh thì phóng to. Ảnh đầu tiên hiện trước.
  gallery: [
    // xen kẽ: vườn cỏ, nền trắng, nền đỏ
    "anh/album-1.jpg", "anh/album-2.jpg", "anh/album-3.jpg",
    "anh/album-4.jpg", "anh/album-5.jpg", "anh/album-6.jpg",
    "anh/album-7.jpg", "anh/album-8.jpg", "anh/album-9.jpg",
    "anh/album-10.jpg", "anh/album-11.jpg", "anh/album-12.jpg",
  ],

  // Nhạc nền: chỉ phát tiếng, bật ngay khi khách chạm mở phong bì. Để "" thì không có nhạc.
  // Đang dùng: Canon in D (Pachelbel), United States Air Force Band, bản thu thuộc phạm vi công cộng.
  // Đổi bài: chép file vào cùng chỗ với index.html rồi sửa tên ở đây, ví dụ "nhac.mp3".
  music: "nhac.m4a",

  // Link Web App của Google Sheet (xem HUONG-DAN). Để "" thì nút gửi báo chưa sẵn sàng.
  rsvpEndpoint: "https://script.google.com/macros/s/AKfycbx_yJi9lBa3vu7EsW1K0fPUjeFvI1nOCol6xZbgGTPdpzA_oNRrSY3oBRaPUILaSjeGnQ/exec",

  // Hộp mừng cưới. qr: đường dẫn ảnh QR, ví dụ "anh/qr-co-dau.png". account: số tài khoản cho nút sao chép.
  gift: [
    { label: "Cô dâu", name: "Phạm Thị Hà Thu", bank: "MB Bank", account: "8886611168", qr: "anh/qr-co-dau.png" },
    { label: "Chú rể", name: "Nguyễn Huy Hoàng", bank: "MB Bank", account: "88888688886666", qr: "anh/qr-chu-re.png" },
  ],

  // Lời kết. \n là xuống dòng.
  closing: "Cảm ơn bạn đã dành tình cảm cho chúng mình!\nSự hiện diện của bạn chính là món quà ý nghĩa nhất, và chúng mình vô cùng trân quý khi được cùng bạn chia sẻ niềm hạnh phúc trong ngày trọng đại này.",
};
