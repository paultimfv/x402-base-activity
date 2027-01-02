// Site looks: a small icon in the top corner that re-themes the page. One file, no setup: <script src="/looks.js" defer></script>
// It finds the site's own colour variables by name, swaps them for the chosen look, and leaves chart colours alone.
(() => {
  if (window.__siteLooks) return; window.__siteLooks = 1;
  const KEY = "site-look", R = document.documentElement;
  // [key, name, Google fonts, body font, heading font, dark, light, strip along the top, thumbnail]; colours: bg bg2 panel line line2 ink ink2 muted link
  const L = [
    ["legal", "Legal pad", "Caveat:wght@700&family=Schibsted+Grotesk:wght@400;500;600;700", '"Schibsted Grotesk"', "Caveat", "3B2415 4C3020 462B1A 674630 94705A F8E9D2 E8D3B6 D2B596 FFD98A", "FDF6BE F3E99B FFFBDC D8CC86 9F8F4A 1E2B57 33406B 4D5573 1F4D86", "#7D4B2A", '<path fill="#7D4B2A" d="M0 0h44v32H0z"/><path fill="#FDF3A4" d="M5 7h34v25H5z"/><path d="M5 14h34M5 21h34M5 28h34" stroke="#9DBBD6"/><path d="M12 7v25" stroke="#D66A5F" stroke-width="1.5"/>'],
    ["trail", "Trail map", "Barlow+Semi+Condensed:wght@400;500;600;700", '"Barlow Semi Condensed"', '"Barlow Semi Condensed"', "0E2233 173248 142C40 2B4A63 587C98 F1F8FC D2E2EC A9C2D2 8CCBFF", "EEF6FB DCEAF3 FBFDFE C4D8E5 8AA9BD 12304A 2A475F 456177 125AA8", "linear-gradient(90deg,#1F9A4C 33%,#2F7FE0 33% 66%,#111 66%)", '<path fill="#A9D6F0" d="M0 0h44v32H0z"/><path d="M0 32L22 6l22 26z" fill="#fff"/><path d="M22 8c-6 8 2 12-6 24" stroke="#1F9A4C" stroke-width="2.5" fill="none"/><path d="M23 8c8 8 2 14 10 24" stroke="#111" stroke-width="2.5" fill="none"/>'],
    ["diner", "Diner check", "Oswald:wght@500;600&family=Courier+Prime:wght@400;700", '"Courier Prime"', "Oswald", "12301F 1B4230 173A29 2F6349 5C9A7B E3F3DF C6DFC4 A3C6A8 FFE08A", "D9E8D3 C7DBC1 E8F2E4 8DB59A 1D6B46 17402D 24543C 365F49 23306E", "#1D6B46", '<path fill="#D9E8D3" d="M0 0h44v32H0z"/><path d="M0 0h44v9H0z" fill="#1D6B46"/><path d="M5 16h34M5 22h34M5 28h34" stroke="#1D6B46"/>'],
    ["comic", "Comic", "Bangers&family=Comic+Neue:wght@400;700", '"Comic Neue"', "Bangers", "17153A 25224F 211E4A 4A4688 8580C8 FFFFFF E4E2F8 BDB9E6 FFD91A", "FFF6C4 FFE97A FFFFFF 000000 000000 000000 1F1F1F 3F3F3F 0B4FA8", "radial-gradient(#E8281F 30%,transparent 33%) 0 0/8px 8px #FFD91A", '<path fill="#FFD91A" d="M0 0h44v32H0z"/><g fill="#E8281F"><circle cx="6" cy="6" r="2"/><circle cx="14" cy="6" r="2"/><circle cx="6" cy="14" r="2"/><circle cx="6" cy="22" r="2"/></g><path d="M27 3l3 7 8-2-4 7 7 4-8 2 1 8-7-5-6 5V21l-8-2 7-4-4-7 8 2z" fill="#fff" stroke="#000" stroke-width="2"/>'],
    ["court", "Center court", "Oswald:wght@400;500;600;700", "Oswald", "Oswald", "123F73 1A5290 174A84 3A6FAE 7FA9D8 FFFFFF D9E6F5 BBD0E8 D8F03A", "E3EEF8 CFE0F0 F4F9FD B5CCE2 6E93B8 0B2545 1E3C62 3C587A 1F5FA8", "linear-gradient(#2F7D55 65%,#fff 65%)", '<path fill="#2F7D55" d="M0 0h44v32H0z"/><path d="M14 5h16l12 27H2z" fill="#1F5FA8" stroke="#fff" stroke-width="1.5"/><path d="M5 13h34" stroke="#fff" stroke-width="2"/><circle cx="28" cy="22" r="3.500" fill="#D8F03A"/>'],
    ["strips", "Flight strips", "Courier+Prime:wght@400;700", '"Courier Prime"', '"Courier Prime"', "101A17 1A2824 16221E 2C443B 4F7A68 DFFBE7 BFE3CB 93BDA3 9DFFB8", "D3DADA C2CBCB F7F5E6 A3AFAF 71807F 141A1A 2C3535 424D4D 174A8C", "repeating-linear-gradient(90deg,#E9822B 0 44px,#F7F5E6 44px 132px,#3B9AD9 132px 176px,#F7F5E6 176px 264px)", '<path fill="#262D2F" d="M0 0h44v32H0z"/><path d="M5 4h34v7H5zM5 13h34v7H5zM5 22h34v7H5z" fill="#F7F5E6"/><path d="M5 4h5v7H5zM5 13h5v7H5z" fill="#E9822B"/><path d="M5 22h5v7H5z" fill="#3B9AD9"/>'],
    ["mixtape", "Mixtape", "Permanent+Marker&family=Familjen+Grotesk:wght@400;500;600;700", '"Familjen Grotesk"', '"Permanent Marker"', "1C1A22 2A2733 26232E 433E52 756E8A F6F1E6 DAD4C8 B8B1A8 FFB35C", "E9E4D6 DBD4C2 FBFAF6 C7BFAB 8F8670 1C1A22 3A3643 57515F 2B5FA3", "linear-gradient(#F39A2D 33%,#D83A56 33% 66%,#3A6FB5 66%)", '<path fill="#1C1A22" d="M0 0h44v32H0z"/><rect x="5" y="5" width="34" height="22" rx="2" fill="#E9E4D6"/><path d="M8 12h28v4H8z" fill="#F39A2D"/><path d="M8 16h28v4H8z" fill="#D83A56"/><circle cx="16" cy="16" r="3.500" fill="#1C1A22"/><circle cx="28" cy="16" r="3.500" fill="#1C1A22"/>'],
    ["sticker", "Sticker planner", "Fredoka:wght@500;600&family=Nunito:wght@400;500;600;700;800", "Nunito", "Fredoka", "26224A 353066 312C5E 4B4585 7F77C4 F3F1FF D9D5F7 B9B3E6 FFD071", "DFE9FF CBD8FB FFFFFF C3CDF6 8E97D6 3B3560 4D4675 5D5785 4A3BB0", "repeating-linear-gradient(90deg,#F76D6D 0 24px,#F9AE01 24px 48px,#8FD9B0 48px 72px,#B499FF 72px 96px)", '<path fill="#DFE9FF" d="M0 0h44v32H0z"/><path d="M14 7l3 6 6 1-5 4 2 7-6-4-6 4 2-7-5-4 6-1z" fill="#F9AE01"/><circle cx="32" cy="17" r="6" fill="#F76D6D"/>'],
    ["wallpaper", "Garden wallpaper", "IM+Fell+English&family=Alegreya:wght@400;500;700", "Alegreya", '"IM Fell English"', "17233D 22314F 1E2C4A 374A70 6B81AC F3EAD8 DCD0BA B9B3A8 F0C36A", "F3EAD8 E6DAC2 FAF4E8 D3C4A5 9C8A66 24324F 3A4763 57607A 8A3B3B", "radial-gradient(#C9605A 32%,transparent 35%) 0 0/16px 8px,radial-gradient(#5F8A63 32%,transparent 35%) 8px 0/16px 8px #24467A", '<path fill="#24467A" d="M0 0h44v32H0z"/><path d="M4 26C8 14 18 12 22 16 18 26 10 28 4 26zM40 6c-4 10-12 12-16 9 3-9 10-12 16-9z" fill="#5F8A63"/><circle cx="12" cy="9" r="4.500" fill="#C9605A"/><circle cx="33" cy="23" r="4.500" fill="#C9605A"/>'],
    ["jetage", "Jet-age poster", "Limelight&family=Hanken+Grotesk:wght@400;500;600;700", '"Hanken Grotesk"', "Limelight", "14233C 1F3252 1B2D4A 34496D 6B82AC FFF3DC E6DAC3 B8B5B4 FFC04A", "FFD98F F7C969 FFF6E3 E0B35A A67A22 14233C 2A3A56 4B4A48 9C2F12", "#E2502D", '<path fill="#E2502D" d="M0 0h44v32H0z"/><circle cx="31" cy="20" r="7" fill="#FFD66B"/><path d="M0 32v-6h10v-5h6v5h12v-3h6v4h10v5z" fill="#14233C"/><path d="M6 21L32 8c4-1 5 1 2 3l-8 4-5 7h-2l2-5-8 3z" fill="#fff"/>'],
  ];
  const ROLE = { bg: /^(bg|page|ground|canvas|background)$/, paper: /^paper$/, panel: /^(panel|surface|sheet|card-bg)$/, bg2: /^(bg-?2|panel-?2|raise|raised|wash|hov|hover|sel|track|soft|accent-wash|base-soft)$/, line: /^(line|rule|rule-soft|border|grid|hair|hairline)$/, line2: /^(line-strong|line-?2|border-?2|rule-?2)$/, ink: /^(ink|text|fg|foreground)$/, ink2: /^(ink-?2|text-?2|ink-soft)$/, muted: /^(muted|mut|mute|dim|faint|fog|paper-dim|ink-?3|text-?3)$/, link: /^(accent|accent-ink|acc|link|base)$/ };
  const cv = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  const rgb = c => { cv.clearRect(0, 0, 1, 1); cv.fillStyle = "#808080"; cv.fillStyle = c; cv.fillRect(0, 0, 1, 1); return cv.getImageData(0, 0, 1, 1).data; };
  const lum = c => { const [r, g, b] = [...rgb(c)].map(v => (v /= 255) <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b; };
  const con = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
  const names = () => { const s = new Set(); const walk = rs => { for (const r of rs) { if (r.cssRules && !r.style) walk(r.cssRules); else if (r.style && /:root|^html|^body|\[data-(theme|mode)/.test(r.selectorText || "")) for (const p of r.style) if (p.startsWith("--")) s.add(p); if (r.cssRules && r.style && r.cssRules.length) walk(r.cssRules); } }; for (const sh of document.styleSheets) { try { walk(sh.cssRules); } catch {} } return [...s]; };
  let now = null; const css = new CSSStyleSheet(), sheet = on => { document.adoptedStyleSheets = [...document.adoptedStyleSheets.filter(x => x !== css), ...on]; };
  const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
  const save = k => { try { k ? localStorage.setItem(KEY, k) : localStorage.removeItem(KEY); } catch {} };
  function pageBg() { for (const el of [document.body, R]) { const c = el && getComputedStyle(el).backgroundColor; if (c && !/rgba\(.*, 0\)|transparent/.test(c)) return c; } return matchMedia("(prefers-color-scheme:dark)").matches && /dark/.test(getComputedStyle(R).colorScheme) ? "#111" : "#fff"; }
  function apply(k) {
    sheet([]); 
    const l = L.find(x => x[0] === k); now = l ? k : null;
    if (!l) { strip.style.display = "none"; return paint(); }
    const base = pageBg(), dark = lum(base) < .2, [bg, bg2, panel, line, line2, ink, ink2, muted, link] = (dark ? l[5] : l[6]).split(" ").map(x => "#" + x), C = { bg, bg2, panel, line, line2, ink, ink2, muted, link };
    const cs = getComputedStyle(R), V = names(), has = n => V.includes("--" + n), out = [];
    for (const v of V) {
      const n = v.slice(2).toLowerCase(), val = cs.getPropertyValue(v).trim(); let role = Object.keys(ROLE).find(r => ROLE[r].test(n)); if (!role) { if (/^(sans|serif|font-(body|sans|serif|text|display|head.*|archivo|geo|code))$/.test(n)) out.push(`${v}:${/display|head/.test(n) ? l[4] : l[3]},system-ui,sans-serif!important`); continue; }
      if (!CSS.supports("color", val)) continue;
      const k2 = con(val, base);   // a name can mean the opposite on a dark site ("ink" as the page, "paper" as the text), so the colour decides
      if (role === "ink" && k2 < 1.5) role = "bg"; else if ((role === "ink2" || role === "muted") && k2 < 1.7) role = role === "ink2" ? "panel" : "bg2"; else if (/^(paper|bg|panel)$/.test(role) && k2 > 7) role = "ink";
      if (role === "paper") role = has("bg") || has("page") ? "panel" : "bg";
      if (role === "bg2" && con(val, base) > 3) role = "muted";   // some sites call grey text "soft"
      out.push(`${v}:${C[role]}!important`);
    }
    if (!document.getElementById("site-look-" + k)) { const f = document.createElement("link"); f.id = "site-look-" + k; f.rel = "stylesheet"; f.href = `https://fonts.googleapis.com/css2?family=${l[2]}&display=swap`; document.head.append(f); }
    css.replaceSync(`:root:root:root:root,:root:root:root body{${out.join(";")}}
html:root:root{background:${bg}!important}:root:root body{background:${bg}!important;color:${ink}!important;font-family:${l[3]},system-ui,sans-serif!important}
:root:root :is(h1,h2,h3){font-family:${l[4]},${l[3]},sans-serif!important;${l[4] === l[3] ? "" : "font-weight:" + (k === "sticker" || k === "diner" ? 600 : k === "legal" ? 700 : 400) + "!important;"}letter-spacing:0!important}
:root:root :is(button,input,select,textarea){font-family:inherit}`);
    sheet([css]); host.dataset.vars = out.length; strip.style.cssText = `display:block;position:absolute;inset:0 0 auto 0;height:8px;z-index:2147482000;pointer-events:none;background:${l[7]}`;
    paint(); setTimeout(() => dispatchEvent(new Event("resize")), 60);   // charts that measure themselves redraw
  }
  // The icon and menu live in a shadow root beside <body>, so the site's own code and styles never touch them
  const host = document.createElement("div"), sh = host.attachShadow({ mode: "open" }); host.id = "site-looks"; host.style.cssText = "position:absolute;top:0;left:0;width:0;height:0;z-index:2147483000";
  const strip = document.createElement("div"); strip.id = "site-look-strip"; strip.setAttribute("aria-hidden", "true"); strip.style.display = "none";
  const ui = new CSSStyleSheet(); sh.adoptedStyleSheets = [ui]; ui.replaceSync(`
*{box-sizing:border-box}button{font:500 14px/1.2 system-ui,sans-serif;cursor:pointer;color:inherit}
#b{position:absolute;width:36px;height:36px;padding:0;border:0;border-radius:50%;background:none;display:grid;place-items:center}#b::after{content:"";position:absolute;inset:-4px}
#b svg{width:28px;height:28px;border-radius:50%;box-shadow:0 0 0 2px #fff,0 1px 5px #0006;transition:transform .35s cubic-bezier(.3,1.6,.5,1)}
#b:hover svg,#b[aria-expanded=true] svg{transform:rotate(72deg) scale(1.1)}
button:focus-visible{outline:3px solid #2b7fff;outline-offset:2px}
#m{position:absolute;width:min(300px,calc(100vw - 16px));max-height:min(74vh,560px);overflow:auto;background:#fff;color:#17191c;border-radius:16px;padding:8px;box-shadow:0 0 0 1px #0002,0 14px 40px #0005;display:none;grid-template-columns:1fr 1fr;gap:2px}#m.on{display:grid}
#m button{display:flex;align-items:center;gap:9px;min-height:46px;padding:5px 7px;border:0;border-radius:10px;background:none;text-align:left}#m button:hover{background:#eef0f3}#m button[aria-checked=true]{background:#17191c;color:#fff}
#m svg{flex:none;width:38px;height:28px;border-radius:5px}#m button:first-child{grid-column:1/-1}
@media(prefers-color-scheme:dark){#m{background:#1b1d21;color:#f1f2f4;box-shadow:0 0 0 1px #fff3,0 14px 40px #000a}#m button:hover{background:#2b2e34}#m button[aria-checked=true]{background:#f1f2f4;color:#17191c}}
@media(prefers-reduced-motion:reduce){#b svg{transition:none}}@media print{#b,#m{display:none!important}}
`);
  sh.innerHTML = `<button id="b" aria-label="Change the site's look" title="Change the look" aria-haspopup="menu" aria-expanded="false"><svg viewBox="0 0 28 28" aria-hidden="true">${["#F9AE01", "#E8453C", "#8F5CF0", "#2F7FE0", "#1FAE72"].map((c, i) => { const p = d => `${(14 + 20 * Math.sin(d * Math.PI / 180)).toFixed(1)} ${(14 - 20 * Math.cos(d * Math.PI / 180)).toFixed(1)}`; return `<path d="M14 14L${p(i * 72)}L${p(i * 72 + 36)}L${p(i * 72 + 72)}z" fill="${c}"/>`; }).join("")}<circle cx="14" cy="14" r="4.500" fill="#fff"/></svg></button><div id="m" role="menu" aria-label="Looks"></div>`;
  const $ = s => sh.querySelector(s), B = $("#b"), M = $("#m");
  function paint() { M.innerHTML = [["", "Original look"], ...L].map(l => `<button role="menuitemradio" data-k="${l[0]}" aria-checked="${(now || "") === l[0]}">${l[8] ? `<svg viewBox="0 0 44 32" aria-hidden="true">${l[8]}</svg>` : ""}${l[1]}</button>`).join(""); }
  // Top right if it's free, else the next free gap to the left, else a little lower
  function place() {
    const W = R.clientWidth, S = 36, hits = [], add = r => { if (r.width > 1 && r.height > 1 && r.top + scrollY < 190 && r.bottom + scrollY > 0) hits.push([r.left + scrollX, r.top + scrollY, r.right + scrollX, r.bottom + scrollY]); };
    document.querySelectorAll("a,button,input,select,textarea,img,svg,canvas,[role=button]").forEach(e => { const r = e.getBoundingClientRect(); if (r.width < W * .7 || /^(A|BUTTON|INPUT|SELECT|TEXTAREA)$/.test(e.tagName)) add(r); });
    const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), rg = document.createRange(); for (let n, i = 0; (n = tw.nextNode()) && i < 500; i++) { if (!n.data.trim()) continue; const pr = n.parentElement.getBoundingClientRect(); if (pr.top + scrollY > 190 || /SCRIPT|STYLE/.test(n.parentElement.tagName)) continue; rg.selectNodeContents(n); for (const r of rg.getClientRects()) add(r); }
    const free = (x, y) => !hits.some(h => x - 6 < h[2] && x + S + 6 > h[0] && y - 4 < h[3] && y + S + 4 > h[1]);
    let at = null; for (const y of [14, 22, 30]) { if (free(W - S - 12, y)) { at = [W - S - 12, y]; break; } }
    if (!at) for (const y of [14, 22, 30]) { for (let x = W - S - 16; x > W * .5 && !at; x -= 8) if (free(x, y)) at = [x, y]; if (!at && free(12, y)) at = [12, y]; if (at) break; }
    if (!at) for (let y = 38; y < 150 && !at; y += 6) if (free(W - S - 12, y)) at = [W - S - 12, y];
    at = at || [W - S - 6, 10]; B.style.left = at[0] + "px"; B.style.top = at[1] + "px";
  }
  function open() { paint(); const r = B.getBoundingClientRect(), w = Math.min(300, innerWidth - 16); M.style.top = r.bottom + scrollY + 8 + "px"; M.style.left = Math.max(8, Math.min(r.right - w, innerWidth - w - 8)) + "px"; M.classList.add("on"); B.setAttribute("aria-expanded", "true"); M.querySelector("[aria-checked=true]").focus({ preventScroll: true }); }
  function close(back) { if (!M.classList.contains("on")) return; M.classList.remove("on"); B.setAttribute("aria-expanded", "false"); if (back) B.focus({ preventScroll: true }); }
  B.onclick = () => M.classList.contains("on") ? close() : open();
  M.onclick = e => { const b = e.target.closest("[data-k]"); if (!b) return; const k = b.dataset.k; save(k); apply(k); M.querySelector(`[data-k="${k}"]`).focus({ preventScroll: true }); };
  sh.addEventListener("keydown", e => { e.stopPropagation(); if (e.key === "Escape") return close(true); const d = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 2, ArrowUp: -2 }[e.key]; if (!d || !M.classList.contains("on")) return; e.preventDefault(); const b = [...M.children]; b[(b.indexOf(sh.activeElement) + d + b.length) % b.length].focus(); });
  document.addEventListener("pointerdown", e => { if (!e.composedPath().includes(host)) close(); });
  const again = () => { if (now) apply(now); };   // the site's own light / dark switch still works, inside the look
  new MutationObserver(again).observe(R, { attributes: true, attributeFilter: ["data-theme", "class", "data-mode"] }); matchMedia("(prefers-color-scheme:dark)").addEventListener("change", again);
  const start = () => { R.append(strip, host); apply(read()); place(); let t; addEventListener("resize", () => { clearTimeout(t); t = setTimeout(place, 150); }); setTimeout(place, 900); setTimeout(place, 2500); if (document.fonts) document.fonts.ready.then(place); };
  document.readyState === "complete" ? start() : addEventListener("load", start);
})();
