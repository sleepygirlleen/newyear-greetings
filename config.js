/**
 * ✨ EDIT THIS FILE to customize the New Year greeting! ✨
 *
 * This is the ONLY file you need to modify.
 * No need to touch HTML, CSS, or any other JavaScript files.
 *
 * AVAILABLE SECTION TYPES:
 *   "greeting"      → Opening greeting with recipient's name
 *   "announcement"  → Birthday announcement text
 *   "chatbox"       → Chat message with typing animation
 *   "ideas"         → Sequential text reveals, one by one
 *   "quote"         → Styled quote card with optional author
 *   "countdown"     → Animated 3-2-1 countdown
 *   "stars"         → Twinkling stars background
 *   "mascot"        → Persistent New Year cat mascot
 *   "game"          → Catch falling stars mini-game
 *   "shootingstars" → Falling shooting stars scene
 *   "fireworks"     → Colorful firework sparks burst
 *   "balloons"      → Floating balloon animation
 *   "profile"       → Profile photo with birthday wish
 *   "confetti"      → Confetti burst animation
 *   "closing"       → Closing message with replay button
 *
 * HOW TO USE:
 *   REMOVE a section  → Delete its object from the sections array
 *   DUPLICATE          → Copy-paste any section object
 *   REORDER            → Move the section object up/down in the array
 *   EDIT TEXT          → Change the string values
 */

const CONFIG = {
  // ── Recipient Info ────────────────────────────────────────────
  name: "",
  // music: "./music/hbd.mpeg",      // Place your music in the music/ folder

  // ── Theme Colors ──────────────────────────────────────────────
  // A toggle button lets the viewer switch between dark & light mode.
  colors: {
    primary: "#f7d77a",           // Champagne gold
    accent: "#69c8ff",            // Ice blue
    dark: {
      background: "#07111f",      // Midnight navy
      text: "#f8fafc",            // Soft white
    },
    light: {
      background: "#edf6ff",      // Winter morning
      text: "#17233b",            // Midnight text
    },
  },

  // ── Default Color Mode ────────────────────────────────────────
  // Options: "dark" or "light"
  defaultMode: "dark",

  // ── Sections ──────────────────────────────────────────────────
  // Add, remove, duplicate, or reorder as you wish!
  sections: [
    {
      type: "stars",
      count: 55,
    },
    {
      type: "mascot",
      cheerImage: "./img/new-year-cat-cheer.png",
      wishImage: "./img/new-year-cat-wish.png",
      chatImage: "./img/new-year-cat-chat.png",
      countdownImage: "./img/new-year-cat-countdown.png",
      fulfilledImage: "./img/new-year-cat-fulfilled.png",
      sadImage: "./img/new-year-cat-sad.png",
      introText: "Hai! Aku temani kamu menyambut tahun baru ✨",
    },
    {
      type: "greeting",
      title: "Halo Semuanya! ✨",
      // subtitle: "Happy New Year! <span>🎉</span>",
    },
    {
      type: "countdown",
      from: 3,
      goText: "2027",
    },
    {
      type: "paperconfetti",
      count: 10,
    },
    {
      type: "announcement",
      text: "Selamat Tahun Baru 2027!",
    },
    {
      type: "chatbox",
      messages: [
        "Hai Semuanya! ✨",
        "Selamat menyambut tahun baru 2027.",
        "Semoga tahun ini membawa kesehatan, kebahagiaan, dan banyak kesempatan baik.",
        "Mari mulai babak baru dengan harapan yang lebih besar! 🥂"
      ],
      buttonText: "Lanjut",
      interactive: true,
    },
    {
      type: "profile",
      wishTitle: "Happy New Year 2027!",
      wishText: "Semoga semua impianmu pelan-pelan menjadi kenyataan.",
    },
    {
      type: "fireworks",
      count: 36,
    },
    {
      type: "shootingstars",
      text: "Ada bintang jatuh, ayo kita buat harapan untuk tahun ini",
    },
    {
      type: "game",
      target: 5,
      duration: 15,
      interactive: true,
    },
    {
      type: "closing",
      text: "Semoga harapanmu terwujud di tahun ini.",
      blowText: "Buat harapan ✨",
      replayText: "Lihat lagi",
    },
  ],
};
