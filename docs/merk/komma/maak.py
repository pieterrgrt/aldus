# Aldus: komma van komma's. Bouwt de kop-partial, de favicons en de losse SVG's.
# Draaien vanuit de repo-root: python3 docs/merk/komma/maak.py
# Eén komma met parameter t: 0 = de harde Aldus-komma (vierkante kop, rechte staart),
# 1 = een serifkomma (ronde kop, gebogen staart met punt). Het logo is één grote harde
# komma, gevuld met rechtopstaande komma's die schuin verlopen van hard naar zacht.
import os, re
BLAUW = "#0d3793"
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "../../.."))

def lerp(a, b, t): return (a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t)
H = dict(O0=(1, 1), T1=(0.39, 1.67), T2=(-0.11, 1.67), I0=(0.28, 1))
S = dict(O0=(1, 0.55), O1=(1.04, 1.3), T1=(0.12, 1.78), T2=(0.12, 1.78), I1=(0.72, 1.25), I0=(0.5, 1))
H["O1"] = lerp(H["O0"], H["T1"], .5); H["I1"] = lerp(H["T2"], H["I0"], .5)
def ease(t): return t*t*(3-2*t)
def f(q): return f"{q[0]:.3f} {q[1]:.3f}"
def komma(t):
    r = 0.5*ease(t); p = {k: lerp(H[k], S[k], t) for k in H}; k = 0.5523*r
    kop = (f"M{r:.3f} 0H{1-r:.3f}C{1-r+k:.3f} 0 1 {r-k:.3f} 1 {r:.3f}V{1-r:.3f}C1 {1-r+k:.3f} {1-r+k:.3f} 1 {1-r:.3f} 1"
           f"H{r:.3f}C{r-k:.3f} 1 0 {1-r+k:.3f} 0 {1-r:.3f}V{r:.3f}C0 {r-k:.3f} {r-k:.3f} 0 {r:.3f} 0Z")
    staart = f"M{f(p['O0'])}Q{f(p['O1'])} {f(p['T1'])}L{f(p['T2'])}Q{f(p['I1'])} {f(p['I0'])}L{f(lerp(p['I0'], p['O0'], .5))}L0.75 0.6Z"
    return kop + staart

KOMMA = [(0,0),(1,0),(1,1),(0.39,1.67),(-0.11,1.67),(0.28,1),(0,1)]
def in_poly(x, y, P):
    c = False
    for i in range(len(P)):
        (x1, y1), (x2, y2) = P[i], P[i-1]
        if (y1 > y) != (y2 > y) and x < (x2-x1)*(y-y1)/(y2-y1) + x1: c = not c
    return c
GROOT = [(-76+a*136, -114+b*136) for a, b in KOMMA]
BX0, BX1, BY0, BY1 = -0.61, 0.54, -0.85, 0.93
def veld(s=7.5):
    dx, dy, out = s*1.48, s*2, []
    for j in range(-30, 31):
        for i in range(-40, 41):
            x = i*dx + (dx/2 if j % 2 else 0); y = j*dy
            if all(in_poly(x+a*s, y+b*s, GROOT) for a in (BX0, BX1) for b in (BY0, BY1)): out.append((x, y))
    lo = min(x+y for x, y in out); hi = max(x+y for x, y in out)
    return [(x, y, min(1, max(0, ((x+y-lo)/(hi-lo) - .12)/.76))) for x, y in out]

S_ = 7.5; STAPPEN = 10           # t afgerond op 10 vormen: <use> houdt de kop klein
items = veld(S_)
defs = "".join(f'<path id="k{n}" transform="scale({S_}) translate(-0.5 -0.85)" d="{komma(n/(STAPPEN-1))}"/>' for n in range(STAPPEN))
# viewBox strak om de grote komma (met marge voor de staarten van de kleine)
vb = "-92 -128 166 248"
uses = "".join(f'<use href="#k{round(t*(STAPPEN-1))}" x="{x:.1f}" y="{y:.1f}"/>' for x, y, t in items)
wm = open(os.path.join(ROOT, "src/merk/aldus-woordmerk.svg")).read()
woord = max(re.findall(r'\bd="([^"]+)"', wm), key=len)   # het langste pad is het woord, de andere zijn de tekens
partial = ('{# Merk: komma van komma\'s + woord "aldus". Gemaakt door docs/merk/komma/maak.py; niet met de hand bewerken. #}\n'
  f'<svg class="komma-logo" viewBox="{vb}" aria-hidden="true" focusable="false"><defs>{defs}</defs><g class="kl-veld">{uses}</g></svg>'
  '{% include "partials/kommawoord.njk" %}\n')
open(os.path.join(ROOT, "src/_includes/partials/kommalogo.njk"), "w").write(partial)
# Het woord apart: de voet zet het naast src/merk/aldus-komma-wit.svg.
woordpartial = ("{# Het woord aldus uit het merk. Gemaakt door docs/merk/komma/maak.py; niet met de hand bewerken. #}\n"
  # Het woord is bewust boven de x-hoogte afgesneden: l en d staan even hoog als a, u, s (Pieter, 21-12-2026).
  f'<svg class="komma-woord" viewBox="37 36 182 52" aria-hidden="true" focusable="false"><path class="wm-woord" d="{woord}"/></svg>\n')
open(os.path.join(ROOT, "src/_includes/partials/kommawoord.njk"), "w").write(woordpartial)

# Losse bestanden
volle = "".join(f'<path transform="translate({x:.2f} {y:.2f}) scale({S_}) translate(-0.5 -0.85)" d="{komma(t)}"/>' for x, y, t in items)
open(os.path.join(ROOT, "src/merk/aldus-komma.svg"), "w").write(
  f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" role="img" aria-label="Aldus"><title>Aldus</title><g fill="{BLAUW}">{volle}</g></svg>\n')
open(os.path.join(ROOT, "src/merk/aldus-komma-wit.svg"), "w").write(
  f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" role="img" aria-label="Aldus"><title>Aldus</title><g fill="#fff">{volle}</g></svg>\n')
# Favicon: op kleine maten valt het veld samen tot één massieve harde komma; wit op blauw.
fav = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" role="img" aria-label="Aldus"><title>Aldus</title>'
       f'<rect width="256" height="256" rx="60" fill="{BLAUW}"/><path fill="#fff" transform="translate(128 128) scale(112) translate(-0.45 -0.84)" d="{komma(0)}"/></svg>\n')
open(os.path.join(ROOT, "src/favicon.svg"), "w").write(fav)
# Profielfoto (Substack, Instagram): wit veld op blauwe cirkel
prof = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><circle cx="128" cy="128" r="128" fill="{BLAUW}"/>'
        f'<g transform="translate(136 128) scale(.78)" fill="#fff">{volle}</g></svg>\n')
open(os.path.join(ROOT, "src/merk/aldus-komma-profiel.svg"), "w").write(prof)
print(len(items), "komma's;", len(partial)//1024, "KB partial")
