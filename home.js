{
  const MORSE = {
    A: ".-",
    B: "-...",
    C: "-.-.",
    D: "-..",
    E: ".",
    F: "..-.",
    G: "--.",
    H: "....",
    I: "..",
    J: ".---",
    K: "-.-",
    L: ".-..",
    M: "--",
    N: "-.",
    O: "---",
    P: ".--.",
    Q: "--.-",
    R: ".-.",
    S: "...",
    T: "-",
    U: "..-",
    V: "...-",
    W: ".--",
    X: "-..-",
    Y: "-.--",
    Z: "--..",
  };
  const board = document.getElementById("board"),
    cv = document.getElementById("cv"),
    ctx = cv.getContext("2d");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let W = 0,
    H = 0,
    cols = 0,
    rows = 0,
    cell = 0,
    oy = 0,
    drops = [],
    nextDrop = 0;
  const cur = {
    tx: 0,
    ty: 0,
    x: 0,
    y: 0,
    on: 0,
    want: 0,
  };
  function layout() {
    const r = board.getBoundingClientRect(),
      dpr = Math.min(devicePixelRatio || 1, 2);
    W = r.width;
    H = r.height;
    cv.width = Math.round(W * dpr);
    cv.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cols = Math.max(10, Math.floor(W / (W < 600 ? 20 : 26)));
    cell = W / cols;
    rows = Math.max(8, Math.floor(H / cell));
    oy = (H - rows * cell) / 2;
  }
  function drop(x, y, now, amp, life) {
    drops.push({
      x: x,
      y: y,
      t: now,
      amp: amp,
      life: life,
    });
    if (drops.length > 14) drops.shift();
  }
  const cxp = (x) => (x + 0.5) * cell,
    cyp = (y) => oy + (y + 0.5) * cell;
  function draw(now) {
    if (now > nextDrop) {
      drop(
        Math.random() * W,
        oy + Math.random() * rows * cell,
        now,
        0.55 + Math.random() * 0.3,
        reduce ? 9e3 : 6e3,
      );
      nextDrop = now + (reduce ? 3200 : 900 + Math.random() * 1400);
    }
    drops = drops.filter((d) => now - d.t < d.life);
    ctx.clearRect(0, 0, W, H);
    const speed = cell / (reduce ? 420 : 260),
      width = cell * 0.9;
    const live = drops.map((d) => {
      const age = now - d.t,
        p = age / d.life;
      return {
        x: d.x,
        y: d.y,
        r: age * speed,
        a: d.amp * Math.min(1, age / 500) * (1 - p) ** 1.6,
      };
    });
    cur.x += (cur.tx - cur.x) * 0.12;
    cur.y += (cur.ty - cur.y) * 0.12;
    cur.on += (cur.want - cur.on) * 0.06;
    const ck = 1 / (2 * 2.6 * 2.6);
    for (let y = 0; y < rows; y++)
      for (let x = 0; x < cols; x++) {
        const px = cxp(x),
          py = cyp(y);
        let m = 0;
        if (cur.on > 0.01) {
          const dx = x - cur.x,
            dy = y - cur.y;
          m = cur.on * 0.68 * Math.exp(-(dx * dx + dy * dy) * ck);
        }
        for (const d of live) {
          const dist = Math.hypot(px - d.x, py - d.y);
          const r1 = Math.exp(-(((dist - d.r) / width) ** 2)),
            r2 = Math.exp(-(((dist - d.r + cell * 2.6) / width) ** 2)) * 0.45;
          const v = d.a * Math.max(r1, r2) * (dist < d.r + width ? 1 : 0.2);
          if (v > m) m = v;
        }
        m = Math.min(1, m);
        const rad = cell * (0.05 + 0.27 * m),
          g = Math.round(44 + 211 * Math.min(1, m * 1.5));
        ctx.fillStyle = `rgb(${g},${g},${g})`;
        ctx.beginPath();
        ctx.arc(px, py, rad, 0, 7);
        ctx.fill();
      }
  }
  function loop(now) {
    draw(now);
    requestAnimationFrame(loop);
  }
  let ac = null,
    soundOn = true;
  try {
    if (localStorage.getItem("morstrument-sound") === "off") soundOn = false;
  } catch (e) {}
  const sbtn = document.getElementById("sound");
  const setSound = () => {
    sbtn.setAttribute("aria-pressed", soundOn);
    sbtn.lastChild.textContent = soundOn ? "Sound on" : "Sound off";
  };
  setSound();
  sbtn.onclick = () => {
    soundOn = !soundOn;
    setSound();
    try {
      localStorage.setItem("morstrument-sound", soundOn ? "on" : "off");
    } catch (e) {}
  };
  const PENTA = [72, 74, 76, 79, 81, 84, 86, 88];
  function blip(row) {
    if (!soundOn) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state === "suspended") ac.resume();
      const m =
          PENTA[
            Math.max(
              0,
              Math.min(
                PENTA.length - 1,
                PENTA.length - 1 - Math.floor((row / rows) * PENTA.length),
              ),
            )
          ],
        t = ac.currentTime;
      const o = ac.createOscillator(),
        g = ac.createGain();
      o.type = "sine";
      o.frequency.value = 440 * 2 ** ((m - 69) / 12);
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.22, t + 0.01);
      g.gain.exponentialRampToValueAtTime(1e-4, t + 0.9);
      o.connect(g);
      g.connect(ac.destination);
      o.start(t);
      o.stop(t + 1);
    } catch (e) {}
  }
  board.addEventListener("pointermove", (e) => {
    const r = board.getBoundingClientRect();
    cur.tx = (e.clientX - r.left) / cell - 0.5;
    cur.ty = (e.clientY - r.top - oy) / cell - 0.5;
    if (!cur.want) {
      cur.want = 1;
      if (cur.on < 0.02) {
        cur.x = cur.tx;
        cur.y = cur.ty;
      }
    }
  });
  board.addEventListener("pointerleave", () => {
    cur.want = 0;
  });
  board.addEventListener("pointerdown", (e) => {
    const r = board.getBoundingClientRect(),
      x = e.clientX - r.left,
      y = e.clientY - r.top;
    drop(x, y, performance.now(), 1, 6500);
    blip((y - oy) / cell);
  });
  {
    const CODE = (t) =>
      [...t]
        .map((ch) => {
          const c = MORSE[ch.toUpperCase()];
          return c ? c.replace(/\./g, "·").replace(/-/g, "–") + " " : ch === " " ? "  " : "";
        })
        .join("");
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.querySelectorAll(".notes p").forEach((p) => {
      const text = p.textContent,
        box = document.createElement("span");
      box.className = "code";
      box.setAttribute("aria-hidden", "true");
      p.appendChild(box);
      let n = 0,
        target = 0,
        raf = 0;
      const paint = () => {
        box.innerHTML = "";
        const a = document.createElement("span");
        a.textContent = CODE(text.slice(0, n));
        const b = document.createElement("span");
        b.className = "rest";
        b.textContent = text.slice(n);
        box.append(a, b);
        p.classList.toggle("on", n > 0);
      };
      const tick = () => {
        const step = RM ? text.length : 3;
        n = target > n ? Math.min(target, n + step) : Math.max(target, n - step);
        paint();
        if (n !== target) raf = requestAnimationFrame(tick);
      };
      const go = (t) => {
        target = t;
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(tick);
      };
      p.addEventListener("mouseenter", () => go(text.length));
      p.addEventListener("mouseleave", () => go(0));
    });
  }
  new ResizeObserver(() => layout()).observe(board);
  layout();
  requestAnimationFrame(loop);
}
