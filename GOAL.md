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
├── lp-device/
│   └── index.html             # LP 3: AURA LIFT — Máy Bấm Mi Nhiệt & Máy Rửa Mặt Sóng Âm
```

---

## PHASE 2: Nâng Cấp 3 Landing Page Theo 3 Phong Cách Độc Bản & Chuẩn Responsive

| Landing Page | Phong cách thiết kế | Bảng màu & Typography | Hiệu ứng & Module CRO sáng tạo |
|---|---|---|---|
| **LP 1: LUMIÈRE CELL** (`lp-skincare/`) | **Organic Botanical & Swiss Clinical Luxury** (Sáng tinh khiết) | Alabaster `#FBF9F4`, Mineral Stone `#F0EAE0`, Deep Forest `#192B24`, Champagne Gold `#C29B52`, Terracotta `#B84A39` · `Cormorant Garamond` + `Be Vietnam Pro` | Scroll Progress Thread, Organic Arch Hero + Parallax, Infinite Marquee, Before/After Skin Slider (kéo thả & cảm ứng), 3-Layer Epidermis Penetration Explorer SVG, SVG Progress Ring Clinical Timeline (7/14/28 ngày), Lọc review theo loại da |
| **LP 2: VELOURA PARIS** (`lp-makeup/`) | **Dark Haute-Couture Noir & Velvet Crimson Editorial** (Nền tối Paris) | Obsidian Velvet `#0D0A0B`, Espresso Noir `#191214`, Velvet Crimson `#B8253B`, Satin Champagne `#E2C199`, Silk Ivory `#F7F0EA` · `Playfair Display` + `Be Vietnam Pro` | Ambient Spotlight theo con trỏ, 3D Hover Tilt Lookbook, Satin Marquee, Virtual Shade & Lip Studio (chọn 3 Cushion + 4 Son đổi màu thỏi son SVG & ambient aura), 16H Wear-Test Timeline Scrub, Thanh tiến trình mở khóa quà tặng VIP |
| **LP 3: AURA LIFT** (`lp-device/`) | **Apple-Grade Minimalist Precision Beauty Tech** (Công nghệ tối giản) | Porcelain Titanium `#F3F4F6`, Pure White `#FFFFFF`, Deep Graphite `#111419`, Rose Gold `#C27A6A`, Soft Blush `#F7EAE6`, Tech Emerald `#157A54` · `Plus Jakarta Sans` + `Be Vietnam Pro` + `JetBrains Mono` | Sóng âm T-Sonic đồng tâm Hero, 4 điểm chạm giải phẫu sản phẩm (Hotspot Pins), Live Interactive Device Simulator (AuraCurl 65°C–85°C SVG + AuraClean sóng âm 1–5 cấp độ SVG), Asymmetric Bento Grid, Bảng so sánh đối chiếu & Tech Configurator |

### Cam kết kỹ thuật & Responsive
- Zero Horizontal Overflow (`overflow-x: clip` trên `html, body`), hiển thị sắc nét từ `320px–390px` (Mobile) đến `768px` (Tablet) và `1440px+` (Desktop).
- Header tinh gọn kèm Mobile Drawer Menu, Sticky Mobile CTA kính mờ.
- Chuyển động mượt 60fps (`IntersectionObserver` staggered reveal) và hỗ trợ `@media (prefers-reduced-motion: reduce)`.
- Không sử dụng bất kỳ tông màu tím/violet nào.
