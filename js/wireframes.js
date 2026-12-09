/* ==========================================================
   3D Wireframe Project Banners (Retina Canvas 2D CAD Engine)
   10 custom procedural 3D wireframe models with slow 360° spin
   ========================================================== */
(() => {
  class MeshBuilder {
    constructor() {
      this.edges = []; // [x1, y1, z1, x2, y2, z2, accent(0|1)]
    }

    line(a, b, accent = 0) {
      this.edges.push([a[0], a[1], a[2], b[0], b[1], b[2], accent ? 1 : 0]);
    }

    polyline(pts, closed = false, accent = 0) {
      for (let i = 0; i < pts.length - 1; i++) {
        this.line(pts[i], pts[i + 1], accent);
      }
      if (closed && pts.length > 2) {
        this.line(pts[pts.length - 1], pts[0], accent);
      }
    }

    _rotPt(p, rx, ry, rz) {
      let [x, y, z] = p;
      if (rx) {
        const c = Math.cos(rx), s = Math.sin(rx);
        const ny = y * c - z * s, nz = y * s + z * c;
        y = ny; z = nz;
      }
      if (ry) {
        const c = Math.cos(ry), s = Math.sin(ry);
        const nx = x * c + z * s, nz = -x * s + z * c;
        x = nx; z = nz;
      }
      if (rz) {
        const c = Math.cos(rz), s = Math.sin(rz);
        const nx = x * c - y * s, ny = x * s + y * c;
        x = nx; y = ny;
      }
      return [x, y, z];
    }

    box(cx, cy, cz, w, h, d, accent = 0, rx = 0, ry = 0, rz = 0) {
      const hw = w / 2, hh = h / 2, hd = d / 2;
      const raw = [
        [-hw, -hh, -hd], [hw, -hh, -hd], [hw, hh, -hd], [-hw, hh, -hd],
        [-hw, -hh,  hd], [hw, -hh,  hd], [hw, hh,  hd], [-hw, hh,  hd]
      ];
      const v = raw.map((p) => {
        const r = (rx || ry || rz) ? this._rotPt(p, rx, ry, rz) : p;
        return [r[0] + cx, r[1] + cy, r[2] + cz];
      });
      const idx = [
        [0,1],[1,2],[2,3],[3,0],
        [4,5],[5,6],[6,7],[7,4],
        [0,4],[1,5],[2,6],[3,7]
      ];
      for (const [i, j] of idx) this.line(v[i], v[j], accent);
    }

    frustum(cx, cy, cz, w1, h1, w2, h2, len, axis = "z", accent = 0) {
      const hl = len / 2;
      const hw1 = w1 / 2, hh1 = h1 / 2;
      const hw2 = w2 / 2, hh2 = h2 / 2;
      let v;
      if (axis === "z") {
        v = [
          [cx - hw1, cy - hh1, cz - hl], [cx + hw1, cy - hh1, cz - hl],
          [cx + hw1, cy + hh1, cz - hl], [cx - hw1, cy + hh1, cz - hl],
          [cx - hw2, cy - hh2, cz + hl], [cx + hw2, cy - hh2, cz + hl],
          [cx + hw2, cy + hh2, cz + hl], [cx - hw2, cy + hh2, cz + hl]
        ];
      } else {
        v = [
          [cx - hl, cy - hh1, cz - hw1], [cx - hl, cy - hh1, cz + hw1],
          [cx - hl, cy + hh1, cz + hw1], [cx - hl, cy + hh1, cz - hw1],
          [cx + hl, cy - hh2, cz - hw2], [cx + hl, cy - hh2, cz + hw2],
          [cx + hl, cy + hh2, cz + hw2], [cx + hl, cy + hh2, cz - hw2]
        ];
      }
      const idx = [
        [0,1],[1,2],[2,3],[3,0],
        [4,5],[5,6],[6,7],[7,4],
        [0,4],[1,5],[2,6],[3,7]
      ];
      for (const [i, j] of idx) this.line(v[i], v[j], accent);
    }

    ring(cx, cy, cz, r, segs = 16, axis = "y", accent = 0) {
      const pts = [];
      for (let i = 0; i < segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        const c = Math.cos(a) * r, s = Math.sin(a) * r;
        if (axis === "y") pts.push([cx + c, cy, cz + s]);
        else if (axis === "x") pts.push([cx, cy + c, cz + s]);
        else pts.push([cx + c, cy + s, cz]);
      }
      this.polyline(pts, true, accent);
      return pts;
    }

    cyl(cx, cy, cz, r, h, segs = 14, axis = "y", accent = 0, ribs = 4) {
      const hh = h / 2;
      let p1, p2;
      if (axis === "y") {
        p1 = this.ring(cx, cy - hh, cz, r, segs, "y", accent);
        p2 = this.ring(cx, cy + hh, cz, r, segs, "y", accent);
      } else if (axis === "x") {
        p1 = this.ring(cx - hh, cy, cz, r, segs, "x", accent);
        p2 = this.ring(cx + hh, cy, cz, r, segs, "x", accent);
      } else {
        p1 = this.ring(cx, cy, cz - hh, r, segs, "z", accent);
        p2 = this.ring(cx, cy, cz + hh, r, segs, "z", accent);
      }
      const step = Math.max(1, Math.round(segs / ribs));
      for (let i = 0; i < segs; i += step) {
        this.line(p1[i], p2[i], accent);
      }
    }

    arc(cx, cy, cz, r, a0, a1, segs = 12, plane = "xz", accent = 0) {
      const pts = [];
      for (let i = 0; i <= segs; i++) {
        const a = a0 + (i / segs) * (a1 - a0);
        const c = Math.cos(a) * r, s = Math.sin(a) * r;
        if (plane === "xz") pts.push([cx + c, cy, cz + s]);
        else if (plane === "xy") pts.push([cx + c, cy + s, cz]);
        else pts.push([cx, cy + c, cz + s]);
      }
      this.polyline(pts, false, accent);
    }

    grid(cx, cy, cz, w, d, nx, nz, accent = 0) {
      const x0 = cx - w / 2, z0 = cz - d / 2;
      for (let i = 0; i <= nx; i++) {
        const x = x0 + (i / nx) * w;
        this.line([x, cy, z0], [x, cy, z0 + d], accent);
      }
      for (let j = 0; j <= nz; j++) {
        const z = z0 + (j / nz) * d;
        this.line([x0, cy, z], [x0 + w, cy, z], accent);
      }
    }

    gear(cx, cy, cz, rIn, rOut, h, teeth = 10, axis = "z", accent = 1) {
      const hh = h / 2;
      const front = [], back = [];
      const steps = teeth * 4;
      for (let i = 0; i < steps; i++) {
        const a = (i / steps) * Math.PI * 2;
        const m = i % 4;
        const r = (m === 1 || m === 2) ? rOut : rIn;
        const c = Math.cos(a) * r, s = Math.sin(a) * r;
        if (axis === "z") {
          front.push([cx + c, cy + s, cz + hh]);
          back.push([cx + c, cy + s, cz - hh]);
        } else if (axis === "y") {
          front.push([cx + c, cy + hh, cz + s]);
          back.push([cx + c, cy - hh, cz + s]);
        } else {
          front.push([cx + hh, cy + c, cz + s]);
          back.push([cx - hh, cy + c, cz + s]);
        }
      }
      this.polyline(front, true, accent);
      this.polyline(back, true, accent);
      for (let i = 0; i < steps; i += 2) {
        this.line(front[i], back[i], accent);
      }
      this.cyl(cx, cy, cz, rIn * 0.42, h, 10, axis, accent, 3);
    }

    chessPiece(cx, cy, cz, scale = 1, accent = 0) {
      const r0 = 0.08 * scale, r1 = 0.045 * scale, h = 0.24 * scale;
      this.ring(cx, cy, cz, r0, 8, "y", accent);
      this.ring(cx, cy + h * 0.55, cz, r1, 8, "y", accent);
      this.ring(cx, cy + h * 0.85, cz, r0 * 0.72, 8, "y", accent);
      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2;
        const c = Math.cos(a), s = Math.sin(a);
        this.line([cx + c * r0, cy, cz + s * r0], [cx + c * r1, cy + h * 0.55, cz + s * r1], accent);
        this.line([cx + c * r1, cy + h * 0.55, cz + s * r1], [cx + c * r0 * 0.72, cy + h * 0.85, cz + s * r0 * 0.72], accent);
      }
      this.line([cx, cy + h * 0.85, cz], [cx, cy + h * 1.05, cz], accent);
    }
  }

  /* ==========================================================
     10 Custom Project Wireframe Models
     ========================================================== */
  const MODELS = {
    /* 1. Chess-Playing Physical Robot: XY gantry + chessboard + rack-and-pinion claw */
    "chess-robot": () => {
      const m = new MeshBuilder();
      // Base frame & chessboard
      m.box(0, -0.58, 0, 2.25, 0.14, 2.25, 0);
      m.grid(0, -0.50, 0, 1.72, 1.72, 6, 6, 0);

      // 4 vertical corner gantry columns
      const px = 1.02, pz = 1.02;
      m.box(-px, 0.05, -pz, 0.12, 1.24, 0.12, 0);
      m.box( px, 0.05, -pz, 0.12, 1.24, 0.12, 0);
      m.box(-px, 0.05,  pz, 0.12, 1.24, 0.12, 0);
      m.box( px, 0.05,  pz, 0.12, 1.24, 0.12, 0);

      // Top perimeter rails (Y-axis rails)
      m.box(-px, 0.64, 0, 0.12, 0.10, 2.16, 0);
      m.box( px, 0.64, 0, 0.12, 0.10, 2.16, 0);
      m.box(0, 0.64, -pz, 2.16, 0.10, 0.12, 0);
      m.box(0, 0.64,  pz, 2.16, 0.10, 0.12, 0);

      // Moving X-gantry bridge (gold accent)
      const gz = -0.15;
      m.box(0, 0.68, gz - 0.10, 2.08, 0.09, 0.08, 1);
      m.box(0, 0.68, gz + 0.10, 2.08, 0.09, 0.08, 1);

      // Carriage + vertical rack-and-pinion mast + gripper claw
      const gx = 0.22;
      m.box(gx, 0.68, gz, 0.34, 0.22, 0.34, 1);
      // Rack mast descending toward board
      m.box(gx, 0.26, gz, 0.09, 0.84, 0.09, 1);
      // Pinion gear on carriage
      m.gear(gx + 0.19, 0.66, gz, 0.09, 0.13, 0.06, 8, "x", 1);
      // Claw fingers
      m.line([gx - 0.04, -0.16, gz], [gx - 0.17, -0.26, gz], 1);
      m.line([gx - 0.17, -0.26, gz], [gx - 0.11, -0.40, gz], 1);
      m.line([gx + 0.04, -0.16, gz], [gx + 0.17, -0.26, gz], 1);
      m.line([gx + 0.17, -0.26, gz], [gx + 0.11, -0.40, gz], 1);

      // Chess pieces on the board
      m.chessPiece(gx, -0.50, gz, 0.95, 1);
      m.chessPiece(-0.46, -0.50, 0.42, 0.9, 0);
      m.chessPiece(0.54, -0.50, -0.54, 0.9, 0);
      m.chessPiece(-0.52, -0.50, -0.32, 0.85, 0);

      // Side VEX Brain stand
      m.box(1.36, -0.22, 0.45, 0.38, 0.56, 0.48, 0);
      return m.edges;
    },

    /* 2. DinoBot: Laptop screen with Dino/Cactus + Servo over spacebar + Arduino Uno */
    "dinobot": () => {
      const m = new MeshBuilder();
      // Laptop keyboard deck
      m.box(0, -0.52, 0.18, 2.20, 0.11, 1.48, 0);
      // Keyboard grid + spacebar highlighted
      m.grid(0, -0.46, 0.06, 1.72, 0.72, 8, 3, 0);
      m.box(0, -0.45, 0.52, 0.86, 0.05, 0.16, 1);

      // Laptop screen tilted slightly back
      m.box(0, 0.20, -0.62, 2.20, 1.36, 0.07, 0, -0.16, 0, 0);
      m.box(0, 0.20, -0.58, 1.94, 1.12, 0.02, 0, -0.16, 0, 0);

      // Chrome Dino wireframe silhouette on screen (gold)
      const sz = -0.54;
      m.polyline([
        [-0.58, -0.05, sz], [-0.58, 0.16, sz], [-0.46, 0.16, sz],
        [-0.46, 0.38, sz], [-0.26, 0.38, sz], [-0.26, 0.24, sz],
        [-0.36, 0.24, sz], [-0.36, 0.14, sz], [-0.30, 0.14, sz],
        [-0.30, -0.05, sz], [-0.38, -0.05, sz], [-0.38, -0.20, sz],
        [-0.46, -0.20, sz], [-0.46, -0.05, sz], [-0.52, -0.05, sz],
        [-0.52, -0.20, sz], [-0.58, -0.20, sz], [-0.58, -0.05, sz]
      ], false, 1);
      // Cactus on screen
      m.polyline([
        [0.42, -0.20, sz], [0.42, 0.20, sz], [0.49, 0.20, sz], [0.49, -0.20, sz]
      ], true, 1);
      m.line([0.34, 0.08, sz], [0.34, -0.02, sz], 1);
      m.line([0.34, -0.02, sz], [0.42, -0.02, sz], 1);
      m.line([0.56, 0.12, sz], [0.56, 0.02, sz], 1);
      m.line([0.56, 0.02, sz], [0.49, 0.02, sz], 1);
      // Ground horizon line
      m.line([-0.85, -0.22, sz], [0.85, -0.22, sz], 0);

      // Photoresistor taped on screen
      m.cyl(0.18, 0.0, -0.50, 0.09, 0.06, 10, "z", 1, 2);

      // Micro servo mounted beside spacebar with arm hovering over spacebar
      m.box(0.68, -0.32, 0.56, 0.30, 0.26, 0.20, 1);
      m.cyl(0.58, -0.32, 0.56, 0.07, 0.08, 10, "x", 1, 2);
      m.box(0.32, -0.32, 0.54, 0.52, 0.06, 0.09, 1, 0, 0, 0.14);

      // Arduino Uno board beside laptop
      m.box(-1.38, -0.48, 0.22, 0.56, 0.10, 0.82, 0);
      m.box(-1.46, -0.40, -0.14, 0.18, 0.12, 0.16, 0);
      // Jumper wire from Arduino to servo
      m.polyline([
        [-1.12, -0.44, 0.35], [-0.85, -0.18, 0.85], [0.55, -0.22, 0.66]
      ], false, 1);
      return m.edges;
    },

    /* 3. Proximity Alarm: Breadboard + HC-SR04 Ultrasonic + 16x2 LCD + Sound Waves */
    "proximity-alarm": () => {
      const m = new MeshBuilder();
      // Main breadboard
      m.box(0, -0.52, 0.10, 2.30, 0.14, 1.10, 0);
      m.grid(0, -0.44, 0.10, 2.04, 0.84, 10, 4, 0);

      // 16x2 LCD module (left-front)
      m.box(-0.56, -0.18, 0.26, 1.06, 0.50, 0.16, 0);
      m.box(-0.56, -0.18, 0.35, 0.86, 0.30, 0.02, 1);

      // HC-SR04 Ultrasonic sensor (right, facing forward)
      m.box(0.58, -0.14, 0.05, 0.86, 0.44, 0.09, 0);
      m.cyl(0.37, -0.14, 0.20, 0.16, 0.24, 14, "z", 1, 4);
      m.cyl(0.79, -0.14, 0.20, 0.16, 0.24, 14, "z", 1, 4);

      // Pulsing ultrasonic wave arcs radiating from HC-SR04 (gold)
      m.arc(0.58, -0.14, 0.34, 0.34, Math.PI * 0.22, Math.PI * 0.78, 12, "xz", 1);
      m.arc(0.58, -0.14, 0.34, 0.62, Math.PI * 0.22, Math.PI * 0.78, 14, "xz", 1);
      m.arc(0.58, -0.14, 0.34, 0.90, Math.PI * 0.24, Math.PI * 0.76, 16, "xz", 1);

      // Piezo buzzer cylinder + Arduino Uno behind breadboard
      m.cyl(-0.02, -0.34, -0.18, 0.16, 0.22, 12, "y", 1, 4);
      m.box(-0.35, -0.46, -0.78, 1.16, 0.14, 0.68, 0);
      m.box(-0.84, -0.36, -0.78, 0.18, 0.14, 0.22, 0);
      return m.edges;
    },

    /* 4. Arduino Speaker Box: Tapered goose horn enclosure + speaker cone + top breadboard */
    "arduino-speaker-box": () => {
      const m = new MeshBuilder();
      // Tapered trapezoidal horn box (narrow back, wide front mouth)
      m.frustum(0, -0.10, 0.05, 0.82, 0.76, 1.48, 1.24, 1.95, "z", 0);
      // Inner baffle / acoustic rim at front mouth
      m.box(0, -0.10, 1.02, 1.32, 1.08, 0.04, 1);

      // Speaker driver cone inside mouth
      m.cyl(0, -0.10, -0.25, 0.28, 0.18, 14, "z", 1, 4);
      m.ring(0, -0.10, 0.35, 0.44, 16, "z", 1);
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        m.line(
          [Math.cos(a) * 0.28, -0.10 + Math.sin(a) * 0.28, -0.16],
          [Math.cos(a) * 0.44, -0.10 + Math.sin(a) * 0.44, 0.35],
          1
        );
      }

      // Acoustic sound wave arcs coming out of the horn
      m.arc(0, -0.10, 1.08, 0.42, Math.PI * 0.24, Math.PI * 0.76, 12, "xz", 1);
      m.arc(0, -0.10, 1.08, 0.72, Math.PI * 0.24, Math.PI * 0.76, 14, "xz", 1);

      // Top-mounted breadboard + Arduino amp circuit
      m.box(0, 0.56, -0.22, 0.88, 0.12, 0.62, 0);
      m.box(-0.18, 0.66, -0.22, 0.36, 0.10, 0.38, 1);
      m.cyl(0.24, 0.66, -0.22, 0.09, 0.14, 10, "y", 1, 3);
      return m.edges;
    },

    /* 5. VEX IQ Drifter Robot: Chassis + VEX brain + front bumper + grip/omni wheels */
    "vex-drifter": () => {
      const m = new MeshBuilder();
      // Main chassis frame
      m.box(0, -0.18, 0, 1.32, 0.28, 1.76, 0);
      // VEX IQ Brain mounted on top
      m.box(0, 0.16, -0.08, 0.92, 0.34, 0.78, 1);
      // Brain LCD screen detail
      m.box(0, 0.34, -0.08, 0.56, 0.02, 0.38, 1);

      // Front bumper bar + optical/distance sensors
      m.box(0, -0.24, 1.04, 1.48, 0.14, 0.14, 1);
      m.line([-0.55, -0.24, 0.88], [-0.55, -0.24, 1.04], 1);
      m.line([ 0.55, -0.24, 0.88], [ 0.55, -0.24, 1.04], 1);
      // Twin front distance sensor eyes
      m.cyl(-0.22, 0.02, 0.88, 0.10, 0.14, 10, "z", 1, 3);
      m.cyl( 0.22, 0.02, 0.88, 0.10, 0.14, 10, "z", 1, 3);

      // 4 wheels (front grip wheels + rear omni wheels with rollers)
      const wx = 0.86, wz = 0.56, wr = 0.36;
      m.cyl(-wx, -0.24,  wz, wr, 0.22, 14, "x", 0, 6);
      m.cyl( wx, -0.24,  wz, wr, 0.22, 14, "x", 0, 6);
      m.cyl(-wx, -0.24, -wz, wr, 0.24, 14, "x", 1, 8);
      m.cyl( wx, -0.24, -wz, wr, 0.24, 14, "x", 1, 8);
      // Axles
      m.line([-wx, -0.24,  wz], [wx, -0.24,  wz], 0);
      m.line([-wx, -0.24, -wz], [wx, -0.24, -wz], 0);
      return m.edges;
    },

    /* 6. Machined Keychain: Machined aluminum side plates + turned clevis + internal fidget gear + keyring */
    "keychain": () => {
      const m = new MeshBuilder();
      // Front and back machined 3-hole side plates
      const pz = 0.22;
      m.box(0, -0.08,  pz, 0.96, 1.32, 0.09, 0);
      m.box(0, -0.08, -pz, 0.96, 1.32, 0.09, 0);

      // 3 countersunk fastener pins / holes through plates
      for (const hy of [-0.52, -0.08, 0.36]) {
        m.cyl(0, hy, 0, 0.09, 0.56, 10, "z", 0, 3);
      }

      // Internal 3D-printed fidget gear sandwiched between the plates (gold accent)
      m.gear(0, -0.08, 0, 0.44, 0.58, 0.26, 12, "z", 1);

      // Turned cylindrical clevis at top
      m.cyl(0, 0.72, 0, 0.24, 0.30, 14, "y", 0, 4);
      m.box(0, 0.62, 0, 0.56, 0.14, 0.36, 0);

      // Split keyring loop at top (gold)
      m.ring(0, 1.12, 0, 0.28, 18, "z", 1);
      m.ring(0, 1.12, 0, 0.23, 18, "z", 0);
      return m.edges;
    },

    /* 7. Arduino Pong Game: Breadboard + LCD with Pong paddles/ball + Arduino Uno + 2 paddle dials */
    "arduino-pong-game": () => {
      const m = new MeshBuilder();
      // Main breadboard
      m.box(0, -0.44, 0.08, 2.34, 0.14, 1.24, 0);
      // Raised 16x2 LCD display frame in center
      m.box(0, -0.04, 0.06, 1.54, 0.66, 0.16, 0);
      m.box(0, -0.04, 0.15, 1.32, 0.44, 0.02, 1);

      // Pong game elements on LCD screen (gold)
      const sz = 0.17;
      // Left paddle
      m.box(-0.52, -0.06, sz, 0.07, 0.22, 0.02, 1);
      // Right paddle
      m.box( 0.52,  0.04, sz, 0.07, 0.22, 0.02, 1);
      // Center dashed net
      m.line([0, -0.22, sz], [0, -0.10, sz], 0);
      m.line([0, -0.04, sz], [0,  0.08, sz], 0);
      m.line([0,  0.14, sz], [0,  0.20, sz], 0);
      // Ball + motion trail
      m.box(0.14, 0.02, sz, 0.09, 0.09, 0.02, 1);
      m.line([-0.14, -0.08, sz], [0.06, 0.00, sz], 1);

      // Two potentiometer / paddle control knobs on front corners
      m.cyl(-0.90, -0.22, 0.42, 0.16, 0.30, 12, "y", 1, 4);
      m.cyl( 0.90, -0.22, 0.42, 0.16, 0.30, 12, "y", 1, 4);

      // Arduino Uno mounted behind
      m.box(0, -0.40, -0.82, 1.28, 0.14, 0.74, 0);
      m.box(-0.56, -0.30, -0.82, 0.20, 0.14, 0.22, 0);
      return m.edges;
    },

    /* 8. Pinball Machine: Sloped cabinet + backbox + playfield bumpers + twin flippers + ball */
    "pinball-machine": () => {
      const m = new MeshBuilder();
      // Main sloped playfield cabinet
      const tilt = 0.16;
      m.box(0, -0.26, 0.08, 1.56, 0.42, 2.26, 0, tilt, 0, 0);
      // Upright backbox scoreboard at rear
      m.box(0, 0.52, -0.96, 1.56, 0.96, 0.38, 0);
      m.box(0, 0.56, -0.76, 1.24, 0.56, 0.02, 1);

      // 3 pop bumpers on upper playfield (gold)
      m.cyl(-0.34, 0.08, -0.32, 0.16, 0.16, 12, "y", 1, 4);
      m.cyl( 0.34, 0.08, -0.32, 0.16, 0.16, 12, "y", 1, 4);
      m.cyl( 0.00, 0.02,  0.05, 0.16, 0.16, 12, "y", 1, 4);

      // Twin mechanical flippers at bottom of playfield (gold)
      m.box(-0.30, -0.14, 0.72, 0.46, 0.09, 0.11, 1, tilt,  0.34, 0);
      m.box( 0.30, -0.14, 0.72, 0.46, 0.09, 0.11, 1, tilt, -0.34, 0);

      // Side shooter lane & spring plunger
      m.line([0.58, -0.02, -0.75], [0.58, -0.24, 1.05], 0);
      m.cyl(0.66, -0.24, 1.28, 0.07, 0.40, 10, "z", 1, 3);

      // Pinball sphere (crossed rings)
      m.ring(-0.08, -0.05, 0.36, 0.10, 12, "y", 1);
      m.ring(-0.08, -0.05, 0.36, 0.10, 12, "x", 1);
      return m.edges;
    },

    /* 9. Marble Launcher: Wooden frame + uprights with stop-rod holes + catapult arm + cup + elastic */
    "marble-launcher": () => {
      const m = new MeshBuilder();
      // Base frame rails
      m.box(0, -0.62, -0.52, 1.96, 0.14, 0.16, 0);
      m.box(0, -0.62,  0.52, 1.96, 0.14, 0.16, 0);
      m.box(-0.90, -0.62, 0, 0.16, 0.14, 1.20, 0);
      m.box( 0.90, -0.62, 0, 0.16, 0.14, 1.20, 0);

      // Two vertical uprights with angled brace struts
      m.box(-0.18, 0.05, -0.52, 0.16, 1.32, 0.14, 0);
      m.box(-0.18, 0.05,  0.52, 0.16, 1.32, 0.14, 0);
      m.line([-0.18, 0.56, -0.52], [-0.84, -0.55, -0.52], 0);
      m.line([-0.18, 0.56,  0.52], [-0.84, -0.55,  0.52], 0);
      m.line([-0.18, 0.56, -0.52], [ 0.55, -0.55, -0.52], 0);
      m.line([-0.18, 0.56,  0.52], [ 0.55, -0.55,  0.52], 0);

      // Top crossbar & adjustable stop-rod (gold)
      m.box(-0.18, 0.66, 0, 0.14, 0.12, 1.18, 0);
      m.cyl(-0.18, 0.34, 0, 0.05, 1.24, 10, "z", 1, 3);

      // Pivoted catapult throwing arm + marble cup (gold)
      m.cyl(0.45, -0.48, 0, 0.05, 1.14, 10, "z", 0, 3);
      m.box(0.02, 0.04, 0, 1.48, 0.10, 0.14, 1, 0, 0, -0.68);
      // Marble cup at top of arm
      m.cyl(-0.56, 0.56, 0, 0.18, 0.18, 12, "y", 1, 4);
      // Marble inside cup
      m.ring(-0.56, 0.66, 0, 0.11, 12, "x", 1);
      m.ring(-0.56, 0.66, 0, 0.11, 12, "z", 1);

      // Elastic rubber band tension lines
      m.line([-0.18, 0.58, -0.34], [0.12, -0.06, -0.08], 1);
      m.line([-0.18, 0.58,  0.34], [0.12, -0.06,  0.08], 1);
      return m.edges;
    },

    /* 10. Popsicle Bridge: X-braced truss tower + cantilevered truss beam + hanging barbell plates */
    "popsicle-bridge": () => {
      const m = new MeshBuilder();
      // Horizontal top truss beam (4 bays of X-bracing)
      const bw = 2.40, bh = 0.38, bd = 0.44, by = 0.48;
      const bays = 4;
      const x0 = -bw / 2;
      // Top & bottom chords
      for (const sy of [-bh / 2, bh / 2]) {
        for (const sz of [-bd / 2, bd / 2]) {
          m.line([x0, by + sy, sz], [x0 + bw, by + sy, sz], 0);
        }
      }
      // Vertical posts & X-bracing along both front and back faces
      for (let i = 0; i <= bays; i++) {
        const x = x0 + (i / bays) * bw;
        m.line([x, by - bh / 2, -bd / 2], [x, by + bh / 2, -bd / 2], 0);
        m.line([x, by - bh / 2,  bd / 2], [x, by + bh / 2,  bd / 2], 0);
        m.line([x, by - bh / 2, -bd / 2], [x, by - bh / 2,  bd / 2], 0);
        m.line([x, by + bh / 2, -bd / 2], [x, by + bh / 2,  bd / 2], 0);
        if (i < bays) {
          const xn = x0 + ((i + 1) / bays) * bw;
          for (const sz of [-bd / 2, bd / 2]) {
            m.line([x, by - bh / 2, sz], [xn, by + bh / 2, sz], 0);
            m.line([x, by + bh / 2, sz], [xn, by - bh / 2, sz], 0);
          }
        }
      }

      // Vertical X-braced support tower column (right side)
      const tx = 0.52, tw = 0.46, tyTop = by - bh / 2, tyBot = -0.68;
      const tiers = 3;
      for (const sx of [-tw / 2, tw / 2]) {
        for (const sz of [-bd / 2, bd / 2]) {
          m.line([tx + sx, tyBot, sz], [tx + sx, tyTop, sz], 0);
        }
      }
      for (let j = 0; j < tiers; j++) {
        const y1 = tyBot + (j / tiers) * (tyTop - tyBot);
        const y2 = tyBot + ((j + 1) / tiers) * (tyTop - tyBot);
        for (const sz of [-bd / 2, bd / 2]) {
          m.line([tx - tw / 2, y1, sz], [tx + tw / 2, y1, sz], 0);
          m.line([tx - tw / 2, y1, sz], [tx + tw / 2, y2, sz], 0);
          m.line([tx + tw / 2, y1, sz], [tx - tw / 2, y2, sz], 0);
        }
      }
      // Diagonal cantilever support struts from tower to overhanging beam
      m.line([tx - tw / 2, -0.18, -bd / 2], [-0.45, tyTop, -bd / 2], 1);
      m.line([tx - tw / 2, -0.18,  bd / 2], [-0.45, tyTop,  bd / 2], 1);

      // Hanging load strap + 185 lb barbell plates suspended from overhang (gold)
      const lx = -0.82;
      m.line([lx, tyTop, -0.10], [lx, -0.22, -0.10], 1);
      m.line([lx, tyTop,  0.10], [lx, -0.22,  0.10], 1);
      m.cyl(lx, -0.46, -0.07, 0.34, 0.08, 16, "z", 1, 4);
      m.cyl(lx, -0.46,  0.07, 0.34, 0.08, 16, "z", 1, 4);
      m.ring(lx, -0.46, 0.11, 0.11, 10, "z", 1);
      return m.edges;
    }
  };

  /* ==========================================================
     Renderer & Visibility-Gated Animation Loop
     ========================================================== */
  function createBannerInstance(canvas, projectId, index) {
    const build = MODELS[projectId];
    if (!build) return null;
    const edges = build();
    const ctx = canvas.getContext("2d");
    const phase = index * 0.65;
    const card = canvas.closest(".work-card");

    let width = 0;
    let height = 0;
    let dpr = 1;

    function resize() {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const nw = Math.round(rect.width * dpr);
      const nh = Math.round(rect.height * dpr);
      if (canvas.width !== nw || canvas.height !== nh) {
        canvas.width = nw;
        canvas.height = nh;
      }
      width = rect.width;
      height = rect.height;
    }

    // Precompute faint blueprint turntable ring under model
    const floorRing = [];
    const ringSegs = 28;
    const ringR = 1.48;
    const floorY = -0.78;
    for (let i = 0; i < ringSegs; i++) {
      const a0 = (i / ringSegs) * Math.PI * 2;
      const a1 = ((i + 1) / ringSegs) * Math.PI * 2;
      floorRing.push([
        Math.cos(a0) * ringR, floorY, Math.sin(a0) * ringR,
        Math.cos(a1) * ringR, floorY, Math.sin(a1) * ringR
      ]);
    }

    const projected = new Array(edges.length);

    function draw(t) {
      if (!width || !height) resize();
      if (!width || !height) return;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.52;
      const scale = Math.min(width, height) * 0.44;
      const fov = 3.7;
      const zCam = 5.4;

      const ry = t * 0.48 + phase;
      const rx = 0.34 + Math.sin(t * 0.35 + phase) * 0.05;
      const cyR = Math.cos(ry), syR = Math.sin(ry);
      const cxR = Math.cos(rx), sxR = Math.sin(rx);

      const project = (x, y, z) => {
        // Rotate Y then X
        const x1 = x * cyR + z * syR;
        const z1 = -x * syR + z * cyR;
        const y2 = y * cxR - z1 * sxR;
        const z2 = y * sxR + z1 * cxR;
        const p = fov / (zCam - z2);
        return [cx + x1 * p * scale, cy - y2 * p * scale, z2];
      };

      // Subtle architectural blueprint turntable ring
      ctx.lineWidth = 0.85;
      ctx.strokeStyle = "rgba(255, 255, 255, 0.085)";
      ctx.beginPath();
      for (let i = 0; i < floorRing.length; i++) {
        const seg = floorRing[i];
        const a = project(seg[0], seg[1], seg[2]);
        const b = project(seg[3], seg[4], seg[5]);
        ctx.moveTo(a[0], a[1]);
        ctx.lineTo(b[0], b[1]);
      }
      ctx.stroke();

      // Project & depth-sort model edges
      for (let i = 0; i < edges.length; i++) {
        const e = edges[i];
        const a = project(e[0], e[1], e[2]);
        const b = project(e[3], e[4], e[5]);
        projected[i] = [a[0], a[1], b[0], b[1], (a[2] + b[2]) * 0.5, e[6]];
      }
      projected.sort((u, v) => u[4] - v[4]);

      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      for (let i = 0; i < projected.length; i++) {
        const [x1, y1, x2, y2, mz, accent] = projected[i];
        // Normalize depth roughly from [-1.6, 1.6] -> [0, 1]
        const depth = Math.max(0, Math.min(1, (mz + 1.6) / 3.2));
        if (accent) {
          const alpha = 0.34 + depth * 0.64;
          ctx.strokeStyle = `rgba(246, 200, 68, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1.15 + depth * 0.75;
        } else {
          const alpha = 0.16 + depth * 0.72;
          ctx.strokeStyle = `rgba(232, 237, 246, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 0.85 + depth * 0.65;
        }
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }

      ctx.restore();
    }

    return { canvas, card, resize, draw, visible: true };
  }

  window.initProjectWireframes = function initProjectWireframes() {
    const canvases = [...document.querySelectorAll("canvas.work-wireframe")];
    if (!canvases.length) return;

    const instances = canvases
      .map((c, idx) => createBannerInstance(c, c.dataset.wireframe, idx))
      .filter(Boolean);

    if (!instances.length) return;

    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Initial size + frame
    instances.forEach((inst) => {
      inst.resize();
      inst.draw(0.4);
    });

    if (reducedMotion) return;

    // Track visibility per canvas so off-screen canvases cost 0 CPU
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          const inst = instances.find((it) => it.canvas === entry.target);
          if (inst) inst.visible = entry.isIntersecting;
        });
      }, { rootMargin: "120px" });
      instances.forEach((inst) => io.observe(inst.canvas));
    }

    window.addEventListener("resize", () => {
      instances.forEach((inst) => inst.resize());
    }, { passive: true });

    const projectsPanel = document.getElementById("panel-projects");
    const t0 = performance.now();
    let lastTick = 0;

    function loop(now) {
      requestAnimationFrame(loop);
      if (document.hidden || document.body.classList.contains("modal-open")) return;
      if (projectsPanel && !projectsPanel.classList.contains("active")) return;
      if (now - lastTick < 24) return; // smooth ~40fps CAD rotation
      lastTick = now;
      const t = (now - t0) / 1000;
      for (let i = 0; i < instances.length; i++) {
        const inst = instances[i];
        if (!inst.visible) continue;
        // Skip redrawing while hovered and covered by real photo/video
        if (inst.card && inst.card.classList.contains("is-hovered")) continue;
        inst.draw(t);
      }
    }
    requestAnimationFrame(loop);
  };
})();
