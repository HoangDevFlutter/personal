# personal

Trang cá nhân dạng CV của Nguyễn Đình Hoàng. HTML, CSS và JavaScript thuần, không cần cài đặt hay build.

## Sửa nội dung

- Giới thiệu, kỹ năng, dự án, kinh nghiệm, học vấn, giải thưởng, email: sửa trong `content.js`. Học vấn, giải thưởng và email để trống thì không hiện lên trang.
- Tên, câu chào, các ô minh họa, phần game, link GitHub: sửa trong `index.html`. Mỗi câu có bản `lang="vi"` và `lang="en"`.
- Màu và cỡ chữ: các biến ở đầu `styles.css`.

## Hình và font

- `assets/game/`: hình và video từ game Tro Tàn Hắc Thạch, chép từ repo `ashes-of-blackstone-page`. © HoangDevFlutter, giữ mọi quyền.
- `assets/fonts/`: Be Vietnam Pro, giấy phép SIL Open Font License 1.1.

## Xem trên máy

```bash
python3 -m http.server 8000
```

Rồi mở http://localhost:8000.

## Đưa lên GitHub Pages

Vào Settings > Pages, chọn Deploy from a branch, nhánh `main`, thư mục `/ (root)`.
