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
  1: ".----",
  2: "..---",
  3: "...--",
  4: "....-",
  5: ".....",
  6: "-....",
  7: "--...",
  8: "---..",
  9: "----.",
  0: "-----",
};

const NOTES = [
  ["C3", 48],
  ["E3", 52],
  ["G3", 55],
  ["C4", 60],
  ["D4", 62],
  ["E4", 64],
  ["G4", 67],
  ["A4", 69],
  ["C5", 72],
  ["D5", 74],
  ["E5", 76],
  ["G5", 79],
  ["A5", 81],
];

const VOICES = [
  ["morse", "Morse"],
  ["marimba", "Marimba"],
  ["piano", "Piano"],
  ["triangle", "Triangle"],
  ["square", "Square"],
  ["sine", "Sine"],
  ["sawtooth", "Sawtooth"],
  ["drum", "Drum"],
];

const RANDOM_WORDS = [
  "SOS",
  "PARSONS",
  "NYC",
  "HELLO",
  "RADIO",
  "ECHO",
  "BRAVO",
  "TANGO",
  "SIGNAL",
  "DMZ",
  "CQ",
  "OVER",
  "ROGER",
  "2029",
];

const PLAY_KEYS = [
  ["C4", 60, "KeyA", "A"],
  ["D4", 62, "KeyS", "S"],
  ["E4", 64, "KeyD", "D"],
  ["G4", 67, "KeyF", "F"],
  ["A4", 69, "KeyG", "G"],
  ["C5", 72, "KeyH", "H"],
  ["D5", 74, "KeyJ", "J"],
  ["E5", 76, "KeyK", "K"],
  ["G5", 79, "KeyL", "L"],
  ["A5", 81, "Semicolon", ";"],
];

const PRESETS = {
  andrew: {
    name: "Andrew's tune",
    bpm: 132,
    ch: [
      {
        word: "SE",
        note: 48,
        voice: "marimba",
      },
      {
        word: "HI",
        note: 55,
        voice: "drum",
      },
      {
        word: "E",
        note: 76,
        voice: "morse",
      },
      {
        word: "",
        note: 67,
        voice: "morse",
        muted: true,
      },
    ],
    melody: {
      voice: "marimba",
      text:
        "G4(8) A4(8) C5(8) E5(8) D5(8) C5(8) D5(8) E5(8)\n" +
        "C5(8) D5(8) C5(8) A4(8) G4(8) G4(8) A4(8) C5(8)\n" +
        "E5(8) D5(8) C5(8) D5(8) E5(8) C5(8) D5(8) A4(8)\n" +
        "C5(8) C5(8) D5(8) D5(8) D5(8) C5(8) D5(8) E5(8)\n" +
        "C5(8) A5(8) A5(8) G5(8) E5(8) D5(8) G5(8) E5(8)\n" +
        "D5(8) C5(8) D5(8) E5(8) A4(8) G4(8) C5(8) A4(8)\n" +
        "C5(8) D5(8) C5(2.)",
    },
  },
  signal: {
    name: "Signal (Morse only)",
    bpm: 118,
    ch: [
      {
        word: "SE",
        note: 52,
        voice: "morse",
      },
      {
        word: "HEAT",
        note: 69,
        voice: "morse",
      },
      {
        word: "CQ",
        note: 76,
        voice: "morse",
      },
      {
        word: "TI",
        note: 67,
        voice: "morse",
      },
    ],
    melody: {
      voice: "morse",
      text:
        "A4(8) C5(8) E5(4) D5(8) C5(8) A4(4)\n" +
        "G4(8) A4(8) C5(8) A4(8) R(4) E4(4)\n" +
        "E5(8) G5(8) A5(4) G5(8) E5(8) D5(4)\n" +
        "C5(8) D5(8) E5(8) D5(8) A4(2)",
    },
  },
  boss: {
    name: "Boss fight",
    bpm: 150,
    ch: [
      {
        word: "DMZ",
        note: 48,
        voice: "drum",
      },
      {
        word: "TT",
        note: 60,
        voice: "drum",
      },
      {
        word: "ECHO",
        note: 48,
        voice: "marimba",
      },
      {
        word: "",
        note: 67,
        voice: "morse",
        muted: true,
      },
    ],
    melody: {
      voice: "marimba",
      text: "D4 D4 F4 D4 G4 . F4 E4 D4 D4 A4 . G4 F4 E4 C4\nD4 D4 F4 D4 A4 . G4 F4 Bb4 - A4 G4 F4 E4 D4 -",
    },
  },
  show: {
    name: "Showtime",
    bpm: 124,
    ch: [
      {
        word: "STAR",
        note: 48,
        voice: "marimba",
      },
      {
        word: "HI",
        note: 72,
        voice: "drum",
      },
      {
        word: "GLAM",
        note: 64,
        voice: "morse",
      },
      {
        word: "",
        note: 67,
        voice: "morse",
        muted: true,
      },
    ],
    melody: {
      voice: "marimba",
      text: "C5 . E5 G5 A5 - G5 E5 F5 . A5 C6 B5 - G5 .\nE5 . G5 C6 D6 - C6 A5 G5 F5 E5 D5 C5 - - .",
    },
  },
  jump: {
    name: "8-bit jump",
    bpm: 140,
    ch: [
      {
        word: "JUMP",
        note: 48,
        voice: "marimba",
      },
      {
        word: "HI",
        note: 72,
        voice: "drum",
      },
      {
        word: "E",
        note: 76,
        voice: "morse",
      },
      {
        word: "T",
        note: 55,
        voice: "drum",
      },
    ],
    melody: {
      voice: "marimba",
      text:
        "C5(8) G4(8) C5(16) E5(8) G5(8.) E5(8) D5(8) C5(8)\n" +
        "D5(8) A4(8) D5(16) F5(8) A5(8.) G5(16) F5(16) E5(8) D5(8)\n" +
        "E5(8) C5(8) E5(16) G5(8) C6(8.) B5(8) A5(16) G5(16) R(8)\n" +
        "F5(8) A5(8) G5(8) E5(8) D5(8) B4(8) C5(4)",
    },
  },
  night: {
    name: "Night watch",
    bpm: 84,
    ch: [
      {
        word: "OVER",
        note: 48,
        voice: "morse",
      },
      {
        word: "",
        note: 60,
        voice: "morse",
        muted: true,
      },
      {
        word: "CQ",
        note: 76,
        voice: "marimba",
      },
      {
        word: "T",
        note: 55,
        voice: "drum",
      },
    ],
    melody: {
      voice: "marimba",
      text: "A4 - - . C5 - E5 - D5 - - - . . . .\nG4 - - . A4 - C5 - B4 - G4 - E4 - - -",
    },
  },
};

const $ = (id) => document.getElementById(id);

const midiToHz = (midi) => 440 * 2 ** ((midi - 69) / 12);

const escapeHtml = (text) =>
  String(text).replace(
    /[&<>"']/g,
    (c) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[c],
  );

const storage = {
  get(key) {
    try {
      return JSON.parse(localStorage.getItem(key));
    } catch (e) {
      return null;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {}
  },
};

const cleanWord = (word) =>
  word
    .toUpperCase()
    .replace(/[^A-Z0-9 ]/g, "")
    .replace(/ +/g, " ")
    .slice(0, 24);

function wordToSteps(word) {
  const steps = [];
  for (const char of cleanWord(word)) {
    if (char === " ") {
      steps.push(0, 0, 0, 0);
      continue;
    }
    for (const symbol of MORSE[char]) {
      const length = symbol === "-" ? 3 : 1;
      steps.push(1);
      for (let i = 1; i < length; i++) steps.push(2);
      steps.push(0);
    }
    steps.push(0, 0);
  }
  if (steps.length) steps.push(0, 0, 0, 0);
  return steps;
}

const wordToMorseText = (word) =>
  cleanWord(word)
    .split("")
    .map((c) => (c === " " ? "/" : MORSE[c]))
    .join(" ")
    .replace(/\./g, "·")
    .replace(/-/g, "–");

const NOTE_OFFSET = {
  C: 0,
  D: 2,
  E: 4,
  F: 5,
  G: 7,
  A: 9,
  B: 11,
};

const DURATION_STEPS = {
  1: 16,
  2: 8,
  4: 4,
  8: 2,
  16: 1,
};

const MAX_MELODY_STEPS = 512;

function parseMelody(text) {
  const steps = [];
  let previousNote = null;
  let badCount = 0;
  const tokens = text.replace(/\s+\(/g, "(").trim().split(/\s+/).filter(Boolean).slice(0, 256);
  for (const token of tokens) {
    const [, name, number, dot] = /^(.*?)(?:\((\d+)(\.)?\))?$/.exec(token);
    let length = 1;
    if (number !== undefined) {
      const base = DURATION_STEPS[number];
      length = base && (dot ? base * 1.5 : base);
      if (!length || length % 1 !== 0) {
        badCount++;
        continue;
      }
    }
    if (steps.length + length > MAX_MELODY_STEPS) break;
    if (name === "-") {
      for (let i = 0; i < length; i++) {
        steps.push(
          previousNote === null
            ? {
                s: 0,
              }
            : {
                s: 2,
                m: previousNote,
              },
        );
      }
      continue;
    }
    if (name === "." || name === "R" || name === "r") {
      for (let i = 0; i < length; i++)
        steps.push({
          s: 0,
        });
      previousNote = null;
      continue;
    }
    const match = /^([A-Ga-g])(#|b)?(\d)$/.exec(name);
    const midi = match
      ? 12 * (Number(match[3]) + 1) +
        NOTE_OFFSET[match[1].toUpperCase()] +
        (match[2] === "#" ? 1 : match[2] === "b" ? -1 : 0)
      : null;
    if (midi === null || midi < 24 || midi > 108) {
      badCount++;
      for (let i = 0; i < length; i++)
        steps.push({
          s: 0,
        });
      previousNote = null;
      continue;
    }
    steps.push({
      s: 1,
      m: midi,
    });
    for (let i = 1; i < length; i++)
      steps.push({
        s: 2,
        m: midi,
      });
    previousNote = midi;
  }
  return {
    steps: steps,
    badCount: badCount,
  };
}

let channels = storage.get("morse-synth") || [
  {
    word: "SOS",
    note: 48,
    voice: "marimba",
    muted: false,
  },
  {
    word: "PARSONS",
    note: 67,
    voice: "morse",
    muted: false,
  },
  {
    word: "NYC",
    note: 76,
    voice: "marimba",
    muted: false,
  },
  {
    word: "HI",
    note: 60,
    voice: "drum",
    muted: false,
  },
];

let melody = storage.get("morse-melody") || {
  text: "",
  voice: "marimba",
  muted: false,
};

let bpm = storage.get("morse-bpm") || 104;

let channelSteps = channels.map((ch) => wordToSteps(ch.word));

let melodyParsed = parseMelody(melody.text);

const saveChannels = () => storage.set("morse-synth", channels);

const saveMelody = () => storage.set("morse-melody", melody);

let audio = null;

let master = null;

let noiseBuffer = null;

function getAudio() {
  if (!audio) {
    audio = new (window.AudioContext || window.webkitAudioContext)();
    const compressor = audio.createDynamicsCompressor();
    master = audio.createGain();
    master.gain.value = 0.6;
    master.connect(compressor);
    compressor.connect(audio.destination);
    noiseBuffer = audio.createBuffer(1, audio.sampleRate * 0.3, audio.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  }
  if (audio.state === "suspended") audio.resume();
  return audio;
}

function playVoice(voice, freq, time, duration, volume) {
  if (voice === "drum") {
    playDrum(freq, time, duration);
    return;
  }
  const osc = audio.createOscillator();
  const filter = audio.createBiquadFilter();
  const gain = audio.createGain();
  osc.type = voice;
  osc.frequency.value = freq;
  filter.type = "lowpass";
  filter.frequency.value = voice === "sine" ? 8e3 : 2400;
  const level =
    volume *
    ({
      square: 0.35,
      sawtooth: 0.3,
      triangle: 0.9,
      sine: 0.8,
    }[voice] || 0.5);
  gain.gain.setValueAtTime(0, time);
  gain.gain.linearRampToValueAtTime(level, time + 0.006);
  gain.gain.setValueAtTime(level, time + Math.max(duration - 0.03, 0.01));
  gain.gain.linearRampToValueAtTime(0, time + duration);
  osc.connect(filter);
  filter.connect(gain);
  gain.connect(master);
  osc.start(time);
  osc.stop(time + duration + 0.05);
}

function playDrum(freq, time, duration) {
  const noise = audio.createBufferSource();
  const band = audio.createBiquadFilter();
  const noiseGain = audio.createGain();
  noise.buffer = noiseBuffer;
  band.type = "bandpass";
  band.frequency.value = freq * 4;
  band.Q.value = 0.9;
  noiseGain.gain.setValueAtTime(1e-4, time);
  noiseGain.gain.exponentialRampToValueAtTime(0.9, time + 0.003);
  noiseGain.gain.exponentialRampToValueAtTime(1e-4, time + Math.min(0.09 + duration * 0.15, 0.28));
  noise.connect(band);
  band.connect(noiseGain);
  noiseGain.connect(master);
  noise.start(time);
  noise.stop(time + 0.3);
  const thump = audio.createOscillator();
  const thumpGain = audio.createGain();
  thump.frequency.setValueAtTime(freq * 1.5, time);
  thump.frequency.exponentialRampToValueAtTime(freq * 0.5, time + 0.08);
  thumpGain.gain.setValueAtTime(0.5, time);
  thumpGain.gain.exponentialRampToValueAtTime(1e-4, time + 0.12);
  thump.connect(thumpGain);
  thumpGain.connect(master);
  thump.start(time);
  thump.stop(time + 0.13);
}

const LOOKAHEAD = 0.12;

const TICK_MS = 25;

let isPlaying = false;

let stepCount = 0;

let nextStepTime = 0;

let timerId = null;

const stepSeconds = () => 60 / bpm / 4;

function noteLength(steps, index, isHold) {
  let length = 1;
  while (length < steps.length && isHold(steps[(index + length) % steps.length])) length++;
  return length;
}

function scheduler() {
  while (nextStepTime < audio.currentTime + LOOKAHEAD) {
    const step = stepCount;
    const time = nextStepTime;
    channels.forEach((ch, i) => {
      const steps = channelSteps[i];
      if (ch.muted || !steps.length) return;
      const index = step % steps.length;
      if (steps[index] === 1) {
        const length = noteLength(steps, index, (v) => v === 2);
        playVoice(ch.voice, midiToHz(ch.note), time, length * stepSeconds() * 0.95, 0.5);
      }
    });
    const mSteps = melodyParsed.steps;
    if (!melody.muted && mSteps.length) {
      const index = step % mSteps.length;
      if (mSteps[index].s === 1) {
        const length = noteLength(mSteps, index, (v) => v.s === 2);
        playVoice(
          melody.voice,
          midiToHz(mSteps[index].m),
          time,
          length * stepSeconds() * 0.95,
          0.45,
        );
      }
    }
    setTimeout(() => highlightStep(step), Math.max(0, (time - audio.currentTime) * 1e3));
    stepCount++;
    nextStepTime += stepSeconds();
  }
}

function highlightStep(step) {
  if (!isPlaying) return;
  let anySound = false;
  const mark = (strip, length, isOn) => {
    if (!length) return;
    const index = step % length;
    strip.querySelector(".now")?.classList.remove("now");
    strip.children[index]?.classList.add("now");
    if (isOn(index)) anySound = true;
  };
  channels.forEach((ch, i) => {
    mark($("strip-" + i), channelSteps[i].length, (k) => !ch.muted && channelSteps[i][k] !== 0);
  });
  mark(
    $("melody-strip"),
    melodyParsed.steps.length,
    (k) => !melody.muted && melodyParsed.steps[k].s !== 0,
  );
  $("lamp").classList.toggle("on", anySound);
}

function startPlayback() {
  getAudio();
  isPlaying = true;
  stepCount = 0;
  nextStepTime = audio.currentTime + 0.06;
  timerId = setInterval(scheduler, TICK_MS);
  scheduler();
  $("play-btn").textContent = "Stop";
  $("play-btn").setAttribute("aria-pressed", "true");
}

function stopPlayback() {
  isPlaying = false;
  clearInterval(timerId);
  document.querySelectorAll(".strip .now").forEach((el) => el.classList.remove("now"));
  $("lamp").classList.remove("on");
  $("play-btn").textContent = "Play";
  $("play-btn").setAttribute("aria-pressed", "false");
}

const togglePlayback = () => (isPlaying ? stopPlayback() : startPlayback());

const noteOptions = (selected) =>
  NOTES.map(
    ([label, midi]) =>
      `<option value="${midi}"${midi === selected ? " selected" : ""}>${label}</option>`,
  ).join("");

const voiceOptions = (selected) =>
  VOICES.map(
    ([value, label]) =>
      `<option value="${value}"${value === selected ? " selected" : ""}>${label}</option>`,
  ).join("");

function buildChannels() {
  $("channels").innerHTML = channels
    .map(
      (ch, i) =>
        `\n      <div class="ch${ch.muted ? " muted" : ""}" id="ch-${i}">\n        <div class="ch-row">\n          <span class="ch-name">CH${i + 1}</span>\n          <input class="ch-word" id="word-${i}" value="${escapeHtml(ch.word)}" maxlength="24"\n                 aria-label="Channel ${i + 1} word" autocomplete="off" spellcheck="false">\n          <select class="ch-pitch" id="pitch-${i}" aria-label="Channel ${i + 1} pitch">${noteOptions(ch.note)}</select>\n          <select class="ch-voice" id="voice-${i}" aria-label="Channel ${i + 1} sound">${voiceOptions(ch.voice)}</select>\n          <button class="mute" id="mute-${i}" aria-pressed="${ch.muted}">Mute</button>\n        </div>\n        <div class="strip" id="strip-${i}" aria-hidden="true"></div>\n        <p class="code-text" id="code-${i}"></p>\n      </div>`,
    )
    .join("");
  channels.forEach((ch, i) => {
    $("word-" + i).addEventListener("input", (e) => {
      channels[i].word = cleanWord(e.target.value);
      channelSteps[i] = wordToSteps(channels[i].word);
      drawChannelStrip(i);
      saveChannels();
    });
    $("pitch-" + i).addEventListener("change", (e) => {
      channels[i].note = Number(e.target.value);
      saveChannels();
    });
    $("voice-" + i).addEventListener("change", (e) => {
      channels[i].voice = e.target.value;
      saveChannels();
    });
    $("mute-" + i).addEventListener("click", () => {
      channels[i].muted = !channels[i].muted;
      updateChannelInputs(i);
      saveChannels();
    });
    drawChannelStrip(i);
  });
}

function updateChannelInputs(i) {
  const ch = channels[i];
  $("word-" + i).value = ch.word;
  $("pitch-" + i).value = ch.note;
  $("voice-" + i).value = ch.voice;
  $("mute-" + i).setAttribute("aria-pressed", ch.muted);
  $("ch-" + i).classList.toggle("muted", ch.muted);
}

function drawChannelStrip(i) {
  const steps = channelSteps[i];
  const strip = $("strip-" + i);
  if (!steps.length) {
    strip.innerHTML = '<span class="empty">Type a word to make a rhythm</span>';
    $("code-" + i).textContent = "";
    return;
  }
  strip.innerHTML = steps.map((v) => `<span class="${v ? "on" : ""}"></span>`).join("");
  $("code-" + i).textContent = `${wordToMorseText(channels[i].word)}  (${steps.length} steps)`;
}

function drawMelodyStrip() {
  const steps = melodyParsed.steps;
  const strip = $("melody-strip");
  if (!steps.length) {
    strip.innerHTML = '<span class="empty">Type a score to see its pitch bars</span>';
    $("melody-info").textContent = "";
    return;
  }
  const notes = steps.filter((x) => x.s).map((x) => x.m);
  const low = Math.min(...notes);
  const range = Math.max(Math.max(...notes) - low, 1);
  strip.innerHTML = steps
    .map((x) =>
      x.s
        ? `<span class="on" style="--h:${Math.round(8 + ((x.m - low) / range) * 30)}px"></span>`
        : '<span class="rest"></span>',
    )
    .join("");
  let info = `${steps.length} steps`;
  if (melodyParsed.badCount) info += `. ${melodyParsed.badCount} unreadable notes became rests.`;
  $("melody-info").textContent = info;
}

function updateMelodyInputs() {
  $("melody-text").value = melody.text;
  $("melody-voice").value = melody.voice;
  $("melody-mute").setAttribute("aria-pressed", melody.muted);
  $("melody-box").classList.toggle("muted", melody.muted);
  drawMelodyStrip();
}

function setupMelody() {
  $("melody-voice").innerHTML = voiceOptions(melody.voice);
  updateMelodyInputs();
  let debounce = null;
  $("melody-text").addEventListener("input", (e) => {
    melody.text = e.target.value.slice(0, 2e3);
    clearTimeout(debounce);
    debounce = setTimeout(() => {
      melodyParsed = parseMelody(melody.text);
      drawMelodyStrip();
      saveMelody();
    }, 250);
  });
  $("melody-voice").addEventListener("change", (e) => {
    melody.voice = e.target.value;
    saveMelody();
  });
  $("melody-mute").addEventListener("click", () => {
    melody.muted = !melody.muted;
    updateMelodyInputs();
    saveMelody();
  });
}

function setBpm(value) {
  bpm = value;
  $("bpm").value = value;
  $("bpm-value").textContent = value + " BPM";
  storage.set("morse-bpm", value);
}

function loadPreset(key) {
  const preset = PRESETS[key];
  if (!preset) return;
  setBpm(preset.bpm);
  channels = preset.ch.map((c) => ({
    word: c.word,
    note: c.note,
    voice: c.voice,
    muted: !!c.muted,
  }));
  channelSteps = channels.map((ch) => wordToSteps(ch.word));
  channels.forEach((_, i) => {
    updateChannelInputs(i);
    drawChannelStrip(i);
  });
  melody = {
    text: preset.melody.text,
    voice: preset.melody.voice,
    muted: false,
  };
  melodyParsed = parseMelody(melody.text);
  updateMelodyInputs();
  saveChannels();
  saveMelody();
  stepCount = 0;
}

function setupTopControls() {
  setBpm(bpm);
  $("bpm").addEventListener("input", (e) => setBpm(Number(e.target.value)));
  $("play-btn").addEventListener("click", togglePlayback);
  $("preset").innerHTML += Object.entries(PRESETS)
    .map(([key, p]) => `<option value="${key}">${escapeHtml(p.name)}</option>`)
    .join("");
  $("preset").addEventListener("change", (e) => {
    loadPreset(e.target.value);
  });
  $("random-btn").addEventListener("click", () => {
    channels.forEach((ch, i) => {
      if (ch.muted) return;
      ch.word = RANDOM_WORDS[Math.floor(Math.random() * RANDOM_WORDS.length)];
      channelSteps[i] = wordToSteps(ch.word);
      updateChannelInputs(i);
      drawChannelStrip(i);
    });
    saveChannels();
  });
}

const heldNotes = {};

let spaceKeyIndex = 0;

let spaceHeld = null;

function buildKeys() {
  $("keys").innerHTML = PLAY_KEYS.map(
    ([label, , code, keyName], i) =>
      `\n    <button class="key" data-index="${i}" aria-label="${label} key, keyboard ${keyName}">\n      <span class="base"></span>\n      <span class="arm"><span class="knob"></span></span>\n      <span class="label">${label}<small>${keyName}</small></span>\n    </button>`,
  ).join("");
  markSpaceKey();
}

const keyButton = (i) => document.querySelector(`.key[data-index="${i}"]`);

function markSpaceKey() {
  document
    .querySelectorAll(".key")
    .forEach((btn, i) => btn.classList.toggle("space-key", i === spaceKeyIndex));
}

function keyDown(i) {
  if (heldNotes[i]) return;
  if (spaceHeld !== i) {
    spaceKeyIndex = i;
    markSpaceKey();
  }
  const ctx = getAudio();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "sine";
  osc.frequency.value = midiToHz(PLAY_KEYS[i][1]);
  gain.gain.setValueAtTime(0, ctx.currentTime);
  gain.gain.linearRampToValueAtTime(0.5, ctx.currentTime + 0.008);
  osc.connect(gain);
  gain.connect(master);
  osc.start();
  heldNotes[i] = {
    osc: osc,
    gain: gain,
  };
  keyButton(i).classList.add("down");
}

function keyUp(i) {
  const held = heldNotes[i];
  if (!held) return;
  const now = audio.currentTime;
  held.gain.gain.cancelScheduledValues(now);
  held.gain.gain.setValueAtTime(held.gain.gain.value, now);
  held.gain.gain.linearRampToValueAtTime(0, now + 0.04);
  held.osc.stop(now + 0.06);
  delete heldNotes[i];
  keyButton(i).classList.remove("down");
}

const isTyping = (e) => /INPUT|SELECT|TEXTAREA/.test(e.target.tagName);

function setupKeys() {
  document.querySelectorAll(".key").forEach((btn) => {
    const i = Number(btn.dataset.index);
    btn.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      btn.setPointerCapture(e.pointerId);
      keyDown(i);
    });
    btn.addEventListener("pointerup", () => keyUp(i));
    btn.addEventListener("pointercancel", () => keyUp(i));
  });
  document.addEventListener("keydown", (e) => {
    if (isTyping(e) || e.repeat || e.metaKey || e.ctrlKey) return;
    const i = PLAY_KEYS.findIndex((k) => k[2] === e.code);
    if (i >= 0) {
      e.preventDefault();
      keyDown(i);
    } else if (e.code === "Space") {
      e.preventDefault();
      if (spaceHeld === null) {
        spaceHeld = spaceKeyIndex;
        keyDown(spaceHeld);
      }
    } else if ((e.code === "Enter" || e.code === "NumpadEnter") && !e.target.closest("button")) {
      e.preventDefault();
      togglePlayback();
    }
  });
  document.addEventListener("keyup", (e) => {
    const i = PLAY_KEYS.findIndex((k) => k[2] === e.code);
    if (i >= 0) keyUp(i);
    if (e.code === "Space" && spaceHeld !== null) {
      e.preventDefault();
      keyUp(spaceHeld);
      spaceHeld = null;
    }
  });
  window.addEventListener("blur", () => {
    PLAY_KEYS.forEach((_, i) => keyUp(i));
    spaceHeld = null;
  });
}

buildChannels();

setupMelody();

setupTopControls();

buildKeys();

setupKeys();
