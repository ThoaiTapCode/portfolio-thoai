# GOAL: Portfolio & Bộ 3 Landing Page Mỹ Phẩm Cao Cấp (Chuẩn JD YOLO LIFE BEAUTY)

## 1. Mục tiêu cốt lõi
Xây dựng một **Portfolio chuyên nghiệp** kèm **3 Landing Page bán hàng mỹ phẩm thực chiến (Live Case Studies)** sẵn sàng gửi cho **YOLO LIFE BEAUTY** (`liennghoai@gmail.com` / Zalo `0828747477`) và các khách hàng ngành làm đẹp khác.

## 2. Đối chiếu 100% yêu cầu JD YOLO LIFE BEAUTY
| Yêu cầu trong JD | Giải pháp triển khai |
|---|---|
| Thẩm mỹ hiện đại, sang trọng, chuẩn mỹ phẩm cao cấp | Hệ thống màu Luxury Ivory / Champagne Gold / Velvet Rosewood / Rose Gold (không màu tím, typography Editorial Serif + Sans-serif chuẩn Việt hóa Cormorant Garamond / Playfair Display & Be Vietnam Pro) |
| Tư duy Marketing & CRO (không chỉ làm đẹp) | Cấu trúc phễu chuyển đổi 8 tầng: Hero + USP → Nỗi đau khách hàng → Giải pháp & Thành phần vàng → Chứng minh lâm sàng / Before-After tương tác → Review thực tế → Ưu đãi Combo + Countdown → Cam kết & Bảo hành → Form đặt hàng + Sticky Mobile CTA |
| Đúng 3 nhóm sản phẩm triển khai | 1) `lp-skincare/` (Serum chuyên sâu) · 2) `lp-makeup/` (Cushion & Son lì) · 3) `lp-device/` (Máy bấm mi nhiệt & Máy rửa mặt) |
| Thời gian hoàn thành 3–4 ngày | Hiển thị Timeline quy trình 4 ngày rõ ràng trên Portfolio |
| Ngân sách tham khảo 1–3 triệu VNĐ/LP | Tích hợp sẵn Bảng giá 3 gói minh bạch (1.200.000đ · 2.000.000đ · 2.900.000đ) |
| Hồ sơ ứng tuyển nhanh (Mục 7) | Có sẵn khung xem trước dự án (Desktop/Mobile), thông tin kinh nghiệm ngành làm đẹp và nút Copy mẫu tin ứng tuyển chuẩn chỉnh |

## 3. Cấu trúc thư mục
```text
c:\xampp\htdocs\Thoai\
├── index.html                 # Portfolio chính (CRO Showcase + Bảng giá + Timeline + Ứng tuyển)
├── assets/
│   ├── css/
│   │   └── portfolio.css      # Styling Luxury Editorial cho Portfolio
│   ├── js/
│   │   ├── config.js          # Cấu hình Tên, SĐT, Zalo, Email (chỉnh 1 nơi dùng toàn site)
│   │   └── portfolio.js       # Tương tác preview, filter, copy mẫu ứng tuyển
│   └── images/                # Bộ ảnh studio mỹ phẩm cao cấp do AI tạo
├── lp-skincare/
│   └── index.html             # LP 1: LUMIÈRE CELL — Serum Tế Bào Gốc & Dưỡng Trắng
├── lp-makeup/
│   └── index.html             # LP 2: VELOURA PARIS — Cushion Tinh Chất & Son Lì Nhung
└── lp-device/
    └── index.html             # LP 3: AURA LIFT — Máy Bấm Mi Nhiệt & Máy Rửa Mặt Sóng Âm
```
