# -*- coding: utf-8 -*-
"""Dựng lại web từ 3 file dữ liệu:
  du-lieu/thong-tin.json      tên web, Zalo, Facebook, Sub_id, nhạc...
  du-lieu/san-pham.txt        danh sách sản phẩm (mỗi dòng 1 món)
  du-lieu/link-hoa-hong.json  link hoa hồng của chủ web (mã SP -> https://s.shopee.vn/...)
Chạy:  python cong-cu/dung-web.py      (đứng ở thư mục gốc của skill)
Món chưa có link hoa hồng sẽ dùng link Shopee gốc (KHÔNG có hoa hồng) và được liệt kê ra.
"""
import json, os, re, sys

sys.stdout.reconfigure(encoding='utf-8')
G = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W, DL = os.path.join(G, 'web'), os.path.join(G, 'du-lieu')
J = lambda x: json.dumps(x, ensure_ascii=False)
doc = lambda p: open(p, encoding='utf-8').read()
def ghi(p, s): open(p, 'w', encoding='utf-8', newline='\n').write(s)

# ---------- 1. Đọc dữ liệu ----------
TT = json.load(open(os.path.join(DL, 'thong-tin.json'), encoding='utf-8'))
for k in ('ten', 'subId'):
    if not str(TT.get(k, '')).strip() or 'ĐIỀN' in str(TT.get(k, '')):
        sys.exit(f'LỖI: chưa điền "{k}" trong du-lieu/thong-tin.json')

R, loi = [], []
for i, l in enumerate(open(os.path.join(DL, 'san-pham.txt'), encoding='utf-8'), 1):
    l = l.strip()
    if not l or l.startswith('#'): continue
    r = l.split('|')
    if len(r) != 7: loi.append(f'dòng {i}: cần 7 phần ngăn bởi |, đang có {len(r)}'); continue
    ma, si, img, gia, sao, ban, ten = r
    if not re.fullmatch(r'[A-Z]{2}\d{2,3}', ma): loi.append(f'dòng {i}: mã "{ma}" sai (2 chữ hoa + số, vd GC40)')
    if not re.fullmatch(r'\d+/\d+', si): loi.append(f'dòng {i}: "{si}" phải là shopid/itemid')
    if not gia.isdigit(): loi.append(f'dòng {i}: giá "{gia}" phải là số')
    R.append(r)
NH = [('gc','👑','Giỏ & Hộp Quà Cao Cấp','Giỏ, hộp quà từ 500K biếu sếp, đối tác, bố mẹ.'),('dl','🏮','Đèn Lồng Tết','Đèn lồng treo nhà, treo cây, treo cửa hàng.'),('dt','🎊','Dây Treo, Câu Đối, Decal','Liễn, câu đối, decal, quạt, dây pháo giả trang trí Tết.'),('hq','🎁','Bánh Kẹo & Hộp Quà','Bánh, kẹo, hộp quà bán chạy để biếu và mời khách.'),('hd','🥜','Hạt Dinh Dưỡng','Hạt và set hạt cho khay Tết hoặc làm quà.'),('mu','🍬','Mứt, Trái Cây Sấy & Đồ Khô','Mứt, ô mai, trái cây sấy, đồ khô bày khay Tết.'),('ty','🍵','Trà, Ấm Chén & Yến','Trà, yến, ấm chén mời khách và biếu Tết.'),('tt','🌸','Hoa, Đèn LED & Bình Gốm','Cành đào mai giả, đèn LED, bình gốm trang trí nhà.'),('kb','🍽️','Khay & Đĩa Mời Khách','Khay mứt, đĩa bánh mời khách ngày Tết.'),('gd','🍲','Gia Dụng Đón Tết','Đồ lau dọn, nồi, đồ bếp sắm mới đón Tết.'),('bd','🍽️','Bát Đĩa, Hũ & Khăn Bàn','Bát đĩa, hũ đựng, khăn bàn cho bữa cơm Tết.'),('th','🕯️','Bàn Thờ & Đồ Lễ','Nhang, nến, đồ thờ, mâm ngũ quả.'),('lx','🧧','Bao Lì Xì','Bao lì xì đẹp cho năm mới.'),('be','👘','Áo Dài Cả Nhà','Áo dài Tết cho bé, mẹ, bố và cả nhà.'),('vh','🧺','Vỏ Hộp, Túi & Giỏ','Vỏ hộp, túi, giỏ để tự gói quà Tết.')]
NHOM_MO_TA_CU = re.search(r'^const MO_TA_NHOM=(.*);$', doc(os.path.join(W, 'cau-hinh.js')), re.M)
if NHOM_MO_TA_CU:  # giữ đúng mô tả nhóm đang có trên web
    cu = json.loads(NHOM_MO_TA_CU.group(1)); NH = [(a, b, c, cu.get(a, d)) for a, b, c, d in NH]
NHOM_OK = {a.upper() for a, *_ in NH}
for r in R:
    if r[0][:2] not in NHOM_OK: loi.append(f'{r[0]}: 2 chữ đầu phải là một nhóm có sẵn: {" ".join(sorted(NHOM_OK))}')
ma_list = [r[0] for r in R]
trung = {m for m in ma_list if ma_list.count(m) > 1}
if trung: loi.append('trùng mã: ' + ' '.join(sorted(trung)))
if loi: sys.exit('LỖI san-pham.txt:\n  ' + '\n  '.join(loi))
M = set(ma_list)

AFF_P = os.path.join(DL, 'link-hoa-hong.json')
AFF = json.load(open(AFF_P, encoding='utf-8')) if os.path.exists(AFF_P) else {}
goc = lambda r: 'https://shopee.vn/product/' + r[1]
thieu = [r[0] for r in R if not str(AFF.get(r[0], '')).startswith('https://s.shopee.vn/')]

# ---------- 2. Sinh lại các khối sản phẩm trong cau-hinh.js ----------
f = lambda p: ' '.join(r[0] for r in R if r[0].startswith(p))
pr = lambda a, b, g='GC HQ HD TY': ' '.join(r[0] for r in R if r[0][:2] in g.split() and a <= int(r[3]) < b)
def co(*ds): return ' '.join(x for x in ' '.join(ds).split() if x in M)
DM = [('Trang Trí Tết & Lì Xì','DL09',co(*(f(x) for x in ('DL','DT','TT','LX')))),('Giỏ & Hộp Quà Biếu','GC01',co(f('GC'),'HD01 HD02 HD03 HD04 HD05 HQ13 HQ14 HQ19 HQ20')),('Bánh, Kẹo, Mứt, Hạt','HQ05',co(f('HQ'),f('MU'),f('HD'))),('Trà & Yến','TY02',f('TY')),('Gia Dụng Tết','GD01',f('GD')),('Bát Đĩa, Khay, Hộp Quà','BD01',co(f('BD'),f('KB'),f('VH'))),('Bàn Thờ & Đồ Lễ','TH13',f('TH')),('Áo Dài Tết Cả Nhà','BE15',f('BE'))]
P2 = [('Quà dưới 200K','HQ05',pr(0,200000)),('Quà 200–500K','HD04',pr(200000,500000)),('Quà 500K–1 triệu','GC22',pr(500000,1000000)),('Quà 1–1,5 triệu','GC25',pr(1000000,1500000)),('Quà trên 1,5 triệu','GC30',pr(1500000,10**12)),('Được 5 sao','TY13',' '.join(r[0] for r in R if r[4]=='5.0')),('Bán trên 10 nghìn','LX01',' '.join(r[0] for r in R if r[5].endswith('k+') and float(r[5][:-2].replace(',','.'))>=10))]
def bia(s, ma):  # ảnh bìa: món cũ nếu còn, không thì món đầu danh sách
    return s if s in ma.split() else (ma.split() or [''])[0]
DANH_MUC = [dict(ten=a, sp=bia(b, c), ma=c, nl=1, bia='anh/danh-muc/%d.jpg' % k) for k, (a, b, c) in enumerate(DM) if c] + [dict(ten=a, sp=bia(b, c), ma=c) for a, b, c in P2 if c]

CH = os.path.join(W, 'cau-hinh.js'); s = doc(CH)
SHOP = dict(ten=TT['ten'].strip(), bieuTuong=TT.get('bieuTuong') or '🧧', moTa=TT.get('moTa', ''), congTy=TT.get('congTy', ''),
            zalo=re.sub(r'\D', '', str(TT.get('zalo', ''))), facebook=str(TT.get('facebook', '')).strip())
def thay(pat, moi):
    global s
    s2, n = re.subn(pat, lambda m: moi, s, count=1, flags=re.M | re.S)
    if n != 1: sys.exit('LỖI: không tìm thấy khối ' + pat[:40] + ' trong web/cau-hinh.js')
    s = s2
thay(r'^const SHOP=.*?;$', 'const SHOP=' + J(SHOP) + ';')
thay(r'^// Link tiếp thị.*?$', f'// Link tiếp thị Shopee Affiliate (Sub_id {TT["subId"]}). Món chưa có link hoa hồng dùng link Shopee gốc.')
thay(r'^const LINK_SHOPEE=\{\n.*?^\};$', 'const LINK_SHOPEE={\n' + ''.join(f"  {r[0]}: '{AFF[r[0]] if r[0] not in thieu else goc(r)}', // {r[6]}\n" for r in R) + '};')
thay(r'^const ANH_SHOPEE=\{\n.*?^\};$', 'const ANH_SHOPEE={\n' + ''.join(f"  {r[0]}: 'https://down-vn.img.susercontent.com/file/{r[2]}@resize_w640_nl.webp',\n" for r in R) + '};')
thay(r'^const NHOM=.*?;$', 'const NHOM=' + J([dict(id=a, icon=b, ten=c) for a, b, c, _ in NH if f(a.upper())]) + ';')
thay(r'^const MO_TA_NHOM=.*?;$', 'const MO_TA_NHOM=' + J({a: d for a, _, _, d in NH}) + ';')
thay(r'^const SAN_PHAM=\[\n.*?^\];$', 'const SAN_PHAM=[\n' + ''.join('  ' + J(dict(ma=r[0], nhom=r[0][:2].lower(), ten=r[6], gia=int(r[3]), sao=r[4], ban=r[5], anh='')) + ',\n' for r in R) + '];')
thay(r'^const DANH_MUC=.*?;$', 'const DANH_MUC=' + J(DANH_MUC) + ';')

# ---------- 3. Kiểm tra: cẩm nang, mâm cỗ, gợi ý quà phải trỏ tới món còn trên web ----------
can = {}
for ten, txt in (('gợi ý quà/ô tìm (cau-hinh.js)', re.search(r'^const NAU_MON=.*$', s, re.M).group(0) + re.search(r'^const GAN_SAN_PHAM=.*$', s, re.M).group(0)),
                 ('cẩm nang (cong-thuc.js)', doc(os.path.join(W, 'cong-thuc.js'))), ('món Tết/mâm cỗ (mon-tet.js)', doc(os.path.join(W, 'mon-tet.js')))):
    for m in set(re.findall(r'\b(?:%s)\d{2,3}\b' % '|'.join(sorted(NHOM_OK)), txt)):
        if m not in M: can.setdefault(ten, []).append(m)
if can:
    sys.exit('LỖI: những mã sau đang dùng trong bài viết của web nhưng đã bị xoá khỏi san-pham.txt. '
             'Hãy giữ lại các mã này (có thể đổi sang sản phẩm khác cùng loại nhưng giữ mã):\n' +
             '\n'.join(f'  {k}: {" ".join(sorted(v))}' for k, v in can.items()))
ghi(CH, s)

# ---------- 4. Nhạc nền + link phụ ----------
vid = str(TT.get('nhacYoutube', '')).strip()
m = re.search(r'(?:v=|youtu\.be/|embed/|shorts/)([\w-]{11})', vid)
vid = m.group(1) if m else (vid if re.fullmatch(r'[\w-]{11}', vid) else '')
nh = os.path.join(W, 'nhac.js'); n = doc(nh)
n = re.sub(r"var VID='[^']*';", f"var VID='{vid}';", n, count=1); ghi(nh, n)
ix = os.path.join(W, 'index.html'); h = doc(ix)
lp = TT.get('linkPhu') or {}
the = (f'<a href="{lp["url"]}" target="_blank" rel="noopener">{lp.get("chu") or "Xem thêm"}</a>'
       if str(lp.get('url', '')).startswith('http') else '')
h, k = re.subn(r'<!--LINKPHU-->.*?<!--/LINKPHU-->', '<!--LINKPHU-->' + the + '<!--/LINKPHU-->', h, count=1, flags=re.S)
if k != 1: sys.exit('LỖI: không thấy chỗ đặt link phụ trong web/index.html')
ghi(ix, h)

# ---------- 5. Báo cáo ----------
print(f'XONG: web "{SHOP["ten"]}" có {len(R)} sản phẩm, {len(DANH_MUC)} danh mục.')
print(f'  Link hoa hồng: {len(R) - len(thieu)}/{len(R)} món.' + ('' if not thieu else f' CÒN THIẾU {len(thieu)} món (đang dùng link Shopee gốc, KHÔNG có hoa hồng).'))
print(f'  Nhạc nền: {"có (" + vid + ")" if vid else "tắt"}. Zalo: {SHOP["zalo"] or "trống"}. Facebook: {SHOP["facebook"] or "trống"}.')
lo = [k for k in AFF if k not in M]
if lo: print('  Ghi chú: link-hoa-hong.json có mã không còn trong san-pham.txt (bỏ qua):', ' '.join(lo[:20]))
if thieu:
    open(os.path.join(DL, 'can-tao-link.json'), 'w', encoding='utf-8').write(J([[x, goc(r)] for r in R for x in [r[0]] if x in thieu]))
    print('  Danh sách món cần tạo link: du-lieu/can-tao-link.json')
elif os.path.exists(os.path.join(DL, 'can-tao-link.json')):
    os.remove(os.path.join(DL, 'can-tao-link.json'))
