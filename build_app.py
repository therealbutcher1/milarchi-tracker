import sys, re
API = "https://script.google.com/macros/s/AKfycbxmV98gtBpUBCFNfZDdKPM6-AIIjZocxlhrxIPFxwJc5d2IORtCACEJcWkdopOQjbUDIw/exec"
src, out = sys.argv[1], sys.argv[2]
h = open(src).read()
def rep(a, b, n=1):
    global h
    assert h.count(a) == n, (a, h.count(a)); h = h.replace(a, b)
rep('<meta name="viewport" content="width=device-width, initial-scale=1">', '''<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#ffffff">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<meta name="apple-mobile-web-app-title" content="MILarchi">
<meta name="format-detection" content="telephone=no">
<link rel="manifest" href="manifest.webmanifest">
<link rel="apple-touch-icon" href="icon-180.png">
<link rel="icon" type="image/png" href="icon-192.png">
<style>
@media (display-mode: standalone){
  header{padding-top:env(safe-area-inset-top)}
  body{padding-bottom:env(safe-area-inset-bottom)}
  #q-pill{bottom:calc(16px + env(safe-area-inset-bottom))}
}
html{-webkit-text-size-adjust:100%}
input,select,textarea{font-size:16px}
</style>''')
rep('<?!= mil ?>', 'logo/mil.png', 2)
rep('<?!= milk ?>', 'logo/milk.png')
rep('<?!= s316 ?>', 'logo/s316.png')
rep('<script>window.BOOT = <?!= data ?>;</script>', '<script>window.BOOT = null; window.MT_API = "%s";\nif ("serviceWorker" in navigator) addEventListener("load", () => navigator.serviceWorker.register("sw.js", {updateViaCache: "none"}).then(r => r.update()).catch(() => {}));</script>' % API)
rep('window.STUDIO_POSTER = window.STUDIO_POSTER || "";', 'window.STUDIO_POSTER = "studio-poster.png";')
assert '<?' not in h
open(out, 'w').write(h)
