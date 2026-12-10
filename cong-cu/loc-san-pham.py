# -*- coding: utf-8 -*-
"""Lọc sản phẩm gom được từ Shopee (tim-san-pham.js) theo chuẩn, và thêm món đã chọn vào san-pham.txt.
Bước 1 - lọc:   python cong-cu/loc-san-pham.py loc <file-tk.json> [--ban 1000] [--sao 4.8]
                -> in danh sách ứng viên (đánh số), ghi du-lieu/ung-vien.json. Bỏ món đã có trên web.
Bước 2 - thêm:  python cong-cu/loc-san-pham.py them <NHOM> <so,so,...>
                vd: them MU 1,4,7   -> thêm ứng viên số 1,4,7 vào nhóm MU (Mứt...), tự đặt mã MU29, MU30...
                Tên có thể sửa tay trong san-pham.txt sau đó (cột cuối).
Sau khi thêm: tạo link hoa hồng cho món mới rồi chạy dung-web.py.
"""
import json, os, re, sys

sys.stdout.reconfigure(encoding='utf-8')
G = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DL = os.path.join(G, 'du-lieu'); SPP = os.path.join(DL, 'san-pham.txt'); UV = os.path.join(DL, 'ung-vien.json')
dong = [l.rstrip('\n') for l in open(SPP, encoding='utf-8')]
co = {l.split('|')[1] for l in dong if l.strip() and not l.startswith('#')}

def so_ban(s):  # "1,2k+ sold", "Đã bán 3k+", "795" -> số
    m = re.search(r'([\d.,]+)\s*(k|tr|m)?\+?', s.lower().replace('đã bán', ''))
    if not m: return 0, ''
    x = float(m.group(1).replace('.', '').replace(',', '.')) if m.group(2) else float(m.group(1).replace('.', '').replace(',', ''))
    mult = {'k': 1e3, 'tr': 1e6, 'm': 1e6}.get(m.group(2), 1)
    v = int(x * mult); chu = (m.group(1).replace(',', '.') + 'k+') if m.group(2) == 'k' else (str(v) if v < 1000 else f'{v // 1000}k+')
    return v, chu

cmd = sys.argv[1] if len(sys.argv) > 1 else ''
if cmd == 'loc':
    tk = json.load(open(sys.argv[2], encoding='utf-8'))
    ban = int(sys.argv[sys.argv.index('--ban') + 1]) if '--ban' in sys.argv else 1000
    sao = float(sys.argv[sys.argv.index('--sao') + 1]) if '--sao' in sys.argv else 4.8
    L = []
    for si, v in tk.items():
        b, chu = so_ban(v.get('s', ''))
        try: r = float(v.get('r') or 0)
        except ValueError: r = 0
        if si in co or b < ban or r < sao or not v.get('img') or not v.get('p'): continue
        L.append(dict(si=si, ten=v['t'][:90].replace('|', '/'), gia=int(v['p']), sao=f'{r:.1f}', ban=chu, n=b, img=v['img'], kw=v.get('kw', '')))
    L.sort(key=lambda x: -x['n'])
    json.dump(L, open(UV, 'w', encoding='utf-8'), ensure_ascii=False)
    print(f'{len(L)} ứng viên đạt chuẩn (đã bán ≥{ban}, ≥{sao} sao, chưa có trên web):')
    for i, x in enumerate(L, 1): print(f'{i:3}. [{x["kw"]}] {x["ten"]} | {x["gia"]:,}đ | {x["sao"]}★ | bán {x["ban"]}')
elif cmd == 'them':
    nhom, chon = sys.argv[2].upper(), [int(x) for x in sys.argv[3].split(',')]
    L = json.load(open(UV, encoding='utf-8'))
    so = [int(l.split('|')[0][2:]) for l in dong if l.startswith(nhom)]
    k = max(so or [0]); moi = []
    for i in chon:
        x = L[i - 1]
        if x['si'] in co: continue
        k += 1; moi.append(f'{nhom}{k:02d}|{x["si"]}|{x["img"]}|{x["gia"]}|{x["sao"]}|{x["ban"]}|{x["ten"]}'); co.add(x['si'])
    raw = open(SPP, encoding='utf-8').read()
    if moi: open(SPP, 'a', encoding='utf-8').write(('' if not raw or raw.endswith('\n') else '\n') + '\n'.join(moi) + '\n')
    print(f'Đã thêm {len(moi)} món vào nhóm {nhom}:'); print('\n'.join(moi))
else:
    print(__doc__)
