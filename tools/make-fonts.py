#!/usr/bin/env python3
"""Tạo lại phông chữ Hán dùng chung (public/shared/fonts/*.woff2).

Chạy lại mỗi khi thêm trò chơi mới hoặc thêm chữ Hán mới:
    python3 tools/make-fonts.py
Script gom mọi chữ Hán trong games/ và public/, tải từ Google Fonts đúng các chữ đó
(Noto Serif SC và Noto Sans SC, nét thường và đậm), rồi lưu vào public/shared/fonts/.
Chữ nào chưa có trong phông thì trình duyệt tự dùng phông có sẵn trên máy.
"""
import glob, os, re, urllib.parse, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'public', 'shared', 'fonts')
UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36'

def is_cjk(c):
    o = ord(c)
    return 0x2E80 <= o <= 0x9FFF or 0xFF00 <= o <= 0xFFEF

chars = set('，。！？、：；“”‘’（）《》…—·～')
for f in glob.glob(os.path.join(ROOT, 'games', '**', '*'), recursive=True) + glob.glob(os.path.join(ROOT, 'public', '**', '*'), recursive=True):
    if re.search(r'\.(js|html|json|css)$', f):
        chars |= {c for c in open(f, encoding='utf-8', errors='ignore').read() if is_cjk(c)}
text = ''.join(sorted(chars))
print(len(text), 'chữ')
os.makedirs(OUT, exist_ok=True)
for fam, tag in [('Noto Serif SC', 'serif'), ('Noto Sans SC', 'sans')]:
    for w in (400, 700):
        url = 'https://fonts.googleapis.com/css2?family=%s:wght@%d&text=%s' % (fam.replace(' ', '+'), w, urllib.parse.quote(text))
        css = urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': UA})).read().decode()
        src = re.search(r'url\((https://[^)]+)\)', css).group(1)
        data = urllib.request.urlopen(urllib.request.Request(src, headers={'User-Agent': UA})).read()
        open(os.path.join(OUT, '%s-%d.woff2' % (tag, w)), 'wb').write(data)
        print(tag, w, len(data), 'byte')
