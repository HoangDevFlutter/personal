// Nội dung CV. Mục nào để trống thì không hiện lên trang.
// Chữ cần hai ngôn ngữ viết dạng { vi: "...", en: "..." }, còn lại viết "..." là đủ.
window.CONTENT = {
  // Giới thiệu bản thân, mỗi phần tử là một đoạn. Đoạn đầu hiện chữ lớn.
  about: [
    {
      vi: "Mình phát triển ứng dụng Flutter, tập trung vào hệ thống quản lý bán hàng và vận hành doanh nghiệp: tồn kho, đơn hàng, hóa đơn, hoàn trả và CRM.",
      en: "I build Flutter apps, mostly sales and business operations systems: inventory, orders, invoices, returns and CRM.",
    },
    {
      vi: "Thế mạnh của mình là kiến trúc và cách tổ chức mã nguồn để phát triển lâu dài. Mình làm việc với Clean Architecture và monorepo nhiều package, giữ ranh giới module rõ ràng để tính năng dễ tái sử dụng cho sản phẩm khác.",
      en: "My strength is architecture and organizing code for the long run. I work with Clean Architecture and multi-package monorepos, and keep module boundaries clear so features can be reused in other products.",
    },
  ],

  // Kỹ năng theo nhóm.
  skills: [
    { name: { vi: "Nền tảng", en: "Platforms" }, items: ["Flutter", "Dart", "React Native"] },
    { name: { vi: "Quản lý trạng thái", en: "State management" }, items: ["Riverpod", "Provider"] },
    { name: { vi: "Kiến trúc", en: "Architecture" }, items: ["Clean Architecture", "MVVM", "MVC", "SOLID", "Monorepo"] },
    {
      name: { vi: "Native iOS và Android", en: "Native iOS and Android" },
      items: ["Linphone SDK (VoIP/SIP)", { vi: "đọc và sửa code Swift, Kotlin có sẵn", en: "reading and fixing existing Swift and Kotlin code" }],
    },
    { name: { vi: "API và đám mây", en: "APIs and cloud" }, items: ["RESTful API", "Dio", "Firebase", "Supabase"] },
    { name: { vi: "Doanh thu và đo lường", en: "Revenue and analytics" }, items: ["In-App Purchase", "RevenueCat", "AdMob", "AppsFlyer", "Facebook SDK"] },
    { name: { vi: "Công cụ", en: "Tools" }, items: ["Git", "Git Flow", "CI", "Figma"] },
    { name: { vi: "Ngoại ngữ", en: "Languages" }, items: [{ vi: "Tiếng Anh đọc hiểu", en: "English (reading)" }] },
  ],

  // Mỗi công việc, mới nhất đặt trước. points có thể bỏ.
  experience: [
    {
      role: "Mobile Developer",
      company: { vi: "Công ty Cổ phần Phần mềm Mirai Việt Nam", en: "Mirai Vietnam Software JSC" },
      period: { vi: "08/2025 đến nay", en: "08/2025 to present" },
      points: [
        { vi: "Phát triển và bảo trì ứng dụng nhắn tin cho khách hàng Nhật Bản.", en: "Develop and maintain a messaging app for a client in Japan." },
        { vi: "Tích hợp và bảo trì Linphone SDK (VoIP/SIP) trong ứng dụng React Native trên iOS và Android: cấu hình build native, quyền hệ thống, luồng cuộc gọi nền.", en: "Integrate and maintain the Linphone SDK (VoIP/SIP) in a React Native app on iOS and Android: native build setup, system permissions, background calls." },
        { vi: "Tự học React Native và vào dự án thật sau một tuần.", en: "Taught myself React Native and joined the live project after one week." },
      ],
    },
    {
      role: "Mobile Developer",
      company: { vi: "Công ty TNHH MINU Việt Nam", en: "MINU Vietnam Co., Ltd." },
      period: { vi: "02/2025 đến 07/2025", en: "02/2025 to 07/2025" },
      points: [
        { vi: "Phát hành 3 ứng dụng lên App Store: Melo - AI Song Generator, AI Greeting Card và AI Baby Generator.", en: "Released 3 apps on the App Store: Melo - AI Song Generator, AI Greeting Card and AI Baby Generator." },
        { vi: "Triển khai toàn bộ luồng kiếm tiền: gói đăng ký và mua một lần qua RevenueCat và native IAP, kết hợp quảng cáo AdMob.", en: "Built the full monetization flow: subscriptions and one-time purchases with RevenueCat and native IAP, plus AdMob ads." },
        { vi: "Tích hợp AppsFlyer và Facebook SDK để đo chiến dịch marketing và hành vi người dùng.", en: "Integrated AppsFlyer and the Facebook SDK to measure campaigns and user behavior." },
      ],
    },
    {
      role: "Mobile Developer",
      company: { vi: "Công ty Cổ phần Tập đoàn Công nghệ OMMANI", en: "OMMANI Technology Group JSC" },
      period: { vi: "06/2024 đến 01/2025", en: "06/2024 to 01/2025" },
      points: [
        { vi: "Phát triển và phát hành 3 sản phẩm quản lý doanh nghiệp lên App Store và Google Play: XWeb Quản lý, ISS 365 và Ommani CRM.", en: "Developed and released 3 business management products on the App Store and Google Play: XWeb Quản lý, ISS 365 and Ommani CRM." },
        { vi: "Tổ chức mã nguồn cả 3 sản phẩm theo monorepo và Clean Architecture, triển khai qua Dev, Staging và Production.", en: "Organized all 3 products in a monorepo with Clean Architecture, shipping through Dev, Staging and Production." },
        { vi: "Tái cấu trúc package khi tầng dùng chung phình to: đưa UI và use case về đúng package sở hữu, core chỉ giữ phần thật sự dùng chung.", en: "Restructured packages when the shared layer grew too large: moved UI and use cases to the packages that own them and kept only truly shared code in core." },
      ],
    },
  ],

  // Dự án, mới nhất đặt trước. Game được giới thiệu riêng trong index.html.
  // Ngoài các trường bên dưới còn có thể thêm:
  //   image: "assets/projects/ten-anh.webp"
  //   url: "https://..."   (ví dụ link App Store)
  projects: [
    {
      name: "Bữa ăn vui vẻ",
      period: { vi: "11/2025 đến nay, nhóm 2 người", en: "11/2025 to present, team of 2" },
      description: { vi: "Ứng dụng quản lý chi tiêu nhóm và công thức nấu ăn cho hộ gia đình.", en: "A household app for shared expenses and recipes." },
      points: [
        { vi: "Làm chi tiêu theo nhóm, công thức nấu ăn và tích hợp AdMob.", en: "Built group expenses, recipes and AdMob integration." },
        { vi: "Phối hợp với Backend hoàn thiện luồng nghiệp vụ.", en: "Worked with the backend side to complete the business flows." },
      ],
      tech: ["Flutter", "Riverpod", "AutoRoute", "Firebase", "Clean Architecture", "Monorepo"],
    },
    {
      name: { vi: "Melofi và AI Baby Generator", en: "Melofi and AI Baby Generator" },
      period: { vi: "03/2025 đến 06/2025, nhóm 3 người", en: "03/2025 to 06/2025, team of 3" },
      description: { vi: "Hai ứng dụng tạo nội dung bằng AI, đều đã phát hành trên App Store.", en: "Two AI content apps, both released on the App Store." },
      points: [
        { vi: "Triển khai luồng tạo nhạc, ảnh, video bằng AI, trình phát nhạc và tài khoản ẩn danh theo thiết bị.", en: "Built the AI music, image and video flows, the music player and anonymous per-device accounts." },
        { vi: "Xây dựng luồng thanh toán gói và hệ thống template cá nhân hóa.", en: "Built the paid plan flow and personalized templates." },
      ],
      tech: ["Flutter", "Provider", "AutoRoute", "Supabase", "Firebase", "MVVM"],
    },
    {
      name: "ISS 365",
      period: { vi: "11/2024 đến 01/2025, nhóm 20 người", en: "11/2024 to 01/2025, team of 20" },
      description: { vi: "Chấm công và duyệt nghỉ phép cho doanh nghiệp.", en: "Attendance and leave approval for businesses." },
      points: [
        { vi: "Phát triển module chấm công theo định vị GPS, kiểm soát bản ghi theo IP Wi-Fi.", en: "Built GPS attendance, with records checked against the Wi-Fi IP." },
        { vi: "Chuyển module duyệt từ CRM sang để dùng cho nghỉ phép và chấm công.", en: "Moved the approval module over from the CRM for leave and attendance." },
      ],
      tech: ["Flutter", "Riverpod", "AWS", "Firebase", "Clean Architecture"],
    },
    {
      name: "Ommani CRM",
      period: { vi: "08/2024 đến 01/2025, nhóm 15 người", en: "08/2024 to 01/2025, team of 15" },
      description: { vi: "Ứng dụng quản lý quan hệ khách hàng.", en: "A customer relationship management app." },
      points: [
        { vi: "Phát triển các module Tổng quan, Sản phẩm, Cơ hội và Kho dữ liệu.", en: "Built the Overview, Products, Opportunities and Data Storage modules." },
      ],
      tech: ["Flutter", "Riverpod", "AWS", "Firebase", "Clean Architecture"],
    },
    {
      name: "XWeb Quản lý",
      period: { vi: "06/2024 đến 08/2024, nhóm 15 người", en: "06/2024 to 08/2024, team of 15" },
      description: { vi: "Quản lý tồn kho, đơn hàng, hóa đơn và doanh số trên di động.", en: "Inventory, orders, invoices and sales on mobile." },
      points: [
        { vi: "Phát triển các module Đăng nhập, Thống kê và Quản lý tồn kho.", en: "Built the Login, Statistics and Inventory modules." },
        { vi: "Xây dựng Hóa đơn mua và Hoàn trả hàng, xử lý ảnh hưởng tới tồn kho và báo cáo doanh thu.", en: "Built purchase invoices and returns, including their effect on stock and revenue reports." },
      ],
      tech: ["Flutter", "Riverpod", "AWS", "Firebase", "MVC"],
    },
  ],

  education: [
    {
      degree: { vi: "Kỹ sư Công nghệ thông tin, tốt nghiệp loại Xuất sắc", en: "Engineer in Information Technology, graduated with an Excellent rating" },
      school: { vi: "Đại học Kinh tế - Kỹ thuật Công nghiệp", en: "University of Economics - Technology for Industries" },
      period: { vi: "10/2020 đến 08/2024", en: "10/2020 to 08/2024" },
    },
  ],

  awards: [
    {
      title: { vi: "Healthy Meal App, ứng dụng ước lượng calo", en: "Healthy Meal App, a calorie estimation app" },
      note: { vi: "Đề tài nghiên cứu khoa học xuất sắc", en: "Outstanding student research project" },
      period: "2023-2024",
    },
    {
      title: { vi: "SmartHome App, ứng dụng điều khiển thiết bị thông minh", en: "SmartHome App, a smart device control app" },
      note: { vi: "Đề tài nghiên cứu khoa học xuất sắc", en: "Outstanding student research project" },
      period: "2022-2023",
    },
  ],

  // Điền email nếu muốn hiện công khai trên trang.
  email: "",
};
