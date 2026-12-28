// Nội dung CV. Mục nào để trống thì không hiện lên trang.
// Chữ cần hai ngôn ngữ viết dạng { vi: "...", en: "..." }, còn lại viết "..." là đủ.
window.CONTENT = {
  // Giới thiệu bản thân, mỗi phần tử là một đoạn.
  about: [
    {
      vi: "Mình là Hoàng, lập trình viên Flutter. Mình làm ứng dụng di động và phát hành game Tro Tàn Hắc Thạch, chơi được ngay trên trình duyệt.",
      en: "I'm Hoàng, a Flutter developer. I make mobile apps and released Ashes of Blackstone, a game you can play right in the browser.",
    },
  ],

  // Kỹ năng theo nhóm.
  skills: [
    { name: { vi: "Di động", en: "Mobile" }, items: ["Flutter", "Dart"] },
    { name: { vi: "Web và game", en: "Web and games" }, items: ["JavaScript", "HTML", "CSS", "Canvas", "WebGL", "Web Audio"] },
  ],

  // Dự án khác, ngoài game đã giới thiệu trong index.html. Mỗi dự án:
  // {
  //   name: "Tên dự án",
  //   role: { vi: "Lập trình viên chính", en: "Lead developer" },       // có thể bỏ
  //   description: { vi: "Làm gì, cho ai, kết quả", en: "What, for whom, result" },
  //   tech: ["Flutter", "Firebase"],                                    // có thể bỏ
  //   image: "assets/projects/ten-anh.webp",                            // có thể bỏ
  //   url: "https://...",                                               // có thể bỏ
  // },
  projects: [],

  // Mỗi công việc, mới nhất đặt trước:
  // {
  //   role: { vi: "Lập trình viên Flutter", en: "Flutter developer" },
  //   company: "Tên công ty",
  //   period: { vi: "2023 đến nay", en: "2023 to present" },
  //   points: [{ vi: "Việc đã làm", en: "What you did" }],              // có thể bỏ
  // },
  experience: [],

  // Mỗi trường:
  // { school: "Tên trường", degree: { vi: "Ngành học", en: "Major" }, period: "2016-2020" },
  education: [],

  // Điền email nếu muốn hiện công khai trên trang.
  email: "",
};
