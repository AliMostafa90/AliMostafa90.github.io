"""Generate the six project cover SVGs in the portfolio palette.

Usage: python scripts/make-covers.py public/covers
"""
import math, os, random, sys

OUT = sys.argv[1]
os.makedirs(OUT, exist_ok=True)

BG = "#0e0e0f"
SHEET = "#18181a"
SHEET2 = "#131315"
CREAM = "#fafafa"
MUTED = "#76767c"
ACC = "#9db4d0"
W, H = 800, 500

HEAD = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}">
<defs>
  <pattern id="dots" width="24" height="24" patternUnits="userSpaceOnUse">
    <circle cx="1.5" cy="1.5" r="1" fill="{CREAM}" opacity="0.07"/>
  </pattern>
</defs>
<style>
  .ln {{ fill: none; stroke: {CREAM}; stroke-opacity: .22; stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; }}
  .lns {{ fill: none; stroke: {CREAM}; stroke-opacity: .55; stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; }}
  .acc {{ fill: none; stroke: {ACC}; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }}
  .bar {{ fill: {CREAM}; fill-opacity: .16; }}
  .barS {{ fill: {CREAM}; fill-opacity: .6; }}
  .node {{ fill: {SHEET}; stroke: {CREAM}; stroke-opacity: .16; stroke-width: 1; }}
  .mono {{ font-family: ui-monospace, 'Cascadia Mono', Consolas, Menlo, monospace; }}
  @media (prefers-reduced-motion: reduce) {{ * {{ animation: none !important; }} }}
  EXTRA
</style>
<rect width="{W}" height="{H}" fill="{BG}"/>
<rect width="{W}" height="{H}" fill="url(#dots)"/>
"""
TAIL = "</svg>\n"


def write(name, body, extra=""):
    with open(os.path.join(OUT, name), "w", encoding="utf-8") as f:
        f.write(HEAD.replace("EXTRA", extra) + body + TAIL)


def smooth(points):
    """Catmull-Rom through points -> cubic bezier path."""
    d = f"M{points[0][0]:.1f},{points[0][1]:.1f}"
    for i in range(len(points) - 1):
        p0 = points[max(0, i - 1)]
        p1, p2 = points[i], points[i + 1]
        p3 = points[min(len(points) - 1, i + 2)]
        c1 = (p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6)
        c2 = (p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6)
        d += f" C{c1[0]:.1f},{c1[1]:.1f} {c2[0]:.1f},{c2[1]:.1f} {p2[0]:.1f},{p2[1]:.1f}"
    return d


# ── 1. AI Resume Optimizer — résumé sheet + ATS match ring ─────────────────
def resume():
    b = []
    b.append(f'<rect x="232" y="78" width="240" height="330" rx="6" fill="{SHEET2}" stroke="{CREAM}" stroke-opacity=".1" transform="rotate(-6 352 243)"/>')
    b.append(f'<rect x="270" y="74" width="250" height="344" rx="6" fill="{SHEET}" stroke="{CREAM}" stroke-opacity=".16"/>')
    b.append(f'<rect x="296" y="102" width="120" height="11" rx="2" class="barS"/>')
    b.append(f'<rect x="296" y="121" width="74" height="6" rx="3" fill="{MUTED}" opacity=".7"/>')
    b.append(f'<line x1="296" y1="144" x2="494" y2="144" class="ln"/>')
    rows = [(160, 170), (174, 186), (188, 140), None, (220, 90), (234, 180), (248, 160), (262, 120), None, (294, 90), (308, 176), (322, 150), (336, 188), (350, 110), None, (382, 80), (396, 140)]
    hi = {174, 248, 322}
    for r in rows:
        if r is None:
            continue
        y, w = r
        if y in hi:
            b.append(f'<rect x="292" y="{y-4}" width="{w+8}" height="14" rx="3" fill="{ACC}" opacity=".16"/>')
            b.append(f'<path d="M282,{y+1} l3,3 l6,-7" class="acc" stroke-width="1.6"/>')
        b.append(f'<rect x="296" y="{y}" width="{w}" height="6" rx="3" class="bar"/>')
    for y in (206, 280, 368):
        b.append(f'<rect x="296" y="{y}" width="56" height="7" rx="2" fill="{CREAM}" fill-opacity=".38"/>')
    # match ring
    cx, cy, r = 630, 212, 62
    circ = 2 * math.pi * r
    b.append(f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="none" stroke="{CREAM}" stroke-opacity=".1" stroke-width="8"/>')
    b.append(f'<circle class="ring" cx="{cx}" cy="{cy}" r="{r}" fill="none" stroke="{ACC}" stroke-width="8" stroke-linecap="round" stroke-dasharray="{circ:.1f}" stroke-dashoffset="{circ*0.24:.1f}" transform="rotate(-90 {cx} {cy})"/>')
    b.append(f'<text x="{cx}" y="{cy+12}" text-anchor="middle" class="mono" font-size="34" fill="{CREAM}">76</text>')
    # keyword matches
    for i, (w, ok) in enumerate([(96, True), (70, True), (84, False)]):
        y = 312 + i * 26
        col = ACC if ok else MUTED
        b.append(f'<circle cx="576" cy="{y+3}" r="4" fill="{col}" opacity="{1 if ok else .6}"/>')
        b.append(f'<rect x="590" y="{y}" width="{w}" height="6" rx="3" class="bar"/>')
    extra = f".ring {{ animation: fill 1.6s cubic-bezier(.22,1,.36,1) both .3s; }} @keyframes fill {{ from {{ stroke-dashoffset: {circ:.1f}; }} }}"
    write("resume.svg", "\n".join(b), extra)


# ── 2. Vitality RAG — chunks → vector space → nearest neighbours ───────────
def rag():
    rnd = random.Random(7)
    b = []
    # source page split into chunks
    b.append(f'<rect x="70" y="140" width="130" height="200" rx="6" fill="{SHEET}" stroke="{CREAM}" stroke-opacity=".16"/>')
    y = 162
    for i in range(4):
        for j in range(3):
            b.append(f'<rect x="88" y="{y+j*12}" width="{[94,80,62][j]}" height="5" rx="2.5" class="bar"/>')
        y += 44
        if i < 3:
            b.append(f'<line x1="78" y1="{y-10}" x2="192" y2="{y-10}" stroke="{ACC}" stroke-opacity=".55" stroke-dasharray="4 5"/>')
    b.append(f'<path d="M214,240 C250,240 260,240 290,240" class="ln" marker-end=""/><path d="M284,234 l7,6 l-7,6" class="ln"/>')
    # vector space
    cx, cy = 460, 250
    pts = []
    for c in [(400, 180), (520, 190), (430, 320), (540, 300), (470, 250)]:
        for _ in range(9):
            pts.append((c[0] + rnd.gauss(0, 24), c[1] + rnd.gauss(0, 20)))
    q = (488, 236)
    near = sorted(pts, key=lambda p: (p[0]-q[0])**2 + (p[1]-q[1])**2)[:4]
    b.append(f'<rect x="320" y="110" width="290" height="280" rx="14" fill="none" stroke="{CREAM}" stroke-opacity=".08"/>')
    for p in near:
        b.append(f'<line x1="{q[0]}" y1="{q[1]}" x2="{p[0]:.1f}" y2="{p[1]:.1f}" stroke="{ACC}" stroke-opacity=".6" stroke-width="1.2"/>')
    for p in pts:
        if p in near:
            b.append(f'<circle cx="{p[0]:.1f}" cy="{p[1]:.1f}" r="4.5" fill="{ACC}"/>')
        else:
            b.append(f'<circle cx="{p[0]:.1f}" cy="{p[1]:.1f}" r="3.5" fill="{CREAM}" fill-opacity=".3"/>')
    b.append(f'<circle class="pulse" cx="{q[0]}" cy="{q[1]}" r="46" fill="none" stroke="{ACC}" stroke-opacity=".5" stroke-dasharray="3 5"/>')
    b.append(f'<circle cx="{q[0]}" cy="{q[1]}" r="7" fill="{BG}" stroke="{ACC}" stroke-width="2.5"/>')
    # answer card
    b.append(f'<path d="M624,250 C640,250 646,250 660,250" class="ln"/><path d="M654,244 l7,6 l-7,6" class="ln"/>')
    b.append(f'<rect x="672" y="170" width="96" height="160" rx="6" fill="{SHEET}" stroke="{CREAM}" stroke-opacity=".16"/>')
    for i, w in enumerate([66, 56, 70, 44, 62, 50]):
        b.append(f'<rect x="686" y="{190+i*16}" width="{w}" height="5" rx="2.5" class="bar"/>')
    for i in range(3):
        b.append(f'<rect x="{686+i*22}" y="300" width="16" height="12" rx="3" fill="{ACC}" opacity=".85"/>')
    extra = ".pulse { transform-origin: 488px 236px; animation: pulse 3.2s cubic-bezier(.22,1,.36,1) infinite; } @keyframes pulse { 0% { transform: scale(.6); opacity: 0; } 30% { opacity: 1; } 100% { transform: scale(1.15); opacity: 0; } }"
    write("rag.svg", "\n".join(b), extra)


# ── 3. Research Agents — planner → 3 searchers → verifier → report ─────────
def research():
    b = []
    nodes = {"q": (90, 250), "plan": (220, 250), "s1": (370, 150), "s2": (370, 250), "s3": (370, 350), "ver": (530, 250), "rep": (680, 250)}
    def edge(a, c, cls="ln"):
        (x1, y1), (x2, y2) = nodes[a], nodes[c]
        mx = (x1 + x2) / 2
        return f'<path d="M{x1+26},{y1} C{mx},{y1} {mx},{y2} {x2-26},{y2}" class="{cls}"/>'
    for a, c in [("q", "plan"), ("plan", "s1"), ("plan", "s3"), ("s1", "ver"), ("s3", "ver")]:
        b.append(edge(a, c))
    for a, c in [("plan", "s2"), ("s2", "ver"), ("ver", "rep")]:
        b.append(edge(a, c))
    # sources fanning into each searcher
    for s in ("s1", "s2", "s3"):
        x, y = nodes[s]
        for k, dy in enumerate((-30, 0, 30)):
            b.append(f'<rect x="{x+38}" y="{y+dy-7}" width="18" height="14" rx="2" fill="{SHEET2}" stroke="{CREAM}" stroke-opacity=".14"/>')
    # question
    x, y = nodes["q"]
    b.append(f'<circle cx="{x}" cy="{y}" r="24" class="node"/><circle cx="{x}" cy="{y}" r="6" fill="{CREAM}" fill-opacity=".6"/>')
    # planner: split glyph
    x, y = nodes["plan"]
    b.append(f'<rect x="{x-26}" y="{y-26}" width="52" height="52" rx="10" class="node"/>')
    b.append(f'<path d="M{x-10},{y} h8 M{x-2},{y} l10,-9 M{x-2},{y} l10,9 M{x-2},{y} h10" class="lns"/>')
    # searchers: lens glyph
    for s in ("s1", "s2", "s3"):
        x, y = nodes[s]
        b.append(f'<rect x="{x-26}" y="{y-26}" width="52" height="52" rx="10" class="node"/>')
        b.append(f'<circle cx="{x-3}" cy="{y-3}" r="8" class="lns"/><path d="M{x+3},{y+3} l7,7" class="lns"/>')
    # verifier: shield + check
    x, y = nodes["ver"]
    b.append(f'<rect x="{x-30}" y="{y-30}" width="60" height="60" rx="12" fill="{SHEET}" stroke="{ACC}" stroke-opacity=".7"/>')
    b.append(f'<path d="M{x-9},{y+1} l6,6 l12,-14" class="acc" stroke-width="2.4"/>')
    # rejected claim dropping out
    b.append(f'<path d="M{x},{y+32} C{x},{y+60} {x},{y+70} {x},{y+86}" class="ln" stroke-dasharray="3 5"/>')
    b.append(f'<rect x="{x-46}" y="{y+92}" width="92" height="22" rx="4" fill="{ACC}" opacity=".14"/>')
    b.append(f'<rect x="{x-36}" y="{y+100}" width="72" height="6" rx="3" class="bar"/>')
    b.append(f'<line x1="{x-40}" y1="{y+103}" x2="{x+40}" y2="{y+103}" stroke="{ACC}" stroke-width="2"/>')
    # report
    x, y = nodes["rep"]
    b.append(f'<rect x="{x-34}" y="{y-56}" width="88" height="112" rx="6" fill="{SHEET}" stroke="{CREAM}" stroke-opacity=".16"/>')
    for i, w in enumerate([58, 48, 62, 40, 54]):
        b.append(f'<rect x="{x-20}" y="{y-38+i*15}" width="{w}" height="5" rx="2.5" class="bar"/>')
        if i in (1, 3):
            b.append(f'<rect x="{x-20+w+4}" y="{y-40+i*15}" width="8" height="9" rx="2" fill="{ACC}"/>')
    # travelling packet along the main path
    path = f"M116,250 C155,250 155,250 194,250 C295,250 295,250 344,250 C450,250 450,250 500,250 C605,250 605,250 646,250"
    b.append(f'<circle r="4.5" fill="{ACC}"><animateMotion dur="3.6s" repeatCount="indefinite" path="{path}" keyTimes="0;1" calcMode="spline" keySplines=".45 0 .55 1"/></circle>')
    write("research.svg", "\n".join(b))


# ── 4. AI Automation Workflows — trigger → agent → router → actions ─────────
def automation():
    b = []
    def node(x, y, glyph, hot=False, w=76, h=56):
        stroke = f'stroke="{ACC}" stroke-opacity=".75"' if hot else f'stroke="{CREAM}" stroke-opacity=".16"'
        b.append(f'<rect x="{x-w/2}" y="{y-h/2}" width="{w}" height="{h}" rx="12" fill="{SHEET}" {stroke}/>')
        b.append(glyph)
    def wire(x1, y1, x2, y2, hot=False):
        mx = (x1 + x2) / 2
        cls = "acc" if hot else "ln"
        b.append(f'<path d="M{x1},{y1} C{mx},{y1} {mx},{y2} {x2},{y2}" class="{cls}"/>')
        b.append(f'<circle cx="{x2}" cy="{y2}" r="3.5" fill="{ACC if hot else BG}" stroke="{ACC if hot else CREAM}" stroke-opacity="{1 if hot else .35}"/>')
    wire(118, 250, 192, 250, True)
    wire(268, 250, 352, 250, True)
    wire(408, 250, 492, 150)
    wire(408, 250, 492, 250, True)
    wire(408, 250, 492, 350)
    wire(568, 150, 652, 250)
    wire(568, 250, 652, 250, True)
    wire(568, 350, 652, 250)
    node(80, 250, f'<path d="M84,234 l-12,18 h10 l-4,14 l12,-18 h-10 z" class="lns"/>', True)
    node(230, 250, f'<rect x="219" y="239" width="9" height="9" rx="2" class="lns"/><rect x="232" y="239" width="9" height="9" rx="2" class="lns"/><rect x="219" y="252" width="9" height="9" rx="2" class="lns"/><rect x="232" y="252" width="9" height="9" rx="2" fill="{ACC}"/>', True)
    b.append(f'<rect x="358" y="228" width="44" height="44" rx="8" fill="{SHEET}" stroke="{ACC}" stroke-opacity=".75" transform="rotate(45 380 250)"/>')
    b.append(f'<path d="M372,250 h16 M382,244 l6,6 l-6,6" class="lns"/>')
    node(530, 150, f'<path d="M516,141 h28 v18 h-28 z M516,141 l14,10 l14,-10" class="lns"/>')
    node(530, 250, f'<path d="M515,240 h30 a4,4 0 0 1 4,4 v12 a4,4 0 0 1 -4,4 h-18 l-8,7 v-7 h-4 a4,4 0 0 1 -4,-4 v-12 a4,4 0 0 1 4,-4 z" class="lns"/>', True)
    node(530, 350, f'<ellipse cx="530" cy="340" rx="13" ry="5" class="lns"/><path d="M517,340 v20 a13,5 0 0 0 26,0 v-20" class="lns"/>')
    node(690, 250, f'<circle cx="690" cy="250" r="12" fill="{ACC}" opacity=".18"/><path d="M684,250 l4,5 l9,-10" class="acc"/>', True)
    path = "M118,250 C155,250 155,250 192,250 M268,250 C310,250 310,250 352,250"
    full = "M118,250 L192,250 L268,250 L352,250 L408,250 L492,250 L568,250 L652,250"
    b.append(f'<circle r="5" fill="{ACC}"><animateMotion dur="4s" repeatCount="indefinite" path="{full}"/></circle>')
    write("automation.svg", "\n".join(b))


# ── 5. Egyptian Arabic Assistant — RTL chat + voice waveform ───────────────
def arabic():
    b = []
    # user bubble (right-aligned = RTL)
    b.append(f'<rect x="430" y="90" width="290" height="70" rx="16" fill="{SHEET}" stroke="{CREAM}" stroke-opacity=".16"/>')
    for i, w in enumerate([220, 150]):
        b.append(f'<rect x="{700-w}" y="{110+i*16}" width="{w}" height="6" rx="3" class="barS" fill-opacity=".45"/>')
    # assistant bubble
    b.append(f'<rect x="80" y="190" width="380" height="110" rx="16" fill="{SHEET}" stroke="{ACC}" stroke-opacity=".6"/>')
    for i, w in enumerate([320, 280, 300, 180]):
        b.append(f'<rect x="{440-w}" y="{212+i*18}" width="{w}" height="6" rx="3" class="bar"/>')
    b.append(f'<rect x="{440-180-58}" y="{212+3*18-3}" width="50" height="12" rx="3" fill="{ACC}" opacity=".85"/>')
    # dialect hint: a small crescent-like decorative mark replaced with a speaker dot
    b.append(f'<circle cx="104" cy="318" r="9" fill="{ACC}" opacity=".18"/><circle cx="104" cy="318" r="4" fill="{ACC}"/>')
    b.append(f'<rect x="122" y="315" width="64" height="6" rx="3" fill="{MUTED}" opacity=".6"/>')
    # waveform
    rnd = random.Random(3)
    bars = []
    for i in range(46):
        h = 8 + abs(math.sin(i * 0.42)) * 48 * (0.55 + rnd.random() * 0.45)
        x = 300 + i * 10
        delay = (i % 12) * 0.08
        hot = 16 <= i <= 27
        bars.append(f'<rect class="wv" style="animation-delay:{delay:.2f}s" x="{x}" y="{410-h/2:.1f}" width="5" height="{h:.1f}" rx="2.5" fill="{ACC if hot else CREAM}" fill-opacity="{1 if hot else .25}"/>')
    b.extend(bars)
    b.append(f'<circle cx="262" cy="410" r="20" fill="{SHEET}" stroke="{ACC}" stroke-opacity=".7"/><rect x="257" y="399" width="10" height="16" rx="5" class="lns"/><path d="M252,410 a10,10 0 0 0 20,0 M262,420 v5" class="lns"/>')
    extra = ".wv { transform-box: fill-box; transform-origin: center; animation: wv 1.4s ease-in-out infinite alternate; } @keyframes wv { from { transform: scaleY(.45); } to { transform: scaleY(1); } }"
    write("arabic.svg", "\n".join(b), extra)


# ── 6. Weather Prediction — history line + forecast + rain bars ────────────
def weather():
    b = []
    x0, x1, y0, y1 = 80, 720, 90, 330
    for i in range(5):
        y = y0 + i * (y1 - y0) / 4
        b.append(f'<line x1="{x0}" y1="{y:.1f}" x2="{x1}" y2="{y:.1f}" stroke="{CREAM}" stroke-opacity=".07"/>')
    temps = [21, 22.5, 24, 23, 25.5, 27, 26, 28, 29.5, 28.5, 30.4, 31.5, 30.5, 29]
    n = len(temps)
    today = 10
    def px(i):
        return x0 + i * (x1 - x0) / (n - 1)
    def py(t):
        return y1 - (t - 18) / (34 - 18) * (y1 - y0)
    pts = [(px(i), py(t)) for i, t in enumerate(temps)]
    b.append(f'<path d="{smooth(pts[:today+1])}" fill="none" stroke="{CREAM}" stroke-opacity=".7" stroke-width="2"/>')
    b.append(f'<path class="fc" d="{smooth(pts[today:])}" fill="none" stroke="{ACC}" stroke-width="2.2" stroke-dasharray="6 6"/>')
    tx = px(today)
    b.append(f'<line x1="{tx:.1f}" y1="{y0-10}" x2="{tx:.1f}" y2="{y1+90}" stroke="{CREAM}" stroke-opacity=".2" stroke-dasharray="2 4"/>')
    fx, fy = pts[today + 1]
    b.append(f'<circle cx="{fx:.1f}" cy="{fy:.1f}" r="12" fill="{ACC}" opacity=".18"/><circle cx="{fx:.1f}" cy="{fy:.1f}" r="5" fill="{ACC}"/>')
    b.append(f'<circle cx="{pts[today][0]:.1f}" cy="{pts[today][1]:.1f}" r="4.5" fill="{BG}" stroke="{CREAM}" stroke-width="2"/>')
    # rain probability bars
    rain = [10, 5, 0, 20, 35, 15, 5, 0, 10, 25, 40, 70, 55, 30]
    for i, r in enumerate(rain):
        h = r * 0.9
        hot = i == today + 1
        b.append(f'<rect x="{px(i)-7:.1f}" y="{420-h:.1f}" width="14" height="{max(h,2):.1f}" rx="3" fill="{ACC if hot else CREAM}" fill-opacity="{1 if hot else .18}"/>')
    b.append(f'<line x1="{x0}" y1="421" x2="{x1}" y2="421" stroke="{CREAM}" stroke-opacity=".12"/>')
    # sun + cloud glyph
    sx, sy = 660, 60
    b.append(f'<circle cx="{sx}" cy="{sy}" r="11" class="lns"/>')
    for k in range(8):
        a = k * math.pi / 4
        b.append(f'<line x1="{sx+math.cos(a)*16:.1f}" y1="{sy+math.sin(a)*16:.1f}" x2="{sx+math.cos(a)*21:.1f}" y2="{sy+math.sin(a)*21:.1f}" class="lns"/>')
    b.append(f'<path d="M676,72 h30 a10,10 0 0 0 -2,-19.8 a14,14 0 0 0 -26,4 a8,8 0 0 0 -2,15.8 z" fill="{BG}" class="lns"/>')
    extra = ".fc { animation: dash 1.2s linear infinite; } @keyframes dash { to { stroke-dashoffset: -12; } }"
    write("weather.svg", "\n".join(b), extra)


for f in (resume, rag, research, automation, arabic, weather):
    f()
print("wrote", sorted(os.listdir(OUT)))
