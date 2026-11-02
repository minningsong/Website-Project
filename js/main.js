/* ==========================================================
   EDIT ME — your links live here (used on every page)
   ========================================================== */
const LINKS = {
  github:    "https://github.com/minningsong",
  linkedin:  "https://www.linkedin.com/in/minning-song/",
  instagram: "https://www.instagram.com/minningsong/",
  resume:   "assets/files/resume.pdf", // drop your resume PDF here
};

/* ---------- icons ---------- */
const ICON = {
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/><path d="M10 20v-5h4v5"/></svg>',
  projects: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6.5A1.5 1.5 0 0 1 4.5 5H9l2 2.5h8.5A1.5 1.5 0 0 1 21 9v9.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5z"/></svg>',
  blog: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8z"/><path d="M14 3v5h5M8.5 13h7M8.5 16.5h5"/></svg>',
  resume: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8z"/><path d="M14 3v5h5"/></svg>',
  github: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.4-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13M7.12 20.45H3.56V9h3.56zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6" fill="currentColor"/></svg>',
};

/* ---------- dock (bubbly magnifying menu) ---------- */
const NAV = [
  { href: "index.html", key: "home", label: "home" },
  { href: "projects.html", key: "projects", label: "projects" },
  { href: "blog.html", key: "blog", label: "blog" },
];
const page = document.body.dataset.page;

function buildDock() {
  const dock = document.createElement("nav");
  dock.className = "dock";
  dock.setAttribute("aria-label", "Main");
  dock.innerHTML =
    NAV.map((n, i) =>
      `<a href="${n.href}" class="${n.key === page ? "active" : ""}" data-key="${i + 1}" aria-label="${n.label}">${ICON[n.key]}<span class="tip">${n.label}</span></a>`
    ).join("");
  document.body.appendChild(dock);

  const items = [...dock.querySelectorAll("a")];
  const fine = matchMedia("(pointer: fine)").matches;
  if (fine) {
    dock.addEventListener("mousemove", (e) => {
      items.forEach((a) => {
        const r = a.getBoundingClientRect();
        const d = Math.abs(e.clientX - (r.left + r.width / 2));
        const s = 1 + 0.42 * Math.max(0, 1 - d / 120) ** 2;
        a.style.setProperty("--s", s.toFixed(3));
      });
    });
    dock.addEventListener("mouseleave", () => items.forEach((a) => a.style.setProperty("--s", 1)));
  }
  items.forEach((a) => a.addEventListener("click", () => a.classList.add("press")));

  // keyboard: 1-3 jump between pages
  addEventListener("keydown", (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey || /input|textarea/i.test(e.target.tagName)) return;
    const n = NAV[+e.key - 1];
    if (n && n.key !== page) location.href = n.href;
  });
}

/* ---------- social links ---------- */
function buildSocials() {
  document.querySelectorAll("[data-socials]").forEach((el) => {
    const set = [
      ["github", "GitHub"],
      ["linkedin", "LinkedIn"],
      ["instagram", "Instagram"]
    ];
    el.innerHTML =
      `<a class="pill" href="${LINKS.resume}" target="_blank" rel="noopener">${ICON.resume}Resume</a>` +
      set.map(([k, label]) => `<a class="social" href="${LINKS[k]}" target="_blank" rel="noopener">${ICON[k]}<span>${label}</span></a>`).join("");
  });
}

/* ---------- glitch / scramble text ---------- */
const GLYPHS = "0123456789ABCDEF#%&$@";
function scramble(el) {
  if (el._busy) return;
  el._busy = true;
  const target = el.dataset.text;
  const len = target.length;
  let frame = 0;
  const reveal = len * 2.2 + 8;
  const id = setInterval(() => {
    let out = "";
    for (let i = 0; i < len; i++) {
      const ch = target[i];
      if (ch === " " || frame > i * 2.2 + 8) out += ch;
      else out += GLYPHS[(Math.random() * GLYPHS.length) | 0];
    }
    el.textContent = out;
    if (++frame > reveal) { clearInterval(id); el.textContent = target; el._busy = false; }
  }, 32);
}
function initGlitch() {
  const els = document.querySelectorAll("[data-glitch]");
  els.forEach((el, i) => {
    el.dataset.text = el.textContent;
    setTimeout(() => scramble(el), 120 + i * 140);
    (el.closest("[data-glitch-host]") || el).addEventListener("mouseenter", () => scramble(el));
  });
  // every so often, a single random character flickers
  setInterval(() => {
    const el = els[(Math.random() * els.length) | 0];
    if (!el || el._busy || document.hidden) return;
    const t = el.dataset.text;
    const i = (Math.random() * t.length) | 0;
    if (t[i] === " ") return;
    el.textContent = t.slice(0, i) + GLYPHS[(Math.random() * 10) | 0] + t.slice(i + 1);
    setTimeout(() => { if (!el._busy) el.textContent = t; }, 110);
  }, 1400);
}

/* ==========================================================
   ASCII corner art
   ========================================================== */
const RAMP = " .,-~:;=!*#$@";

// 3D renderer for point clouds with normals
function render3D(points, cols, rows, A, B, zoom, C = 0) {
  const out = new Array(cols * rows).fill(" ");
  const zb = new Float32Array(cols * rows);
  const cA = Math.cos(A), sA = Math.sin(A), cB = Math.cos(B), sB = Math.sin(B), cC = Math.cos(C), sC = Math.sin(C);
  const K2 = 5, K1 = cols * zoom;
  for (let p = 0; p < points.length; p += 6) {
    // spin around the object's own Z axis by C
    const x0 = points[p], y0 = points[p + 1], nx0 = points[p + 3], ny0 = points[p + 4];
    let x = x0 * cC - y0 * sC, y = x0 * sC + y0 * cC, z = points[p + 2];
    let nx = nx0 * cC - ny0 * sC, ny = nx0 * sC + ny0 * cC, nz = points[p + 5];
    // rotate around X by A
    let y1 = y * cA - z * sA, z1 = y * sA + z * cA;
    let ny1 = ny * cA - nz * sA, nz1 = ny * sA + nz * cA;
    // rotate around Y by B
    let x2 = x * cB + z1 * sB, z2 = -x * sB + z1 * cB;
    let nx2 = nx * cB + nz1 * sB, nz2 = -nx * sB + nz1 * cB;
    const ooz = 1 / (z2 + K2);
    const xp = (cols / 2 + K1 * ooz * x2) | 0;
    const yp = (rows / 2 - K1 * ooz * y1 * 0.5) | 0;
    if (xp < 0 || xp >= cols || yp < 0 || yp >= rows) continue;
    const L = ny1 * 0.55 + nx2 * -0.45 - nz2 * 0.7; // light from top-left-front
    const idx = xp + yp * cols;
    if (ooz > zb[idx]) {
      zb[idx] = ooz;
      out[idx] = RAMP[Math.max(1, Math.min(RAMP.length - 1, ((L + 0.15) * 10) | 0))];
    }
  }
  let s = "";
  for (let r = 0; r < rows; r++) s += out.slice(r * cols, r * cols + cols).join("") + "\n";
  return s;
}

function gearPoints(teeth = 12) {
  const pts = [];
  const Rr = 1.0, Ht = 0.28, Rin = 0.38, h = 0.22;
  const R = (t) => Rr + Ht * Math.min(1, Math.max(0, (Math.cos(teeth * t) + 0.15) * 2.4));
  const push = (x, y, z, nx, ny, nz) => pts.push(x, y, z, nx, ny, nz);
  // six lightening holes so the spin reads clearly
  const holes = Array.from({ length: 6 }, (_, k) => [0.7 * Math.cos((k * Math.PI) / 3), 0.7 * Math.sin((k * Math.PI) / 3)]);
  const Rh = 0.15;
  const inHole = (x, y) => holes.some(([hx, hy]) => (x - hx) ** 2 + (y - hy) ** 2 < Rh * Rh);
  const N = 520;
  for (let i = 0; i < N; i++) {
    const t = (i / N) * Math.PI * 2;
    const c = Math.cos(t), s = Math.sin(t), r = R(t);
    // faces
    for (let rr = Rin; rr <= r; rr += 0.03) {
      if (inHole(rr * c, rr * s)) continue;
      push(rr * c, rr * s, h, 0, 0, 1);
      push(rr * c, rr * s, -h, 0, 0, -1);
    }
    // hole walls (normals point into the hole)
    if (i % 3 === 0)
      for (const [hx, hy] of holes)
        for (let z = -h; z <= h; z += 0.06) push(hx + Rh * c, hy + Rh * s, z, -c, -s, 0);
    // outer wall: normal from profile tangent
    const t2 = t + 0.002, r2 = R(t2);
    const tx = r2 * Math.cos(t2) - r * c, ty = r2 * Math.sin(t2) - r * s;
    const l = Math.hypot(tx, ty) || 1;
    for (let z = -h; z <= h; z += 0.05) {
      push(r * c, r * s, z, ty / l, -tx / l, 0);
      push(Rin * c, Rin * s, z, -c, -s, 0);
    }
  }
  return new Float32Array(pts);
}

// image → ascii, with flood-fill background removal so white-bg photos work
function loadMaskedImage(src, { size = 220, bgTol = 26 } = {}) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const s = size / Math.max(img.width, img.height);
      const w = Math.round(img.width * s), h = Math.round(img.height * s);
      const c = document.createElement("canvas");
      c.width = w; c.height = h;
      const x = c.getContext("2d", { willReadFrequently: true });
      x.drawImage(img, 0, 0, w, h);
      const d = x.getImageData(0, 0, w, h), px = d.data;
      const isBg = (i) => px[i + 3] < 20 || (255 - Math.min(px[i], px[i + 1], px[i + 2]) < bgTol);
      const seen = new Uint8Array(w * h), stack = [];
      for (let i = 0; i < w; i++) stack.push(i, i + (h - 1) * w);
      for (let j = 0; j < h; j++) stack.push(j * w, j * w + w - 1);
      while (stack.length) {
        const p = stack.pop();
        if (seen[p]) continue;
        seen[p] = 1;
        if (!isBg(p * 4)) continue;
        px[p * 4 + 3] = 0;
        const px0 = p % w;
        if (px0 > 0) stack.push(p - 1);
        if (px0 < w - 1) stack.push(p + 1);
        if (p >= w) stack.push(p - w);
        if (p < w * (h - 1)) stack.push(p + w);
      }
      x.putImageData(d, 0, 0);
      // crop to the object's bounding box so it fills the corner
      let x0 = w, y0 = h, x1 = 0, y1 = 0;
      for (let p = 0; p < w * h; p++)
        if (px[p * 4 + 3] > 0) {
          const qx = p % w, qy = (p / w) | 0;
          if (qx < x0) x0 = qx; if (qx > x1) x1 = qx; if (qy < y0) y0 = qy; if (qy > y1) y1 = qy;
        }
      const out = document.createElement("canvas");
      out.width = Math.max(1, x1 - x0 + 1); out.height = Math.max(1, y1 - y0 + 1);
      out.getContext("2d").drawImage(c, -x0, -y0);
      resolve(out);
    };
    img.src = src;
  });
}

// tone: "light" = bright parts dense, "contrast" = both very dark and very bright parts dense
function imageAscii(srcCanvas, cols, rows, angle, { tone = "light", fill = 0.9 } = {}) {
  const c = imageAscii.c || (imageAscii.c = document.createElement("canvas"));
  c.width = cols; c.height = rows;
  const x = c.getContext("2d", { willReadFrequently: true });
  x.clearRect(0, 0, cols, rows);
  x.save();
  x.translate(cols / 2, rows / 2);
  x.scale(1, 0.5); // characters are ~2x taller than wide
  x.rotate(angle);
  const k = (Math.min(cols, rows * 2) * fill) / Math.max(srcCanvas.width, srcCanvas.height);
  x.drawImage(srcCanvas, (-srcCanvas.width * k) / 2, (-srcCanvas.height * k) / 2, srcCanvas.width * k, srcCanvas.height * k);
  x.restore();
  const px = x.getImageData(0, 0, cols, rows).data;
  const ramp = " .:-=+*#%@";
  let s = "";
  for (let r = 0; r < rows; r++) {
    for (let q = 0; q < cols; q++) {
      const i = (r * cols + q) * 4, a = px[i + 3] / 255;
      if (a < 0.12) { s += " "; continue; }
      let lum = (0.3 * px[i] + 0.59 * px[i + 1] + 0.11 * px[i + 2]) / 255;
      if (tone === "contrast") lum = Math.abs(lum - 0.5) * 2;
      const v = a * (0.22 + 0.78 * lum);
      s += ramp[Math.max(1, Math.min(ramp.length - 1, Math.round(v * (ramp.length - 1))))];
    }
    s += "\n";
  }
  return s;
}

async function initAscii() {
  const fig = document.querySelector("[data-ascii]");
  if (!fig) return;
  const pre = fig.querySelector("pre");
  const kind = fig.dataset.ascii;
  const cols = +fig.dataset.cols || 64, rows = +fig.dataset.rows || 32;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let draw;

  if (kind === "gear") {
    const pts = gearPoints(12);
    draw = (t) => pre.textContent = render3D(pts, cols, rows, 0.5 + Math.sin(t * 0.5) * 0.2, -0.4 + Math.sin(t * 0.3) * 0.2, 1.4, t * 0.6);
  } else {
    const key = fig.dataset.src;
    const src = await loadMaskedImage((typeof ASCII_SRC !== "undefined" && ASCII_SRC[key]) || key, { bgTol: +fig.dataset.tol || 26 });
    const tone = fig.dataset.tone || "light";
    draw = kind === "spin"
      ? (t) => pre.textContent = imageAscii(src, cols, rows, t * 0.5, { tone })
      : (t) => pre.textContent = imageAscii(src, cols, rows, Math.sin(t * 1.3) * 0.1 - 0.05, { tone, fill: 0.92 });
  }

  const t0 = performance.now();
  draw(0);
  if (!still) setInterval(() => draw((performance.now() - t0) / 1000), 45);
}

/* ==========================================================
   project media viewer + lightbox
   ========================================================== */
function initViewers() {
  const lb = document.createElement("div");
  lb.className = "lightbox";
  lb.innerHTML = "<img alt=''>";
  lb.addEventListener("click", () => lb.classList.remove("open"));
  addEventListener("keydown", (e) => e.key === "Escape" && lb.classList.remove("open"));
  document.body.appendChild(lb);

  document.querySelectorAll(".viewer").forEach((v) => {
    const stage = v.querySelector(".stage");
    const cap = v.querySelector(".caption");
    const btns = [...v.querySelectorAll(".thumbs button")];
    const show = (b) => {
      btns.forEach((x) => x.classList.toggle("on", x === b));
      const { src, type, light } = b.dataset;
      stage.classList.toggle("light", "light" in b.dataset);
      stage.innerHTML = type === "video"
        ? `<video src="${src}" controls playsinline preload="metadata"></video>`
        : `<img src="${src}" alt="${b.title}">`;
      cap.textContent = b.title;
      const img = stage.querySelector("img");
      if (img) img.addEventListener("click", () => { lb.querySelector("img").src = src; lb.classList.add("open"); });
    };
    btns.forEach((b) => b.addEventListener("click", () => show(b)));
    if (btns[0]) show(btns[0]);

    // only fetch video thumbnails once the project is opened
    const project = v.closest(".project");
    const wake = () => v.querySelectorAll(".thumbs video").forEach((vid) => { vid.preload = "metadata"; vid.load(); });
    project?.addEventListener("mouseenter", wake, { once: true });
    project?.addEventListener("focusin", wake, { once: true });
  });

  const projects = [...document.querySelectorAll(".project")];
  // arriving via a link like projects.html#dinobot: open that one until the cursor moves off it
  const target = location.hash && document.querySelector(`.project#${CSS.escape(location.hash.slice(1))}`);
  if (target) {
    target.classList.add("open");
    const close = (e) => {
      if (target.contains(e.target)) return;
      target.classList.remove("open");
      removeEventListener("pointermove", close);
    };
    addEventListener("pointermove", close);
  }
  // touch screens have no hover: tap a row to toggle it
  if (matchMedia("(hover: none)").matches)
    projects.forEach((p) => p.addEventListener("click", (e) => {
      if (e.target.closest("a, button, summary, video, .more")) return;
      projects.forEach((q) => q !== p && q.classList.remove("open"));
      p.classList.toggle("open");
    }));
}

/* ---------- tiny C++ highlighter for the .ino drawers ---------- */
function highlight() {
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const re = /(\/\/.*$)|("(?:[^"\\]|\\.)*")|(#include|#define|\b(?:void|int|long|unsigned|float|bool|const|if|else|return|static|true|false)\b)|(\b\d+(?:\.\d+)?\b)|(\b[A-Za-z_]\w*(?=\())/gm;
  document.querySelectorAll("code.ino").forEach((el) => {
    const src = el.textContent;
    let out = "", last = 0, m;
    while ((m = re.exec(src))) {
      out += esc(src.slice(last, m.index));
      const cls = m[1] ? "c-c" : m[2] ? "c-s" : m[3] ? "c-k" : m[4] ? "c-n" : "c-f";
      out += `<span class="${cls}">${esc(m[0])}</span>`;
      last = re.lastIndex;
    }
    el.innerHTML = out + esc(src.slice(last));
  });
}

/* ---------- boot ---------- */
highlight();
buildDock();
buildSocials();
initGlitch();
initAscii();
initViewers();
