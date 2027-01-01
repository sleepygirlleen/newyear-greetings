# 🎉 Happy New Year 2027 Animation

Halaman ucapan Tahun Baru yang elegan dan interaktif, dibuat dengan **Vanilla JavaScript** dan **GSAP**. Seluruh isi serta tema dapat disesuaikan melalui satu file konfigurasi.

## ✨ Fitur

- 🎆 Animasi bintang, kembang api, confetti, dan hitung mundur
- 💬 Pesan interaktif dengan efek mengetik
- 🌙 Tampilan gelap dan terang
- 🎨 Tema malam elegan dengan aksen emas dan biru es
- 📱 Mendukung layar desktop, mobile, dan landscape
- 🎵 Dukungan musik latar opsional
- 🧩 Sistem komponen modular
- ⚡ Tanpa build step atau framework

## 🚀 Cara Menjalankan

1. Pastikan project berada di folder web server, misalnya Laragon: `C:\laragon\www\happybirthday`
2. Jalankan Laragon atau server PHP:
   ```powershell
   php -S 127.0.0.1:8080
   ```
3. Buka `http://127.0.0.1:8080/`

Alternatifnya, buka `index.html` melalui ekstensi Live Server di VS Code.

## 📝 Konfigurasi

Semua teks dan pengaturan tema dikelola di `config.js`.

### 1. Ubah Nama Penerima

```javascript
name: " ",
music: "./music/hbd.mpeg",
```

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

Tema dapat berpindah melalui tombol bulan atau matahari di pojok kanan atas.

### 3. Susun Bagian Halaman

Setiap objek di array `sections` akan ditampilkan sesuai urutannya.

```javascript
sections: [
  { type: "stars", count: 55 },
  { type: "greeting", title: "Hi", subtitle: "Happy New Year! 🎉" },
  { type: "countdown", from: 3, goText: "2027" },
  { type: "announcement", text: "Selamat Tahun Baru, Sahabatku" },
  { type: "fireworks", count: 24 },
  { type: "closing", text: "Let's make a wish!" },
]
```

- Hapus objek untuk menyembunyikan bagian
- Duplikasikan objek untuk menampilkan bagian serupa lebih dari satu kali
- Pindahkan urutan objek untuk mengubah alur halaman

## 🧩 Komponen yang Tersedia

| Komponen | Deskripsi | Properti |
| --- | --- | --- |
| `greeting` | Pembuka dengan nama penerima | `title`, `subtitle` |
| `countdown` | Hitung mundur animasi | `from`, `goText` |
| `announcement` | Kalimat pengumuman utama | `text` |
| `chatbox` | Pesan interaktif dengan animasi mengetik | `messages`, `buttonText`, `interactive` |
| `ideas` | Beberapa kalimat yang muncul bertahap | `lines`, `bigLetters` |
| `quote` | Kartu kutipan bergaya glassmorphism | `text`, `author` |
| `stars` | Bintang berkelap-kelip sebagai latar | `count` |
| `mascot` | Maskot kucing yang berganti pose per scene | `cheerImage`, `wishImage`, `chatImage`, `countdownImage`, `fulfilledImage`, `introText` |
| `fireworks` | Kembang api berwarna | `count` |
| `balloons` | Balon yang melayang | `count` |
| `profile` | Ucapan Tahun Baru | `wishTitle`, `wishText` |
| `paperconfetti` | Potongan kertas confetti | `count` |
| `confetti` | Confetti berbentuk lingkaran | `count` |
| `closing` | Pesan penutup dan tombol replay | `text`, `replayText`, `blowText` |

### Contoh greeting

```javascript
{
  type: "greeting",
  title: "Hi",
  subtitle: "Happy New Year! <span>🎉</span>",
}
```

### Contoh chatbox

```javascript
{
  type: "chatbox",
  messages: [
    "Hai Achel! ✨",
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
  count: 24,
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
│       └── closing.js
├── style/
│   └── main.css
├── img/
│   ├── new-year-cat-cheer.png
│   ├── new-year-cat-wish.png
│   ├── new-year-cat-chat.png
│   ├── new-year-cat-countdown.png
│   └── new-year-cat-fulfilled.png
└── music/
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
