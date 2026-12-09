{
  const NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
  const noteName = (m) => NAMES[m % 12] + (Math.floor(m / 12) - 1);
  const $$ = (id) => document.getElementById(id);
  const NOTE_FILES = [];
  for (const o of [2, 3, 4, 5, 6])
    for (const [n, k] of [
      ["C", 0],
      ["Eb", 3],
      ["Gb", 6],
      ["A", 9],
    ])
      NOTE_FILES.push([n + o, 12 * (o + 1) + k]);
  NOTE_FILES.push(["C7", 96]);
  const INST = {
    piano: {
      raw: {},
      buf: {},
      busy: {},
      rel: 0.35,
      gain: 1.6,
    },
    marimba: {
      raw: {},
      buf: {},
      busy: {},
      rel: 0.5,
      gain: 1.9,
    },
  };
  for (const [name, ins] of Object.entries(INST))
    Promise.all(
      NOTE_FILES.map(([n, m]) =>
        fetch("sounds/" + name + "/" + n + ".mp3")
          .then((r) => (r.ok ? r.arrayBuffer() : null))
          .then((b) => {
            if (b) ins.raw[m] = b;
          })
          .catch(() => {}),
      ),
    ).then(() => decodeAll());
  function decodeAll() {
    if (!audio) return;
    for (const ins of Object.values(INST))
      for (const [m, b] of Object.entries(ins.raw)) {
        if (ins.busy[m]) continue;
        ins.busy[m] = 1;
        audio
          .decodeAudioData(b.slice(0))
          .then((buf) => {
            ins.buf[m] = buf;
          })
          .catch(() => {});
      }
  }
  function playSample(ins, freq, time, dur, vol) {
    const midi = 69 + 12 * Math.log2(freq / 440),
      keys = Object.keys(ins.buf).map(Number);
    if (!keys.length) return playMorse(freq, time, dur, vol);
    const s = keys.reduce((a, b) => (Math.abs(b - midi) < Math.abs(a - midi) ? b : a));
    const src = audio.createBufferSource(),
      g = audio.createGain();
    src.buffer = ins.buf[s];
    src.playbackRate.value = 2 ** ((midi - s) / 12);
    const lvl = vol * ins.gain,
      end = time + Math.max(dur, 0.12);
    g.gain.setValueAtTime(lvl, time);
    g.gain.setValueAtTime(lvl, end);
    g.gain.exponentialRampToValueAtTime(1e-4, end + ins.rel);
    src.connect(g);
    g.connect(master);
    src.start(time);
    src.stop(end + ins.rel + 0.05);
  }
  function playMorse(freq, time, dur, vol) {
    const o = audio.createOscillator(),
      g = audio.createGain(),
      lvl = vol * 0.55,
      d = Math.max(dur, 0.03);
    o.type = "sine";
    o.frequency.value = freq;
    g.gain.setValueAtTime(0, time);
    g.gain.linearRampToValueAtTime(lvl, time + 0.005);
    g.gain.setValueAtTime(lvl, time + d - 0.005);
    g.gain.linearRampToValueAtTime(0, time + d);
    o.connect(g);
    g.connect(master);
    o.start(time);
    o.stop(time + d + 0.02);
  }
  const origPlayVoice = playVoice;
  playVoice = function (voice, freq, time, dur, vol) {
    if (INST[voice]) return playSample(INST[voice], freq, time, dur, vol);
    if (voice === "morse") return playMorse(freq, time, dur, vol);
    return origPlayVoice(voice, freq, time, dur, vol);
  };
  if (!storage.get("morstrument-v2")) {
    storage.set("morstrument-v2", 1);
    channels.forEach((ch, i) => {
      if (ch.voice !== "drum") {
        ch.voice = i % 2 ? "morse" : "marimba";
        updateChannelInputs(i);
      }
    });
    saveChannels();
    melody.voice = "marimba";
    saveMelody();
    updateMelodyInputs();
  }
  if (!storage.get("morse-melody") && !storage.get("morse-synth")) loadPreset("jump");
  const showBpm = () => {
    $$("g-bpm").innerHTML = `${bpm}<small> bpm</small>`;
  };
  showBpm();
  $$("bpm").addEventListener("input", showBpm);
  $$("preset").addEventListener("change", () => setTimeout(showBpm));
  function loopLen() {
    return melodyParsed.steps.length || Math.max(0, ...channelSteps.map((s) => s.length));
  }
  function showNote(m) {
    $$("g-note").textContent = m == null ? "—" : noteName(m);
  }
  function showPos(step) {
    const n = loopLen();
    $$("g-pos").innerHTML = step == null || !n ? "—" : `${(step % n) + 1}<small>/${n}</small>`;
  }
  let lastPast = -1;
  const origHighlight = highlightStep;
  highlightStep = function (step) {
    origHighlight(step);
    if (!isPlaying) return;
    showPos(step);
    const ms = melodyParsed.steps,
      strip = $$("melody-strip");
    if (ms.length) {
      const k = step % ms.length,
        c = ms[k];
      if (c.s) showNote(c.m);
      else if (c.s === 0 && k > 0 && ms[k - 1].s === 0) showNote(null);
      strip.classList.add("playing");
      const kids = strip.children;
      if (k < lastPast) for (const el of kids) el.classList.remove("past");
      for (let i = Math.max(0, lastPast + 1); i <= k && i < kids.length; i++)
        kids[i].classList.add("past");
      lastPast = k;
    }
  };
  const origStop = stopPlayback;
  stopPlayback = function () {
    origStop();
    showPos(null);
    showNote(null);
    lastPast = -1;
    const strip = $$("melody-strip");
    strip.classList.remove("playing");
    for (const el of strip.children) el.classList.remove("past");
  };
  $$("play-btn").removeEventListener("click", togglePlayback);
  $$("play-btn").addEventListener("click", () => (isPlaying ? stopPlayback() : startPlayback()));
  const origDown = keyDown;
  keyDown = function (i) {
    origDown(i);
    showNote(PLAY_KEYS[i][1]);
  };
  let vol = storage.get("morstrument-vol");
  if (typeof vol !== "number" || !(vol >= 0 && vol <= 10)) vol = 7;
  const dots = $$("vol-dots");
  dots.innerHTML = Array.from(
    {
      length: 10,
    },
    (_, i) => `<button data-v="${i + 1}" aria-label="Volume ${i + 1}"></button>`,
  ).join("");
  let shown = -1;
  function setVol(v, instant) {
    const prev = shown < 0 ? v : vol;
    vol = Math.max(0, Math.min(10, v));
    storage.set("morstrument-vol", vol);
    const kids = [...dots.children],
      lo = Math.min(prev, vol),
      hi = Math.max(prev, vol),
      down = vol < prev;
    kids.forEach((b, i) => {
      const on = i < vol;
      b.setAttribute("aria-pressed", on);
      if (instant || shown < 0 || i < lo || i >= hi) {
        b.style.transitionDelay = "0ms";
        b.classList.toggle("on", on);
        return;
      }
      const k = down ? hi - 1 - i : i - lo;
      b.style.transitionDelay = k * 70 + "ms";
      b.classList.toggle("on", on);
    });
    shown = vol;
    if (master && audio) {
      const t = audio.currentTime;
      master.gain.cancelScheduledValues(t);
      master.gain.setValueAtTime(master.gain.value, t);
      master.gain.linearRampToValueAtTime((vol / 10) * 0.85, t + 0.6);
    }
  }
  const origGet = getAudio;
  getAudio = function () {
    const a = origGet();
    if (master && !master._v) {
      master._v = 1;
      master.gain.value = (vol / 10) * 0.85;
    }
    decodeAll();
    return a;
  };
  dots.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (b) setVol(+b.dataset.v === vol ? vol - 1 : +b.dataset.v);
  });
  $$("vol-down").onclick = () => setVol(vol - 1);
  $$("vol-up").onclick = () => setVol(vol + 1);
  setVol(vol, true);
  {
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const CODE = (t) =>
      [...t]
        .map((ch) => {
          const c = MORSE[ch.toUpperCase()];
          return c ? c.replace(/\./g, "·").replace(/-/g, "–") + " " : ch === " " ? "  " : "";
        })
        .join("");
    function morph(el, hoverEl, side) {
      if (!el || el.dataset.mx) return;
      el.dataset.mx = 1;
      el.classList.add("mx");
      const box = document.createElement("span");
      box.className = "mxc";
      box.setAttribute("aria-hidden", "true");
      el.appendChild(box);
      let text = "",
        n = 0,
        target = 0,
        raf = 0;
      const paint = () => {
        box.textContent = "";
        const a = document.createElement("span");
        a.textContent = CODE(text.slice(0, n));
        const b = document.createElement("span");
        b.className = "rest";
        b.textContent = text.slice(n);
        box.append(a, b);
        el.classList.toggle("on", n > 0);
      };
      const tick = () => {
        const step = RM ? text.length : Math.max(1, Math.ceil(text.length / 14));
        n = target > n ? Math.min(target, n + step) : Math.max(target, n - step);
        paint();
        if (n !== target) raf = requestAnimationFrame(tick);
      };
      const go = (t) => {
        cancelAnimationFrame(raf);
        target = t;
        raf = requestAnimationFrame(tick);
      };
      (hoverEl || el).addEventListener("mouseenter", () => {
        if (!n) {
          text = [...el.childNodes]
            .filter((c) => c !== box)
            .map((c) => c.textContent)
            .join("")
            .replace(/\s+/g, " ")
            .trim();
          box.style.color = getComputedStyle(el).color;
          box.classList.toggle("wrap", !side && text.length > 28);
          box.classList.toggle("side", !!side);
          if (side) {
            const par = el.parentElement,
              sib = el.previousElementSibling;
            box.style.width =
              Math.max(el.offsetWidth, par.clientWidth - (sib ? sib.offsetWidth + 32 : 0)) + "px";
          }
        }
        go(text.length);
      });
      (hoverEl || el).addEventListener("mouseleave", () => go(0));
    }
    morph(document.querySelector(".home span"), document.querySelector(".home"));
    document.querySelectorAll(".hint, .sechead .cap").forEach((el) => morph(el, null, true));
    document.querySelectorAll("h2, .g .cap, .vol .cap, .help, .ch-name").forEach((el) => morph(el));
  }
}
