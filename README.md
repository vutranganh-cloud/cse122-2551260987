# CSE122 - Phát triển ứng dụng web cơ bản

Repository lưu trữ 18 bài tập thực hành học phần **Phát triển ứng dụng web cơ bản** (HTML5, CSS3, JavaScript ES6+).

## Installation

Không cần cài đặt thư viện bổ sung. Tải mã nguồn về máy:

```bash
git clone [https://github.com/vutranganh-cloud/cse122-2551260987.git](https://github.com/vutranganh-cloud/cse122-2551260987.git)
cd cse122-2551260987
```

## Usage

Mở trực tiếp `exNN/index.html` bằng trình duyệt web, tiện ích **Live Server** trong VS Code, hoặc chạy nhanh bằng `npx`:

```bash
npx live-server ex18
```

## Exercises (`ex01` – `ex18`)

| Bài | Chủ đề | Kỹ thuật chính | Mã nguồn |
|---|---|---|---|
| **ex01** | Trang thơ Bốn mùa | Semantic HTML5, CSS Variables, Flexbox, Responsive | [index.html](ex01/index.html) |
| **ex02** | Hành trình Trung Hoa | Linear Gradient, Text Shadow, Float, Responsive | [index.html](ex02/index.html) |
| **ex03** | Di sản Vịnh Hạ Long | Sapo, Drop Cap (`::first-letter`), Float, Responsive | [index.html](ex03/index.html) |
| **ex04** | Thành phố Đà Nẵng | Banner `object-fit`, `transform: scale()`, Drop Cap | [index.html](ex04/index.html) |
| **ex05** | Hoa tươi Nhân Ái | CSS Grid 2 cột, `list-style` (`square`/`circle`) | [index.html](ex05/index.html) |
| **ex06** | Các món ngon Hà Nội | Semantic `<table>`, `scope="col"`, zebra rows, hover | [index.html](ex06/index.html) |
| **ex07** | Khuyến mãi Double Rich | Dải tiêu đề kép, Grid phân cách dọc, Float ảnh | [index.html](ex07/index.html) |
| **ex08** | Cổng tin "Ai? Cái gì? Ở đâu?" | Sidebar `<nav>`, neo nội bộ, `scroll-behavior: smooth` | [index.html](ex08/index.html) |
| **ex09** | CV Online | Initials Avatar (`border-radius: 50%`), Skill chips | [index.html](ex09/index.html) |
| **ex10** | Biểu mẫu liên hệ (Form) | HTML5 Form, ARIA (`aria-required`/`aria-describedby`) | [index.html](ex10/index.html) |
| **ex11** | Thư viện ảnh Việt Nam | Dark UI, `<figure>`/`<figcaption>`, Grid 3×2, hover | [index.html](ex11/index.html) |
| **ex12** | In lịch tờ Ngày – Tháng – Năm | `new Date()`, `Intl.DateTimeFormat('vi-VN')`, validate | [index.html](ex12/index.html) |
| **ex13** | Đồng hồ số thời gian thực | Ảnh LED GIF, `Math.floor`/`%`, `setInterval`, lời chào | [index.html](ex13/index.html) |
| **ex14** | 6 Kỳ quan thiên nhiên Việt Nam | Render DOM từ mảng JS, `loading="lazy"`, Dark Mode | [index.html](ex14/index.html) |
| **ex15** | Máy tính bỏ túi (Calculator) | Grid 4×5, thuật toán RPN an toàn (không `eval()`), phím tắt | [index.html](ex15/index.html) |
| **ex16** | Danh sách việc cần làm (To-do) | Quản lý mảng state, thêm/xoá/toggle, đếm tự động, `localStorage` | [index.html](ex16/index.html) |
| **ex17** | Kiểm tra biểu mẫu (Form Validation) | Regex email, so khớp mật khẩu, phản hồi trực quan xanh/đỏ | [index.html](ex17/index.html) |
| **ex18** | Bài viết "Bông điên điển" | Grid `2fr 1fr`, `p:first-of-type::first-letter`, `<aside>` `columns: 2` | [index.html](ex18/index.html) |

## Folder Structure

```text
cse122-2551260987/
├── ex01/ ... ex18/
│   ├── index.html
│   ├── css/style.css
│   ├── js/script.js    (ex12 – ex17)
│   └── images/         (bài có hình ảnh)
├── .gitignore
└── README.md
```

## Technologies

HTML5 · CSS3 (Variables, Flexbox, Grid, Multi-column, Transforms, Responsive `@media`, Dark Mode) · JavaScript (ES6+)

## Author / Contact

- **Họ và tên:** Vũ Trang Anh
- **Mã sinh viên:** 2551260987
- **Lớp:** 67TTNT1
- **GitHub:** https://github.com/vutranganh-cloud
