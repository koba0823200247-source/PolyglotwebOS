"""Build docs/index.html (GitHub Pages) from dist/polyglot-os.html: adds home-screen icon and manifest tags. Run from repo root after tools/build.py."""
s = open('dist/polyglot-os.html', encoding='utf-8').read()
tags = ('<link rel="apple-touch-icon" href="apple-touch-icon.png">\n'
        '<link rel="icon" type="image/png" href="icon-192.png">\n'
        '<link rel="manifest" href="manifest.webmanifest">\n'
        '<meta name="apple-mobile-web-app-capable" content="yes">\n'
        '<meta name="apple-mobile-web-app-title" content="POLYGLOT">\n'
        '<meta name="theme-color" content="#F7F8FD">\n')
assert s.count('</head>') == 1
s = s.replace('</head>', tags + '</head>')
open('docs/index.html', 'w', encoding='utf-8').write(s)
print('docs/index.html', len(s.encode()), 'bytes')
