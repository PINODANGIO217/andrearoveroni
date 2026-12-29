(() => {
  const S = window.SITE;
  const P = window.PROJECTS;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const pad = (n) => String(n).padStart(2, "0");
  const ACCENT = {
    navy: ["var(--navy)", "var(--paper)"], mono: ["var(--ink)", "var(--paper)"], sky: ["var(--sky)", "var(--ink)"],
    red: ["var(--red)", "var(--ink)"], yellow: ["var(--yellow)", "var(--ink)"], blue: ["var(--blue)", "var(--paper)"]
  };
  const accentStyle = (a) => { const [bg, fg] = ACCENT[a] || ACCENT.red; return `--accent:${bg};--on-accent:${fg}`; };
  const page = document.body.dataset.page;

  /* ---------- Icons: inline SVG so arrows never turn into emoji on mobile ---------- */
  const IC = {
    right: '<path d="M4 12h15M13 6l6 6-6 6"/>',
    left: '<path d="M20 12H5M11 6l-6 6 6 6"/>',
    down: '<path d="M12 4v15M6 13l6 6 6-6"/>',
    up: '<path d="M12 20V5M6 11l6-6 6 6"/>',
    "up-right": '<path d="M6 18L18 6M8 6h10v10"/>',
    "down-right": '<path d="M6 6l12 12M18 8v10H8"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    play: '<path d="M7 5l12 7-12 7z" fill="currentColor" stroke="none"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="1.5"/><path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H8"/>',
    check: '<path d="M4 12.5l5 5L20 6.5"/>'
  };
  const ic = (n) => `<svg class="ic ic--${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true" focusable="false">${IC[n] || ""}</svg>`;
  const copyBtn = (text, cls = "") =>
    `<button class="copy ${cls}" type="button" data-copy="${esc(text)}" aria-label="Copy email address">${ic("copy")}${ic("check")}<span class="copy__msg cap">Copied</span></button>`;

  /* ---------- Shared: top bar + footer ---------- */
  const home = page === "index" ? "" : "index.html";
  $("#top").innerHTML = `
    <div class="top__in cap">
      <a class="top__name" href="${home || "#"}">${esc(S.name)}</a>
      <span class="top__role">${esc(S.role)}</span>
      <nav class="top__nav">
        <a href="${home}#works">Works</a>
        <a href="${home}#about">Info</a>
        <a href="#contact">Contact</a>
      </nav>
      <span class="top__clock">${esc(S.location)} <span data-clock></span></span>
    </div>`;

  $("#contact").innerHTML = `
    <div class="cap" style="display:flex;justify-content:space-between"><span>(03) Contact</span><span>Available for freelance & collaborations</span></div>
    <button class="foot__big mega" type="button" data-copy="${esc(S.email)}" aria-label="Say hello: copy email address">Say<br>hello<span class="arr">${ic("up-right")}</span><span class="copy__msg cap">Email copied</span></button>
    <div class="foot__mail"><span class="foot__addr">${esc(S.email)}</span>${copyBtn(S.email, "copy--lg")}</div>
    <div class="foot__row cap">
      <span>© ${new Date().getFullYear()} ${esc(S.name)}</span>
      <span>${S.socials.map((s) => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a>`).join("")}</span>
      <a href="#top">${ic("up")} Back to top</a>
    </div>`;

  $$("[data-ic]").forEach((el) => (el.outerHTML = ic(el.dataset.ic)));

  // Copy email to clipboard (no mailto links)
  const copyText = async (t) => {
    try { await navigator.clipboard.writeText(t); return true; }
    catch {
      const ta = document.createElement("textarea"); ta.value = t; ta.setAttribute("readonly", "");
      ta.style.cssText = "position:fixed;opacity:0;top:0;left:0"; document.body.appendChild(ta); ta.select();
      let ok = false; try { ok = document.execCommand("copy"); } catch {} ta.remove(); return ok;
    }
  };
  document.addEventListener("click", async (e) => {
    const b = e.target.closest("[data-copy]");
    if (!b) return;
    const ok = await copyText(b.dataset.copy);
    const msg = b.querySelector(".copy__msg");
    if (msg) msg.textContent = ok ? (b.classList.contains("foot__big") ? "Email copied" : "Copied") : "Copy failed";
    b.classList.add("is-done"); clearTimeout(b._t);
    b._t = setTimeout(() => b.classList.remove("is-done"), 1800);
  });

  $$("[data-site]").forEach((el) => { const v = S[el.dataset.site]; if (typeof v === "string") el.textContent = v; });

  const tickClock = () => {
    const t = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit", timeZone: S.timezone }).format(new Date());
    $$("[data-clock]").forEach((el) => (el.textContent = t));
  };
  tickClock(); setInterval(tickClock, 1000);

  /* ---------- Tool pictograms ---------- */
  const rays = Array.from({ length: 6 }, (_, k) => { const a = (k * Math.PI) / 6; const x = Math.cos(a) * 6.5, y = Math.sin(a) * 6.5; return `<line x1="${(12 - x).toFixed(2)}" y1="${(12 - y).toFixed(2)}" x2="${(12 + x).toFixed(2)}" y2="${(12 + y).toFixed(2)}"/>`; }).join("");
  const TOOLS = {
    premiere: ["Premiere Pro", `<img src="assets/media/tools/premiere.png" alt="">`],
    aftereffects: ["After Effects", `<svg viewBox="0 0 24 24"><rect width="24" height="24" rx="5" fill="#00005B"/><text x="12" y="16.3" text-anchor="middle" font-family="Inter Tight, Arial, sans-serif" font-weight="700" font-size="11" fill="#D291FF">Ae</text></svg>`],
    photoshop: ["Photoshop", `<img src="assets/media/tools/photoshop.png" alt="">`],
    illustrator: ["Illustrator", `<img src="assets/media/tools/illustrator.png" alt="">`],
    figma: ["Figma", `<img src="assets/media/tools/figma.png" alt="">`],
    nanobanana: ["Nano Banana", `<img src="assets/media/tools/nanobanana.svg" alt="">`],
    elevenlabs: ["ElevenLabs", `<img src="assets/media/tools/elevenlabs.png" alt="">`],
    claude: ["Claude", `<img src="assets/media/tools/claude.png" alt="">`],
    higgsfield: ["Higgsfield", `<img src="assets/media/tools/higgsfield.png" alt="">`]
  };
  const tools = (list) => !list || !list.length ? "" :
    `<span class="tools">${list.map((t) => { const [name, svg] = TOOLS[t] || [t, ""]; return `<span class="tool" tabindex="0" role="img" aria-label="${esc(name)}" data-name="${esc(name)}">${svg}</span>`; }).join("")}</span>`;

  /* ---------- Media renderer ---------- */
  function media(m, { note = true } = {}) {
    const ratio = m.ratio ? `aspect-ratio:${m.ratio};` : "";
    if (m.type === "image")
      return `<img class="${m.fit === "contain" ? "is-contain" : ""}" src="${esc(m.src)}" alt="${esc(m.alt || m.caption)}" loading="lazy" style="${ratio}">`;
    if (m.type === "video" && m.controls && m.autoplay)
      return `<video src="${esc(m.src)}" ${m.poster ? `poster="${esc(m.poster)}"` : ""} autoplay muted loop controls playsinline style="${ratio}"></video>`;
    if (m.type === "video" && m.controls)
      return `<video src="${esc(m.src)}" ${m.poster ? `poster="${esc(m.poster)}"` : ""} controls playsinline preload="metadata" style="${ratio}"></video>`;
    if (m.type === "video")
      return `<video src="${esc(m.src)}" ${m.poster ? `poster="${esc(m.poster)}"` : ""} autoplay muted loop playsinline style="${ratio}"></video>`;
    return `<div class="ph ph--${m.tone || "paper"}" style="${ratio || "aspect-ratio:16/9;"}">
      ${note ? `<span class="ph__note cap"><span>${m.kind === "video" ? `${ic("play")} Video` : "Image"}, placeholder</span><span>${esc(m.ratio || "16/9")}</span></span>` : ""}
      <span class="ph__glyph">${esc(m.glyph || "A")}</span></div>`;
  }

  /* ---------- Reveal on scroll ---------- */
  function reveal() {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12 });
    $$(".rv").forEach((el) => io.observe(el));
  }

  /* =========================================================
     INDEX
     ========================================================= */
  if (page === "index") {
    // Ticker from all tags
    const allTags = [...new Set(P.flatMap((p) => p.tags))];
    const run = allTags.map((t) => `<span>${esc(t)}</span><span><i class="tdot"></i></span>`).join("");
    $("#ticker").innerHTML = run + run;

    // About lists
    $("#services").innerHTML = S.services.map((s) => `<li>${esc(s)}</li>`).join("");
    $("#clients").innerHTML = S.clients.map((s) => `<li>${esc(s)}</li>`).join("");
    $("#contactList").innerHTML =
      `<li class="mailrow"><span>${esc(S.email)}</span>${copyBtn(S.email)}</li>` +
      S.socials.map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)} ${ic("up-right")}</a></li>`).join("");

    // Works list
    $("#count").textContent = pad(P.length);
    $("#worksList").innerHTML = P.map((p, i) => `
      <li class="work" data-id="${esc(p.id)}" data-tags="${esc(p.tags.join("|"))}" style="${accentStyle(p.accent)}">
        <div class="work__row">
          <span class="work__num cap">(${pad(i + 1)})</span>
          <a class="work__title mega" href="project.html?id=${encodeURIComponent(p.id)}">${p.lines.map(esc).join("<br>")}</a>
          <div class="work__side">
            <dl class="work__meta cap">
              <dt>Year</dt><dd>${esc(p.year)}</dd>
              <dt>Role</dt><dd>${esc(p.role)}</dd>
            </dl>
            <div class="pills">${p.tags.map((t) => `<span class="pill">${esc(t)}</span>`).join("")}</div>
            <a class="work__go" href="project.html?id=${encodeURIComponent(p.id)}">View project ${ic("right")}</a>
          </div>
        </div>
      </li>`).join("");

    // Hover preview following cursor
    const peek = $("#peek");
    let mx = 0, my = 0, px = 0, py = 0, raf, cur = null;
    const loop = () => { px += (mx - px) * 0.18; py += (my - py) * 0.18; peek.style.transform = `translate(${px}px,${py}px) translate(-50%,-50%)`; raf = requestAnimationFrame(loop); };
    $$(".work").forEach((w) => {
      const p = P.find((x) => x.id === w.dataset.id);
      w.addEventListener("mouseenter", () => {
        cur = w;
        peek.innerHTML = `<span class="peek__glyph">${esc(p.title.trim()[0])}</span>`;
        peek.style.color = getComputedStyle(w).getPropertyValue("--on-accent").trim();
        peek.classList.add("is-on");
      });
      w.addEventListener("mouseleave", () => { cur = null; peek.classList.remove("is-on"); });
    });
    window.addEventListener("mousemove", (e) => {
      const half = peek.offsetWidth / 2;
      mx = e.clientX + 40 + half; my = e.clientY;
      // never cover the right column (year, role, pills)
      const side = cur && cur.querySelector(".work__side").getBoundingClientRect();
      if (side && side.left > innerWidth * 0.5) mx = Math.max(half + 12, Math.min(mx, side.left - 28 - half));
      if (!raf) { px = mx; py = my; loop(); }
    });

    // Shape parallax
    const shapes = $$("[data-par]");
    window.addEventListener("scroll", () => {
      const y = scrollY;
      shapes.forEach((s) => (s.style.transform = `translateY(${y * parseFloat(s.dataset.par)}px)`));
    }, { passive: true });

    reveal();
  }

  /* =========================================================
     PROJECT
     ========================================================= */
  if (page === "project") {
    const id = new URLSearchParams(location.search).get("id");
    const i = P.findIndex((p) => p.id === id);
    if (i < 0) { location.replace("index.html#works"); return; }
    const p = P[i];
    const next = P[(i + 1) % P.length];
    document.title = `${p.title} — ${S.name}`;
    document.body.setAttribute("style", accentStyle(p.accent));

    function gallery(list) {
      return list.map((m) => {
        if (m.type === "label")
          return `<div class="flabel ${m.accent ? "flabel--accent" : ""} rv"><span class="flabel__t mega">${esc(m.text)}</span><span class="cap">${esc(m.note)}</span></div>`;
        const img = m.type === "image";
        const [rw, rh] = String(m.ratio || "16/9").split("/").map(Number);
        return `<figure class="fig fig--${m.span || "full"} ${img ? "fig--img" : ""} ${m.fit === "contain" ? "fig--contain" : ""} rv" style="--r:${(rw / (rh || 1)).toFixed(4)}">
            ${img ? `<button class="fig__zoom" type="button" data-zoom="${esc(m.src)}" data-cap="${esc(m.caption)}" aria-label="Enlarge: ${esc(m.caption)}">${media(m)}<span class="fig__plus" aria-hidden="true">+</span></button>` : media(m)}
            ${img ? "" : `<figcaption class="cap"><span>${esc(m.caption)}</span>${tools(m.tools)}</figcaption>`}
          </figure>`;
      }).join("");
    }
    // Endless horizontal carousel: three identical sets, the middle one is the "real" one
    function carousel(c) {
      const set = (n) => c.media.map((m) => `<button class="car__item" type="button" data-src="${esc(m.src)}" ${n === 1 ? `data-zoom="${esc(m.src)}" data-cap="${esc(m.caption)}" aria-label="Enlarge: ${esc(m.caption)}"` : `tabindex="-1" aria-hidden="true"`} style="aspect-ratio:${m.ratio}"><img src="${esc(m.src)}" alt="${n === 1 ? esc(m.caption) : ""}" draggable="false"></button>`).join("");
      return `<div class="car rv" data-car="${c.media.length}">
        <div class="car__track">${set(0)}${set(1)}${set(2)}</div>
        <div class="car__bar cap"><span>${esc(c.caption || "")}</span>${tools(c.tools)}
          <span class="car__nav"><button type="button" data-dir="-1" aria-label="Previous">${ic("left")}</button><button type="button" data-dir="1" aria-label="Next">${ic("right")}</button></span>
        </div>
      </div>`;
    }
    function runCarousel(car) {
      const track = car.querySelector(".car__track"), items = [...track.children], n = +car.dataset.car;
      const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const setW = () => items[n].offsetLeft - items[0].offsetLeft;
      const SPEED = 38; // px per second
      let pos = 0, mine = -1, hold = 0, last = 0, hover = false, seen = false, drag = null, moved = false;
      const put = (x) => { track.scrollLeft = x; pos = x; mine = track.scrollLeft; };
      const wrap = () => { const w = setW(), x = track.scrollLeft; if (x < w) put(x + w); else if (x >= 2 * w) put(x - w); else pos = x; };
      const pause = (ms) => { hold = performance.now() + ms; };
      put(setW());
      // any scroll we did not make ourselves (swipe, wheel, arrows) pauses the auto-play
      track.addEventListener("scroll", () => { if (Math.abs(track.scrollLeft - mine) > 1.5) { pause(1400); mine = -1; } }, { passive: true });
      track.addEventListener("touchstart", () => pause(60000), { passive: true });
      ["touchend", "touchcancel"].forEach((t) => track.addEventListener(t, () => pause(1400), { passive: true }));
      track.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") hover = true; });
      track.addEventListener("pointerleave", () => { hover = false; });
      // drag with the mouse
      track.addEventListener("pointerdown", (e) => { moved = false; if (e.pointerType === "mouse" && e.button === 0) { wrap(); drag = { x: e.clientX, s: track.scrollLeft }; } });
      window.addEventListener("pointermove", (e) => {
        if (!drag) return;
        const dx = e.clientX - drag.x;
        if (!moved && Math.abs(dx) > 5) { moved = true; track.classList.add("is-drag"); }
        if (moved) track.scrollLeft = drag.s - dx;
      });
      window.addEventListener("pointerup", () => { drag = null; track.classList.remove("is-drag"); });
      track.addEventListener("click", (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
      car.querySelectorAll("[data-dir]").forEach((b) => b.addEventListener("click", () => {
        wrap(); pause(2600);
        track.scrollBy({ left: +b.dataset.dir * (items[1].offsetLeft - items[0].offsetLeft), behavior: still ? "auto" : "smooth" });
      }));
      new IntersectionObserver((es) => { seen = es[0].isIntersecting; }).observe(track);
      const tick = (t) => {
        const dt = Math.min(t - last, 60); last = t;
        if (seen && !drag && t > hold && !document.documentElement.classList.contains("lb-open")) {
          if (mine < 0 || track.scrollLeft >= 2 * setW() || track.scrollLeft < setW()) { wrap(); mine = track.scrollLeft; }
          if (!still && !hover && !track.querySelector(":focus-visible")) put(pos + (SPEED * dt) / 1000);
        }
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
    function chapter(c, k) {
      const n = c.media.filter((m) => m.type !== "label").length;
      return `<section class="chap" id="ch-${k + 1}">
        <div class="shead"><span class="cap">(Ch.${pad(k + 1)})</span><span class="cap">${esc(c.key)}</span><span class="cap shead__r">${pad(n)} ${n === 1 ? "item" : "items"}</span></div>
        <div class="chap__head grid">
          <h2 class="chap__title mega rv">${c.title.map(esc).join("<br>")}</h2>
          <div class="chap__side rv">
            <p class="chap__text">${esc(c.text)}</p>
            <div class="pills">${(c.tags || []).map((t) => `<span class="pill">${esc(t)}</span>`).join("")}</div>
          </div>
        </div>
        ${c.layout === "carousel" ? carousel(c) : `<div class="gallery ${c.layout === "row" ? "gallery--row" : ""}">${gallery(c.media)}</div>`}
      </section>`;
    }

    $("#project").innerHTML = `
      <div class="p-hero">
      <div class="p-bar cap">
        <a href="index.html#works">${ic("left")} Index</a>
        <span>Project ${pad(i + 1)} / ${pad(P.length)}</span>
      </div>
      <h1 class="p-title mega">${p.lines.map((l, k) => `<span class="l">${esc(l)}${k === p.lines.length - 1 ? '<i class="dot"></i>' : ""}</span>`).join("")}</h1>
      <dl class="p-meta grid cap">
        <div><dt>Client</dt><dd>${esc(p.client)}</dd></div>
        <div><dt>Year</dt><dd>${esc(p.year)}</dd></div>
        <div><dt>Role</dt><dd>${esc(p.role)}</dd></div>
        <div><dt>Deliverables</dt><dd>${esc(p.deliverables)}</dd></div>
      </dl>
      </div>
      <section class="p-intro grid">
        <span class="p-intro__label cap">(About the project)</span>
        <p class="p-lede rv">${esc(p.summary)}</p>
        <div class="pills">${p.tags.map((t) => `<span class="pill">${esc(t)}</span>`).join("")}</div>
        ${p.chapters ? `<ol class="p-toc cap">${p.chapters.map((c, k) => `<li><a href="#ch-${k + 1}"><span>(${pad(k + 1)})</span><b>${esc(c.key)}</b>${ic("down")}</a></li>`).join("")}</ol>` : ""}
      </section>
      ${p.chapters ? p.chapters.map((c, k) => chapter(c, k)).join("") : `<section class="gallery">${gallery(p.media)}</section>`}
      <a class="next" href="project.html?id=${encodeURIComponent(next.id)}" style="${accentStyle(next.accent)}">
        <div class="next__top cap"><span>(Next project)</span><span>${pad(((i + 1) % P.length) + 1)} / ${pad(P.length)} ${ic("right")}</span></div>
        <div class="next__title mega">${next.lines.map(esc).join("<br>")}</div>
      </a>`;

    // Lightbox: click an image to enlarge, arrows to browse, Esc to close
    const zooms = $$("[data-zoom]");
    const lb = document.createElement("div");
    lb.className = "lb"; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-modal", "true"); lb.hidden = true;
    lb.innerHTML = `<button class="lb__x cap" type="button" aria-label="Close">Close ${ic("close")}</button>
      <button class="lb__nav lb__prev" type="button" aria-label="Previous">${ic("left")}</button>
      <figure class="lb__fig"><img alt=""></figure><span class="lb__n cap"></span>
      <button class="lb__nav lb__next" type="button" aria-label="Next">${ic("right")}</button>`;
    document.body.appendChild(lb);
    const lbImg = lb.querySelector("img");
    let at = 0, opener = null;
    // a carousel image exists in several copies: use the one closest to the centre of the screen
    const thumb = (z) => {
      if (!z.dataset.src) return z;
      const off = (el) => { const r = el.getBoundingClientRect(); return Math.abs(r.left + r.width / 2 - innerWidth / 2); };
      return $$(".car__item").filter((el) => el.dataset.src === z.dataset.src).sort((a, b) => off(a) - off(b))[0];
    };
    const show = (k) => {
      at = (k + zooms.length) % zooms.length;
      const z = zooms[at];
      lbImg.src = z.dataset.zoom; lbImg.alt = z.dataset.cap;
      lb.querySelector(".lb__n").textContent = `${pad(at + 1)} / ${pad(zooms.length)}`;
    };
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    // transform that maps the big image back onto a thumbnail rect
    const fromRect = (r) => {
      const b = lbImg.getBoundingClientRect();
      if (!r || !b.width) return "scale(.6)";
      const dx = r.left + r.width / 2 - (b.left + b.width / 2), dy = r.top + r.height / 2 - (b.top + b.height / 2);
      return `translate(${dx}px, ${dy}px) scale(${r.width / b.width}, ${r.height / b.height})`;
    };
    const zoomIn = (r) => {
      if (calm) return;
      lbImg.animate([
        { transform: `${fromRect(r)} skew(-9deg, 3deg)`, opacity: .4 },
        { transform: "translate(0,0) scale(1.03) skew(2deg, -.6deg)", opacity: 1, offset: .72 },
        { transform: "none", opacity: 1 }
      ], { duration: 620, easing: "cubic-bezier(.2,.8,.2,1)" });
    };
    const swap = (k, dir) => {
      show(k);
      if (!calm) lbImg.animate([
        { transform: `translateX(${dir * 60}px) skewX(${dir * -8}deg)`, opacity: 0 },
        { transform: "none", opacity: 1 }
      ], { duration: 420, easing: "cubic-bezier(.2,.8,.2,1)" });
    };
    const open = (k, from) => {
      opener = from || zooms[k]; show(k);
      lb.hidden = false; document.documentElement.classList.add("lb-open");
      requestAnimationFrame(() => lb.classList.add("is-on"));
      const r = opener.querySelector("img").getBoundingClientRect();
      const go = () => zoomIn(r);
      lbImg.complete && lbImg.naturalWidth ? go() : lbImg.addEventListener("load", go, { once: true });
      lb.querySelector(".lb__x").focus();
    };
    const close = () => {
      lb.classList.remove("is-on");
      const r = thumb(zooms[at]).querySelector("img").getBoundingClientRect();
      const end = () => { lb.hidden = true; document.documentElement.classList.remove("lb-open"); opener && opener.focus({ preventScroll: true }); };
      if (calm) return end();
      lbImg.animate([
        { transform: "none", opacity: 1 },
        { transform: `${fromRect(r)} skew(6deg, -2deg)`, opacity: 0 }
      ], { duration: 380, easing: "cubic-bezier(.6,0,.8,.4)", fill: "forwards" }).onfinish = (e) => { e.target.cancel(); end(); };
    };
    zooms.forEach((z, k) => z.addEventListener("click", () => open(k)));
    $$(".car__item:not([data-zoom])").forEach((el) => el.addEventListener("click", () => open(zooms.findIndex((z) => z.dataset.zoom === el.dataset.src), el)));
    $$("[data-car]").forEach(runCarousel);
    lb.querySelector(".lb__x").addEventListener("click", close);
    lb.querySelector(".lb__prev").addEventListener("click", (e) => { e.stopPropagation(); swap(at - 1, -1); });
    lb.querySelector(".lb__next").addEventListener("click", (e) => { e.stopPropagation(); swap(at + 1, 1); });
    lb.addEventListener("click", (e) => { if (e.target === lb || e.target.classList.contains("lb__fig")) close(); });
    // swipe left/right on touch screens
    let sx = null, sy = 0;
    lb.addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    lb.addEventListener("touchend", (e) => {
      if (sx === null) return;
      const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; sx = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) swap(at + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
    });
    document.addEventListener("keydown", (e) => {
      if (lb.hidden) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") swap(at - 1, -1);
      if (e.key === "ArrowRight") swap(at + 1, 1);
    });

    // only one video with sound at a time
    const vids = $$("video[controls]");
    vids.forEach((v) => v.addEventListener("play", () => { if (!v.muted) vids.forEach((o) => { if (o !== v && !o.muted) o.pause(); }); }));

    reveal();
  }
})();
