# Cập nhật logo mới cho Nail Pro & Spa

Logo mới (hình vuông, nền đá cẩm thạch xanh lá với biểu tượng hoa sen + cọ sơn móng mạ vàng và chữ "Nail Pro & Spa — Aiken SC") sẽ thay thế logo cũ ở mọi nơi.

## Các bước

1. **Lưu logo gốc** — đưa ảnh đã upload lên CDN (Lovable Assets) để dùng trong site.

2. **Tạo bản logo trong suốt cho header** — dùng AI image edit để tách phần biểu tượng + chữ khỏi nền xanh, xuất PNG nền trong suốt. Header hiện dùng `src/assets/logo-nailpro.png` trong `src/components/layout/Header.tsx` — sẽ trỏ sang bản mới. (Nền kem sáng của header cần logo trong suốt mới đẹp.)

3. **Cập nhật favicon** — resize logo xuống 64x64 (giữ tỉ lệ, padding vuông) ghi đè `public/favicon.png`; index.html đã trỏ đúng file này nên không cần sửa HTML.

4. **Cập nhật `public/logo.png`** — thay bằng logo mới (file này được dùng cho JSON-LD structured data, giúp Google hiển thị logo đúng trong kết quả tìm kiếm).

5. **Kiểm tra og-image** — nếu `public/og-image.jpg` vẫn chứa logo cũ, tạo lại ảnh chia sẻ mạng xã hội với logo mới.

6. **Xuất bản cho Google Business** — tạo `gbp-logo-720x720.jpg` mới trong `/mnt/documents/google-business/` để bạn upload lên hồ sơ Google Business.

## Kiểm chứng
- Build pass, mở preview xác nhận logo hiển thị đúng ở header (desktop + mobile) và favicon trên tab trình duyệt.
