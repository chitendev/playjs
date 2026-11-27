/**
 * JS HACKER - Quests & Realms Database
 */

const REALMS = [
  {
    id: 'realm-1',
    name: 'REALM 1: SYNTAX WASTELAND',
    description: 'Kuasai dasar variabel, console, tipe data, dan operasi aritmatika dasar untuk bertahan hidup.',
    icon: '⚡',
    themeColor: '#FF5722' // Orange Neon Brutalist
  },
  {
    id: 'realm-2',
    name: 'REALM 2: CONTROL FLOW JUNKYARD',
    description: 'Hadapi monster percabangan (if/else, switch) dan perulangan (for, while) yang mematikan.',
    icon: '🪓',
    themeColor: '#00E676' // Green Neon Brutalist
  },
  {
    id: 'realm-3',
    name: 'REALM 3: FUNCTION CITADEL',
    description: 'Bentuk pasukan fungsi, arrow functions, dan return value untuk menembus benteng pertahanan.',
    icon: '🛡️',
    themeColor: '#2979FF' // Blue Neon Brutalist
  },
  {
    id: 'realm-4',
    name: 'REALM 4: ARRAY & OBJECT COLOSSEUM',
    description: 'Gunakan array methods (map, filter, reduce) dan manipulasi object dalam arena gladiator data.',
    icon: '💀',
    themeColor: '#D500F9' // Purple Neon Brutalist
  },
  {
    id: 'realm-5',
    name: 'REALM 5: ASYNC ABYSS (BOSS RAID)',
    description: 'Pertarungan puncak melawan Lord NullPointerException menggunakan Promise & Async/Await!',
    icon: '🔥',
    themeColor: '#FFEA00' // Yellow Neon Brutalist
  }
];

const QUESTS = [
  // --- REALM 1: SYNTAX WASTELAND ---
  {
    id: 'q-1-1',
    realmId: 'realm-1',
    title: 'Quest 1: Deklarasi Sang Pahlawan',
    enemy: 'Bug-ling Kosong',
    enemyHp: 30,
    difficulty: 'EASY',
    xpReward: 50,
    coinReward: 20,
    description: 'Buatlah variabel bernama <code>namaPahlawan</code> yang bernilai string <code>"CyberKnight"</code>.',
    initialCode: '// Ketik kode kamu di bawah ini\nlet namaPahlawan = "CyberKnight";\n\n// Jangan ubah baris di bawah\nreturn namaPahlawan;',
    hint: 'Gunakan keyword <code>let</code> atau <code>const</code> lalu buat variabel <code>namaPahlawan</code> dengan isi string <code>"CyberKnight"</code>.',
    validate: (result) => {
      if (result === 'CyberKnight') return { success: true };
      return { success: false, message: `Expected "CyberKnight", got ${JSON.stringify(result)}` };
    }
  },
  {
    id: 'q-1-2',
    realmId: 'realm-1',
    requires: 'q-1-1',
    title: 'Quest 2: Kalkulator Mana Potion',
    enemy: 'Arithmetic Slime',
    enemyHp: 40,
    difficulty: 'EASY',
    xpReward: 60,
    coinReward: 25,
    description: 'Hitung total mana dari 3 botol potion yang masing-masing berisi <code>125</code> mana ditambah bonus <code>50</code> mana. Simpan di variabel <code>totalMana</code> dan return.',
    initialCode: 'let potion1 = 125;\nlet potion2 = 125;\nlet potion3 = 125;\nlet bonus = 50;\n\n// Hitung totalMana di sini\nlet totalMana = (potion1 * 3) + bonus;\n\nreturn totalMana;',
    hint: 'Gunakan operator aritmatika <code>+</code> dan <code>*</code> untuk menghitung total.',
    validate: (result) => {
      if (result === 425) return { success: true };
      return { success: false, message: `Expected 425, got ${result}` };
    }
  },
  {
    id: 'q-1-3',
    realmId: 'realm-1',
    requires: 'q-1-2',
    title: 'Quest 3: String Concatenation Pedang',
    enemy: 'Gorgon String',
    enemyHp: 50,
    difficulty: 'MEDIUM',
    xpReward: 80,
    coinReward: 35,
    description: 'Gabungkan kata <code>"Plasma"</code> dan <code>"Blade"</code> dengan spasi di tengahnya menjadi <code>"Plasma Blade"</code>. Simpan dalam variabel <code>namaSenjata</code>.',
    initialCode: 'let prefix = "Plasma";\nlet suffix = "Blade";\n\n// Gabungkan dengan spasi\nlet namaSenjata = prefix + " " + suffix;\n\nreturn namaSenjata;',
    hint: 'Gunakan tanda tambah <code>+</code> untuk menggabungkan string, termasuk string spasi <code>" "</code>.',
    validate: (result) => {
      if (result === 'Plasma Blade') return { success: true };
      return { success: false, message: `Expected "Plasma Blade", got ${JSON.stringify(result)}` };
    }
  },
  {
    id: 'q-1-4',
    realmId: 'realm-1',
    requires: 'q-1-3',
    title: 'BOSS 1: Type Coercion Gatekeeper',
    enemy: 'BOSS: Gatekeeper 3000',
    enemyHp: 100,
    isBoss: true,
    difficulty: 'HARD',
    xpReward: 150,
    coinReward: 80,
    description: 'Gatekeeper menjebakmu! Konversikan string <code>"1337"</code> menjadi tipe data Number, lalu tambahkan dengan <code>63</code> sehingga menghasilkan <code>1400</code>.',
    initialCode: 'let stringAngka = "1337";\nlet bonus = 63;\n\n// Ubah stringAngka menjadi number lalu tambahkan bonus\nlet hasil = Number(stringAngka) + bonus;\n\nreturn hasil;',
    hint: 'Gunakan fungsi <code>Number("1337")</code> atau <code>parseInt("1337")</code> untuk konversi tipe data.',
    validate: (result) => {
      if (result === 1400) return { success: true };
      return { success: false, message: `Expected 1400, got ${result} (pastikan tipe data number)` };
    }
  },

  // --- REALM 2: CONTROL FLOW JUNKYARD ---
  {
    id: 'q-2-1',
    realmId: 'realm-2',
    requires: 'q-1-4',
    title: 'Quest 5: Gerbang Kondisional If/Else',
    enemy: 'Guard Golem',
    enemyHp: 60,
    difficulty: 'MEDIUM',
    xpReward: 90,
    coinReward: 40,
    description: 'Buat fungsi atau logika: Jika variabel <code>levelPahlawan >= 5</code>, return <code>"Akses Diberikan"</code>, jika tidak return <code>"Akses Ditolak"</code>. (Uji dengan <code>let levelPahlawan = 6;</code>)',
    initialCode: 'let levelPahlawan = 6;\nlet statusAkses = "";\n\nif (levelPahlawan >= 5) {\n    statusAkses = "Akses Diberikan";\n} else {\n    statusAkses = "Akses Ditolak";\n}\n\nreturn statusAkses;',
    hint: 'Gunakan struktur <code>if (kondisi) { ... } else { ... }</code>.',
    validate: (result) => {
      if (result === 'Akses Diberikan') return { success: true };
      return { success: false, message: `Expected "Akses Diberikan", got ${JSON.stringify(result)}` };
    }
  },
  {
    id: 'q-2-2',
    realmId: 'realm-2',
    requires: 'q-2-1',
    title: 'Quest 6: Perulangan For Serangan Beruntun',
    enemy: 'Hydra Multiplier',
    enemyHp: 75,
    difficulty: 'MEDIUM',
    xpReward: 110,
    coinReward: 50,
    description: 'Gunakan perulangan <code>for</code> untuk menjumlahkan angka dari <code>1</code> sampai <code>5</code> (1+2+3+4+5). Simpan total di variabel <code>jumlahDamage</code>.',
    initialCode: 'let jumlahDamage = 0;\n\nfor (let i = 1; i <= 5; i++) {\n    jumlahDamage += i;\n}\n\nreturn jumlahDamage;',
    hint: 'Gunakan <code>for(let i = 1; i <= 5; i++) { jumlahDamage += i; }</code>.',
    validate: (result) => {
      if (result === 15) return { success: true };
      return { success: false, message: `Expected 15, got ${result}` };
    }
  },
  {
    id: 'q-2-3',
    realmId: 'realm-2',
    requires: 'q-2-2',
    title: 'BOSS 2: Infinite Loop Wyrm',
    enemy: 'BOSS: Wyrm Ouroboros',
    enemyHp: 150,
    isBoss: true,
    difficulty: 'HARD',
    xpReward: 200,
    coinReward: 100,
    description: 'Wyrm mengurungmu dalam loop! Buat perulangan <code>while</code> yang mengurangi <code>hpWyrm</code> dari <code>100</code> menjadi <code>0</code> dengan pengurangan <code>25</code> tiap iterasi. Return berapa kali perulangan berjalan (counter).',
    initialCode: 'let hpWyrm = 100;\nlet hitungSerangan = 0;\n\nwhile (hpWyrm > 0) {\n    hpWyrm -= 25;\n    hitungSerangan++;\n}\n\nreturn hitungSerangan;',
    hint: 'Loop berjalan selama <code>hpWyrm > 0</code>, kurangi 25 tiap putaran dan increment hitungSerangan.',
    validate: (result) => {
      if (result === 4) return { success: true };
      return { success: false, message: `Expected 4 attacks, got ${result}` };
    }
  },

  // --- REALM 3: FUNCTION CITADEL ---
  {
    id: 'q-3-1',
    realmId: 'realm-3',
    requires: 'q-2-3',
    title: 'Quest 7: Mantra Pemanggil Fungsi',
    enemy: 'Cipher Mage',
    enemyHp: 80,
    difficulty: 'MEDIUM',
    xpReward: 120,
    coinReward: 55,
    description: 'Buat fungsi bernama <code>tembakLaser(daya)</code> yang mengembalikan nilai daya dikali <code>10</code>. Panggil fungsi tersebut dengan argumen <code>7</code> dan return hasilnya.',
    initialCode: 'function tembakLaser(daya) {\n    return daya * 10;\n}\n\nreturn tembakLaser(7);',
    hint: 'Definisikan fungsi dengan <code>function nama(param) { return ... }</code> lalu panggil.',
    validate: (result) => {
      if (result === 70) return { success: true };
      return { success: false, message: `Expected 70, got ${result}` };
    }
  },
  {
    id: 'q-3-2',
    realmId: 'realm-3',
    requires: 'q-3-1',
    title: 'Quest 8: Arrow Function Kilat',
    enemy: 'Volt Wraith',
    enemyHp: 90,
    difficulty: 'MEDIUM',
    xpReward: 130,
    coinReward: 60,
    description: 'Ubah fungsi perkalian menjadi Arrow Function bernama <code>hitungKritikal</code> yang menerima parameter <code>base</code> dan mengembalikan <code>base * 2.5</code>. Uji dengan nilai <code>40</code>.',
    initialCode: 'const hitungKritikal = (base) => base * 2.5;\n\nreturn hitungKritikal(40);',
    hint: 'Gunakan syntax arrow function: <code>const nama = (param) => ...</code>',
    validate: (result) => {
      if (result === 100) return { success: true };
      return { success: false, message: `Expected 100, got ${result}` };
    }
  },
  {
    id: 'q-3-3',
    realmId: 'realm-3',
    requires: 'q-3-2',
    title: 'BOSS 3: Overlord Recursion',
    enemy: 'BOSS: Overlord StackOverflow',
    enemyHp: 200,
    isBoss: true,
    difficulty: 'HARD',
    xpReward: 250,
    coinReward: 120,
    description: 'Buat fungsi rekursif <code>faktorial(n)</code> untuk menghitung faktorial dari <code>4</code> (4! = 4 x 3 x 2 x 1 = 24). Base case: jika <code>n <= 1</code> return 1.',
    initialCode: 'function faktorial(n) {\n    if (n <= 1) return 1;\n    return n * faktorial(n - 1);\n}\n\nreturn faktorial(4);',
    hint: 'Rekursi memanggil dirinya sendiri dengan argumen yang mendekati base case (<code>n - 1</code>).',
    validate: (result) => {
      if (result === 24) return { success: true };
      return { success: false, message: `Expected 24, got ${result}` };
    }
  },

  // --- REALM 4: ARRAY & OBJECT COLOSSEUM ---
  {
    id: 'q-4-1',
    realmId: 'realm-4',
    requires: 'q-3-3',
    title: 'Quest 9: Inventaris Senjata Array',
    enemy: 'Gladiator Data',
    enemyHp: 100,
    difficulty: 'MEDIUM',
    xpReward: 150,
    coinReward: 70,
    description: 'Diberikan array <code>let senjata = ["Sword", "Bow"];</code>. Tambahkan item <code>"Staff"</code> ke akhir array menggunakan <code>push()</code>, lalu return panjang array yang baru.',
    initialCode: 'let senjata = ["Sword", "Bow"];\nsenjata.push("Staff");\n\nreturn senjata.length;',
    hint: 'Gunakan metode <code>senjata.push("Staff")</code> lalu return <code>senjata.length</code>.',
    validate: (result) => {
      if (result === 3) return { success: true };
      return { success: false, message: `Expected 3, got ${result}` };
    }
  },
  {
    id: 'q-4-2',
    realmId: 'realm-4',
    requires: 'q-4-1',
    title: 'Quest 10: Transformasi Map Array',
    enemy: 'Mutant Array',
    enemyHp: 120,
    difficulty: 'HARD',
    xpReward: 180,
    coinReward: 90,
    description: 'Gunakan metode <code>.map()</code> pada array <code>[10, 20, 30]</code> untuk melipatgandakan setiap angka dengan <code>2</code>. Return array hasilnya.',
    initialCode: 'let baseSkor = [10, 20, 30];\nlet skorGanda = baseSkor.map(x => x * 2);\n\nreturn skorGanda;',
    hint: 'Gunakan <code>baseSkor.map(x => x * 2)</code>.',
    validate: (result) => {
      if (Array.isArray(result) && result[0] === 20 && result[1] === 40 && result[2] === 60) return { success: true };
      return { success: false, message: `Expected [20, 40, 60], got ${JSON.stringify(result)}` };
    }
  },
  {
    id: 'q-4-3',
    realmId: 'realm-4',
    requires: 'q-4-2',
    title: 'BOSS 4: Titan JSON Object',
    enemy: 'BOSS: Titan Prototype',
    enemyHp: 250,
    isBoss: true,
    difficulty: 'HARD',
    xpReward: 300,
    coinReward: 150,
    description: 'Diberikan object <code>let hero = { name: "Hacker", level: 10 };</code>. Tambahkan property baru <code>class: "CyberMage"</code>, lalu return nilai dari <code>hero.class</code>.',
    initialCode: 'let hero = { name: "Hacker", level: 10 };\nhero.class = "CyberMage";\n\nreturn hero.class;',
    hint: 'Tambahkan property dengan dot notation <code>hero.class = "CyberMage"</code>.',
    validate: (result) => {
      if (result === 'CyberMage') return { success: true };
      return { success: false, message: `Expected "CyberMage", got ${JSON.stringify(result)}` };
    }
  },

  // --- REALM 5: ASYNC ABYSS (BOSS RAID) ---
  {
    id: 'q-5-1',
    realmId: 'realm-5',
    requires: 'q-4-3',
    title: 'Quest 11: Promise Penyelamat',
    enemy: 'Phantom Callback',
    enemyHp: 150,
    difficulty: 'HARD',
    xpReward: 220,
    coinReward: 110,
    description: 'Buat fungsi yang mengembalikan Promise yang langsung resolve dengan string <code>"Akses Diterima"</code>. Gunakan <code>.then()</code> untuk menangkap nilai tersebut dan return hasilnya.',
    initialCode: 'function connectServer() {\n    return Promise.resolve("Akses Diterima");\n}\n\n// Gunakan return connectServer() atau tangkap dengan .then()\nreturn connectServer();',
    hint: 'Return <code>Promise.resolve("Akses Diterima")</code>.',
    validate: (result) => {
      if (result === 'Akses Diterima') return { success: true };
      return { success: false, message: `Expected "Akses Diterima", got ${JSON.stringify(result)}` };
    }
  },
  {
    id: 'q-5-2',
    realmId: 'realm-5',
    requires: 'q-5-1',
    title: 'FINAL BOSS: Lord NullPointerException',
    enemy: 'BOSS: Lord NullPointerException',
    enemyHp: 500,
    isBoss: true,
    difficulty: 'EXPERT',
    xpReward: 600,
    coinReward: 300,
    description: 'Pertarungan Akhir! Gunakan async/await atau fungsi yang mengembalikan hasil operasi array <code>[5, 10, 15]</code> difilter angka yang lebih besar dari <code>5</code>, lalu dijumlahkan dengan <code>reduce((a,b)=>a+b, 0)</code>. Return hasil akhirnya (25).',
    initialCode: 'let data = [5, 10, 15];\nlet hasil = data.filter(x => x > 5).reduce((acc, curr) => acc + curr, 0);\n\nreturn hasil;',
    hint: 'Gunakan <code>.filter(x => x > 5)</code> lalu <code>.reduce((a,b) => a+b, 0)</code>.',
    validate: (result) => {
      if (result === 25) return { success: true };
      return { success: false, message: `Expected 25, got ${result}` };
    }
  }
];

window.REALMS = REALMS;
window.QUESTS = QUESTS;
