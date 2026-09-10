# Thiết kế lại website theo logo Nail Pro & Spa

## Mục tiêu
Đồng bộ toàn bộ website với logo mới: xanh emerald, vàng kim và nền ivory; tạo cảm giác sang trọng, sạch sẽ, đáng tin cậy nhưng vẫn dễ đọc và dễ đặt lịch.

## Giao diện sẽ thay đổi
- Dùng bảng màu cố định: emerald `#064E3B`, jade `#0D7A5F`, gold `#C9A84C`, ivory `#F5F0E0`.
- Dùng Libre Baskerville cho tiêu đề và IBM Plex Sans cho nội dung.
- Làm lại thanh điều hướng với logo nổi bật, trạng thái trang rõ ràng và nút Book Now tương phản cao.
- Làm mới trang chủ theo bố cục ảnh chính + lưới dịch vụ: ảnh tiệm/nail là điểm nhấn, nút đặt lịch nhìn thấy ngay, thông tin địa phương rõ ràng.
- Đồng bộ thẻ dịch vụ, thư viện ảnh, đánh giá, phần giới thiệu và lời mời đặt lịch bằng đường nét vàng tinh tế, góc bo tối đa 8px.
- Đồng bộ footer, thanh đặt lịch trên điện thoại, nút mạng xã hội và các trang Services, Gallery, About, Links, Book.
- Giữ nguyên nội dung, giá dịch vụ, SEO, liên kết, số điện thoại và hệ thống booking hiện tại.

## Chuyển động và khả năng sử dụng
- Hiệu ứng xuất hiện nhẹ, ảnh phóng rất nhẹ khi rê chuột và gạch chân vàng cho liên kết.
- Hỗ trợ người dùng giảm chuyển động.
- Kiểm tra điện thoại và máy tính để chữ, nút và ảnh không chồng lấn.

## Chi tiết kỹ thuật
- Cập nhật màu và kiểu chữ qua hệ thống token dùng chung, không rải màu trực tiếp trong từng trang.
- Dùng lại các nút và thành phần giao diện sẵn có.
- Tối ưu ảnh đầu trang và giữ lazy-loading cho ảnh bên dưới.
- Kiểm tra build, lỗi trình duyệt, liên kết điều hướng và luồng Book Now sau khi hoàn tất.
