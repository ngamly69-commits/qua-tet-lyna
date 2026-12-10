# Hướng dẫn dùng skill Web quà Tết Shopee

Skill này giúp bạn có ngay một web quà Tết bán hàng tiếp thị liên kết Shopee: hơn 400 sản phẩm Tết bán chạy đã chọn lọc (đã bán từ 1.000, 4,8–5 sao), cẩm nang sắm Tết, món ăn và mâm cỗ Tết, nhạc nền. Mọi nút "Mua" dẫn sang Shopee bằng **link hoa hồng của bạn**.

## Cần chuẩn bị
1. **Claude** (ứng dụng Claude trên máy tính có Claude Code, hoặc Claude Code) và tiện ích **Claude in Chrome** để Claude thao tác trên Chrome của bạn.
2. Tài khoản **Shopee Affiliate** đã được duyệt: đăng ký tại affiliate.shopee.vn.
3. Tài khoản **Vercel** miễn phí: vercel.com (đăng nhập bằng Google hoặc GitHub).
4. Máy có **Python** và **Node.js** (nếu chưa có, Claude sẽ chỉ bạn cài).

## Cài skill
Kéo file `web-qua-tet-shopee.zip` vào Claude, hoặc giải nén vào thư mục skills của Claude Code (`~/.claude/skills/web-qua-tet-shopee/`).

## Dựng web (khoảng 20–30 phút)
Gõ cho Claude:

> Dựng web quà Tết cho tôi

Claude sẽ hỏi: tên web, emoji làm logo, số Zalo, link Facebook, Sub_id (một chữ không dấu để theo dõi đơn, ví dụ `quatetlan`), link nhạc YouTube nếu muốn đổi nhạc.

Khi Claude nhắc, bạn tự đăng nhập:
- **Shopee Affiliate** trên Chrome, để Claude tạo link hoa hồng cho hơn 400 sản phẩm.
- **Vercel**, để Claude đưa web lên mạng.

Xong, Claude gửi bạn link web dạng `https://ten-web-cua-ban.vercel.app`.

Nhớ vào Shopee Affiliate điền **Thiết lập thanh toán** để rút được hoa hồng.

## Về sau
- **Thêm sản phẩm:** "Thêm 20 món mứt Tết bán chạy vào web". Claude tự tìm trên Shopee theo chuẩn bán chạy, tạo link hoa hồng của bạn và cập nhật web.
- **Đổi thông tin:** "Đổi số Zalo trên web thành 09xx...", "Đổi nhạc nền sang link YouTube này".
- **Bớt sản phẩm:** "Bỏ món GC12 khỏi web".

Mọi việc bạn chỉ cần nói với Claude, không phải sửa code.
