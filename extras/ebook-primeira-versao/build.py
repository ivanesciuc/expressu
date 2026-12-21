#!/usr/bin/env python3
"""Junta src/*.html em index.html e gera uma cópia autônoma (imagens embutidas)."""
import base64, glob, os, re, sys
here = os.path.dirname(os.path.abspath(__file__))
svg = open(os.path.join(here, 'marca', 'expressu-logo.svg'), encoding='utf-8').read()
vb = re.search(r'viewBox="([^"]+)"', svg).group(1)
path = re.search(r' d="([^"]+)"', svg).group(1)
html = ''.join(open(f, encoding='utf-8').read() for f in sorted(glob.glob(os.path.join(here, 'src', '*.html'))))
vb0 = '0 0 ' + ' '.join(vb.split()[2:])
html = html.replace('{{LOGO_VIEWBOX}}', vb).replace('{{LOGO_VB0}}', vb0).replace('{{LOGO_PATH}}', path)
open(os.path.join(here, 'index.html'), 'w', encoding='utf-8').write(html)
def inline(m):
    p = os.path.join(here, m.group(1))
    data = base64.b64encode(open(p, 'rb').read()).decode()
    return 'src="data:image/webp;base64,' + data + '"'
alone = re.sub(r'src="(img/[^"]+\.webp)"', inline, html)
out = sys.argv[1] if len(sys.argv) > 1 else os.path.join(here, 'Comunicar e servir - ebook.html')
open(out, 'w', encoding='utf-8').write(alone)
print('index.html', len(html), 'bytes ·', os.path.basename(out), len(alone), 'bytes')
