(() => {
  "use strict";

  // Customize your birthday letter message here:
  const LETTER_MESSAGE = `Happy Birthday, Nandini Donnn! ❤️😂

Pata hai, teri ek alag hi personality hai. Teri non-stop bakbak, har doosri baat pe bakchodi, tera insane meme sense aur woh random jokes... honestly, kabhi kabhi samajh nahi aata tu ldki h ya devi . 😂

And then there's that cute little face and those pretty eyes. Matlab itna sab ek hi insaan mein hona thoda unfair hai, don't you think? 😂

Jokes apart, I genuinely love the way you are. Tera nature, tera humour aur teri woh chhoti-chhoti quirks tujhe genuinely special banati hain. Kabhi change mat hona just to fit into someone else's expectations.

I hope this year brings you all the happiness, success and beautiful experiences you deserve. May you achieve everything you're working for, laugh a little louder, make more crazy memories and obviously continue annoying everyone with your endless yapping. 😂

Keep being your crazy, adorable self, Nandini Don. I'm genuinely glad I got to know you.

Have the best birthday, cutie! Stay happy, stay crazy and never stop being YOU. ❤️`;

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

  // ---------- 4. Interactive Jigsaw Puzzle Mini-Game ----------
  const jigsawCanvas = document.getElementById("jigsaw-canvas");
  const gameScoreEl = document.getElementById("game-score");
  const gameTotalEl = document.getElementById("game-total");
  const gameStartBtn = document.getElementById("game-start");
  const gamePeekBtn = document.getElementById("game-peek");
  const lockHintEl = document.getElementById("letter-lock-hint");

  if (jigsawCanvas) {
    const jctx = jigsawCanvas.getContext("2d");
    const GRID = 3; // 3x3 = 9 interlocking jigsaw pieces
    if (gameTotalEl) gameTotalEl.textContent = String(GRID * GRID);

    let jw = 640, jh = 480;
    let boardX = 0, boardY = 0, boardSize = 300, cellSize = 100;
    let pieces = [];
    let hTabs = []; // horizontal edge tabs between row r and r+1
    let vTabs = []; // vertical edge tabs between col c and c+1
    let activePiece = null;
    let dragOffX = 0, dragOffY = 0;
    let peeking = false;
    let solved = false;

    const puzzleImg = new Image();
    let imgReady = false;
    puzzleImg.onload = () => { imgReady = true; setupPuzzle(); };
    puzzleImg.onerror = () => {
      if (!puzzleImg.dataset.fallback) {
        puzzleImg.dataset.fallback = "1";
        puzzleImg.src = "photos/full.jpg";
      }
    };
    puzzleImg.src = "photos/jigsaw.jpg";

    function sizeJigsaw() {
      const rect = jigsawCanvas.getBoundingClientRect();
      jw = Math.max(300, Math.round(rect.width || 640));
      jh = 480;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      jigsawCanvas.width = jw * dpr;
      jigsawCanvas.height = jh * dpr;
      jctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      boardSize = Math.min(jw * 0.56, jh * 0.72, 330);
      cellSize = boardSize / GRID;
      boardX = Math.round((jw - boardSize) / 2);
      boardY = Math.round((jh - boardSize) / 2);
    }

    function traceEdge(ctx, x1, y1, x2, y2, tab) {
      if (tab === 0) {
        ctx.lineTo(x2, y2);
        return;
      }
      const dx = x2 - x1, dy = y2 - y1;
      const len = Math.hypot(dx, dy);
      const ux = dx / len, uy = dy / len;
      const nx = -uy * tab, ny = ux * tab; // perpendicular normal
      const tSize = len * 0.22;

      const p1x = x1 + dx * 0.36, p1y = y1 + dy * 0.36;
      const p2x = x1 + dx * 0.64, p2y = y1 + dy * 0.64;
      const midX = (x1 + x2) / 2 + nx * tSize;
      const midY = (y1 + y2) / 2 + ny * tSize;

      ctx.lineTo(p1x, p1y);
      ctx.bezierCurveTo(
        p1x - ux * tSize * 0.35 + nx * tSize * 0.35, p1y - uy * tSize * 0.35 + ny * tSize * 0.35,
        midX - ux * tSize * 0.65, midY - uy * tSize * 0.65,
        midX, midY
      );
      ctx.bezierCurveTo(
        midX + ux * tSize * 0.65, midY + uy * tSize * 0.65,
        p2x + ux * tSize * 0.35 + nx * tSize * 0.35, p2y + uy * tSize * 0.35 + ny * tSize * 0.35,
        p2x, p2y
      );
      ctx.lineTo(x2, y2);
    }

    function tracePiecePath(ctx, px, py, size, top, right, bottom, left) {
      ctx.beginPath();
      ctx.moveTo(px, py);
      traceEdge(ctx, px, py, px + size, py, top);
      traceEdge(ctx, px + size, py, px + size, py + size, right);
      traceEdge(ctx, px + size, py + size, px, py + size, bottom);
      traceEdge(ctx, px, py + size, px, py, left);
      ctx.closePath();
    }

    function setupPuzzle() {
      sizeJigsaw();
      solved = false;
      pieces = [];
      hTabs = Array.from({ length: GRID - 1 }, () =>
        Array.from({ length: GRID }, () => (Math.random() < 0.5 ? 1 : -1))
      );
      vTabs = Array.from({ length: GRID }, () =>
        Array.from({ length: GRID - 1 }, () => (Math.random() < 0.5 ? 1 : -1))
      );

      for (let r = 0; r < GRID; r++) {
        for (let c = 0; c < GRID; c++) {
          const top = r === 0 ? 0 : -hTabs[r - 1][c];
          const bottom = r === GRID - 1 ? 0 : hTabs[r][c];
          const left = c === 0 ? 0 : -vTabs[r][c - 1];
          const right = c === GRID - 1 ? 0 : vTabs[r][c];

          // Scatter around left/right/bottom margins outside the board
          let sx, sy;
          const idx = r * GRID + c;
          if (idx % 2 === 0 && boardX > cellSize + 18) {
            sx = 14 + Math.random() * Math.max(8, boardX - cellSize - 24);
            sy = 24 + Math.random() * Math.max(20, jh - cellSize - 48);
          } else if (jw - (boardX + boardSize) > cellSize + 18) {
            sx = boardX + boardSize + 14 + Math.random() * Math.max(8, jw - (boardX + boardSize) - cellSize - 24);
            sy = 24 + Math.random() * Math.max(20, jh - cellSize - 48);
          } else {
            sx = 16 + Math.random() * Math.max(20, jw - cellSize - 32);
            sy = (idx < 5 ? 12 : jh - cellSize - 16);
          }

          pieces.push({
            r, c, top, right, bottom, left,
            x: sx, y: sy,
            targetX: boardX + c * cellSize,
            targetY: boardY + r * cellSize,
            locked: false,
          });
        }
      }
      if (gameScoreEl) gameScoreEl.textContent = "0";
      drawJigsaw();
    }

    function drawCroppedImage(ctx, x, y, w, h) {
      const iw = puzzleImg.width, ih = puzzleImg.height;
      const side = Math.min(iw, ih);
      const sx = (iw - side) / 2;
      const sy = (ih - side) / 2;
      ctx.drawImage(puzzleImg, sx, sy, side, side, x, y, w, h);
    }

    function drawJigsaw() {
      jctx.clearRect(0, 0, jw, jh);

      // Board guide frame
      jctx.save();
      jctx.strokeStyle = solved ? "rgba(255, 122, 184, 0.85)" : "rgba(255, 122, 184, 0.35)";
      jctx.lineWidth = solved ? 2.5 : 1.5;
      jctx.strokeRect(boardX, boardY, boardSize, boardSize);

      if (imgReady && peeking) {
        jctx.globalAlpha = 0.85;
        drawCroppedImage(jctx, boardX, boardY, boardSize, boardSize);
        jctx.globalAlpha = 1;
      }

      // Faint grid lines
      if (!solved) {
        jctx.strokeStyle = "rgba(194, 24, 91, 0.16)";
        jctx.lineWidth = 1;
        for (let i = 1; i < GRID; i++) {
          jctx.beginPath();
          jctx.moveTo(boardX + i * cellSize, boardY);
          jctx.lineTo(boardX + i * cellSize, boardY + boardSize);
          jctx.stroke();
          jctx.beginPath();
          jctx.moveTo(boardX, boardY + i * cellSize);
          jctx.lineTo(boardX + boardSize, boardY + i * cellSize);
          jctx.stroke();
        }
      }
      jctx.restore();

      if (!imgReady) return;

      // Draw locked pieces first, then unlocked pieces
      const ordered = [...pieces.filter((p) => p.locked), ...pieces.filter((p) => !p.locked)];
      for (const p of ordered) {
        jctx.save();
        tracePiecePath(jctx, p.x, p.y, cellSize, p.top, p.right, p.bottom, p.left);
        if (!p.locked) {
          jctx.shadowColor = "rgba(0,0,0,0.65)";
          jctx.shadowBlur = 10;
        }
        jctx.clip();

        // Draw the full image aligned to this piece's current offset
        const imgOriginX = p.x - p.c * cellSize;
        const imgOriginY = p.y - p.r * cellSize;
        drawCroppedImage(jctx, imgOriginX, imgOriginY, boardSize, boardSize);
        jctx.restore();

        // Subtle pink/white piece outline
        if (!solved) {
          jctx.save();
          tracePiecePath(jctx, p.x, p.y, cellSize, p.top, p.right, p.bottom, p.left);
          jctx.strokeStyle = p === activePiece ? "#ff7ab8" : p.locked ? "rgba(255, 199, 226, 0.25)" : "rgba(255, 199, 226, 0.55)";
          jctx.lineWidth = p === activePiece ? 2 : 1.1;
          jctx.stroke();
          jctx.restore();
        }
      }

      if (solved) {
        jctx.fillStyle = "#c2185b";
        jctx.font = "bold 14px 'Courier New', monospace";
        jctx.textAlign = "center";
        jctx.fillText("Solved! Scroll down for your letter 💌", jw / 2, Math.min(jh - 18, boardY + boardSize + 30));
      }
    }

    function getPos(e) {
      const r = jigsawCanvas.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    }

    jigsawCanvas.addEventListener("pointerdown", (e) => {
      if (solved || !imgReady) return;
      const pos = getPos(e);
      for (let i = pieces.length - 1; i >= 0; i--) {
        const p = pieces[i];
        if (p.locked) continue;
        if (pos.x >= p.x - 10 && pos.x <= p.x + cellSize + 10 && pos.y >= p.y - 10 && pos.y <= p.y + cellSize + 10) {
          activePiece = p;
          dragOffX = pos.x - p.x;
          dragOffY = pos.y - p.y;
          // Bring to front
          pieces.splice(i, 1);
          pieces.push(p);
          jigsawCanvas.setPointerCapture(e.pointerId);
          drawJigsaw();
          return;
        }
      }
    });

    jigsawCanvas.addEventListener("pointermove", (e) => {
      if (!activePiece) return;
      const pos = getPos(e);
      activePiece.x = Math.max(4, Math.min(jw - cellSize - 4, pos.x - dragOffX));
      activePiece.y = Math.max(4, Math.min(jh - cellSize - 4, pos.y - dragOffY));
      drawJigsaw();
    });

    function dropPiece() {
      if (!activePiece) return;
      const p = activePiece;
      activePiece = null;
      if (Math.hypot(p.x - p.targetX, p.y - p.targetY) < Math.max(26, cellSize * 0.28)) {
        p.x = p.targetX;
        p.y = p.targetY;
        p.locked = true;
        spawnPetals(4);
      }
      const lockedCount = pieces.filter((q) => q.locked).length;
      if (gameScoreEl) gameScoreEl.textContent = String(lockedCount);
      if (lockedCount === pieces.length) {
        solved = true;
        spawnPetals(28);
        if (lockHintEl) lockHintEl.textContent = "Puzzle solved! Tap to read 🌸";
      }
      drawJigsaw();
    }
    jigsawCanvas.addEventListener("pointerup", dropPiece);
    jigsawCanvas.addEventListener("pointercancel", dropPiece);

    if (gameStartBtn) gameStartBtn.addEventListener("click", setupPuzzle);
    if (gamePeekBtn) {
      gamePeekBtn.addEventListener("click", () => {
        peeking = true;
        drawJigsaw();
        setTimeout(() => { peeking = false; drawJigsaw(); }, 1500);
      });
    }
    window.addEventListener("resize", () => {
      if (imgReady) setupPuzzle();
    });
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

  // ---------- 6. Scroll Progress, Reveal Animations & Subtle Parallax ----------
  const progressBar = document.getElementById("scroll-progress");
  const revealTargets = [
    ...document.querySelectorAll(".hbd-title-wrap, .bouquet-stage, .game-box, .envelope-card, .side-photo")
  ];

  revealTargets.forEach((el, idx) => {
    el.classList.add("reveal");
    if (el.classList.contains("side-photo")) {
      el.style.transitionDelay = `${(idx % 3) * 110}ms`;
    }
  });

  if (revealTargets.length) {
    const revObs = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          revObs.unobserve(entry.target);
        }
      }
    }, { threshold: 0.14 });
    revealTargets.forEach((el) => revObs.observe(el));
  }

  const leftGallery = document.querySelector(".side-gallery.left");
  const rightGallery = document.querySelector(".side-gallery.right");
  const birthdaySection = document.getElementById("birthday");

  function onScroll() {
    const doc = document.documentElement;
    const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
    if (progressBar) {
      progressBar.style.width = `${Math.min(100, (window.scrollY / maxScroll) * 100)}%`;
    }

    if (birthdaySection && window.innerWidth > 960) {
      const rect = birthdaySection.getBoundingClientRect();
      const offset = (window.innerHeight * 0.5 - (rect.top + rect.height * 0.5)) * 0.06;
      if (leftGallery) leftGallery.style.transform = `translateY(${offset.toFixed(1)}px)`;
      if (rightGallery) rightGallery.style.transform = `translateY(${(-offset).toFixed(1)}px)`;
    } else {
      if (leftGallery) leftGallery.style.transform = "";
      if (rightGallery) rightGallery.style.transform = "";
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();
