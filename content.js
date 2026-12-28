// CV content rendered by main.js. Leave a list empty to hide its entries.
// Use { vi: "...", en: "..." } for translated text and a plain string for text shared by both languages.
window.CONTENT = {
  // Large opening statement. The illustrated tiles below it live in index.html.
  about: [
    {
      vi: "Mình phát triển ứng dụng Flutter, tập trung vào hệ thống quản lý bán hàng và vận hành doanh nghiệp: tồn kho, đơn hàng, hóa đơn, hoàn trả và CRM.",
      en: "I build Flutter apps, mostly sales and business operations systems: inventory, orders, invoices, returns and CRM.",
    },
  ],

  // Skills by group.
  skills: [
    { name: { vi: "Nền tảng", en: "Platforms" }, items: ["Flutter", "Dart", "React Native"] },
    { name: { vi: "Quản lý trạng thái", en: "State management" }, items: ["Riverpod", "Provider"] },
    { name: { vi: "Kiến trúc", en: "Architecture" }, items: ["Clean Architecture", "MVVM", "MVC", "SOLID", "Monorepo"] },
    {
      name: { vi: "Native iOS và Android", en: "Native iOS and Android" },
      items: ["Linphone SDK (VoIP/SIP)", { vi: "Đọc và sửa code Swift, Kotlin có sẵn", en: "Reading and fixing existing Swift and Kotlin code" }],
    },
    { name: { vi: "API và đám mây", en: "APIs and cloud" }, items: ["RESTful API", "Dio", "Firebase", "Supabase"] },
    { name: { vi: "Doanh thu và đo lường", en: "Revenue and analytics" }, items: ["In-App Purchase", "RevenueCat", "AdMob", "AppsFlyer", "Facebook SDK"] },
    { name: { vi: "Công cụ", en: "Tools" }, items: ["Git", "Git Flow", "CI", "Figma"] },
    { name: { vi: "Ngoại ngữ", en: "Languages" }, items: [{ vi: "Tiếng Anh đọc hiểu", en: "English (reading)" }] },
  ],

  // Jobs and work projects share one timeline, sorted by "start" (YYYY-MM), newest first. Only the year is shown.
  // "summary" is always visible. "points" are collapsed under "Show details"; each one names a piece of work and explains it.
  experience: [
    {
      role: "Mobile Developer",
      company: { vi: "Công ty Cổ phần Phần mềm Mirai Việt Nam", en: "Mirai Vietnam Software JSC" },
      start: "2025-08",
      summary: { vi: "Phát triển và bảo trì ứng dụng nhắn tin cho khách hàng Nhật Bản.", en: "Develop and maintain a messaging app for a client in Japan." },
      points: [
        {
          label: { vi: "Gọi thoại VoIP", en: "VoIP calls" },
          text: { vi: "Tích hợp và bảo trì Linphone SDK (VoIP/SIP) trong ứng dụng React Native, chạy trên cả iOS và Android.", en: "Integrate and maintain the Linphone SDK (VoIP/SIP) in a React Native app on both iOS and Android." },
        },
        {
          label: { vi: "Cuộc gọi nền", en: "Background calls" },
          text: { vi: "Cấu hình build native, background mode và quyền hệ thống cho luồng cuộc gọi nền.", en: "Set up native builds, background modes and system permissions for the background call flow." },
        },
        {
          label: { vi: "Xử lý lỗi native", en: "Native debugging" },
          text: { vi: "Sửa lỗi build, lần theo luồng logic trong mã Swift và Kotlin có sẵn để khoanh vùng và sửa lỗi.", en: "Fix build errors and trace the logic in existing Swift and Kotlin code to isolate and fix bugs." },
        },
        {
          label: { vi: "Tự học React Native", en: "Learning React Native" },
          text: { vi: "Nhận mảng React Native khi chưa có nền tảng, tự học và tham gia dự án thật sau một tuần.", en: "Took on React Native with no prior background and joined the live project after one week of self-study." },
        },
      ],
    },
    {
      role: "Mobile Developer",
      company: { vi: "Công ty TNHH MINU Việt Nam", en: "MINU Vietnam Co., Ltd." },
      start: "2025-02",
      summary: { vi: "Phát hành 3 ứng dụng lên App Store: Melofi - AI Song Generator, AI Greeting Card và AI Baby Generator.", en: "Released 3 apps on the App Store: Melofi - AI Song Generator, AI Greeting Card and AI Baby Generator." },
      points: [
        {
          label: { vi: "Gói trả phí", en: "Paid plans" },
          text: { vi: "Triển khai trọn luồng gói đăng ký và mua một lần qua RevenueCat và native IAP.", en: "Built the full subscription and one-time purchase flow with RevenueCat and native IAP." },
        },
        {
          label: { vi: "Quảng cáo", en: "Ads" },
          text: { vi: "Tích hợp Google AdMob với 3 định dạng Banner, Interstitial và Rewarded, kết hợp cùng các gói trả phí.", en: "Integrated Google AdMob with Banner, Interstitial and Rewarded formats, alongside the paid plans." },
        },
        {
          label: { vi: "Đăng nhập và dữ liệu", en: "Sign-in and data" },
          text: { vi: "Triển khai đăng nhập và dữ liệu thời gian thực trên nền tảng Firebase và Supabase.", en: "Built sign-in and realtime data on Firebase and Supabase." },
        },
        {
          label: { vi: "Kết nối API", en: "API integration" },
          text: { vi: "Xử lý lỗi khi gọi RESTful API và tự động gửi lại yêu cầu thất bại.", en: "Handled RESTful API errors and automatically retried failed requests." },
        },
        {
          label: { vi: "Thông báo và theo dõi lỗi", en: "Notifications and error tracking" },
          text: { vi: "Triển khai thông báo đẩy và theo dõi lỗi ở môi trường Production.", en: "Set up push notifications and error tracking in production." },
        },
        {
          label: { vi: "Đo lường", en: "Measurement" },
          text: { vi: "Tích hợp AppsFlyer và Facebook SDK để đo chiến dịch marketing và theo dõi hành vi người dùng.", en: "Integrated AppsFlyer and the Facebook SDK to measure marketing campaigns and track user behavior." },
        },
      ],
    },
    {
      role: "Mobile Developer",
      company: { vi: "Công ty Cổ phần Tập đoàn Công nghệ OMMANI", en: "OMMANI Technology Group JSC" },
      start: "2024-06",
      summary: { vi: "Phát triển và phát hành 3 sản phẩm quản lý doanh nghiệp lên App Store và Google Play: XWeb Quản lý, ISS 365 và Ommani CRM.", en: "Developed and released 3 business management products on the App Store and Google Play: XWeb Quản lý, ISS 365 and Ommani CRM." },
      points: [
        {
          label: { vi: "Tổ chức mã nguồn", en: "Code organization" },
          text: { vi: "Tổ chức mã nguồn 3 sản phẩm theo monorepo và Clean Architecture, chia thành nhiều package.", en: "Organized the 3 products in a multi-package monorepo with Clean Architecture." },
        },
        {
          label: { vi: "Tái cấu trúc package", en: "Package restructuring" },
          text: { vi: "Phát hiện tầng dùng chung phình to khi tách module, đưa UI và use case về đúng package sở hữu để core chỉ giữ phần thật sự dùng chung.", en: "Noticed the shared layer growing too large while splitting modules, then moved UI and use cases to the packages that own them so core holds only truly shared code." },
        },
        {
          label: { vi: "Môi trường triển khai", en: "Release environments" },
          text: { vi: "Triển khai sản phẩm qua 3 môi trường Dev, Staging và Production.", en: "Shipped the products through Dev, Staging and Production environments." },
        },
      ],
    },
  ],

  // Work projects. Personal projects live in index.html.
  // Add url: "https://..." to link the project name.
  projects: [
    {
      name: "Bữa ăn vui vẻ",
      start: "2025-11",
      description: { vi: "Ứng dụng quản lý chi tiêu nhóm và công thức nấu ăn cho hộ gia đình.", en: "A household app for shared expenses and recipes." },
      points: [
        {
          label: { vi: "Chi tiêu và công thức", en: "Expenses and recipes" },
          text: { vi: "Phát triển hai tính năng chính: quản lý chi tiêu theo nhóm và quản lý công thức nấu ăn.", en: "Built the two main features: group expense tracking and recipe management." },
        },
        {
          label: { vi: "Luồng nghiệp vụ", en: "Business flows" },
          text: { vi: "Phối hợp với Backend để hoàn thiện luồng nghiệp vụ của ứng dụng.", en: "Worked with the backend side to complete the app's business flows." },
        },
        {
          label: { vi: "Quảng cáo", en: "Ads" },
          text: { vi: "Tích hợp Google AdMob vào ứng dụng.", en: "Integrated Google AdMob into the app." },
        },
        {
          label: { vi: "Kiến trúc", en: "Architecture" },
          text: { vi: "Tổ chức mã nguồn theo monorepo và Clean Architecture, quản lý trạng thái bằng Riverpod, điều hướng bằng AutoRoute.", en: "Monorepo with Clean Architecture, Riverpod for state management and AutoRoute for navigation." },
        },
      ],
      tech: ["Flutter", "Riverpod", "AutoRoute", "Firebase", "Clean Architecture", "Monorepo"],
    },
    {
      name: { vi: "Melofi và AI Baby Generator", en: "Melofi and AI Baby Generator" },
      start: "2025-03",
      description: { vi: "Hai ứng dụng tạo nội dung bằng AI, đều đã phát hành trên App Store.", en: "Two AI content apps, both released on the App Store." },
      points: [
        {
          label: { vi: "Tạo nội dung bằng AI", en: "AI content creation" },
          text: { vi: "Triển khai các luồng tạo nhạc, ảnh và video bằng AI, cùng hệ thống template cá nhân hóa.", en: "Built the AI music, image and video creation flows, along with a personalized template system." },
        },
        {
          label: { vi: "Trình phát nhạc", en: "Music player" },
          text: { vi: "Xây dựng trình phát nhạc trong ứng dụng.", en: "Built the in-app music player." },
        },
        {
          label: { vi: "Tài khoản ẩn danh", en: "Anonymous accounts" },
          text: { vi: "Quản lý tài khoản ẩn danh gắn với từng thiết bị.", en: "Managed anonymous accounts tied to each device." },
        },
        {
          label: { vi: "Thanh toán gói", en: "Plan payments" },
          text: { vi: "Xây dựng luồng mua gói trong ứng dụng bằng In-App Purchase.", en: "Built the in-app plan purchase flow with In-App Purchase." },
        },
        {
          label: { vi: "Kiến trúc", en: "Architecture" },
          text: { vi: "Áp dụng MVVM, quản lý trạng thái bằng Provider, điều hướng bằng AutoRoute.", en: "MVVM, with Provider for state management and AutoRoute for navigation." },
        },
      ],
      tech: ["Flutter", "Provider", "AutoRoute", "Supabase", "Firebase", "MVVM"],
    },
    {
      name: "ISS 365",
      start: "2024-11",
      description: { vi: "Chấm công và duyệt nghỉ phép cho doanh nghiệp.", en: "Attendance and leave approval for businesses." },
      points: [
        {
          label: { vi: "Chấm công", en: "Attendance" },
          text: { vi: "Phát triển module chấm công theo định vị GPS, kiểm soát bản ghi chấm công theo IP Wi-Fi.", en: "Built the GPS attendance module, with records checked against the Wi-Fi IP." },
        },
        {
          label: { vi: "Nghỉ phép và ngày công", en: "Leave and workdays" },
          text: { vi: "Triển khai luồng duyệt nghỉ và thống kê ngày công.", en: "Built the leave approval flow and workday statistics." },
        },
        {
          label: { vi: "Tái sử dụng module duyệt", en: "Reusing the approval module" },
          text: { vi: "Chuyển module duyệt từ Ommani CRM sang codebase ISS 365, giữ đủ luồng nghiệp vụ để dùng cho duyệt nghỉ phép và duyệt chấm công.", en: "Moved the approval module from Ommani CRM into the ISS 365 codebase with its business flow intact, for leave and attendance approval." },
        },
        {
          label: { vi: "Kiến trúc", en: "Architecture" },
          text: { vi: "Phát triển theo Clean Architecture trong monorepo, quản lý trạng thái bằng Riverpod, điều hướng bằng AutoRoute.", en: "Clean Architecture in a monorepo, with Riverpod for state management and AutoRoute for navigation." },
        },
      ],
      tech: ["Flutter", "Riverpod", "AWS", "Firebase", "Clean Architecture"],
    },
    {
      name: "Ommani CRM",
      start: "2024-08",
      description: { vi: "Ứng dụng quản lý quan hệ khách hàng.", en: "A customer relationship management app." },
      points: [
        {
          label: { vi: "Module nghiệp vụ", en: "Business modules" },
          text: { vi: "Phát triển 4 module: Tổng quan, Sản phẩm, Cơ hội và Kho dữ liệu.", en: "Built 4 modules: Overview, Products, Opportunities and Data Storage." },
        },
        {
          label: { vi: "Kiến trúc", en: "Architecture" },
          text: { vi: "Phát triển theo Clean Architecture trong monorepo, quản lý trạng thái bằng Riverpod, điều hướng bằng AutoRoute.", en: "Clean Architecture in a monorepo, with Riverpod for state management and AutoRoute for navigation." },
        },
      ],
      tech: ["Flutter", "Riverpod", "AWS", "Firebase", "Clean Architecture"],
    },
    {
      name: "XWeb Quản lý",
      start: "2024-06",
      description: { vi: "Quản lý tồn kho, đơn hàng, hóa đơn và doanh số trên di động.", en: "Inventory, orders, invoices and sales on mobile." },
      points: [
        {
          label: { vi: "Module quản lý", en: "Management modules" },
          text: { vi: "Phát triển các module Đăng nhập, Thống kê và Quản lý tồn kho.", en: "Built the Login, Statistics and Inventory modules." },
        },
        {
          label: { vi: "Hóa đơn mua và hoàn trả", en: "Purchase invoices and returns" },
          text: { vi: "Phối hợp với module tính tiền bên Web để xây dựng Hóa đơn mua và Hoàn trả hàng, xử lý ảnh hưởng của hàng hoàn trả tới tồn kho và báo cáo doanh thu.", en: "Built purchase invoices and returns alongside the web checkout module, handling how returns affect stock and revenue reports." },
        },
        {
          label: { vi: "Phối hợp liên team", en: "Cross-team work" },
          text: { vi: "Làm việc trực tiếp với team Backend và Web để chốt luồng nghiệp vụ.", en: "Worked directly with the backend and web teams to settle the business flows." },
        },
        {
          label: { vi: "Môi trường triển khai", en: "Release environments" },
          text: { vi: "Triển khai qua 3 môi trường Dev, Staging và Production.", en: "Shipped through Dev, Staging and Production environments." },
        },
      ],
      tech: ["Flutter", "Riverpod", "AWS", "Firebase", "MVC"],
    },
  ],

  education: [
    {
      degree: { vi: "Kỹ sư Công nghệ thông tin, tốt nghiệp loại Xuất sắc", en: "Engineer in Information Technology, graduated with an Excellent rating" },
      school: { vi: "Đại học Kinh tế - Kỹ thuật Công nghiệp", en: "University of Economics - Technology for Industries" },
      period: "2020-2024",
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

  // Ways to get in touch. Everything here is shown publicly.
  contact: [
    { label: "Email", text: "hoangnd.works@gmail.com", url: "mailto:hoangnd.works@gmail.com" },
    { label: "Zalo", text: { vi: "Nhắn tin qua Zalo", en: "Message on Zalo" }, url: "https://zalo.me/0977234092" },
    { label: "GitHub", text: "HoangDevFlutter", url: "https://github.com/HoangDevFlutter" },
  ],
};
