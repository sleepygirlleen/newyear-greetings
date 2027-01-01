# 🎉 Happy New Year 2027

Halaman ucapan Tahun Baru interaktif, dibuat dengan **Vanilla JavaScript** dan **GSAP**. Urutan scene, teks, tema, serta pose maskot dapat disesuaikan melalui `config.js`.

## ✨ Fitur

- 🎆 Hitung mundur, confetti kertas, bintang, dan tiga burst kembang api
- 💬 Pesan interaktif dengan efek mengetik
- 🎮 Mini-game menangkap lima bintang dalam 15 detik
- ✨ Form harapan yang menyimpannya di browser pengunjung
- 🐱 Maskot kucing berganti pose saat countdown, chat, game, dan membuat harapan
- 🌙 Tampilan gelap dan terang
- 🎨 Tema malam elegan dengan aksen emas dan biru es
- 📱 Mendukung layar desktop, mobile, dan landscape
- 🧩 Sistem komponen modular
- ⚡ Tanpa build step atau framework; koneksi internet diperlukan untuk memuat GSAP, SweetAlert2, dan Google Fonts dari CDN

## 🚀 Cara Menjalankan

Jalankan dari folder project:

```powershell
cd C:\laragon\www\happybirthday
php -S 127.0.0.1:8080
```

Buka `http://127.0.0.1:8080/`. Alternatifnya, gunakan **Open with Live Server** pada `index.html` di VS Code.

## 📝 Konfigurasi

Teks, urutan scene, tema, dan gambar maskot dikelola di `config.js`.

### 1. Ubah Sapaan dan Pesan

```javascript
{
  type: "greeting",
  title: "Halo Semuanya! ✨",
},
{
  type: "chatbox",
  messages: [
    "Hai Semuanya! ✨",
    "Selamat menyambut tahun baru 2027.",
    "Semoga tahun ini membawa kesehatan dan kebahagiaan.",
  ],
  buttonText: "Lanjut",
  interactive: true,
}
```

Untuk ucapan umum, biarkan `name` kosong. Jika ingin menyebut penerima, ubah `name` di bagian atas `config.js`.

### 2. Pilih Tema Warna

```javascript
defaultMode: "dark",
colors: {
  primary: "#f7d77a",
  accent: "#69c8ff",
  dark: {
    background: "#07111f",
    text: "#f8fafc",
  },
  light: {
    background: "#edf6ff",
    text: "#17233b",
  },
},
```

Pengunjung dapat berpindah antara tema gelap dan terang melalui tombol di pojok kanan atas.

### 3. Atur Pose Maskot

Maskot ditempatkan dalam scene `mascot`. Ganti file gambar dengan PNG transparan lain jika diperlukan:

```javascript
{
  type: "mascot",
  cheerImage: "./img/new-year-cat-cheer.png",
  wishImage: "./img/new-year-cat-wish.png",
  chatImage: "./img/new-year-cat-chat.png",
  countdownImage: "./img/new-year-cat-countdown.png",
  fulfilledImage: "./img/new-year-cat-fulfilled.png",
  sadImage: "./img/new-year-cat-sad.png",
  introText: "Hai! Aku temani kamu menyambut tahun baru ✨",
}
```

Pose berubah mengikuti scene. Saat pengunjung menekan tombol **Buat harapan**, maskot menampilkan pose `fulfilledImage`.

### 4. Susun Bagian Halaman

Objek di array `sections` ditampilkan sesuai urutannya:

```javascript
sections: [
  { type: "stars", count: 55 },
  { type: "mascot", cheerImage: "./img/new-year-cat-cheer.png" },
  { type: "greeting", title: "Halo Semuanya! ✨" },
  { type: "countdown", from: 3, goText: "2027" },
  { type: "paperconfetti", count: 10 },
  { type: "announcement", text: "Selamat Tahun Baru 2027!" },
  { type: "chatbox", messages: ["Hai Semuanya! ✨"], buttonText: "Lanjut" },
  { type: "profile", wishTitle: "Happy New Year 2027!", wishText: "Semoga impianmu terwujud." },
  { type: "fireworks", count: 36 },
  { type: "shootingstars", text: "Eh, lihat! Ada bintang jatuh!" },
  { type: "game", target: 5, duration: 15, interactive: true },
  { type: "closing", text: "Semoga harapanmu terwujud di tahun ini." },
]
```

- Hapus objek untuk menyembunyikan bagian
- Duplikasikan objek untuk menampilkan bagian serupa lebih dari satu kali
- Pindahkan urutan objek untuk mengubah alur halaman

## 🧩 Komponen yang Tersedia

| Komponen | Deskripsi | Properti |
| --- | --- | --- |
| `greeting` | Pembuka dengan sapaan dan nama opsional | `title`, `subtitle` |
| `countdown` | Hitung mundur; maskot memantul mengikuti angka | `from`, `goText` |
| `announcement` | Kalimat pengumuman utama | `text` |
| `chatbox` | Pesan interaktif dengan animasi mengetik dan pose chat maskot | `messages`, `buttonText`, `interactive` |
| `shootingstars` | Adegan meteor jatuh sebelum mini-game | `text` |
| `game` | Mini-game menangkap bintang sebelum waktu habis | `target`, `duration`, `interactive` |
| `ideas` | Beberapa kalimat yang muncul bertahap | `lines`, `bigLetters` |
| `quote` | Kartu kutipan bergaya glassmorphism | `text`, `author` |
| `stars` | Bintang berkelap-kelip sebagai latar | `count` |
| `mascot` | Maskot kucing yang berganti pose per scene, termasuk saat kalah di game | `cheerImage`, `wishImage`, `chatImage`, `countdownImage`, `fulfilledImage`, `sadImage`, `introText` |
| `fireworks` | Tiga burst kembang api dengan percikan radial | `count` |
| `balloons` | Balon yang melayang | `count` |
| `profile` | Ucapan Tahun Baru | `wishTitle`, `wishText` |
| `paperconfetti` | Potongan kertas confetti | `count` |
| `confetti` | Confetti berbentuk lingkaran | `count` |
| `closing` | Form harapan dan tombol replay | `text`, `replayText`, `blowText` |

### Game dan harapan

- Setelah adegan meteor, game meminta pengunjung menangkap jumlah bintang sesuai `target` sebelum waktu `duration` habis. Setelah menang, tekan **Lanjut** untuk meneruskan ucapan; jika waktu habis, game dapat dicoba lagi.
- Judul dan subtitle muncul bergantian di tengah. Game dimulai otomatis sekitar enam detik kemudian; skor dan waktu baru tampil saat permainan dimulai. Jika gagal, maskot memakai pose sedih.
- Tombol **Buat harapan** membuka formulir. Harapan tidak boleh kosong dan dibatasi hingga 180 karakter.
- Harapan disimpan di `localStorage` browser yang digunakan, ditampilkan setelah disimpan, dan dimuat kembali saat halaman dibuka di browser yang sama. Penyimpanan terpisah per browser/perangkat.
- Setelah menyimpan harapan, pengunjung dapat mengunduh kartu harapannya sebagai file PNG ke perangkat mereka. Gambar dibuat di browser dan tidak dikirim ke server.
- Penyimpanan bersifat lokal di perangkat/browser pengunjung, bukan dikirim ke pemilik halaman. GitHub Pages tidak menyediakan backend untuk mengumpulkan harapan.
- Setelah harapan tersimpan, maskot berganti ke pose harapan terkabul dan tombol replay muncul.

### Contoh greeting

```javascript
{
  type: "greeting",
  title: "Halo Semuanya! ✨",
  subtitle: "Selamat Tahun Baru! 🎉",
}
```

### Contoh chatbox

```javascript
{
  type: "chatbox",
  messages: [
    "Hai Semuanya! ✨",
    "Selamat menyambut tahun baru 2027.",
    "Mari mulai babak baru dengan harapan yang lebih besar! 🥂",
  ],
  buttonText: "Lanjut",
  interactive: true,
}
```

### Contoh countdown

```javascript
{
  type: "countdown",
  from: 3,
  goText: "2027",
}
```

### Contoh quote

```javascript
{
  type: "quote",
  text: "Setiap tahun baru adalah kesempatan untuk memulai lagi.",
  author: "Happy New Year",
}
```

### Contoh fireworks

```javascript
{
  type: "fireworks",
  count: 36,
}
```

## 📁 Struktur Project

```text
happybirthday/
├── config.js
├── index.html
├── script/
│   ├── main.js
│   └── components/
│       ├── greeting.js
│       ├── announcement.js
│       ├── chatbox.js
│       ├── countdown.js
│       ├── ideas.js
│       ├── quote.js
│       ├── stars.js
│       ├── mascot.js
│       ├── fireworks.js
│       ├── balloons.js
│       ├── profile.js
│       ├── paperconfetti.js
│       ├── confetti.js
│       ├── game.js
│       ├── shootingstars.js
│       └── closing.js
├── style/
│   └── main.css
├── img/
│   ├── new-year-cat-cheer.png
│   ├── new-year-cat-wish.png
│   ├── new-year-cat-chat.png
│   ├── new-year-cat-countdown.png
│   ├── new-year-cat-fulfilled.png
│   └── new-year-cat-sad.png
└── music/                     ← Berkas musik lama; saat ini tidak digunakan
```

## 🔧 Membuat Komponen Baru

Tambahkan file baru di `script/components/`, lalu buat komponen berikut:

```javascript
(function () {
  window.Components = window.Components || {};

  window.Components.mycomponent = {
    overlay: false,

    render(container, section, config) {
      const div = document.createElement("div");
      div.className = "section section-mycomponent";
      div.innerHTML = `<p>${section.text || "Happy New Year!"}</p>`;
      container.appendChild(div);
      return div;
    },

    animate(tl, el, config) {
      tl.from(el, {
        duration: 0.7,
        opacity: 0,
        y: 20,
      }).to(el, {
        duration: 0.7,
        opacity: 0,
      }, "+=3");
    },
  };
})();
```

Daftarkan komponen di `config.js`:

```javascript
{ type: "mycomponent", text: "Semoga tahun ini penuh kebahagiaan!" }
```

Tambahkan gaya khusus untuk `.section-mycomponent` di `style/main.css`.

## 🛠️ Teknologi

- [GSAP 3](https://greensock.com/gsap/) — Mesin animasi
- [SweetAlert2](https://sweetalert2.github.io/) — Dialog interaktif
- [Poppins](https://fonts.google.com/specimen/Poppins) — Google Font

## 📄 Lisensi

Project tersedia di bawah [MIT License](LICENSE).
