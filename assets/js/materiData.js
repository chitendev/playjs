/**
 * playjs - Database Materi Pembelajaran JavaScript Modern
 */

const MATERI_DATA = [
  {
    id: 'modul-1',
    badge: 'MODUL 1: DASAR',
    title: 'Variabel & Tipe Data JavaScript',
    subtitle: 'Mengenal let, const, var, dan tipe data primitif dalam JavaScript modern.',
    duration: '5 Menit',
    theoryHtml: `
      <p class="font-medium text-neutral-300">Variabel adalah wadah penyimpanan data dalam memori program. Di JavaScript modern (ES6+), kita memiliki 2 cara utama membuat variabel: <code class="text-amber-400 bg-neutral-900 px-1.5 py-0.5 border border-neutral-700">let</code> dan <code class="text-amber-400 bg-neutral-900 px-1.5 py-0.5 border border-neutral-700">const</code>.</p>
      
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 my-4">
        <div class="bg-neutral-950 p-3 border border-neutral-800">
          <span class="text-amber-400 font-bold block mb-1">⚡ const (Konstanta)</span>
          <p class="text-xs text-neutral-400">Nilainya tidak bisa diubah kembali (immutable assignment). Selalu gunakan <code>const</code> sebagai default pilihan pertama!</p>
        </div>
        <div class="bg-neutral-950 p-3 border border-neutral-800">
          <span class="text-cyan-400 font-bold block mb-1">🔄 let (Mutable)</span>
          <p class="text-xs text-neutral-400">Gunakan <code>let</code> jika nilai variabel tersebut memang akan berubah nanti (seperti counter atau kalkulasi dinamis).</p>
        </div>
      </div>

      <h4 class="text-white font-bold text-base mt-4 mb-2">Tipe Data Primitif JavaScript:</h4>
      <ul class="list-disc list-inside space-y-1 text-xs text-neutral-300">
        <li><strong class="text-amber-300">String:</strong> Teks dibungkus tanda kutip, contoh: <code>"Halo Dunia"</code> atau backtick template literal <code>\`Score: \${score}\`</code>.</li>
        <li><strong class="text-amber-300">Number:</strong> Angka bulat maupun desimal, contoh: <code>42</code>, <code>3.14</code>.</li>
        <li><strong class="text-amber-300">Boolean:</strong> Kebenaran logika hanya bernilai <code>true</code> atau <code>false</code>.</li>
        <li><strong class="text-amber-300">Null:</strong> Nilai kosong yang sengaja didefinisikan.</li>
        <li><strong class="text-amber-300">Undefined:</strong> Variabel yang sudah dideklarasikan tapi belum diberi nilai.</li>
      </ul>
    `,
    codeExample: `// Contoh Deklarasi Variabel & Cek Tipe Data
const namaPlayer = "CyberNovice";
let level = 1;
let isAlive = true;
let armor = null;
let pet; // undefined

console.log("=== STATUS PLAYER ===");
console.log("Nama:", namaPlayer, "(tipe:", typeof namaPlayer, ")");
console.log("Level:", level, "(tipe:", typeof level, ")");
console.log("Status Hidup:", isAlive, "(tipe:", typeof isAlive, ")");
console.log("Pet:", pet, "(tipe:", typeof pet, ")");

// Naikkan level
level = level + 1;
console.log("Selamat! Naik ke Level:", level);`,
    quiz: {
      question: "Keyword apa yang paling direkomendasikan untuk variabel yang nilainya tidak akan di-reassign?",
      options: ["var", "const", "let", "static"],
      correctIndex: 1,
      explanation: "Gunakan `const` untuk nilai yang tidak akan diubah kembali agar kode lebih aman dari bug reassignment yang tidak disengaja."
    }
  },
  {
    id: 'modul-2',
    badge: 'MODUL 2: LOGIKA',
    title: 'Operator & Logika Komparasi',
    subtitle: 'Memahami operator matematika, perbandingan ketat (===), dan logika boolean.',
    duration: '6 Menit',
    theoryHtml: `
      <p class="text-neutral-300">Operator memungkinkan kita melakukan kalkulasi matematis serta evaluasi kebenaran logika kondisional.</p>
      
      <h4 class="text-white font-bold text-base mt-4 mb-2">1. Strict Equality (===) vs Loose Equality (==)</h4>
      <p class="text-xs text-neutral-400 mb-2">Selalu gunakan <code class="text-amber-400 font-bold">===</code> (tiga tanda sama dengan) karena mengecek nilai <em>sekaligus</em> tipe datanya, mencegah konversi tipe otomatis yang sering menyebabkan bug.</p>
      <div class="bg-neutral-950 p-2.5 border border-neutral-800 text-xs font-mono text-neutral-300 mb-3">
        5 == "5"   // true (tipe diubah paksa oleh JS)<br>
        5 === "5"  // false (karena number !== string, AMAN!)
      </div>

      <h4 class="text-white font-bold text-base mt-4 mb-2">2. Operator Logika Boolean</h4>
      <ul class="list-disc list-inside space-y-1 text-xs text-neutral-300">
        <li><code>&& (AND)</code>: Benar jika <strong>kedua</strong> kondisi bernilai true.</li>
        <li><code>|| (OR)</code>: Benar jika <strong>salah satu</strong> kondisi bernilai true.</li>
        <li><code>! (NOT)</code>: Membalikkan nilai boolean (true jadi false, false jadi true).</li>
        <li><code>?? (Nullish Coalescing)</code>: Mengambil nilai fallback hanya jika null atau undefined.</li>
      </ul>
    `,
    codeExample: `// Contoh Operator Aritmatika & Logika
const hargaBarang = 75000;
const diskonPersen = 20;
const ongkir = 15000;

// Hitung total setelah diskon
const potongan = (hargaBarang * diskonPersen) / 100;
const totalBayar = (hargaBarang - potongan) + ongkir;

console.log("Harga Awal: Rp", hargaBarang);
console.log("Potongan Diskon: Rp", potongan);
console.log("Total Bayar (+ Ongkir): Rp", totalBayar);

// Evaluasi Logika
const punyaVoucher = true;
const gratisOngkir = totalBayar > 60000 && punyaVoucher;
console.log("Mendapat Gratis Ongkir?", gratisOngkir);`,
    quiz: {
      question: "Berapa hasil evaluasi dari: (10 === '10') || (5 > 2) ?",
      options: ["false", "true", "undefined", "NaN"],
      correctIndex: 1,
      explanation: "(10 === '10') bernilai false, tetapi (5 > 2) bernilai true. Karena menggunakan operator OR (||), hasil akhirnya adalah true."
    }
  },
  {
    id: 'modul-3',
    badge: 'MODUL 3: KONTROL',
    title: 'Percabangan (If / Else & Ternary)',
    subtitle: 'Mengambil keputusan dalam kode berdasarkan kondisi tertentu.',
    duration: '5 Menit',
    theoryHtml: `
      <p class="text-neutral-300">Percabangan memungkinkan program kita mengambil jalur eksekusi yang berbeda tergantung pada situasi yang terpenuhi.</p>
      
      <div class="space-y-3 mt-3 text-xs">
        <div class="bg-neutral-950 p-3 border border-neutral-800">
          <strong class="text-amber-400 block mb-1">1. If - Else If - Else</strong>
          Kondisi dievaluasi dari atas ke bawah. Blok pertama yang bernilai <code>true</code> akan dijalankan, sisanya dilewati.
        </div>
        <div class="bg-neutral-950 p-3 border border-neutral-800">
          <strong class="text-cyan-400 block mb-1">2. Ternary Operator (Shorthand)</strong>
          Format ringkas: <code>kondisi ? nilaiJikaTrue : nilaiJikaFalse</code>. Sangat cocok untuk conditional assignment cepat!
        </div>
      </div>
    `,
    codeExample: `// Contoh Penentuan Nilai Kelulusan & Status Karakter
const hpPemain = 45;
const maxHp = 100;

// Menggunakan If-Else
if (hpPemain <= 0) {
  console.log("Status: Karakter Kalah (Game Over) 💀");
} else if (hpPemain < 30) {
  console.log("Status: Darurat! Segera minum potion ❤️‍🩹");
} else {
  console.log("Status: Sehat & Siap Bertarung ⚔️");
}

// Menggunakan Ternary Operator
const statusTernary = (hpPemain > 50) ? "Kondisi Prima" : "Perlu Hati-hati";
console.log("Hasil Ternary:", statusTernary);`,
    quiz: {
      question: "Apa output dari: const status = 75 >= 70 ? 'Lulus' : 'Remedial'; console.log(status);",
      options: ["Remedial", "Lulus", "true", "null"],
      correctIndex: 1,
      explanation: "Karena 75 >= 70 bernilai true, operator ternary memilih cabang pertama yaitu 'Lulus'."
    }
  },
  {
    id: 'modul-4',
    badge: 'MODUL 4: ITERASI',
    title: 'Perulangan (Loops)',
    subtitle: 'Mengeksekusi kode berulang kali secara efisien dengan for, while, dan for...of.',
    duration: '6 Menit',
    theoryHtml: `
      <p class="text-neutral-300">Perulangan (Looping) digunakan untuk mengulang serangkaian instruksi sampai kondisi tertentu berhenti.</p>
      
      <ul class="list-disc list-inside space-y-1.5 text-xs text-neutral-300 mt-3">
        <li><code class="text-amber-400">for (let i = 0; i < n; i++)</code>: Loop standar paling umum saat kita tahu berapa kali pengulangan dibutuhkan.</li>
        <li><code class="text-amber-400">for (const item of array)</code>: Loop modern paling bersih untuk membaca setiap elemen dalam array.</li>
        <li><code class="text-amber-400">while (kondisi)</code>: Loop selama kondisi bernilai true. Pastikan ada penambahan counter agar tidak infinite loop!</li>
      </ul>
    `,
    codeExample: `// 1. For loop menghitung total deret angka 1 s/d 5
let total = 0;
for (let i = 1; i <= 5; i++) {
  total += i;
  console.log("Iterasi ke-" + i + ", Subtotal: " + total);
}
console.log("Hasil Akhir Penjumlahan 1-5:", total);

// 2. Membuat segitiga bintang
console.log("\\n--- POLA BINTANG ---");
for (let r = 1; r <= 4; r++) {
  console.log("⭐".repeat(r));
}`,
    quiz: {
      question: "Berapa kali loop ini berjalan: for (let i = 0; i < 4; i++) { ... }",
      options: ["3 kali", "4 kali (i = 0, 1, 2, 3)", "5 kali", "Tak terhingga"],
      correctIndex: 1,
      explanation: "Loop dimulai dari i = 0 dan berhenti saat i mencapai 4, sehingga dieksekusi tepat 4 kali."
    }
  },
  {
    id: 'modul-5',
    badge: 'MODUL 5: FUNGSI',
    title: 'Fungsi & Arrow Functions',
    subtitle: 'Membungkus logika kode menjadi reusable block dengan return value.',
    duration: '6 Menit',
    theoryHtml: `
      <p class="text-neutral-300">Fungsi adalah blok kode modular yang dapat dipanggil berkali-kali dengan argumen input berbeda dan mengembalikan output tertentu.</p>
      
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 my-3 text-xs">
        <div class="bg-neutral-950 p-3 border border-neutral-800">
          <strong class="text-amber-400 block mb-1">Standard Function:</strong>
          <code>function tambah(a, b) { return a + b; }</code>
        </div>
        <div class="bg-neutral-950 p-3 border border-neutral-800">
          <strong class="text-cyan-400 block mb-1">Arrow Function (ES6):</strong>
          <code>const tambah = (a, b) => a + b;</code>
        </div>
      </div>
      <p class="text-xs text-neutral-400">Arrow function lebih ringkas dan sering digunakan dalam callback array methods modern.</p>
    `,
    codeExample: `// Fungsi kalkulator diskon dengan Arrow Function
const hitungHargaAkhir = (hargaAsli, diskonPersen = 10) => {
  const hemat = (hargaAsli * diskonPersen) / 100;
  const bayar = hargaAsli - hemat;
  return {
    hargaAsli,
    diskonPersen: diskonPersen + "%",
    andaHemat: hemat,
    totalBayar: bayar
  };
};

// Panggil fungsi
const invoice1 = hitungHargaAkhir(200000, 25);
console.log("Invoice 1 (Diskon 25%):", invoice1);

const invoice2 = hitungHargaAkhir(100000); // memakai default 10%
console.log("Invoice 2 (Default Diskon):", invoice2);`,
    quiz: {
      question: "Apa yang dihasilkan oleh kode: const kuadrat = x => x * x; console.log(kuadrat(5));",
      options: ["10", "25", "undefined", "5"],
      correctIndex: 1,
      explanation: "Arrow function satu baris mengembalikan nilai ekspresi secara otomatis (implicit return). 5 * 5 = 25."
    }
  },
  {
    id: 'modul-6',
    badge: 'MODUL 6: DATA',
    title: 'Array & Modern Array Methods',
    subtitle: 'Mengolah kumpulan data dengan map, filter, reduce, dan find.',
    duration: '7 Menit',
    theoryHtml: `
      <p class="text-neutral-300">Array menyimpan sekumpulan data berurutan. JavaScript menyediakan method fungsional bawaan yang sangat powerful:</p>
      
      <ul class="list-disc list-inside space-y-1.5 text-xs text-neutral-300 mt-2">
        <li><code class="text-cyan-300 font-bold">.map()</code>: Mentransformasi setiap elemen menjadi elemen baru dengan panjang array tetap sama.</li>
        <li><code class="text-emerald-300 font-bold">.filter()</code>: Menyaring elemen berdasarkan kondisi boolean (true = disimpan, false = dibuang).</li>
        <li><code class="text-amber-300 font-bold">.reduce()</code>: Mengakumulasikan seluruh isi array menjadi satu nilai tunggal (misal total sum).</li>
        <li><code class="text-purple-300 font-bold">.find()</code>: Menemukan elemen pertama yang memenuhi kriteria.</li>
      </ul>
    `,
    codeExample: `// Data inventaris RPG
const inventory = [
  { id: 1, nama: "Health Potion", harga: 50, tipe: "consumable" },
  { id: 2, nama: "Plasma Blade", harga: 450, tipe: "weapon" },
  { id: 3, nama: "Mana Elixir", harga: 75, tipe: "consumable" },
  { id: 4, nama: "Titan Shield", harga: 300, tipe: "armor" }
];

// 1. FILTER: Ambil hanya barang consumable
const consumables = inventory.filter(item => item.tipe === "consumable");
console.log("Item Consumable:", consumables.map(c => c.nama));

// 2. MAP: Ambil daftar nama barang dalam huruf kapital
const namaKapital = inventory.map(item => item.nama.toUpperCase());
console.log("Daftar Nama Item:", namaKapital);

// 3. REDUCE: Hitung total nilai semua barang
const totalNilaiInventori = inventory.reduce((total, item) => total + item.harga, 0);
console.log("Total Nilai Inventori: 🪙", totalNilaiInventori);`,
    quiz: {
      question: "Method array apa yang paling tepat untuk mengambil elemen-elemen yang bernilai genap saja?",
      options: [".map()", ".filter()", ".pop()", ".reduce()"],
      correctIndex: 1,
      explanation: ".filter() dirancang khusus untuk menyaring kumpulan data berdasarkan kondisi uji (predikat boolean)."
    }
  },
  {
    id: 'modul-7',
    badge: 'MODUL 7: OBJEK',
    title: 'Object & Modern Destructuring',
    subtitle: 'Menyimpan key-value pairs, destructuring assignment, dan spread syntax (...).',
    duration: '6 Menit',
    theoryHtml: `
      <p class="text-neutral-300">Objek merepresentasikan entitas nyata dengan atribut (properti) dan aksi (method).</p>
      
      <div class="space-y-3 mt-3 text-xs">
        <div class="bg-neutral-950 p-3 border border-neutral-800">
          <strong class="text-amber-400 block mb-1">Destructuring Assignment:</strong>
          Mengekstrak properti objek langsung ke variabel lokal:<br>
          <code>const { nama, role } = pahlawan;</code>
        </div>
        <div class="bg-neutral-950 p-3 border border-neutral-800">
          <strong class="text-cyan-400 block mb-1">Spread Operator (...):</strong>
          Menyalin dan menggabungkan objek atau array tanpa mengubah objek lama (immutable):<br>
          <code>const heroUpgraded = { ...hero, level: hero.level + 1 };</code>
        </div>
      </div>
    `,
    codeExample: `// Objek Karakter
const player = {
  username: "ByteSlayer",
  job: "Cyber Mage",
  stats: {
    hp: 120,
    mp: 250,
    atk: 88
  }
};

// Destructuring bersarang
const { username, job, stats: { hp, mp } } = player;
console.log("Hero Info:", username, "| Job:", job);
console.log("Status HP/MP:", hp, "/", mp);

// Menyalin dan menambahkan properti baru dengan Spread Operator (...)
const buffedPlayer = {
  ...player,
  isShieldActive: true,
  buffName: "Electric Aura"
};

console.log("Karakter Setelah Buff:", buffedPlayer);`,
    quiz: {
      question: "Apa fungsi tanda tiga titik (...) saat mengcopy objek: const clone = { ...original }; ?",
      options: ["Menghapus properti", "Spread Operator untuk shallow copy", "Membuat loop tak terhingga", "Mengubah jadi string"],
      correctIndex: 1,
      explanation: "Spread operator (...) menyebarkan seluruh properti dari objek sumber ke dalam objek target baru."
    }
  },
  {
    id: 'modul-8',
    badge: 'MODUL 8: ASYNC & DOM',
    title: 'Asynchronous JS, Fetch & DOM Preview',
    subtitle: 'Menangani request API dengan Async/Await dan memanipulasi tampilan DOM.',
    duration: '8 Menit',
    theoryHtml: `
      <p class="text-neutral-300">JavaScript berjalan single-threaded non-blocking. Untuk operasi yang memakan waktu (seperti mengambil data jaringan API), kita menggunakan <code class="text-amber-400 font-bold">async/await</code>.</p>
      
      <h4 class="text-white font-bold text-base mt-4 mb-2">Pola Async / Await Bersih:</h4>
      <div class="bg-neutral-950 p-3 border border-neutral-800 text-xs font-mono text-neutral-300">
        async function ambilData() {<br>
        &nbsp;&nbsp;try {<br>
        &nbsp;&nbsp;&nbsp;&nbsp;const response = await fetch('https://api.example.com/items');<br>
        &nbsp;&nbsp;&nbsp;&nbsp;const data = await response.json();<br>
        &nbsp;&nbsp;&nbsp;&nbsp;console.log(data);<br>
        &nbsp;&nbsp;} catch (err) {<br>
        &nbsp;&nbsp;&nbsp;&nbsp;console.error("Gagal:", err);<br>
        &nbsp;&nbsp;}<br>
        }
      </div>
      <p class="text-xs text-neutral-400 mt-2">Di playground, kamu juga bisa merender elemen ke DOM dan melihat hasilnya di tab <strong>HTML Preview</strong>!</p>
    `,
    codeExample: `// Contoh Simulasi Async & Manipulasi DOM untuk Preview
console.log("1. Memulai proses simulasi data...");

const ambilDataUser = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 1, nama: "Alice", role: "Frontend Dev" },
        { id: 2, nama: "Bob", role: "DevOps Engineer" }
      ]);
    }, 400);
  });
};

async function main() {
  const users = await ambilDataUser();
  console.log("2. Data berhasil didapat!");
  console.table(users);

  // Jika dicoba di playground, ini bisa merender DOM preview!
  if (typeof document !== 'undefined' && document.body) {
    document.body.innerHTML = \`
      <div style="font-family:sans-serif; padding:16px; background:#111; color:#fff; border-radius:8px;">
        <h2 style="color:#facc15; margin-top:0;">Daftar Anggota Tim</h2>
        <ul>
          \${users.map(u => \`<li><strong>\${u.nama}</strong> - \${u.role}</li>\`).join('')}
        </ul>
      </div>
    \`;
  }
}

main();`,
    quiz: {
      question: "Keyword apa yang harus ditaruh sebelum pemanggilan Promise agar eksekusi menunggu hingga Promise selesai?",
      options: ["wait", "await", "defer", "pause"],
      correctIndex: 1,
      explanation: "Keyword `await` digunakan di dalam fungsi `async` untuk menunggu penyelesaian dari sebuah Promise."
    }
  }
];

if (typeof window !== 'undefined') {
  window.MATERI_DATA = MATERI_DATA;
}
