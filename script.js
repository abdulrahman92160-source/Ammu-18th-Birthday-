const entranceGate = document.getElementById("entranceGate");
const clickToOpenBtn = document.getElementById("clickToOpenBtn");
const mainContent = document.getElementById("mainContent");

const openSurpriseBtn = document.getElementById("openSurpriseBtn");
const surpriseSection = document.getElementById("surpriseSection");
const sendHugBtn = document.getElementById("sendHugBtn");
const hugCountEl = document.getElementById("hugCount");
const floatingLayer = document.getElementById("floatingLayer");
const nextReasonBtn = document.getElementById("nextReasonBtn");
const reasonTextEl = document.getElementById("reasonText");

const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

// Target date: January 12, 2027 at 00:00:00 local time
const birthdayTarget = new Date(2027, 0, 12, 0, 0, 0).getTime();

let hugCount = 0;
let reasonIndex = 0;

const sweetReasons = [
    "💖 The way your presence calms my restless heart instantly.",
    "🧸 How you can be my cutest little Choti Bachi one second and my whole world the next.",
    "🌙 May Allah bless your 18th year with endless barakah, peace, and happiness.",
    "✨ Being my 4.9\" pocket-sized sweetheart who brightens my Choti Si Duniya.",
    "💘 The tenderness in your voice that makes even hard days feel gentle."
];

// Initial opening button ("Click Here to View • Click to Open")
if (clickToOpenBtn && entranceGate && mainContent) {
    clickToOpenBtn.addEventListener("click", function () {
        entranceGate.classList.add("is-hidden");
        mainContent.classList.remove("is-locked");
        window.scrollTo({ top: 0, behavior: "smooth" });
        spawnBurst(16);
    });
}

// Reveal surprise letter, 18th/Islamic wishes, 8-photo gallery & video section
if (openSurpriseBtn && surpriseSection) {
    openSurpriseBtn.addEventListener("click", function () {
        surpriseSection.classList.add("is-open");
        surpriseSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
        spawnBurst(14);
    });
}

// Cycle through sweet romantic reasons
if (nextReasonBtn && reasonTextEl) {
    nextReasonBtn.addEventListener("click", function () {
        reasonIndex = (reasonIndex + 1) % sweetReasons.length;
        reasonTextEl.textContent = sweetReasons[reasonIndex];
        spawnBurst(6);
    });
}

// Send virtual teddy hug + romantic heart burst
if (sendHugBtn && hugCountEl) {
    sendHugBtn.addEventListener("click", function () {
        hugCount += 1;
        hugCountEl.textContent = hugCount;
        spawnBurst(18);
    });
}

function padTwo(value) {
    return String(Math.max(0, value)).padStart(2, "0");
}

function updateCountdown() {
    if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

    const now = new Date().getTime();
    const diff = birthdayTarget - now;

    if (diff <= 0) {
        daysEl.textContent = "00";
        hoursEl.textContent = "00";
        minutesEl.textContent = "00";
        secondsEl.textContent = "00";
        return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    daysEl.textContent = padTwo(days);
    hoursEl.textContent = padTwo(hours);
    minutesEl.textContent = padTwo(minutes);
    secondsEl.textContent = padTwo(seconds);
}

updateCountdown();
setInterval(updateCountdown, 1000);

const cuteItems = ["💖", "💕", "💘", "🌹", "🧸", "🪆", "🎀", "🌸", "✨", "🌙"];

function createFloatingItem(customStartBottom = false) {
    if (!floatingLayer) return;

    const item = document.createElement("span");
    const icon = cuteItems[Math.floor(Math.random() * cuteItems.length)];
    const duration = Math.random() * 5 + 6.5;
    const size = Math.random() * 12 + 16;

    item.className = "floating-item";
    item.textContent = icon;
    item.style.left = `${Math.random() * 94 + 3}%`;
    item.style.fontSize = `${size}px`;
    item.style.animationDuration = `${duration}s`;

    if (customStartBottom) {
        item.style.bottom = `${Math.random() * 35}%`;
    }

    floatingLayer.appendChild(item);

    setTimeout(() => {
        item.remove();
    }, duration * 1000);
}

function spawnBurst(count) {
    for (let i = 0; i < count; i++) {
        setTimeout(() => createFloatingItem(true), i * 75);
    }
}

for (let i = 0; i < 8; i++) {
    setTimeout(() => createFloatingItem(false), i * 350);
}
setInterval(() => createFloatingItem(false), 1100);

// Smart loader for photo1..photo8 across common image extensions
const candidatePhotoSuffixes = [
    ".jpg",
    ".jpeg",
    ".png",
    ".JPG",
    ".JPEG",
    ".PNG",
    ".jpg.JPEG",
    ".jpg.PNG"
];

function loadGalleryPhotos() {
    const frames = document.querySelectorAll(".photo-frame[data-photo-base]");

    frames.forEach((frame) => {
        const baseName = frame.getAttribute("data-photo-base");
        const img = frame.querySelector("img");
        const placeholder = frame.querySelector(".photo-placeholder");
        if (!baseName || !img || !placeholder) return;

        let idx = 0;

        function showPlaceholder() {
            img.style.display = "none";
            placeholder.style.display = "flex";
        }

        function tryNextSuffix() {
            if (idx >= candidatePhotoSuffixes.length) {
                showPlaceholder();
                return;
            }
            const nextSrc = `photos/${baseName}${candidatePhotoSuffixes[idx]}`;
            idx += 1;
            img.src = nextSrc;
        }

        img.addEventListener("load", () => {
            img.style.display = "block";
            placeholder.style.display = "none";
        });

        img.addEventListener("error", tryNextSuffix);

        tryNextSuffix();
    });
}

// Smart loader for video1..video2 with clean fallback when missing
const candidateVideoSuffixes = [".mp4", ".MP4", ".webm", ".WEBM"];

function loadGalleryVideos() {
    const frames = document.querySelectorAll(".video-frame[data-video-base]");

    frames.forEach((frame) => {
        const baseName = frame.getAttribute("data-video-base");
        const videoEl = frame.querySelector("video");
        if (!baseName || !videoEl) return;

        let idx = 0;

        function markMissing() {
            frame.classList.add("is-missing");
        }

        function markAvailable() {
            frame.classList.remove("is-missing");
        }

        function tryNextVideo() {
            if (idx >= candidateVideoSuffixes.length) {
                markMissing();
                return;
            }
            const nextSrc = `videos/${baseName}${candidateVideoSuffixes[idx]}`;
            idx += 1;
            videoEl.src = nextSrc;
            videoEl.load();
        }

        videoEl.addEventListener("loadedmetadata", markAvailable);
        videoEl.addEventListener("canplay", markAvailable);
        videoEl.addEventListener("error", tryNextVideo);

        tryNextVideo();
    });
}

loadGalleryPhotos();
loadGalleryVideos();

// Soft Instrumental "Happy Birthday" Melody (Web Audio API — pure instrumental, no vocals)
const musicToggleBtn = document.getElementById("musicToggleBtn");
const musicIcon = document.getElementById("musicIcon");
const musicLabel = document.getElementById("musicLabel");

const NOTE_FREQ = {
    C4: 261.63,
    D4: 293.66,
    E4: 329.63,
    F4: 349.23,
    G4: 392.00,
    A4: 440.00,
    Bb4: 466.16,
    C5: 523.25,
    D5: 587.33,
    Eb5: 622.25,
    F5: 698.46
};

// [note, durationInBeats]
const HAPPY_BIRTHDAY_NOTES = [
    ["G4", 0.75], ["G4", 0.25], ["A4", 1.0], ["G4", 1.0], ["C5", 1.0], ["B4", 2.0],
    ["G4", 0.75], ["G4", 0.25], ["A4", 1.0], ["G4", 1.0], ["D5", 1.0], ["C5", 2.0],
    ["G4", 0.75], ["G4", 0.25], ["G5", 1.0], ["E5", 1.0], ["C5", 1.0], ["B4", 1.0], ["A4", 1.5],
    ["F5", 0.75], ["F5", 0.25], ["E5", 1.0], ["C5", 1.0], ["D5", 1.0], ["C5", 2.2]
];
NOTE_FREQ.B4 = 493.88;
NOTE_FREQ.E5 = 659.25;
NOTE_FREQ.G5 = 783.99;

let audioCtx = null;
let isMusicPlaying = false;
let musicLoopTimer = null;

function updateMusicUi() {
    if (!musicToggleBtn || !musicIcon || !musicLabel) return;
    if (isMusicPlaying) {
        musicToggleBtn.classList.remove("is-muted");
        musicToggleBtn.classList.add("is-playing");
        musicIcon.textContent = "🎶";
        musicLabel.textContent = "Pause Melody";
    } else {
        musicToggleBtn.classList.remove("is-playing");
        musicToggleBtn.classList.add("is-muted");
        musicIcon.textContent = "🎵";
        musicLabel.textContent = "Play Melody";
    }
}

function playSingleInstrumentalNote(freq, startTime, durationSec) {
    if (!audioCtx || !freq) return;

    const osc = audioCtx.createOscillator();
    const overtone = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const overtoneGain = audioCtx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, startTime);

    overtone.type = "triangle";
    overtone.frequency.setValueAtTime(freq * 2, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(0.075, startTime + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + durationSec * 0.96);

    overtoneGain.gain.setValueAtTime(0.0001, startTime);
    overtoneGain.gain.exponentialRampToValueAtTime(0.015, startTime + 0.03);
    overtoneGain.gain.exponentialRampToValueAtTime(0.0001, startTime + durationSec * 0.6);

    osc.connect(gain);
    overtone.connect(overtoneGain);
    overtoneGain.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(startTime);
    overtone.start(startTime);
    osc.stop(startTime + durationSec);
    overtone.stop(startTime + durationSec);
}

function scheduleMelodyPass() {
    if (!isMusicPlaying || !audioCtx) return;

    const beatLengthSec = 0.44;
    let cursor = audioCtx.currentTime + 0.05;

    HAPPY_BIRTHDAY_NOTES.forEach(([noteName, beats]) => {
        const dur = beats * beatLengthSec;
        playSingleInstrumentalNote(NOTE_FREQ[noteName], cursor, dur);
        cursor += dur;
    });

    const totalLoopMs = (cursor - audioCtx.currentTime + 0.6) * 1000;
    clearTimeout(musicLoopTimer);
    musicLoopTimer = setTimeout(scheduleMelodyPass, totalLoopMs);
}

function startBirthdayMusic() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    if (!audioCtx) {
        audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === "suspended") {
        audioCtx.resume();
    }

    if (!isMusicPlaying) {
        isMusicPlaying = true;
        updateMusicUi();
        scheduleMelodyPass();
    }
}

function stopBirthdayMusic() {
    isMusicPlaying = false;
    clearTimeout(musicLoopTimer);
    updateMusicUi();
}

if (clickToOpenBtn) {
    clickToOpenBtn.addEventListener("click", function () {
        startBirthdayMusic();
    });
}

if (musicToggleBtn) {
    musicToggleBtn.addEventListener("click", function () {
        if (isMusicPlaying) {
            stopBirthdayMusic();
        } else {
            startBirthdayMusic();
        }
    });
}

updateMusicUi();