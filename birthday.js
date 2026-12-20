(() => {
  "use strict";

  // Customize your birthday letter message here:
  const LETTER_MESSAGE = `Dear Nandini,

Happy Birthday! ✨

From those eyes that say more than words ever could, to your iconic pout-paglu moments — you have a way of making everything around you feel brighter and softer.

I hope this year brings you endless laughter, all the lilies you love, and every single thing that makes you smile.

Stay exactly as wonderful as you are. 💜`;

  // ---------- 1 & 2. ASCII Pink Stargazer Lily Bouquet + Blue Butterfly ----------
  const petalLayer = document.getElementById("petal-layer");
  const lilyNote = document.getElementById("lily-note");
  const bloomAllBtn = document.getElementById("bloom-all");
  const bouquetCanvas = document.getElementById("lily-bouquet-canvas");

  const LILY_NOTES = [
    "Those eyes could genuinely stop time ✨",
    "Wishing you the softest, happiest year ahead, Nandini 🌸",
    "Certified pout-paglu & effortlessly adorable 💖",
    "Your smile makes every ordinary moment feel special 🤍",
    "You deserve all the pink lilies in the world today 🎂"
  ];

  function spawnPetals(count = 22) {
    if (!petalLayer) return;
    const glyphs = ["🌸", "🩷", "🪷", "✨", "🤍"];
    for (let i = 0; i < count; i++) {
      const el = document.createElement("span");
      el.className = "petal";
      el.textContent = glyphs[i % glyphs.length];
      el.style.left = `${Math.random() * 100}vw`;
      el.style.animationDuration = `${3.2 + Math.random() * 2.8}s`;
      el.style.animationDelay = `${Math.random() * 0.8}s`;
      el.style.fontSize = `${14 + Math.random() * 12}px`;
      petalLayer.appendChild(el);
      setTimeout(() => el.remove(), 6800);
    }
  }

  if (bouquetCanvas) {
    const bctx = bouquetCanvas.getContext("2d");
    const RAMP = ".:-=+*?7%8@0";
    let bw = 460, bh = 440;
    let points = [];
    let noteIdx = 0;

    // 3D camera / interaction state
    let rotY = 0.25;
    let rotX = 0.22;
    let velY = 0.004;
    let velX = 0;
    let dragging = false;
    let dragDist = 0;
    let lastPX = 0, lastPY = 0;
    let bloomPulse = 0;

    function addPoint(x, y, z, r, g, b, ch, group = "body") {
      points.push({ x, y, z, r, g, b, ch, group, phase: (x * 3.1 + z * 2.7 + y * 1.9) });
    }

    function shade(r, g, b, nx, ny, nz) {
      // Top-front-left studio key light + soft rim fill
      const key = Math.max(0, nx * -0.35 + ny * -0.68 + nz * 0.64);
      const fill = Math.max(0, nx * 0.5 + ny * 0.2 + nz * 0.4) * 0.28;
      const lum = 0.34 + key * 0.72 + fill;
      return [
        Math.min(255, Math.round(r * lum)),
        Math.min(255, Math.round(g * lum)),
        Math.min(255, Math.round(b * lum)),
      ];
    }

    function build3DBouquet() {
      points = [];

      // 1. Dense 3D Flared Pink Wrapping Paper Cone + Inner Tissue Collar
      const coneRows = 68;
      for (let i = 0; i <= coneRows; i++) {
        const v = i / coneRows; // 0 = top flared rim, 1 = bottom gathered skirt
        let y, rad;
        if (v < 0.74) {
          const t = v / 0.74;
          // Smooth trumpet flare at top, tapering to ribbon waist
          y = -0.10 + t * 0.84;
          rad = 0.86 * Math.pow(1 - t, 0.78) + 0.17 * t;
        } else {
          // Gathered bottom skirt below ribbon
          const t = (v - 0.74) / 0.26;
          y = 0.74 + t * 0.28;
          rad = 0.17 + Math.sin(t * 1.35) * 0.19;
        }
        const cols = Math.max(32, Math.round(rad * 128));
        for (let j = 0; j < cols; j++) {
          const a = (j / cols) * Math.PI * 2;
          // Crisp paper pleats
          const pleat = Math.sin(a * 11 + v * 2.2) * 0.036 * (1 - Math.abs(v - 0.74));
          const waveRim = v < 0.08 ? Math.sin(a * 6) * 0.035 * (1 - v / 0.08) : 0;
          const pr = rad + pleat;
          const x = Math.cos(a) * pr;
          const z = Math.sin(a) * pr;
          const py = y + waveRim;

          // White satin ribbon band around the waist (v ~ 0.70..0.77)
          if (v >= 0.70 && v <= 0.77) {
            const [sr, sg, sb] = shade(252, 240, 248, Math.cos(a), -0.15, Math.sin(a));
            addPoint(x * 1.05, py, z * 1.05, sr, sg, sb, "@", "wrap");
          } else {
            const foldShade = 0.88 + 0.18 * Math.cos(a * 11 + v * 2.2);
            const baseR = (228 - v * 48) * foldShade;
            const baseG = (132 - v * 36) * foldShade;
            const baseB = (172 - v * 32) * foldShade;
            const [sr, sg, sb] = shade(baseR, baseG, baseB, Math.cos(a), 0.12, Math.sin(a));
            const ch = v < 0.06 ? "@" : RAMP[Math.min(RAMP.length - 1, Math.floor((0.38 + 0.52 * (Math.sin(a * 11) * 0.5 + 0.5)) * RAMP.length))];
            addPoint(x, py, z, sr, sg, sb, ch, "wrap");
          }
        }
      }

      // 3D Tied White Satin Bow + Draped Tails
      for (let side = -1; side <= 1; side += 2) {
        for (let b = 0; b <= 24; b++) {
          const t = (b / 24) * Math.PI * 2;
          const lx = side * (0.04 + Math.sin(t * 0.5) * 0.13);
          const ly = 0.73 + Math.sin(t) * 0.045;
          const lz = 0.18 + Math.cos(t) * 0.03;
          addPoint(lx, ly, lz, 250, 238, 246, "@", "wrap");
        }
      }
      for (let t = 0; t < 28; t++) {
        const f = t / 27;
        addPoint(0.06 + f * 0.11, 0.75 + f * 0.30, 0.19 + Math.sin(f * 3) * 0.03, 248, 236, 245, "%", "wrap");
        addPoint(-0.05 - f * 0.09, 0.75 + f * 0.27, 0.19 + Math.cos(f * 2.5) * 0.03, 242, 228, 238, "%", "wrap");
      }

      // 2. Helper: 3D Spiral Blush/Champagne Rose tucked between lilies
      function add3DRose(cx, cy, cz, scale) {
        const pts = 95;
        for (let k = 0; k < pts; k++) {
          const f = k / pts;
          const a = k * 2.39996;
          const r = Math.sqrt(f) * 0.17 * scale;
          const x = cx + Math.cos(a) * r;
          const z = cz + Math.sin(a) * r;
          const y = cy - (1 - f) * 0.09 * scale + Math.sin(a * 3) * 0.015 * scale;
          const pr = Math.round(215 + f * 35);
          const pg = Math.round(135 + f * 65);
          const pb = Math.round(150 + f * 60);
          addPoint(x, y, z, pr, pg, pb, f > 0.7 ? "@" : "%", "flower");
        }
      }

      // 3. Helper: 3D Curled Lily Leaf
      function add3DLeaf(cx, cy, cz, yaw, pitch, scale) {
        const cyw = Math.cos(yaw), syw = Math.sin(yaw);
        for (let u = 0; u <= 10; u++) {
          const uf = u / 10;
          const len = uf * 0.36 * scale;
          const arch = -Math.sin(uf * Math.PI * 0.8) * 0.08 * scale + uf * pitch;
          const halfW = Math.sin(uf * Math.PI) * 0.085 * scale;
          const vs = Math.max(1, Math.round(halfW * 45));
          for (let v = -vs; v <= vs; v++) {
            const vf = v / vs;
            const lx = len;
            const lz = vf * halfW;
            const rx = lx * cyw - lz * syw;
            const rz = lx * syw + lz * cyw;
            const shadeF = 0.75 + 0.35 * (1 - Math.abs(vf));
            addPoint(cx + rx, cy + arch, cz + rz, Math.round(54 * shadeF), Math.round(108 * shadeF), Math.round(62 * shadeF), "*", "flower");
          }
        }
      }

      // Tuck lush foliage & blush roses all around the dome
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        add3DLeaf(Math.cos(a) * 0.42, -0.18, Math.sin(a) * 0.42, a, 0.06, 1.05);
      }
      add3DRose(-0.24, -0.34,  0.34, 0.95);
      add3DRose( 0.24, -0.34,  0.34, 0.95);
      add3DRose( 0.00, -0.26,  0.46, 0.90);
      add3DRose(-0.46, -0.20,  0.02, 0.90);
      add3DRose( 0.46, -0.20,  0.02, 0.90);
      add3DRose( 0.00, -0.38, -0.36, 0.95);

      // 4. High-Detail 3D Stargazer Lily
      function add3DLily(cx, cy, cz, scale, tiltX, tiltZ, rotOffset) {
        const cosX = Math.cos(tiltX), sinX = Math.sin(tiltX);
        const cosZ = Math.cos(tiltZ), sinZ = Math.sin(tiltZ);

        function placeLocal(lx, ly, lz, r, g, b, ch) {
          const y1 = ly * cosX - lz * sinX;
          const z1 = ly * sinX + lz * cosX;
          const x2 = lx * cosZ - y1 * sinZ;
          const y2 = lx * sinZ + y1 * cosZ;
          addPoint(cx + x2, cy + y2, cz + z1, r, g, b, ch, "flower");
        }

        // 6 sculpted, recurved 3D petals (high density)
        for (let p = 0; p < 6; p++) {
          const pa = rotOffset + (p * Math.PI) / 3;
          const cp = Math.cos(pa), sp = Math.sin(pa);

          for (let u = 0; u <= 16; u++) {
            const uf = u / 16; // 0 = throat, 1 = recurved tip
            const len = uf * 0.44 * scale;
            // Trumpet cup rising, then curling gracefully back at tip
            const archY = (-Math.sin(uf * Math.PI * 0.72) * 0.16 + Math.pow(uf, 2.4) * 0.13) * scale;
            const halfW = Math.sin(Math.pow(uf, 0.85) * Math.PI) * 0.135 * scale;
            const vSteps = Math.max(1, Math.round(halfW * 62));

            for (let v = -vSteps; v <= vSteps; v++) {
              const vf = vSteps === 0 ? 0 : v / vSteps;
              const wOff = vf * halfW;
              // Cupped cross-section + slight central rib crease
              const cupY = (vf * vf * 0.036 - Math.exp(-vf * vf * 18) * 0.012) * scale;

              const lx = cp * len - sp * wOff;
              const lz = sp * len + cp * wOff;
              const ly = archY + cupY;

              const edge = Math.abs(vf);
              let pr, pg, pb;
              if (uf < 0.18) {
                // Deep crimson-magenta & lime throat
                pr = 175; pg = 42; pb = 100;
              } else if (edge > 0.62 || uf > 0.84) {
                // Crisp white/blush margin
                pr = 255; pg = 236; pb = 246;
              } else {
                const mix = Math.min(1, uf * 0.65 + edge * 0.55);
                pr = Math.round(220 + 35 * mix);
                pg = Math.round(48 + 155 * mix);
                pb = Math.round(128 + 98 * mix);
              }

              // Stargazer speckles along inner petal
              if (edge < 0.34 && uf > 0.18 && uf < 0.68 && (u * 3 + Math.abs(v) * 5) % 7 === 0) {
                pr = 135; pg = 15; pb = 72;
              }

              const ch = uf > 0.82 || edge > 0.68 ? "@" : uf < 0.22 ? "0" : "%";
              placeLocal(lx, ly, lz, pr, pg, pb, ch);
            }
          }
        }

        // 6 curved 3D stamens + dark amber/gold anthers
        for (let s = 0; s < 6; s++) {
          const sa = rotOffset + (s * Math.PI) / 3 + 0.25;
          for (let step = 1; step <= 6; step++) {
            const f = step / 6;
            const r = f * 0.14 * scale;
            const ly = -Math.sin(f * 1.2) * 0.14 * scale;
            const isTip = step === 6;
            placeLocal(
              Math.cos(sa) * r,
              ly,
              Math.sin(sa) * r,
              isTip ? 235 : 215,
              isTip ? 140 : 240,
              isTip ? 50 : 140,
              isTip ? "0" : "|"
            );
          }
        }
      }

      // 8 Lush 3D Stargazer Lilies forming a full, overflowing dome
      add3DLily( 0.00, -0.54,  0.02, 1.08,  0.08,  0.00, 0.15); // Hero crown
      add3DLily(-0.42, -0.36,  0.30, 0.96,  0.54, -0.46, 0.40); // Front-left
      add3DLily( 0.42, -0.34,  0.30, 0.96,  0.54,  0.46, 0.82); // Front-right
      add3DLily( 0.00, -0.30,  0.46, 0.90,  0.68,  0.00, 0.52); // Front-center
      add3DLily(-0.48, -0.38, -0.18, 0.88, -0.25, -0.62, 0.22); // Side-left
      add3DLily( 0.48, -0.38, -0.18, 0.88, -0.25,  0.62, 0.65); // Side-right
      add3DLily(-0.28, -0.44, -0.38, 0.86, -0.55, -0.28, 0.10); // Back-left
      add3DLily( 0.28, -0.44, -0.38, 0.86, -0.55,  0.28, 0.48); // Back-right
    }

    function sizeBouquet() {
      const rect = bouquetCanvas.getBoundingClientRect();
      bw = Math.max(320, Math.round(rect.width || 460));
      bh = 440;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      bouquetCanvas.width = bw * dpr;
      bouquetCanvas.height = bh * dpr;
      bctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function render3D(now) {
      requestAnimationFrame(render3D);
      const t = now / 1000;

      if (!dragging) {
        rotY += velY;
        rotX += velX;
        velY = velY * 0.95 + 0.0035 * 0.05; // settle into gentle turntable spin
        velX *= 0.92;
        rotX = Math.max(-0.55, Math.min(0.85, rotX));
      }
      bloomPulse *= 0.92;

      bctx.fillStyle = "#050407";
      bctx.fillRect(0, 0, bw, bh);

      const cy = Math.cos(rotY), sy = Math.sin(rotY);
      const cx = Math.cos(rotX), sx = Math.sin(rotX);
      const fov = 3.2;
      const scalePx = Math.min(bw, bh) * 0.56 * (1 + bloomPulse * 0.08);
      const centerX = bw * 0.5;
      const centerY = bh * 0.48;

      // Project all bouquet points + 3D blue butterfly
      const projected = [];

      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        const sway = p.group === "flower" ? Math.sin(t * 1.8 + p.phase) * 0.012 : 0;
        const px = p.x + sway;
        const py = p.y;
        const pz = p.z;

        // Rotate Y then X
        const x1 = px * cy - pz * sy;
        const z1 = px * sy + pz * cy;
        const y2 = py * cx - z1 * sx;
        const z2 = py * sx + z1 * cx;

        const depth = fov / (fov + z2 + 1.2);
        projected.push({
          sx: centerX + x1 * scalePx * depth,
          sy: centerY + y2 * scalePx * depth,
          z: z2,
          r: p.r, g: p.g, b: p.b,
          ch: p.ch,
          size: Math.max(4.5, 7.2 * depth),
        });
      }

      // 3D Blue Butterfly orbiting top-right
      const bx = 0.48 + Math.sin(t * 1.4) * 0.08;
      const by = -0.72 + Math.cos(t * 1.9) * 0.06;
      const bz = 0.25 + Math.sin(t * 1.1) * 0.08;
      const flap = 0.45 + 0.55 * Math.abs(Math.sin(t * 5.2));
      const wingOffsets = [
        [-0.08, -0.05], [-0.12, -0.02], [-0.10, 0.03], [-0.05, 0.05],
        [ 0.08, -0.05], [ 0.12, -0.02], [ 0.10, 0.03], [ 0.05, 0.05],
        [ 0, 0]
      ];
      wingOffsets.forEach(([wx, wy], idx) => {
        const px = bx + wx * flap;
        const py = by + wy;
        const pz = bz + Math.abs(wx) * (1 - flap) * 0.4;
        const x1 = px * cy - pz * sy;
        const z1 = px * sy + pz * cy;
        const y2 = py * cx - z1 * sx;
        const z2 = py * sx + z1 * cx;
        const depth = fov / (fov + z2 + 1.2);
        projected.push({
          sx: centerX + x1 * scalePx * depth,
          sy: centerY + y2 * scalePx * depth,
          z: z2,
          r: idx === 8 ? 224 : 56,
          g: idx === 8 ? 242 : 189,
          b: 254,
          ch: idx === 8 ? "|" : idx % 2 === 0 ? "@" : "*",
          size: Math.max(6, 8.5 * depth),
          glow: true,
        });
      });

      // Painter's algorithm (back to front)
      projected.sort((a, b) => b.z - a.z);

      bctx.textAlign = "center";
      bctx.textBaseline = "middle";
      bctx.font = "bold 5.5px 'Courier New', monospace";
      for (let i = 0; i < projected.length; i++) {
        const q = projected[i];
        bctx.fillStyle = `rgb(${q.r},${q.g},${q.b})`;
        if (q.glow) {
          bctx.font = `bold ${q.size.toFixed(1)}px 'Courier New', monospace`;
          bctx.shadowColor = "#38bdf8";
          bctx.shadowBlur = 8;
          bctx.fillText(q.ch, q.sx, q.sy);
          bctx.shadowBlur = 0;
          bctx.font = "bold 5.5px 'Courier New', monospace";
        } else {
          bctx.fillText(q.ch, q.sx, q.sy);
        }
      }
    }

    // Drag to rotate in 3D, click to bloom
    bouquetCanvas.addEventListener("pointerdown", (e) => {
      dragging = true;
      dragDist = 0;
      lastPX = e.clientX;
      lastPY = e.clientY;
      bouquetCanvas.setPointerCapture(e.pointerId);
    });

    bouquetCanvas.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastPX;
      const dy = e.clientY - lastPY;
      lastPX = e.clientX;
      lastPY = e.clientY;
      dragDist += Math.hypot(dx, dy);
      rotY += dx * 0.012;
      rotX = Math.max(-0.55, Math.min(0.85, rotX + dy * 0.01));
      velY = dx * 0.008;
      velX = dy * 0.006;
    });

    function endDrag(e) {
      if (!dragging) return;
      dragging = false;
      if (dragDist < 6) {
        bloomPulse = 1;
        if (lilyNote) {
          lilyNote.textContent = LILY_NOTES[noteIdx % LILY_NOTES.length];
          noteIdx++;
        }
        spawnPetals(12);
      }
    }
    bouquetCanvas.addEventListener("pointerup", endDrag);
    bouquetCanvas.addEventListener("pointercancel", endDrag);
    bouquetCanvas.addEventListener("dblclick", () => {
      rotY = 0.25;
      rotX = 0.22;
      velY = 0.004;
      velX = 0;
    });

    if (bloomAllBtn) {
      bloomAllBtn.addEventListener("click", () => {
        bloomPulse = 1.25;
        velY = 0.045;
        if (lilyNote) lilyNote.textContent = "All pink lilies in bloom for Nandini — Happy Birthday! 🌸💖";
        spawnPetals(30);
      });
    }

    sizeBouquet();
    build3DBouquet();
    window.addEventListener("resize", sizeBouquet);
    requestAnimationFrame(render3D);
  }

  // ---------- 3. Full-Page Living ASCII Portrait (Pout-Paglu) ----------
  const poutSection = document.getElementById("pout-section");
  const poutCanvas = document.getElementById("pout-portrait");

  if (poutCanvas && window.POUT_SRC && typeof window.createAsciiPortrait === "function") {
    const poutPortrait = window.createAsciiPortrait({
      canvas: poutCanvas,
      src: window.POUT_SRC,
      settings: {
        eyes: [
          { x: 0.365, y: 0.255, w: 0.045, h: 0.025 },
          { x: 0.455, y: 0.245, w: 0.045, h: 0.025 }
        ],
        face: { x: 0.41, y: 0.29, w: 0.14, h: 0.18 },
        wind: { x: -1, y: -0.15 },
        body: [[[0.05, 0.55], [0.85, 0.55], [0.95, 1.0], [0.05, 1.0]]],
        hand: [],
        fingers: []
      },
      enableKeyboard: false,
      showWelcome: false
    });

    if (poutSection && poutPortrait) {
      const poutObs = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            poutPortrait.replay();
            poutObs.disconnect();
          }
        }
      }, { threshold: 0.25 });
      poutObs.observe(poutSection);
    }
  }

  // ---------- 4. Catch the Lilies Mini-Game ----------
  const gameCanvas = document.getElementById("lily-game");
  const gameScoreEl = document.getElementById("game-score");
  const gameStartBtn = document.getElementById("game-start");
  const lockHintEl = document.getElementById("letter-lock-hint");

  if (gameCanvas) {
    const gctx = gameCanvas.getContext("2d");
    let gw = 520, gh = 320;
    let basketX = 260;
    let score = 0;
    let running = false;
    let items = [];
    let rafId = null;

    function sizeGame() {
      const rect = gameCanvas.getBoundingClientRect();
      gw = Math.max(280, Math.round(rect.width || 520));
      gh = 320;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      gameCanvas.width = gw * dpr;
      gameCanvas.height = gh * dpr;
      gctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      basketX = Math.min(gw - 40, Math.max(40, basketX));
    }
    sizeGame();
    window.addEventListener("resize", sizeGame);

    function drawIdle() {
      gctx.clearRect(0, 0, gw, gh);
      gctx.fillStyle = "rgba(248, 200, 220, 0.85)";
      gctx.font = "14px 'Courier New', monospace";
      gctx.textAlign = "center";
      gctx.fillText("Press 'Start Game' to catch lilies 🌸", gw / 2, gh / 2);
    }
    drawIdle();

    function moveBasket(clientX) {
      const rect = gameCanvas.getBoundingClientRect();
      basketX = Math.max(36, Math.min(gw - 36, clientX - rect.left));
    }
    gameCanvas.addEventListener("pointermove", (e) => moveBasket(e.clientX));
    gameCanvas.addEventListener("touchmove", (e) => {
      if (e.touches[0]) moveBasket(e.touches[0].clientX);
    }, { passive: true });

    function loop() {
      if (!running) return;
      gctx.clearRect(0, 0, gw, gh);

      if (Math.random() < 0.045) {
        items.push({
          x: 24 + Math.random() * (gw - 48),
          y: -18,
          vy: 2.1 + Math.random() * 2.0,
          glyph: Math.random() < 0.25 ? "💜" : "🌸"
        });
      }

      // Draw basket
      gctx.fillStyle = "#e5b8ff";
      gctx.beginPath();
      gctx.roundRect(basketX - 36, gh - 34, 72, 16, 8);
      gctx.fill();
      gctx.fillStyle = "#171120";
      gctx.font = "bold 11px 'Courier New', monospace";
      gctx.textAlign = "center";
      gctx.fillText("NANDINI", basketX, gh - 22);

      // Update items
      gctx.font = "22px serif";
      for (let i = items.length - 1; i >= 0; i--) {
        const it = items[i];
        it.y += it.vy;
        gctx.fillText(it.glyph, it.x, it.y);

        if (it.y >= gh - 42 && it.y <= gh - 14 && Math.abs(it.x - basketX) < 42) {
          items.splice(i, 1);
          score++;
          if (gameScoreEl) gameScoreEl.textContent = String(score);
          if (score >= 10) {
            running = false;
            spawnPetals(24);
            if (lockHintEl) lockHintEl.textContent = "Unlocked with 10 lilies! Tap to read 🌸";
            gctx.clearRect(0, 0, gw, gh);
            gctx.fillStyle = "#f8c8dc";
            gctx.font = "bold 16px 'Courier New', monospace";
            gctx.fillText("You caught 10 lilies! Scroll down for your letter 💌", gw / 2, gh / 2);
            if (gameStartBtn) gameStartBtn.textContent = "Play Again";
            return;
          }
        } else if (it.y > gh + 20) {
          items.splice(i, 1);
        }
      }

      rafId = requestAnimationFrame(loop);
    }

    if (gameStartBtn) {
      gameStartBtn.addEventListener("click", () => {
        if (rafId) cancelAnimationFrame(rafId);
        score = 0;
        items = [];
        running = true;
        if (gameScoreEl) gameScoreEl.textContent = "0";
        gameStartBtn.textContent = "Restart";
        loop();
      });
    }
  }

  // ---------- 5. Sealed Envelope Birthday Letter ----------
  const envelopeCard = document.getElementById("envelope-card");
  const envelopeClosed = document.getElementById("envelope-closed");
  const envelopeOpen = document.getElementById("envelope-open");
  const letterBody = document.getElementById("letter-body");

  function openLetter() {
    if (!envelopeCard || envelopeCard.classList.contains("open")) return;
    envelopeCard.classList.add("open");
    if (envelopeClosed) envelopeClosed.hidden = true;
    if (envelopeOpen) envelopeOpen.hidden = false;
    spawnPetals(16);

    if (letterBody) {
      let i = 0;
      letterBody.textContent = "";
      const timer = setInterval(() => {
        letterBody.textContent += LETTER_MESSAGE[i] || "";
        i++;
        if (i >= LETTER_MESSAGE.length) clearInterval(timer);
      }, 22);
    }
  }

  if (envelopeCard) {
    envelopeCard.addEventListener("click", openLetter);
    envelopeCard.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLetter();
      }
    });
  }
})();
