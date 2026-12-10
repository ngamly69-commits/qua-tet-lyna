---
name: web-qua-tet-shopee
description: Dựng web tiếp thị liên kết Shopee bán quà Tết (403 sản phẩm Tết bán chạy chọn lọc, 15 nhóm hàng, cẩm nang sắm Tết, 51 món ăn Tết, mâm cỗ, nhạc nền) dưới tên và tài khoản Shopee Affiliate của người dùng, đưa lên Vercel; sau đó thêm/bớt sản phẩm Tết bán chạy từ Shopee. Dùng khi người dùng nói "dựng web quà Tết", "làm web Tết Shopee cho tôi", "đổi link hoa hồng web Tết", "thêm sản phẩm vào web Tết", "cập nhật web quà Tết".
---

# Web quà Tết Shopee

Gói này chứa sẵn một web quà Tết hoàn chỉnh. Việc của Claude là đổi nó thành web **của người dùng**: tên, thông tin liên hệ, và quan trọng nhất là **link hoa hồng Shopee Affiliate của chính họ**, rồi đưa lên mạng.

## Cấu trúc gói

```
web/            web tĩnh (index.html, cau-hinh.js, cong-thuc.js, mon-tet.js, nhac.js, anh/...). KHÔNG sửa tay cau-hinh.js
du-lieu/
  thong-tin.json      tên web, biểu tượng, mô tả, Zalo, Facebook, Sub_id, nhạc YouTube, link phụ
  san-pham.txt        mỗi dòng 1 món: MA|shopid/itemid|mã-ảnh|giá|sao|đã-bán|tên
  link-hoa-hong.json  {"GC11": "https://s.shopee.vn/..."}  ban đầu RỖNG
cong-cu/
  dung-web.py          sinh lại web từ du-lieu/ (chạy sau MỌI thay đổi)
  tao-link-hoa-hong.js chạy trong Chrome ở trang Custom Link của Shopee Affiliate
  nhap-link.py         gộp link vừa tạo + kiểm tra từng link
  tim-san-pham.js      chạy trong Chrome ở trang tìm kiếm Shopee, gom sản phẩm
  loc-san-pham.py      lọc theo chuẩn bán chạy rồi thêm vào san-pham.txt
```

Ban đầu mọi nút "Mua" trỏ về link Shopee **gốc** (không có hoa hồng cho ai). Web chỉ có hoa hồng sau khi làm Bước 3.

## Yêu cầu

- Python 3 và Node.js trên máy (`python --version`, `node --version`). Thiếu thì hướng dẫn người dùng cài từ python.org / nodejs.org.
- Claude điều khiển được Chrome của người dùng (Claude in Chrome) để tạo link hoa hồng và tìm sản phẩm.
- Người dùng có tài khoản **Shopee Affiliate đã được duyệt** (affiliate.shopee.vn) và tài khoản **Vercel** (vercel.com, miễn phí).
- Trên Windows, chạy Python bằng `python` và để tiếng Việt in đúng, các script đã tự đặt UTF-8.

## Quy tắc an toàn

- Không bao giờ gõ mật khẩu, mã OTP, số tài khoản ngân hàng thay người dùng. Đến bước đăng nhập (Shopee Affiliate, Vercel), dừng lại nhờ người dùng tự đăng nhập rồi báo lại.
- Không gọi API của Shopee trực tiếp (Shopee chặn ngay, báo "traffic error"). Chỉ đọc trang như người xem bằng các script trong `cong-cu/`.
- Mỗi trang affiliate chỉ tạo link bằng tài khoản người dùng đang đăng nhập. Không dùng link hoa hồng của ai khác.

## Quy trình dựng web lần đầu

### Bước 1. Chép gói ra thư mục làm việc
Không làm việc trong thư mục cài skill. Chép `web/`, `du-lieu/`, `cong-cu/` sang một thư mục mới của người dùng, ví dụ `Documents/web-qua-tet-<ten-ngan>/`. Mọi lệnh dưới đây chạy ở thư mục đó.

### Bước 2. Hỏi thông tin và điền `du-lieu/thong-tin.json`
Hỏi gọn trong một lần:
- `ten`: tên web (hiện trên đầu trang và tab trình duyệt). Bắt buộc.
- `bieuTuong`: 1 emoji làm logo (mặc định 🧧).
- `moTa`, `congTy`: 1 câu giới thiệu; dòng chân trang. Có sẵn câu mặc định, giữ nếu họ không muốn đổi.
- `zalo`: số điện thoại Zalo (để trống thì ẩn nút Zalo). `facebook`: link trang Facebook (trống thì ẩn).
- `subId`: Sub_id để theo dõi đơn trong Shopee Affiliate, chỉ chữ thường và số, không dấu, không khoảng trắng (ví dụ `quatetlan`). Bắt buộc.
- `nhacYoutube`: link YouTube làm nhạc nền (trống thì tắt nhạc). Có sẵn 1 bài nhạc Tết.
- `linkPhu`: một link thêm trên đầu trang `{"chu": "🪷 Chữ hiện ra", "url": "https://..."}`, để trống thì ẩn.

Rồi chạy `python cong-cu/dung-web.py`. Nó báo số món chưa có link hoa hồng và ghi `du-lieu/can-tao-link.json`.

### Bước 3. Tạo link hoa hồng của người dùng (quan trọng nhất)
1. Nhờ người dùng đăng nhập https://affiliate.shopee.vn trong Chrome. Mở trang **Custom Link / Link tuỳ chỉnh**: https://affiliate.shopee.vn/offer/custom_link
2. Chạy nội dung `cong-cu/tao-link-hoa-hong.js` trong trang (công cụ chạy JavaScript của Chrome).
3. Chạy `TLHH.nap(<nội dung can-tao-link.json>, '<subId>')`. Danh sách dài thì nạp làm nhiều phần (mỗi lần ~100 món) cũng được, kết quả cộng dồn.
4. Chạy `await TLHH.chay(20)` nhiều lần (mỗi lần 100 link, khoảng 1–2 phút) tới khi `con: 0`. Nếu trả `loi`, đọc lỗi, chụp màn hình xem trang, đóng hộp thoại đang mở rồi chạy tiếp.
5. Chạy `TLHH.xuat()` rồi đọc khung `<pre id="tlhh">` bằng công cụ đọc chữ của trang (không lấy qua giá trị trả về của JavaScript vì sẽ bị cắt). Ghi nội dung vào một file JSON tạm, ví dụ `link-moi.json`.
6. `python cong-cu/nhap-link.py link-moi.json` gộp và kiểm tra: mỗi link phải chuyển về đúng sản phẩm và chứa Sub_id. Link sai bị loại, chạy lại bước 3–6 cho các món đó.
7. `python cong-cu/dung-web.py` lần nữa. Phải thấy `Link hoa hồng: N/N món`.

403 món mất khoảng 10–15 phút. Nếu Shopee giới hạn số link một lúc, nghỉ vài phút rồi chạy tiếp (kết quả đã lưu trong localStorage của trang).

### Bước 4. Xem thử trên máy
`node web/xem-thu.js 5180` rồi mở http://localhost:5180. Kiểm tra: tên web đúng, 8 ô danh mục có ảnh, bấm "Mua" ở vài sản phẩm ra đúng trang Shopee, nút 🎵 góc trái dưới.

### Bước 5. Đưa lên Vercel
1. Trong thư mục `web/`: `npx vercel login` (người dùng tự đăng nhập), rồi `npx vercel deploy --prod --yes`.
2. Lần đầu Vercel hỏi tên dự án: đặt theo tên web, không dấu, có gạch ngang (ví dụ `qua-tet-lan`). Địa chỉ web sẽ là `https://<ten-du-an>.vercel.app`. Tên đã có người dùng thì Vercel tự thêm đuôi; báo người dùng địa chỉ thật mà lệnh in ra.
3. Trước mỗi lần đưa lên sau này, mở `web/.vercel/project.json` xem đúng dự án của người dùng.
4. Mở địa chỉ web thật, kiểm tra như Bước 4.

Báo người dùng: link web, số món có link hoa hồng, và nhắc họ vào Shopee Affiliate điền **Thiết lập thanh toán** nếu chưa có, để rút được hoa hồng.

## Thêm sản phẩm mới (về sau)

Chuẩn mặc định: **đã bán ≥ 1.000, đánh giá 4,8–5 sao**, ưu tiên shop bán nhiều, hàng hợp mùa Tết; bỏ hàng sỉ bao bì rẻ, hàng mùa khác, món trùng.
1. Với từng từ khoá (ví dụ "mứt tết", "hạt điều rang", "bao lì xì 2027"), mở `https://shopee.vn/search?keyword=<từ khoá>&sortBy=sales` trong Chrome (người dùng đã đăng nhập Shopee). Đợi trang tải, chạy `cong-cu/tim-san-pham.js`. Lặp cho các từ khoá.
2. Chạy `TK_XUAT()` rồi đọc khung `<pre id="tk">`, lưu thành `tk.json`.
3. `python cong-cu/loc-san-pham.py loc tk.json` → danh sách ứng viên đánh số. Chọn món hợp, rồi `python cong-cu/loc-san-pham.py them <NHOM> 1,4,7` (NHOM là 2 chữ đầu mã: GC giỏ quà cao cấp, DL đèn lồng, DT dây treo/câu đối, HQ bánh kẹo, HD hạt, MU mứt, TY trà/yến, TT hoa/đèn LED, KB khay mời khách, GD gia dụng, BD bát đĩa, TH bàn thờ, LX lì xì, BE áo dài, VH vỏ hộp/túi).
4. Rút gọn tên dài trong `san-pham.txt` cho dễ đọc (cột cuối).
5. `python cong-cu/dung-web.py` → làm Bước 3 cho các món mới → `dung-web.py` → Bước 5 (`npx vercel deploy --prod --yes` trong `web/`).

## Sửa, bớt sản phẩm
- Sửa giá/tên/lượt bán: sửa dòng trong `san-pham.txt`, chạy `dung-web.py`, đưa lên lại.
- Bớt món: xoá dòng. Nếu `dung-web.py` báo mã đang dùng trong cẩm nang/mâm cỗ thì không xoá được; thay bằng sản phẩm khác cùng loại nhưng **giữ nguyên mã**, rồi tạo lại link hoa hồng cho mã đó (xoá mã đó khỏi `link-hoa-hong.json` trước).
- Món hết hàng trên Shopee: thay như trên.

## Lỗi thường gặp
| Hiện tượng | Cách xử lý |
|---|---|
| `TLHH.chay` báo không thấy ô dán link | Chưa ở trang Custom Link, hoặc giao diện đang là trang khác. Mở lại đúng link, chạy lại script. |
| Shopee báo "traffic error" / bắt xác minh | Dừng, nhờ người dùng tự xác minh trên trang. Không tự giải mã xác minh. Nghỉ vài phút. |
| Ảnh sản phẩm không hiện | Mã ảnh sai/hết hạn: tìm lại sản phẩm, cập nhật cột mã ảnh. |
| Nhạc không tự phát | Trình duyệt chặn tự phát có tiếng; nhạc bật ở lần chạm đầu tiên. Đây là bình thường. |
| `dung-web.py` báo lỗi dòng | Mỗi dòng phải đúng 7 phần ngăn bởi `|`, mã 2 chữ hoa + số, giá là số. |
