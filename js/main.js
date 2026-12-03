/* ==========================================================
   projects data — split into highlighted & other assorted
   (videos are automatically shown first inside the modal)
   ========================================================== */
const PROJECTS = [
  /* ---------- highlighted ---------- */
  {
    id: "chess-robot",
    group: "highlighted",
    title: "chess-playing physical robot",
    stack: "c++ / vex robotics / solidworks / 3d printing / vscode",
    thumb: "assets/img/chess-topdown.jpg",
    summary: "xy gantry robot that plays physical chess. one player moves pieces by hand; the other inputs moves with a vex controller.",
    intro: "chess-playing robot that uses an xy gantry system built with 4 vex motors, solidworks-modeled parts, 3d-printed hardware, and a silicone-backed gripper. one player makes a move, the other uses a controller to make theirs.",
    bullets: [
      { text: "joysticks pick start and end squares, with buttons to declare captures and confirm moves, while the vex brain runs the clock and an led shows whose turn it is" },
      { text: "uses 2 motors for the xy gantry and 2 for the claw, along with encoders, a distance sensor, and a bumper switch for homing and turn timing" },
      { text: "went through 3 mechanical iterations in solidworks — fixed rod binding and track wobble by leaving one rack side unconstrained and adding bearings" },
      { text: "switched to absolute positioning with closed-loop encoder control, plus out-of-bounds recovery and emergency shutdown in c++", sub: true }
    ],
    links: [],
    media: [
      { type: "video", src: "assets/video/chess-robot-2.mp4", caption: "gantry move execution demo" },
      { type: "video", src: "assets/video/chess-robot-1.mp4", caption: "chess-playing physical robot in action" },
      { type: "image", src: "assets/img/chess-topdown.jpg", caption: "top-down gantry and chessboard assembly" },
      { type: "image", src: "assets/img/chess-gear-cad.jpg", caption: "solidworks pinion & gear housing cad", light: true },
      { type: "image", src: "assets/img/chess-brain-cad.jpg", caption: "solidworks vex brain stand cad", light: true }
    ]
  },
  {
    id: "dinobot",
    group: "highlighted",
    title: "dinobot",
    stack: "c++ / arduino / servo / photoresistor / tinkercad",
    thumb: "assets/img/dino-2.jpg",
    summary: "arduino bot that plays the chrome dino game using a photoresistor on the screen and a servo over the spacebar. high score: 623.",
    intro: "arduino uno wired to a photoresistor taped to the laptop screen and a micro servo taped over the spacebar.",
    bullets: [
      { text: "when a cactus passes the sensor, the light reading spikes past a threshold calibrated in the serial monitor" },
      { text: "micro servo taps the spacebar using non-blocking millis() timing and a short cooldown between jumps" },
      { text: "modeled the circuit schematic and 5-part bom in tinkercad" },
      { text: "next: adding a second sensor to duck under birds and scaling jump timing as the game speeds up" }
    ],
    links: [
      { label: "code (.ino)", href: "assets/files/Dino_Bot.ino", download: true },
      { label: "schematic (pdf)", href: "assets/files/dinobot-schematic.pdf" },
      { label: "bom (.csv)", href: "assets/files/dinobot-bom.csv", download: true }
    ],
    media: [
      { type: "video", src: "assets/video/dinobot-run.mp4", caption: "dinobot playing on its own" },
      { type: "image", src: "assets/img/dino-2.jpg", caption: "the full setup" },
      { type: "image", src: "assets/img/dino-1.jpg", caption: "servo taped over the spacebar" },
      { type: "image", src: "assets/img/dino-tinkercad.png", caption: "tinkercad circuit", light: true },
      { type: "image", src: "assets/img/dino-sensor.png", caption: "photoresistor calibration readings" },
      { type: "image", src: "assets/img/dino-game.png", caption: "high score 623", light: true }
    ]
  },
  {
    id: "proximity-alarm",
    group: "highlighted",
    title: "proximity alarm",
    stack: "c++ / arduino / hc-sr04 / 16x2 lcd / piezo / tinkercad",
    thumb: "assets/img/prox-2.jpg",
    summary: "arduino parking sensor that shows live distance in cm on a 16x2 lcd and beeps faster as objects get closer.",
    intro: "breadboard distance alert built with an hc-sr04 ultrasonic sensor, 16x2 lcd, and piezo buzzer.",
    bullets: [
      { text: "reads distance in cm from ultrasonic pulse time-of-flight and prints it live on a 16x2 lcd" },
      { text: "piezo buzzer speeds up from 2s to 1s, 0.5s, and 0.1s once an object gets under 50 / 20 / 10 cm" },
      { text: "wired with a 10k potentiometer for lcd contrast and split into modular c++ functions" }
    ],
    links: [
      { label: "code (.ino)", href: "assets/files/ProximityAlarm.ino", download: true },
      { label: "schematic (pdf)", href: "assets/files/proximity-alarm-schematic.pdf" },
      { label: "bom (.csv)", href: "assets/files/proximity-alarm-bom.csv", download: true }
    ],
    media: [
      { type: "video", src: "assets/video/prox-demo-1.mp4", caption: "demo — beeping speeds up" },
      { type: "video", src: "assets/video/prox-demo-2.mp4", caption: "demo — distance response" },
      { type: "video", src: "assets/video/prox-demo-3.mp4", caption: "demo — sheet of paper obstacle" },
      { type: "video", src: "assets/video/prox-demo-4.mp4", caption: "demo — close range alert" },
      { type: "image", src: "assets/img/prox-2.jpg", caption: "reading 55 cm" },
      { type: "image", src: "assets/img/prox-1.jpg", caption: "top-down wiring" },
      { type: "image", src: "assets/img/prox-3.jpg", caption: "lcd close-up" },
      { type: "image", src: "assets/img/prox-tinkercad.png", caption: "tinkercad circuit", light: true }
    ]
  },

  /* ---------- other assorted ---------- */
  {
    id: "arduino-speaker-box",
    group: "assorted",
    title: "arduino speaker box",
    stack: "c++ / arduino ide / arduino uno / autocad / sketchup / audacity 4.0",
    thumb: "assets/img/speaker-box.jpg",
    summary: "goose-themed horn speaker box wired to an arduino and breadboard amplifier, playing custom audio clips edited in audacity.",
    intro: "tapered cardboard horn enclosure with a breadboard audio amplifier and microcontroller mounted on top.",
    bullets: [
      { text: "modeled the horn enclosure and panel cutouts in autocad and sketchup" },
      { text: "wired the microcontroller, amplifier board, and speaker driver on a breadboard" },
      { text: "edited and formatted sound clips in audacity 4.0 for playback from the arduino" }
    ],
    links: [],
    media: [
      { type: "image", src: "assets/img/speaker-box.jpg", caption: "assembled honk-honk speaker box & breadboard amp" },
      { type: "image", src: "assets/img/speaker-circuit.jpg", caption: "speaker driver & breadboard amplifier circuit" },
      { type: "image", src: "assets/img/speaker-art.jpg", caption: "hand-drawn waterloo goose side panel" }
    ]
  },
  {
    id: "vex-drifter",
    group: "assorted",
    title: "vex iq drifter robot",
    stack: "c++ / vex robotics / vex iq / optical & bumper sensors",
    thumb: "assets/img/drifter-front.jpg",
    summary: "vex iq drifter with rear omni wheels that stops on detecting blue to run preset turns, drives, and screen messages.",
    intro: "vex iq robot pairing front grip wheels with rear omni wheels, programmed in c++ with optical, distance, and bumper sensors.",
    bullets: [
      { text: "stops when the color sensor sees blue, then runs programmed moves like fixed-angle turns, set-distance drives, and brain screen messages" },
      { text: "uses the vex bumper switch, distance sensor, optical sensor, and vex brain" },
      { text: "rear omni wheels let the back end slide smoothly through tight turns" }
    ],
    links: [],
    media: [
      { type: "image", src: "assets/img/drifter-front.jpg", caption: "front view — bumper bar, distance sensor & omni rear wheels" },
      { type: "image", src: "assets/img/drifter-top.jpg", caption: "top-down view — vex iq brain, sensors & wiring" }
    ]
  },
  {
    id: "keychain",
    group: "assorted",
    title: "machined keychain",
    stack: "solidworks / lathe / mill / bandsaw / drill press / machine shop",
    thumb: "assets/img/keychain-assembled.jpg",
    summary: "aluminum fidget-gear keychain modeled in solidworks and machined from stock on the lathe, mill, bandsaw, and drill press.",
    intro: "custom aluminum keychain built from raw bar stock with a 3d-printed gear inside.",
    bullets: [
      { text: "cut aluminum stock on the bandsaw and turned the cylindrical clevis on the manual lathe" },
      { text: "milled the clevis flats and drilled and countersunk the 3-hole side plates on the mill and drill press" },
      { text: "modeled the full assembly in solidworks with a purple fidget gear and ping pong paddle charm" }
    ],
    links: [],
    media: [
      { type: "image", src: "assets/img/keychain-assembled.jpg", caption: "finished machined aluminum keychain with purple gear" },
      { type: "image", src: "assets/img/keychain-cad.jpg", caption: "solidworks isometric cad assembly", light: true },
      { type: "image", src: "assets/img/keychain-parts.jpg", caption: "machined & countersunk side plates and turned clevis" },
      { type: "image", src: "assets/img/keychain-lathe.jpg", caption: "manual lathe turning (microweily ty-1630s)" },
      { type: "image", src: "assets/img/keychain-mill.jpg", caption: "vertical milling machine with dro" },
      { type: "image", src: "assets/img/keychain-bandsaw.jpg", caption: "bandsaw cutting, filing & bench prep" }
    ]
  },
  {
    id: "vex-pong-game",
    group: "assorted",
    title: "vex pong game",
    stack: "c++ / arduino ide / arduino nano / git / lcd / breadboard / circuitry",
    thumb: "",
    videoThumb: "assets/video/pong-demo.mp4",
    summary: "breadboard ping pong game running on an arduino nano and lcd screen, written in c++.",
    intro: "playable lcd ping pong game wired on a breadboard with an arduino nano.",
    bullets: [
      { text: "wired the arduino nano, lcd display, and paddle controls on a breadboard" },
      { text: "wrote the ball movement, paddle collisions, score tracking, and screen updates in c++ (arduino ide)" },
      { text: "tracked code changes and bug fixes with git" }
    ],
    links: [],
    media: [
      { type: "video", src: "assets/video/pong-demo.mp4", caption: "hardware lcd pong gameplay demo" }
    ]
  },
  {
    id: "pinball-machine",
    group: "assorted",
    title: "pinball machine",
    stack: "autocad / sketchup / circuitry / prototyping",
    thumb: "assets/img/pinball-cabinet.jpg",
    summary: "tabletop cardboard pinball machine drafted in autocad and sketchup with mechanical flippers and custom switch circuitry.",
    intro: "tabletop pinball machine built from layered cardboard with wired targets and a ball return tray.",
    bullets: [
      { text: "drafted playfield dimensions and cut sheets in autocad and modeled the cabinet in sketchup" },
      { text: "wired target switches and lighting circuitry across the playfield" },
      { text: "built the flippers, angled deck, and front ball-return slot" }
    ],
    links: [],
    media: [
      { type: "video", src: "assets/video/pinball-demo.mp4", caption: "pinball machine gameplay demo" },
      { type: "image", src: "assets/img/pinball-cabinet.jpg", caption: "cabinet body & ball-return tray" },
      { type: "image", src: "assets/img/pinball-build.jpg", caption: "fabrication workbench & cutout pieces" }
    ]
  },
  {
    id: "marble-launcher",
    group: "assorted",
    title: "marble launcher",
    stack: "autocad / sketchup / prototyping / woodworking",
    thumb: "assets/img/marble-side.jpg",
    summary: "wooden elastic-band marble catapult with adjustable stop-rod heights to change launch angle and distance.",
    intro: "wooden marble launcher drafted in autocad and sketchup with selectable stop-bar positions.",
    bullets: [
      { text: "drafted part dimensions in autocad and checked arm clearances in sketchup" },
      { text: "drilled multiple stop-rod holes in the uprights to adjust launch angle and range" },
      { text: "assembled the wood frame with metal l-brackets, rubber-band drive, and marble cup" }
    ],
    links: [],
    media: [
      { type: "image", src: "assets/img/marble-side.jpg", caption: "side view — adjustable stop-rod holes & arm" },
      { type: "image", src: "assets/img/marble-front.jpg", caption: "front view — frame brackets & elastic drive" }
    ]
  },
  {
    id: "popsicle-bridge",
    group: "assorted",
    title: "popsicle bridge",
    stack: "autocad / sketchup / structural design",
    thumb: "assets/img/bridge-loadtest.jpg",
    summary: "x-braced popsicle stick crane/bridge modeled in cad that held 25+ lbs on the school load tester.",
    intro: "popsicle stick truss bridge and tower designed in autocad and sketchup and tested under heavy hanging weights.",
    bullets: [
      { text: "designed triangular x-bracing in autocad and sketchup to spread tension and compression across the joints" },
      { text: "added diagonal struts between the vertical tower and top beam to support the overhang" },
      { text: "held 25+ lb barbell plates on the tdj bridge & crane tester" }
    ],
    links: [],
    media: [
      { type: "image", src: "assets/img/bridge-loadtest.jpg", caption: "holding 25+ lbs on the tdj bridge & crane tester" },
      { type: "image", src: "assets/img/bridge-full.jpg", caption: "completed truss bridge & tower assembly" },
      { type: "image", src: "assets/img/bridge-tower.jpg", caption: "vertical x-braced truss column" },
      { type: "image", src: "assets/img/bridge-beam.jpg", caption: "top truss beam assembly on drafting sheet" }
    ]
  }
];

/* ==========================================================
   subtle slow partial-letter glitch (only on the me name)
   ========================================================== */
const GLYPHS = "0123456789abcdef#%&*";

function initNameGlitch() {
  const host = document.querySelector("#me .hero-name[data-glitch]");
  if (!host || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const raw = host.textContent;
  host.textContent = "";
  const chars = [];

  for (const ch of raw) {
    const span = document.createElement("span");
    span.className = "g-char";
    span.textContent = ch === " " ? "\u00a0" : ch;
    span.dataset.orig = ch;
    host.appendChild(span);
    if (ch !== " ") chars.push(span);
  }

  let busy = false;

  function triggerSlowGlitch() {
    if (busy || document.hidden) return;
    busy = true;

    const count = Math.min(chars.length, 3 + (Math.random() < 0.45 ? 1 : 0));
    const pool = [...chars];
    const picked = [];
    for (let i = 0; i < count; i++) {
      const idx = (Math.random() * pool.length) | 0;
      picked.push(pool.splice(idx, 1)[0]);
    }

    picked.forEach((span) => {
      span.style.width = `${span.getBoundingClientRect().width}px`;
    });

    const states = picked.map((span, i) => ({
      span,
      startStep: i,
      stepsLeft: 3 + ((Math.random() * 2) | 0)
    }));

    let tick = 0;
    const timer = setInterval(() => {
      let active = 0;
      states.forEach((st) => {
        if (tick < st.startStep) {
          active++;
          return;
        }
        if (st.stepsLeft > 0) {
          st.span.textContent = GLYPHS[(Math.random() * GLYPHS.length) | 0];
          st.stepsLeft--;
          active++;
        } else {
          st.span.textContent = st.span.dataset.orig;
          st.span.style.width = "";
        }
      });

      tick++;
      if (active === 0) {
        clearInterval(timer);
        picked.forEach((span) => {
          span.textContent = span.dataset.orig;
          span.style.width = "";
        });
        busy = false;
      }
    }, 105);
  }

  host.addEventListener("mouseenter", triggerSlowGlitch);
}

/* ==========================================================
   dancing dino click -> toggle between engineering & personal bio
   ========================================================== */
function initDinoToggle() {
  const textEl = document.getElementById("bio-swap-text");
  const dinoBtn = document.getElementById("dancing-dino");
  if (!textEl || !dinoBtn) return;

  const defaultText = textEl.textContent;
  const personalText = "outside of engineering, i'm chasing a top 100 getting over it speedrun, playing ping pong 24/7 in cmh & rev lounge, and perfecting my protein shake recipe.";
  let showingPersonal = false;

  dinoBtn.addEventListener("click", () => {
    showingPersonal = !showingPersonal;
    textEl.textContent = showingPersonal ? personalText : defaultText;
    dinoBtn.setAttribute("aria-pressed", String(showingPersonal));
  });
}

/* ==========================================================
   experience timeline conditional left + right edge fade
   ========================================================== */
function initTimelineFade() {
  const wrap = document.getElementById("timeline-wrap");
  if (!wrap) return;

  const update = () => {
    const maxScroll = Math.max(0, wrap.scrollWidth - wrap.clientWidth);
    const hasLeft = wrap.scrollLeft > 4;
    const hasRight = wrap.scrollLeft < maxScroll - 4;
    wrap.style.setProperty("--fade-l", hasLeft ? "7%" : "0%");
    wrap.style.setProperty("--fade-r", hasRight ? "90%" : "100%");
  };

  wrap.addEventListener("scroll", update, { passive: true });
  wrap.addEventListener("wheel", (e) => {
    if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
    e.preventDefault();
    wrap.scrollLeft += e.deltaY;
  }, { passive: false });
  addEventListener("resize", update, { passive: true });
  update();
}

/* ==========================================================
   dual projects lists + scroll blur (only blurs when scrolled!)
   ========================================================== */
function bindProjectList(listEl, groupName) {
  if (!listEl) return;
  const items = PROJECTS
    .map((p, idx) => ({ p, idx }))
    .filter(({ p }) => p.group === groupName);

  listEl.innerHTML = items.map(({ p, idx }) => `
    <li class="project-card" data-project-idx="${idx}">
      <div class="project-card-inner">
        <div class="project-thumb">
          ${p.thumb
            ? `<img src="${p.thumb}" alt="${p.title}" loading="lazy">`
            : p.videoThumb
              ? `<video src="${p.videoThumb}#t=0.5" muted playsinline preload="metadata"></video>`
              : `<span class="project-thumb-placeholder">soon</span>`}
        </div>
        <div class="project-meta">
          <h3 class="project-title">${p.title}</h3>
          <p class="project-stack">${p.stack}</p>
          <p class="project-summary">${p.summary}</p>
          <button type="button" class="project-view-btn" data-open-project="${idx}">view project</button>
        </div>
      </div>
    </li>
  `).join("");

  const viewport = listEl.closest(".projects-viewport");
  const topFade = viewport?.querySelector(".projects-fade-top");
  const bottomFade = viewport?.querySelector(".projects-fade-bottom");
  const cards = [...listEl.querySelectorAll(".project-card")];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function updateEffects() {
    const scrollTop = listEl.scrollTop;
    const maxScroll = Math.max(0, listEl.scrollHeight - listEl.clientHeight);
    const scrolledDown = scrollTop > 4;

    topFade?.classList.toggle("active", scrolledDown);
    bottomFade?.classList.toggle("hidden", maxScroll <= 4 || scrollTop >= maxScroll - 6);

    if (reduced) return;

    const listRect = listEl.getBoundingClientRect();
    const centerY = listRect.top + listRect.height * 0.5;
    const halfH = listRect.height * 0.5 || 1;

    cards.forEach((card) => {
      const r = card.getBoundingClientRect();
      const cardCenter = r.top + r.height * 0.5;
      const distNorm = Math.max(-1, Math.min(1, (cardCenter - centerY) / halfH));
      const absNorm = Math.abs(distNorm);

      // keep top card crisp when not scrolled
      let blurPx = 0;
      let opacity = 1;
      let scale = 1 - absNorm * 0.022;
      let rotateX = -distNorm * 1.6;
      let translateZ = (1 - absNorm) * 8;

      if (scrolledDown) {
        // gentle blur + fade only as card crosses the top cut edge
        const topDist = r.top - listRect.top;
        const cutZone = 46;
        if (topDist < cutZone) {
          const t = Math.max(0, Math.min(1, (cutZone - topDist) / (cutZone + 40)));
          blurPx = t * 1.8;
          opacity = Math.max(0.52, 1 - t * 0.42);
        }
      }

      // subtle bottom fade for cards below the fold
      const bottomDist = listRect.bottom - r.bottom;
      if (bottomDist < 0 && maxScroll > 4) {
        const bt = Math.max(0, Math.min(1, -bottomDist / 110));
        opacity = Math.min(opacity, Math.max(0.62, 1 - bt * 0.28));
      }

      card.style.transform = `translateZ(${translateZ.toFixed(1)}px) rotateX(${rotateX.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      card.style.opacity = opacity.toFixed(3);
      card.style.filter = blurPx > 0.08 ? `blur(${blurPx.toFixed(2)}px)` : "";
    });
  }

  let raf = 0;
  const schedule = () => {
    if (raf) return;
    raf = requestAnimationFrame(() => {
      raf = 0;
      updateEffects();
    });
  };

  listEl.addEventListener("scroll", schedule, { passive: true });
  addEventListener("resize", schedule, { passive: true });
  updateEffects();

  listEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-open-project]");
    if (!btn) return;
    openProjectModal(PROJECTS[+btn.dataset.openProject]);
  });
}

function renderProjects() {
  bindProjectList(document.getElementById("projects-highlighted"), "highlighted");
  bindProjectList(document.getElementById("projects-assorted"), "assorted");
}

/* ==========================================================
   project detail modal with < > media carousel (video first)
   ========================================================== */
const modalEl = document.getElementById("project-modal");
const modalStage = document.getElementById("modal-media-stage");
const modalPrev = document.getElementById("modal-prev");
const modalNext = document.getElementById("modal-next");
const modalMeta = document.getElementById("modal-media-meta");
const modalCaption = document.getElementById("modal-media-caption");
const modalCounter = document.getElementById("modal-media-counter");
const modalTitle = document.getElementById("modal-title");
const modalStack = document.getElementById("modal-stack");
const modalBody = document.getElementById("modal-body");
const modalLinks = document.getElementById("modal-links");
const modalClose = document.getElementById("modal-close");

let currentProject = null;
let currentMedia = [];
let currentMediaIdx = 0;

function stopActiveVideo() {
  const v = modalStage?.querySelector("video");
  if (v) {
    v.pause();
    v.removeAttribute("src");
    v.load();
  }
}

function renderModalMedia(idx) {
  if (!modalStage) return;
  stopActiveVideo();

  if (!currentMedia.length) {
    modalStage.classList.remove("light-bg");
    modalStage.innerHTML = `<span class="modal-media-empty">media coming soon</span>`;
    modalPrev.hidden = true;
    modalNext.hidden = true;
    modalMeta.hidden = true;
    return;
  }

  currentMediaIdx = (idx + currentMedia.length) % currentMedia.length;
  const item = currentMedia[currentMediaIdx];

  modalStage.classList.toggle("light-bg", Boolean(item.light));
  if (item.type === "video") {
    const posterAttr = currentProject?.thumb ? ` poster="${currentProject.thumb}"` : "";
    modalStage.innerHTML = `<video src="${item.src}"${posterAttr} controls autoplay muted loop playsinline preload="auto"></video>`;
  } else {
    modalStage.innerHTML = `<img src="${item.src}" alt="${item.caption || ""}">`;
  }

  const multi = currentMedia.length > 1;
  modalPrev.hidden = !multi;
  modalNext.hidden = !multi;
  modalMeta.hidden = false;
  modalCaption.textContent = item.caption || "";
  modalCounter.textContent = `${currentMediaIdx + 1} / ${currentMedia.length}`;
}

function openProjectModal(project) {
  if (!project || !modalEl) return;
  currentProject = project;

  const videos = (project.media || []).filter((m) => m.type === "video");
  const others = (project.media || []).filter((m) => m.type !== "video");
  currentMedia = [...videos, ...others];
  currentMediaIdx = 0;

  modalTitle.textContent = project.title;
  modalStack.textContent = project.stack;

  const bulletsHtml = (project.bullets || []).map((b) => `
    <div class="modal-bullet${b.sub ? " sub" : ""}">
      <span aria-hidden="true">&gt;</span>
      <span>${b.text}</span>
    </div>
  `).join("");

  modalBody.innerHTML = `
    ${project.intro ? `<p class="modal-intro">${project.intro}</p>` : ""}
    <div class="modal-bullets">${bulletsHtml}</div>
  `;

  modalLinks.innerHTML = (project.links || []).map((l) =>
    `<a href="${l.href}" ${l.download ? "download" : 'target="_blank" rel="noopener noreferrer"'}>${l.label}</a>`
  ).join("");

  renderModalMedia(0);

  modalEl.classList.add("open");
  modalEl.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeProjectModal() {
  if (!modalEl || !modalEl.classList.contains("open")) return;
  stopActiveVideo();
  modalEl.classList.remove("open");
  modalEl.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

function initModal() {
  if (!modalEl) return;
  modalPrev?.addEventListener("click", () => renderModalMedia(currentMediaIdx - 1));
  modalNext?.addEventListener("click", () => renderModalMedia(currentMediaIdx + 1));
  modalClose?.addEventListener("click", closeProjectModal);
  modalEl.addEventListener("click", (e) => {
    if (e.target === modalEl) closeProjectModal();
  });

  addEventListener("keydown", (e) => {
    if (!modalEl.classList.contains("open")) return;
    if (e.key === "Escape") closeProjectModal();
    else if (e.key === "ArrowLeft" && currentMedia.length > 1) renderModalMedia(currentMediaIdx - 1);
    else if (e.key === "ArrowRight" && currentMedia.length > 1) renderModalMedia(currentMediaIdx + 1);
  });
}

/* ==========================================================
   ASCII corner art (one per section, animates while visible)
   ========================================================== */
const RAMP = " .,-~:;=!*#$@";

function render3D(points, cols, rows, A, B, zoom, C = 0) {
  const out = new Array(cols * rows).fill(" ");
  const zb = new Float32Array(cols * rows);
  const cA = Math.cos(A), sA = Math.sin(A), cB = Math.cos(B), sB = Math.sin(B), cC = Math.cos(C), sC = Math.sin(C);
  const K2 = 5, K1 = cols * zoom;
  for (let p = 0; p < points.length; p += 6) {
    const x0 = points[p], y0 = points[p + 1], nx0 = points[p + 3], ny0 = points[p + 4];
    let x = x0 * cC - y0 * sC, y = x0 * sC + y0 * cC, z = points[p + 2];
    let nx = nx0 * cC - ny0 * sC, ny = nx0 * sC + ny0 * cC, nz = points[p + 5];
    let y1 = y * cA - z * sA, z1 = y * sA + z * cA;
    let ny1 = ny * cA - nz * sA, nz1 = ny * sA + nz * cA;
    let x2 = x * cB + z1 * sB, z2 = -x * sB + z1 * cB;
    let nx2 = nx * cB + nz1 * sB, nz2 = -nx * sB + nz1 * cB;
    const ooz = 1 / (z2 + K2);
    const xp = (cols / 2 + K1 * ooz * x2) | 0;
    const yp = (rows / 2 - K1 * ooz * y1 * 0.5) | 0;
    if (xp < 0 || xp >= cols || yp < 0 || yp >= rows) continue;
    const L = ny1 * 0.55 + nx2 * -0.45 - nz2 * 0.7;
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
  const holes = Array.from({ length: 6 }, (_, k) => [0.7 * Math.cos((k * Math.PI) / 3), 0.7 * Math.sin((k * Math.PI) / 3)]);
  const Rh = 0.15;
  const inHole = (x, y) => holes.some(([hx, hy]) => (x - hx) ** 2 + (y - hy) ** 2 < Rh * Rh);
  const N = 520;
  for (let i = 0; i < N; i++) {
    const t = (i / N) * Math.PI * 2;
    const c = Math.cos(t), s = Math.sin(t), r = R(t);
    for (let rr = Rin; rr <= r; rr += 0.03) {
      if (inHole(rr * c, rr * s)) continue;
      push(rr * c, rr * s, h, 0, 0, 1);
      push(rr * c, rr * s, -h, 0, 0, -1);
    }
    if (i % 3 === 0)
      for (const [hx, hy] of holes)
        for (let z = -h; z <= h; z += 0.06) push(hx + Rh * c, hy + Rh * s, z, -c, -s, 0);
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

function torusPoints() {
  const pts = [];
  const R1 = 0.42, R2 = 1.05;
  for (let theta = 0; theta < Math.PI * 2; theta += 0.14) {
    const ct = Math.cos(theta), st = Math.sin(theta);
    for (let phi = 0; phi < Math.PI * 2; phi += 0.08) {
      const cp = Math.cos(phi), sp = Math.sin(phi);
      const cx = R2 + R1 * ct;
      pts.push(cx * cp, cx * sp, R1 * st, ct * cp, ct * sp, st);
    }
  }
  return new Float32Array(pts);
}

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
      const isBg = (i) => px[i + 3] < 20 || (bgTol > 0 && (255 - Math.min(px[i], px[i + 1], px[i + 2]) < bgTol));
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

function imageAscii(srcCanvas, cols, rows, angle, { tone = "light", fill = 0.9 } = {}) {
  const c = imageAscii.c || (imageAscii.c = document.createElement("canvas"));
  c.width = cols; c.height = rows;
  const x = c.getContext("2d", { willReadFrequently: true });
  x.clearRect(0, 0, cols, rows);
  x.save();
  x.translate(cols / 2, rows / 2);
  x.scale(1, 0.5);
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
  const figs = [...document.querySelectorAll("[data-ascii]")];
  if (!figs.length) return;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const items = [];

  for (const fig of figs) {
    const pre = fig.querySelector("pre");
    if (!pre) continue;
    const kind = fig.dataset.ascii;
    const cols = +fig.dataset.cols || 64;
    const rows = +fig.dataset.rows || 32;
    let draw;

    if (kind === "gear") {
      const pts = gearPoints(12);
      draw = (t) => { pre.textContent = render3D(pts, cols, rows, 0.5 + Math.sin(t * 0.5) * 0.2, -0.4 + Math.sin(t * 0.3) * 0.2, 1.4, t * 0.6); };
    } else if (kind === "torus") {
      const pts = torusPoints();
      draw = (t) => { pre.textContent = render3D(pts, cols, rows, 0.6 + t * 0.45, t * 0.32, 1.35, 0); };
    } else {
      const key = fig.dataset.src;
      const src = await loadMaskedImage((typeof ASCII_SRC !== "undefined" && ASCII_SRC[key]) || key, { bgTol: +fig.dataset.tol || 26 });
      const tone = fig.dataset.tone || "light";
      draw = kind === "spin"
        ? (t) => { pre.textContent = imageAscii(src, cols, rows, t * 0.5, { tone }); }
        : (t) => { pre.textContent = imageAscii(src, cols, rows, Math.sin(t * 1.3) * 0.1 - 0.05, { tone, fill: 0.92 }); };
    }

    draw(0);
    items.push({ fig, draw, visible: true });
  }

  if (still) return;

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const match = items.find((it) => it.fig === entry.target);
        if (match) match.visible = entry.isIntersecting;
      });
    }, { rootMargin: "100px" });
    items.forEach((it) => io.observe(it.fig));
  }

  const t0 = performance.now();
  setInterval(() => {
    if (document.hidden) return;
    const t = (performance.now() - t0) / 1000;
    items.forEach((it) => {
      if (it.visible) it.draw(t);
    });
  }, 48);
}

/* ==========================================================
   boot
   ========================================================== */
initNameGlitch();
initDinoToggle();
initTimelineFade();
renderProjects();
initModal();
initAscii();
