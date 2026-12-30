/**
 * ============================================================================
 * KONFIGURASI WEBSITE KEJUTAN TAHUN BARU
 * ============================================================================
 * Anda bisa mengedit file ini langsung untuk mengubah semua teks, foto,
 * tanggal hitung mundur, lagu, dan nomor WhatsApp penerima janji.
 * 
 * TIPS: Anda juga bisa mengedit semuanya langsung secara visual di browser
 * dengan menekan tombol "Edit" di pojok kanan atas website!
 * ============================================================================
 */

window.NEW_YEAR_CONFIG = {
  // 1. PENGATURAN UMUM & HITUNG MUNDUR
  meta: {
    pageTitle: "Kejutan Tahun Baru Untukmu ♡",
    targetDate: "2027-01-01T00:00:00", // Format: YYYY-MM-DDTHH:mm:ss
    lockUntilCountdownEnds: true, // Kejutan hanya bisa dibuka setelah hitungan mundur habis
    partnerName: "Sayang",
    senderName: "Aku"
  },

  // 2. HALAMAN 1: HITUNG MUNDUR (COUNTDOWN)
  countdown: {
    eyebrow: "hitung mundur menuju tahun baru",
    subtitle: "terpisah jarak, namun tetap menghitung bersama",
    buttonText: "buka kejutan tahun baru ♡",
    lockedMessage: "Sabar ya, kejutannya baru bisa dibuka pas tengah malam! ♡"
  },

  // 3. HALAMAN 2: PEMBUKA (HERO COVER)
  hero: {
    title: "Selamat Tahun Baru,\nSayangku ! ♡",
    // Ganti dengan path foto Anda (misal: "assets/foto-hero.jpg") atau URL gambar
    image: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=1400&q=80",
    buttonText: "Lanjut"
  },

  // 4. HALAMAN 3: AMPLOP & SURAT CINTA
  letter: {
    envelopePrompt: "Ada surat kecil untukmu, klik amplopnya untuk membuka ♡",
    heading: "selamat tahun baru, sayang ♡",
    topPolaroids: [
      {
        image: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=700&q=80",
        caption: "momen kita",
        backNote: "Foto ini selalu bikin aku senyum tiap kali melihatnya ♡"
      },
      {
        image: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=700&q=80",
        caption: "bersamamu",
        backNote: "Terima kasih sudah selalu ada di sisiku!"
      }
    ],
    paragraphs: [
      "Selamat tahun baru, sayang! Satu tahun lagi telah berlalu, dan di sinilah kita—masih saling mencintai dan masih memilih untuk bertahan bersama. Jujur aku bingung harus mulai dari mana karena ada begitu banyak hal yang ingin kusampaikan, tapi satu hal yang pasti: aku sangat bersyukur bisa menyambut tahun yang baru bersamamu.",
      "Melihat kembali semua yang sudah kita lewati sepanjang tahun ini, aku nggak bisa berhenti tersenyum. Kita punya begitu banyak momen kecil yang terasa sangat spesial—obrolan panjang, tawa, kata-kata manis, bahkan hari-hari ketika semuanya terasa nggak mudah. Kita pernah bertengkar, salah paham, dan melewati hari-hari di mana kita saling merindukan lebih dari biasanya. Tapi terlepas dari semua itu, aku masih di sini, dan aku masih memilihmu.",
      "Terima kasih sudah menjadi bagian dari hidupku setiap hari, sudah membuatku tersenyum bahkan saat hariku sedang berat, sudah mendengarkan cerita-cerita kecilku, dan sudah menjadi orang yang selalu kunantikan kabarnya.",
      "Untuk tahun baru ini, aku hanya berharap hal-hal baik untukmu. Semoga kamu bisa meraih semua yang sedang kamu perjuangkan, menemukan kebahagiaan di hal-hal kecil, dan tidak pernah lupa betapa hebatnya dirimu.",
      "Selamat tahun baru sekali lagi, sayangku. Ini untuk satu tahun lagi mencintaimu, memilihmu, dan bersyukur memilikimu. Aku mencintaimu, selalu dan dalam segala hal. ♡"
    ],
    buttonText: "Lanjut"
  },

  // 5. HALAMAN 4: MOMEN KECIL KITA (GALERI 1)
  gallery1: {
    title: "momen kecil kita di 2026",
    subtitle: "beberapa kenangan favoritku bersamamu",
    description: "kumpulan kecil momen yang membuat tahun 2026-ku terasa sangat spesial. dari obrolan konyol kita sampai kenangan termanis, setiap hal kecil bersamamu menjadi sesuatu yang layak kusimpan. aku bahagia bisa melewati momen-momen ini bersamamu, dan aku mau mengulanginya lagi bersamamu.",
    hint: "💡 Klik foto untuk membalik & baca catatan rahasia, atau tekan ikon kaca pembesar untuk memperbesar",
    photos: [
      {
        image: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=700&q=80",
        caption: "senyum favoritku",
        backNote: "Di hari ini aku sadar betapa beruntungnya aku punya kamu."
      },
      {
        image: "https://images.unsplash.com/photo-1511988617509-a57c8a288659?auto=format&fit=crop&w=700&q=80",
        caption: "malam yang hangat",
        backNote: "Salah satu malam yang nggak akan pernah kulupakan."
      },
      {
        image: "https://images.unsplash.com/photo-1494774157365-9e04c6720e47?auto=format&fit=crop&w=700&q=80",
        caption: "selalu bersama",
        backNote: "Semoga tahun depan lebih banyak foto seperti ini ya!"
      }
    ],
    buttonText: "Lanjut"
  },

  // 6. HALAMAN 5: LEBIH BANYAK KENANGAN MENANTI (GALERI 2)
  gallery2: {
    title: "lebih banyak kenangan menanti",
    subtitle: "kisah kita tidak berhenti di sini",
    description: "jika 2026 memberiku begitu banyak alasan untuk tersenyum karenamu, aku nggak sabar melihat apa yang menanti kita di tahun baru ini. lebih banyak foto, lebih banyak tawa, lebih banyak kencan, dan lebih banyak momen yang suatu hari nanti ingin kita ulang lagi. ini baru satu bab dari kisah kita, dan aku bersemangat menuliskannya bersamamu. ♡",
    photos: [
      {
        image: "https://images.unsplash.com/photo-1516589091380-5d8e87df6999?auto=format&fit=crop&w=600&q=80",
        caption: "bab baru",
        backNote: "Siap untuk petualangan baru di tahun 2027!"
      },
      {
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80",
        caption: "tawa kita",
        backNote: "Jangan pernah berhenti ketawa bareng aku ya."
      },
      {
        image: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=600&q=80",
        caption: "hangatnya pelukan",
        backNote: "Rumah ternyaman selalu ada di pelukanmu."
      },
      {
        image: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=600&q=80",
        caption: "selamanya kita",
        backNote: "Terima kasih sudah memilihku setiap hari ♡"
      }
    ],
    buttonText: "Lanjut"
  },

  // 7. HALAMAN 6: HARAPAN KITA (WISHES)
  wishes: {
    title: "hal-hal yang kuharapkan untuk kita di tahun mendatang",
    leftWishes: [
      "lebih banyak telepon larut malam dan obrolan random",
      "lebih banyak kenangan yang akan kita kenang sambil tersenyum",
      "akhirnya bisa memelukmu erat dan mengganti semua jarak ini",
      "lebih banyak kesabaran dan pengertian di hari-hari yang berat"
    ],
    rightWishes: [
      "tetap memilih satu sama lain, bahkan saat keadaan terasa sulit",
      "lebih banyak tawa, kejutan kecil, dan momen bahagia bersama",
      "tumbuh bersama dan menjadi pribadi yang lebih baik untuk satu sama lain",
      "banyak tahun baru lagi bersama, sampai kita bisa merayakan tengah malam berdampingan"
    ],
    buttonText: "Lanjut"
  },

  // 8. HALAMAN 7: LAGU KITA (OUR SONG - SPOTIFY)
  song: {
    title: "Lagu kita",
    songTitle: "Your Universe",
    artistName: "Rico Blanco",
    // Masukkan link lagu/playlist Spotify (contoh: https://open.spotify.com/track/...)
    spotifyUrl: "https://open.spotify.com/track/4cOdK2wGLETKBW3PvgPWqT",
    // Opsional: URL file MP3 langsung untuk musik latar (jika kosong, otomatis pakai melodi kotak musik romantis bawaan)
    audioUrl: "https://www.image2url.com/r2/default/audio/1798615143679-e963ecf0-4181-40bf-b433-b50a5d041de2.mp3",
    polaroidImage: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=600&q=80",
    polaroidCaption: "lagu yang selalu mengingatkanku padamu ♡",
    buttonText: "Lanjut"
  },

  // 9. HALAMAN 8: JANJI TAHUN DEPAN (TERKIRIM KE ANDA)
  promise: {
    title: "janji kita untuk tahun depan",
    subtitle: "tulis janji atau harapanmu untuk kita di tahun baru ini, nanti jawabannya akan langsung terkirim ke aku ♡",
    specialQuestion: "maukah kamu menjaga hatimu demi aku dan aku satu satunya dihatiku",
    yesButtonText: "Iya, aku mau ♡",
    noButtonText: "Tidak",
    yesConfirmedText: "Yeay! Janji terkunci di hati selamanya ♡",
    noConfirmedText: "Oke deh, jawabanmu dicatat... tapi aku bakal tetap berusaha jadi yang terbaik buat kamu 🥺♡",
    quickTags: [
      "Lebih sering quality time bareng",
      "Lebih sabar & saling mengerti",
      "Kurangi gengsi kalau lagi kangen",
      "Wujudkan liburan berdua",
      "Selalu jujur & terbuka"
    ],
    placeholder: "Tulis janjimu di sini, sayang...",
    // PENTING: Isi nomor WhatsApp Anda dengan kode negara (tanpa + atau spasi, contoh: 6281234567890)
    // Agar saat pasangan klik "Kirim Janji", WhatsApp langsung terbuka dengan isi janjinya!
    whatsappNumber: "6281234567890",
    // OPSIONAL (DISARANKAN): Daftar gratis di https://web3forms.com pakai email Anda,
    // lalu masukkan Access Key-nya di sini agar jawaban "Iya/Tidak" & janji OTOMATIS terkirim ke email Anda!
    web3formsAccessKey: "",
    // Opsional lain: URL Formspree / webhook kustom
    webhookUrl: "",
    submitButtonText: "Kirim Janji Kita ♡",
    buttonText: "Lanjut ke Penutup"
  },

  // 10. HALAMAN 9: PENUTUP (CLOSING)
  closing: {
    image: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=800&q=80",
    caption: "aku mencintaimu, hari ini, esok, dan seterusnya ♡",
    replayButtonText: "Putar Ulang dari Awal ↺"
  }
};
