# -*- coding: utf-8 -*-
"""GTM を全ページに入れ、直接埋め込みの GA4・Clarity を外す（GTM 側で配信するため）。
使い方: python tools/gtm_install.py GTM-XXXXXXX
GTM のコンテナを公開してから実行すること。公開前に実行すると、その間 GA4 も Clarity も計測されない。
"""
import glob, os, re, sys

if len(sys.argv) != 2 or not re.fullmatch(r"GTM-[A-Z0-9]{6,10}", sys.argv[1]):
    sys.exit("使い方: python tools/gtm_install.py GTM-XXXXXXX")
GTM = sys.argv[1]
REPO = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
os.chdir(REPO)

HEAD = f'''  <!-- Google Tag Manager -->
  <script>(function(w,d,s,l,i){{w[l]=w[l]||[];w[l].push({{'gtm.start':
  new Date().getTime(),event:'gtm.js'}});var f=d.getElementsByTagName(s)[0],
  j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
  'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
  }})(window,document,'script','dataLayer','{GTM}');</script>
  <!-- End Google Tag Manager -->
'''
BODY = f'''  <!-- Google Tag Manager (noscript) -->
  <noscript><iframe src="https://www.googletagmanager.com/ns.html?id={GTM}"
  height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
  <!-- End Google Tag Manager (noscript) -->
'''
GA4_RE = re.compile(r'[ \t]*<!-- Google tag \(gtag\.js\) -->\s*<script async src="https://www\.googletagmanager\.com/gtag/js\?id=G-JS5925492F"></script>\s*<script>[\s\S]*?</script>\n')
CLARITY_RE = re.compile(r'[ \t]*<!-- Microsoft Clarity -->\s*<script type="text/javascript">\s*\(function\(c,l,a,r,i,t,y\)[\s\S]*?</script>\n')
NEXT = '<input type="hidden" name="_next" value="https://maruji.info/thanks.html">'

pages = sorted(glob.glob("*.html") + glob.glob("news_*/index.html"))
problems = []
for p in pages:
    if p.startswith("_debug"):
        continue
    s = open(p, encoding="utf-8").read()
    if "googletagmanager.com/gtm.js" in s:
        continue
    s, n_ga = GA4_RE.subn("", s, count=1)
    s, n_cl = CLARITY_RE.subn("", s, count=1)
    s = re.sub(r'(<meta charset="UTF-8">\n)', lambda m: m.group(1) + HEAD, s, count=1)
    s = re.sub(r'(<body[^>]*>\n)', lambda m: m.group(1) + BODY, s, count=1)
    if p == "contact.html" and "_next" not in s:
        s = s.replace('<input type="hidden" name="_subject"', NEXT + '\n            <input type="hidden" name="_subject"', 1)
    ok = (n_ga == 1 and n_cl == 1 and s.count("gtm.js?id=") == 1 and s.count("ns.html?id=") == 1
          and "G-JS5925492F" not in s and "vqbc1qlo48" not in s)
    if not ok:
        problems.append((p, n_ga, n_cl))
        continue
    open(p, "w", encoding="utf-8", newline="\n").write(s)

print(f"GTM {GTM} を設置: {len(pages) - len(problems)} ページ")
if problems:
    print("要確認（書き換えていない）:", problems)
    sys.exit(1)
