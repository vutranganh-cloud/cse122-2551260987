# CSE122 - Phát triển ứng dụng web cơ bản

Kho bài tập thực hành môn **CSE122** gồm đầy đủ 30 bài (`ex01`–`ex30`) của sinh viên **Vũ Trang Anh** (MSSV: `2551260987`, Lớp: `67TTNT1`).

## Installation

```bash
git clone [https://github.com/vutranganh-cloud/cse122-2551260987.git](https://github.com/vutranganh-cloud/cse122-2551260987.git)
cd cse122-2551260987
```

## Usage

Mở trực tiếp tệp `exNN/index.html` trên trình duyệt hoặc chạy bằng `live-server`:

```bash
npx live-server ex15
# Thay ex15 bằng ex01 .. ex30 để xem bài bất kỳ
```

### Code Example

```html
<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="stylesheet" href="css/style.css">
</head>
<body>
  <script src="js/script.js" defer></script>
</body>
</html>
```

## Exercises & Screenshots

| Bài | Chủ đề | Công nghệ chính | Tệp chạy | Screenshot |
| --- | --- | --- | --- | --- |
| ex01 | Trang thơ Bốn mùa | HTML5, CSS3 | `ex01/index.html` | [screenshots/ex01.png] |
| ex02 | Hành trình Trung Hoa | HTML5, CSS3 | `ex02/index.html` | [screenshots/ex02.png] |
| ex03 | Di sản Vịnh Hạ Long | HTML5, CSS3 (Drop Cap, Float) | `ex03/index.html` | [screenshots/ex03.png] |
| ex04 | Thành phố Đà Nẵng | HTML5, CSS3 (Hover Scale) | `ex04/index.html` | [screenshots/ex04.png] |
| ex05 | Công ty Hoa tươi Nhân Ái | HTML5, CSS3 (List, Semantic) | `ex05/index.html` | [screenshots/ex05.png] |
| ex06 | Các món ngon Hà Nội | HTML5, CSS3 (Table) | `ex06/index.html` | [screenshots/ex06.png] |
| ex07 | Khuyến mãi Double Rich | HTML5, CSS3 (Layout, Typography) | `ex07/index.html` | [screenshots/ex07.png] |
| ex08 | Cổng thông tin Ai? Cái gì? Ở đâu? | HTML5, CSS3 (Anchor, Layout) | `ex08/index.html` | [screenshots/ex08.png] |
| ex09 | CV Online | HTML5, CSS3 (Grid / Flex) | `ex09/index.html` | [screenshots/ex09.png] |
| ex10 | Biểu mẫu liên hệ HTML5 | HTML5 Form, ARIA, CSS3 | `ex10/index.html` | [screenshots/ex10.png] |
| ex11 | Thư viện ảnh Việt Nam | HTML5, CSS3 Grid | `ex11/index.html` | [screenshots/ex11.png] |
| ex12 | In lịch tờ Ngày - Tháng - Năm | HTML5, CSS3, JavaScript | `ex12/index.html` | [screenshots/ex12.png] |
| ex13 | Đồng hồ số thời gian thực | HTML5, CSS3, JavaScript | `ex13/index.html` | [screenshots/ex13.png] |
| ex14 | 6 Kỳ quan thiên nhiên Việt Nam | HTML5, CSS3 Grid, DOM JS | `ex14/index.html` | [screenshots/ex14.png] |
| ex15 | Máy tính bỏ túi (Calculator) | HTML5, CSS3 Grid 4×5, JS (RPN) | `ex15/index.html` | [screenshots/ex15.png] |
| ex16 | Quản lý việc cần làm (To-do List) | HTML5, CSS3, JS, localStorage | `ex16/index.html` | [screenshots/ex16.png] |
| ex17 | Kiểm tra biểu mẫu (Form Validation) | HTML5, CSS3, JS Regex | `ex17/index.html` | [screenshots/ex17.png] |
| ex18 | Bông điên điển & Ẩm thực 2 cột | HTML5, CSS3 Grid, Multi-column | `ex18/index.html` | [screenshots/ex18.png] |
| ex19 | Mũi Né – Huyền bí và quyến rũ | HTML5, CSS3 Grid, Text Shadow | `ex19/index.html` | [screenshots/ex19.png] |
| ex20 | Phòng thí nghiệm hiệu ứng ảnh | HTML5, CSS3 Filter, SVG, JS | `ex20/index.html` | [screenshots/ex20.png] |
| ex21 | Cổng thông tin 4 vùng (Grid Areas) | HTML5, CSS3 Grid Areas | `ex21/index.html` | [screenshots/ex21.png] |
| ex22 | Chuyển đổi giao diện Sáng / Tối | HTML5, CSS Variables, JS | `ex22/index.html` | [screenshots/ex22.png] |
| ex23 | Thư viện ảnh hiệu ứng Hover Zoom | HTML5, CSS3 Grid, Transition | `ex23/index.html` | [screenshots/ex23.png] |
| ex24 | Bảng giá 3 gói (Pricing Table) | HTML5, CSS3 Grid & Flexbox | `ex24/index.html` | [screenshots/ex24.png] |
| ex25 | Trang du lịch với Navbar & Grid | HTML5, CSS3, Bootstrap 6 | `ex25/index.html` | [screenshots/ex25.png] |
| ex26 | Form đăng ký CLB Lập trình Web | HTML5, CSS3, Bootstrap 6, JS | `ex26/index.html` | [screenshots/ex26.png] |
| ex27 | Danh lam thắng cảnh (Card, Dialog, Accordion) | HTML5, CSS3, Bootstrap 6, JS | `ex27/index.html` | [screenshots/ex27.png] |
| ex28 | Trình chiếu ảnh Carousel & Tabs | HTML5, CSS3, Bootstrap 6 | `ex28/index.html` | [screenshots/ex28.png] |
| ex29 | Bảng dữ liệu sinh viên & Phân trang | HTML5, CSS3, Bootstrap 6, JS | `ex29/index.html` | [screenshots/ex29.png] |
| ex30 | Admin Dashboard (Sidebar, Stat, Progress) | HTML5, CSS3, Bootstrap 6 | `ex30/index.html` | [screenshots/ex30.png] |

## Folder Structure

```text
cse122-2551260987/
├── .gitignore
├── README.md
├── screenshots/
│   ├── ex01.png ... ex30.png
└── ex01/ ... ex30/
    ├── index.html
    ├── css/style.css
    ├── js/script.js          # Các bài có tương tác
    └── images/               # Các bài có dùng ảnh
```

## Technologies

- **HTML5:** Semantic tags, Form Validation, Dialog, Details/Summary, ARIA.
- **CSS3:** Custom Properties (`:root`), Flexbox, Grid, Grid Areas, Multi-column, Filter, Transform, Transition, Responsive `@media`, `prefers-color-scheme: dark`.
- **SVG Filter:** `feTurbulence`, `feDisplacementMap` (`ex20`).
- **JavaScript ES6+:** DOM API, ES Modules, Event Handling, Shunting-Yard (RPN), Regex Validation, `localStorage`.
- **Bootstrap 6.0.0-alpha.2:** Drawer Navbar, Grid 12 cột, Form Field, Card, Dialog, Accordion, Carousel, Nav Pills, Table, Badge, Pagination, Progress, List Group (`ex25`–`ex30`).

## Author / Contact

- **Sinh viên:** Vũ Trang Anh
- **MSSV:** `2551260987`
- **Lớp:** `67TTNT1`
- **GitHub:** https://github.com/vutranganh-cloud
- **Repository:** https://github.com/vutranganh-cloud/cse122-2551260987
