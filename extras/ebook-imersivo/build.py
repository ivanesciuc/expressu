#!/usr/bin/env python3
"""Junta src/* (html e js, em ordem) em index.html, com a marca da Express U."""
import glob, os, re
here = os.path.dirname(os.path.abspath(__file__))
svg = open(os.path.join(here, '..', 'ebook', 'marca', 'expressu-logo.svg'), encoding='utf-8').read()
vb = re.search(r'viewBox="([^"]+)"', svg).group(1)
path = re.search(r' d="([^"]+)"', svg).group(1)
files = sorted(glob.glob(os.path.join(here, 'src', '*.html')) + glob.glob(os.path.join(here, 'src', '*.js')))
html = ''.join(open(f, encoding='utf-8').read() for f in files)
vb0 = '0 0 ' + ' '.join(vb.split()[2:])
html = html.replace('{{LOGO_VIEWBOX}}', vb).replace('{{LOGO_VB0}}', vb0).replace('{{LOGO_PATH}}', path)
open(os.path.join(here, 'index.html'), 'w', encoding='utf-8').write(html)
print('index.html', len(html), 'bytes ·', len(files), 'arquivos')
