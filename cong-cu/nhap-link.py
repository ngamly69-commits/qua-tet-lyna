# -*- coding: utf-8 -*-
"""Gộp link hoa hồng vừa tạo vào du-lieu/link-hoa-hong.json, rồi kiểm tra từng link.
Chạy:  python cong-cu/nhap-link.py <file-json-ket-qua>     (file chứa {"GC11": "https://s.shopee.vn/...", ...})
       python cong-cu/nhap-link.py --kiem-tra               (chỉ kiểm tra toàn bộ link đang có)
Kiểm tra = mở link (không đi tiếp) xem Shopee chuyển về đúng sản phẩm (itemid) và có Sub_id của chủ web.
Link sai bị loại khỏi file để tạo lại.
"""
import json, os, sys, urllib.request, concurrent.futures as cf

sys.stdout.reconfigure(encoding='utf-8')
G = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DL = os.path.join(G, 'du-lieu'); P = os.path.join(DL, 'link-hoa-hong.json')
AFF = json.load(open(P, encoding='utf-8')) if os.path.exists(P) else {}
SP = {l.split('|')[0]: l.split('|')[1] for l in open(os.path.join(DL, 'san-pham.txt'), encoding='utf-8') if l.strip() and not l.startswith('#')}
SUB = json.load(open(os.path.join(DL, 'thong-tin.json'), encoding='utf-8'))['subId'].strip()

if len(sys.argv) > 1 and sys.argv[1] != '--kiem-tra':
    moi = json.load(open(sys.argv[1], encoding='utf-8'))
    moi = {k: v for k, v in moi.items() if k in SP and str(v).startswith('https://s.shopee.vn/')}
    AFF.update(moi); print(f'Nhận {len(moi)} link mới.')

class KoTheo(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *a, **k): return None
op = urllib.request.build_opener(KoTheo)
def kt(item):
    ma, url = item
    item_id = SP[ma].split('/')[1]
    for _ in range(3):
        try:
            op.open(urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'}), timeout=20); loc = ''
        except urllib.error.HTTPError as e: loc = e.headers.get('Location', '')
        except Exception: continue
        return ma, (item_id in loc and SUB.lower() in loc.lower())
    return ma, None

viec = [(k, v) for k, v in AFF.items() if k in SP]
with cf.ThreadPoolExecutor(8) as ex: kq = dict(ex.map(kt, viec))
sai = [k for k, v in kq.items() if v is False]; loi_mang = [k for k, v in kq.items() if v is None]
for k in sai: AFF.pop(k)
json.dump(dict(sorted(AFF.items())), open(P, 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
print(f'Kiểm tra {len(viec)} link: đúng {len(viec) - len(sai) - len(loi_mang)}, sai {len(sai)}, không mở được {len(loi_mang)}.')
if sai: print('  Đã loại link sai (tạo lại):', ' '.join(sai))
if loi_mang: print('  Không mở được (thử lại sau, vẫn giữ):', ' '.join(loi_mang))
print(f'Hiện có {sum(1 for k in AFF if k in SP)}/{len(SP)} món có link hoa hồng.')
