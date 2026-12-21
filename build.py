#!/usr/bin/env python3
"""Junta src/*.html em index.html, a página que o GitHub Pages serve.

    python3 build.py              # gera index.html
    python3 build.py --avulso     # também gera "Comunicar e servir - ebook.html",
                                  # uma cópia única com as imagens embutidas,
                                  # para mandar por WhatsApp ou abrir sem internet
    python3 build.py --avulso CAMINHO.html
"""
import base64, glob, os, re, sys

here = os.path.dirname(os.path.abspath(__file__))
svg = open(os.path.join(here, 'marca', 'expressu-logo.svg'), encoding='utf-8').read()
vb = re.search(r'viewBox="([^"]+)"', svg).group(1)
path = re.search(r' d="([^"]+)"', svg).group(1)
html = ''.join(open(f, encoding='utf-8').read() for f in sorted(glob.glob(os.path.join(here, 'src', '*.html'))))
vb0 = '0 0 ' + ' '.join(vb.split()[2:])
html = html.replace('{{LOGO_VIEWBOX}}', vb).replace('{{LOGO_VB0}}', vb0).replace('{{LOGO_PATH}}', path)
open(os.path.join(here, 'index.html'), 'w', encoding='utf-8').write(html)
print('index.html', len(html), 'bytes')

if '--avulso' in sys.argv:
    i = sys.argv.index('--avulso')
    out = sys.argv[i + 1] if len(sys.argv) > i + 1 else os.path.join(here, 'Comunicar e servir - ebook.html')

    def inline(m):
        data = base64.b64encode(open(os.path.join(here, m.group(1)), 'rb').read()).decode()
        return 'src="data:image/webp;base64,' + data + '"'

    # na cópia avulsa os links de ícone e manifesto não teriam onde apontar
    alone = re.sub(r'<link rel="(?:manifest|icon|apple-touch-icon)"[^>]*>\n?', '', html)
    alone = re.sub(r'src="(img/[^"]+\.webp)"', inline, alone)
    open(out, 'w', encoding='utf-8').write(alone)
    print(os.path.basename(out), len(alone), 'bytes')
