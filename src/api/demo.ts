interface DemoParams {
  topik: string
  kelas: string
  kurikulum: string
  gayaBelajar: string
  jumlahSlide: number
}

function generateDemoContent(params: DemoParams): string {
  const { topik, kelas, kurikulum, gayaBelajar, jumlahSlide } = params
  
  const kelasNum = parseInt(kelas)
  const bahasaLevel = kelasNum <= 2 ? 'sangat sederhana' : kelasNum <= 4 ? 'sederhana' : 'lengkap tapi ringkas'
  
  return `===REASONING_START===

**Step 1: Analisis Topik**
- Topik utama: "${topik}"
- Kelas target: Kelas ${kelas} SD (usia ${parseInt(kelas) + 5}-${parseInt(kelas) + 6} tahun)
- Kurikulum: ${kurikulum}
- Gaya belajar: ${gayaBelajar}
- Tingkat bahasa: ${bahasaLevel}
- Tujuan pembelajaran: Siswa dapat memahami konsep dasar tentang "${topik}" dan menjelaskan dengan kata-kata sendiri
- Subtopik yang relevan: definisi, proses/cara kerja, contoh dalam kehidupan sehari-hari, manfaat/dampak

**Step 2: Tentukan Struktur Outline**
- Total slide yang diminta: ${jumlahSlide} slide
- Alur: Judul → Pendahuluan → Isi Utama (${Math.max(3, jumlahSlide - 5)} slide) → Aktivitas → Kesimpulan → Pertanyaan
- Tema cerita: Petualangan belajar tentang "${topik}" bersama teman-teman
- Pendekatan: Dari hal yang mudah ke yang lebih kompleks

**Step 3: Rancang Setiap Slide**
- Setiap slide akan memiliki judul dengan emoji
- Maksimal 5-7 baris per slide
- Bahasa disesuaikan untuk kelas ${kelas}
- Setiap slide akan memiliki suggestion gambar
- Layout: bersih, warna cerah, font besar

**Step 4: Elemen Kreatif & Interaktif**
- Ditambahkan analogi sehari-hari yang dekat dengan kehidupan anak
- Slide aktivitas: kuis interaktif dan diskusi kelompok
- Fakta menarik (Tahukah kamu?) di beberapa slide
- Gaya belajar ${gayaBelajar} akan diprioritaskan

**Step 5: Final Review**
- Total: ${jumlahSlide} slide ✓
- Bahasa sesuai kelas ${kelas} SD ✓
- Konten aman dan edukatif ✓
- Setiap slide memiliki visual suggestion ✓
- Ada elemen interaktif ✓
- Mengikuti ${kurikulum} ✓

===REASONING_END===

===OUTLINE_START===
1. Slide Judul - "${topik}" (Judul presentasi + info kelas)
2. Slide Pendahuluan - Apa yang akan kita pelajari hari ini?
3. Slide Definisi - Apa itu ${topik}?
4. Slide Penjelasan 1 - Bagaimana ${topik} terjadi/bekerja?
5. Slide Penjelasan 2 - Bagian-bagian penting dari ${topik}
6. Slide Contoh - ${topik} dalam kehidupan sehari-hari
7. Slide Fakta Menarik - Tahukah kamu?
${jumlahSlide >= 10 ? `8. Slide Penjelasan 3 - Proses detail ${topik}
9. Slide Manfaat - Mengapa ${topik} penting?
` : ''}${jumlahSlide >= 12 ? `10. Slide Eksplorasi - Mari kita jelajahi lebih dalam!
` : ''}${jumlahSlide - 3}. Slide Aktivitas - Kuis & Permainan
${jumlahSlide - 2}. Slide Kesimpulan - Apa yang sudah kita pelajari?
${jumlahSlide - 1}. Slide Pertanyaan - Mari Berdiskusi!
${jumlahSlide}. Slide Penutup - Terima Kasih!
===OUTLINE_END===

===SLIDES_START===
---
# 🌟 ${topik}
## Presentasi Kelas ${kelas} SD | ${kurikulum}

- Mata Pelajaran: IPA / Tematik
- Semester: Ganjil
- Dibuat dengan AI Slide Generator

![Ilustrasi cover yang menarik: gambar kartun anak-anak SD Indonesia sedang belajar tentang ${topik} dengan latar belakang warna-warni dan elemen-elemen terkait ${topik}](suggestion: generate dengan AI)

<!-- Catatan: Background gradient biru-ungu, font putih besar, animasi fade-in -->
---
---
# 🎯 Apa yang Akan Kita Pelajari?
## Tujuan Pembelajaran Hari Ini

- Memahami apa itu **${topik}**
- Mengetahui bagaimana **${topik}** terjadi
- Menemukan contoh **${topik}** di sekitar kita
- Bermain dan belajar bersama!

> 🚀 Siap untuk petualangan belajar? Ayo mulai!

![Ilustrasi anak SD bersemangat dengan tangan terangkat, di depan papan tulis bertuliskan tujuan pembelajaran](suggestion: generate dengan AI)

<!-- Catatan: Background hijau muda, animasi appear satu per satu, ikon target -->
---
---
# 🔍 Apa Itu ${topik}?
## Definisi & Penjelasan Dasar

- **${topik}** adalah proses/konsep penting yang ada di alam
- Berkaitan dengan kehidupan kita sehari-hari
- Sudah dipelajari oleh para ilmuwan sejak lama
- Sangat menarik untuk dipelajari!

> 💡 Tahukah kamu? ${topik} adalah salah satu topik favorit anak-anak di seluruh dunia!

![Diagram sederhana dan berwarna-warni yang menjelaskan konsep dasar ${topik} dengan label dalam bahasa Indonesia](suggestion: generate dengan AI)

<!-- Catatan: Background kuning muda, font besar, ilustrasi di sebelah kanan -->
---
---
# ⚙️ Bagaimana ${topik} Bekerja?
## Proses & Cara Kerja

- Langkah 1: Proses awal dimulai
- Langkah 2: Perubahan mulai terjadi
- Langkah 3: Proses berlanjut
- Langkah 4: Hasil akhir terbentuk
- Setiap langkah saling berhubungan!

> 🔄 Bayangkan seperti roda yang terus berputar!

![Diagram alur (flowchart) berwarna-warni yang menunjukkan tahapan proses ${topik} dengan panah dan ikon sederhana](suggestion: generate dengan AI)

<!-- Catatan: Animasi step-by-step, gunakan panah dan nomor berwarna -->
---
---
# 🧩 Bagian-Bagian Penting
## Komponen Utama ${topik}

- **Bagian 1**: Elemen pertama yang paling dasar
- **Bagian 2**: Elemen kedua yang mendukung
- **Bagian 3**: Elemen ketiga yang melengkapi
- Semua bagian bekerja sama!

> 🧠 Seperti puzzle — setiap bagian penting untuk membuat gambar yang utuh!

![Ilustrasi puzzle atau infografis yang menunjukkan bagian-bagian ${topik} dengan warna berbeda untuk setiap komponen](suggestion: generate dengan AI)

<!-- Catatan: Background putih, kotak-kotak berwarna untuk setiap bagian, animasi zoom-in -->
---
---
# 🏡 ${topik} di Sekitar Kita
## Contoh dalam Kehidupan Sehari-hari

- Di rumah: contoh yang bisa diamati di rumah
- Di sekolah: contoh yang ada di lingkungan sekolah
- Di alam: contoh yang bisa dilihat di alam bebas
- Di kota: contoh di lingkungan perkotaan

> 🌍 Ternyata ${topik} ada di mana-mana, ya!

![Kolase gambar 4 panel menunjukkan contoh ${topik} di berbagai tempat: rumah, sekolah, alam, dan kota](suggestion: generate dengan AI)

<!-- Catatan: Layout grid 2x2, border rounded, warna hangat -->
---
---
# ✨ Tahukah Kamu?
## Fakta Menarik tentang ${topik}

- 🌟 Fakta 1: ${topik} sudah ada sejak jutaan tahun lalu!
- 🎯 Fakta 2: Setiap hari, ${topik} mempengaruhi kehidupan kita
- 🏆 Fakta 3: Para ilmuwan masih terus mempelajari ${topik}
- 🌈 Fakta 4: Ada banyak hal menakjubkan tentang ${topik}!

> 😲 Wah, menakjubkan sekali, ya!

![Ilustrasi fun fact dengan ikon-ikon berwarna dan background gelap bertaburan bintang](suggestion: generate dengan AI)

<!-- Catatan: Background gelap dengan bintang, teks terang, animasi sparkle -->
---
${jumlahSlide >= 10 ? `---
# 🔬 Mari Pelajari Lebih Dalam!
## Detail Proses ${topik}

- Tahap pertama: persiapan dan kondisi awal
- Tahap kedua: proses utama berlangsung
- Tahap ketiga: transformasi terjadi
- Tahap keempat: hasil mulai terlihat
- Tahap kelima: proses selesai dan menghasilkan sesuatu

> 📚 Semakin dalam kita belajar, semakin banyak hal menarik yang kita temukan!

![Diagram detail yang menunjukkan setiap tahap proses ${topik} dengan panah berwarna dan label sederhana](suggestion: generate dengan AI)

<!-- Catatan: Animasi step-by-step, gunakan garis waktu horizontal -->
---
---
# 💚 Mengapa ${topik} Penting?
## Manfaat & Dampak

- Penting untuk kehidupan manusia
- Membantu menjaga keseimbangan alam
- Berpengaruh pada kesehatan dan kesejahteraan
- Membantu kita memahami dunia lebih baik

> 🌱 Dengan memahami ${topik}, kita bisa menjadi lebih bijaksana!

![Ilustrasi pohon pengetahuan dengan cabang-cabang berisi manfaat ${topik}, warna hijau dan biru](suggestion: generate dengan AI)

<!-- Catatan: Background hijau gradien, ikon leaf, animasi grow -->
---
` : ''}${jumlahSlide >= 12 ? `---
# 🗺️ Eksplorasi Dunia ${topik}
## Menjelajah Lebih Jauh

- Di Indonesia, ${topik} sangat beragam dan menarik
- Setiap daerah memiliki contoh unik
- Kita bisa belajar dari alam di sekitar kita
- Ayo jaga dan lestarikan!

> 🇮🇩 Indonesia kaya akan keindahan yang berkaitan dengan ${topik}!

![Peta Indonesia sederhana dengan pin-pin berwarna yang menunjukkan lokasi terkait ${topik}](suggestion: generate dengan AI)

<!-- Catatan: Background biru laut, peta Indonesia berwarna, pin warna-warni -->
---
` : ''}---
# 🎮 Waktunya Bermain!
## Kuis & Aktivitas Interaktif

**Pertanyaan 1:** Apa yang dimaksud dengan ${topik}?
- A) Jawaban pertama
- B) Jawaban kedua ✅
- C) Jawaban ketiga

**Pertanyaan 2:** Sebutkan satu contoh ${topik} di sekitarmu!

**Aktivitas Kelompok:**
- Bagi menjadi 4 kelompok
- Diskusikan: "Bagaimana ${topik} mempengaruhi kehidupan kita?"
- Presentasikan hasilnya di depan kelas!

![Ilustrasi anak-anak SD bermain kuis di kelas dengan papan skor berwarna-warni](suggestion: generate dengan AI)

<!-- Catatan: Background oranye muda, animasi appear untuk setiap pertanyaan, ikon gamepad -->
---
---
# 📝 Apa yang Sudah Kita Pelajari?
## Kesimpulan & Rangkuman

- ✅ Kita sudah belajar apa itu **${topik}**
- ✅ Kita tahu bagaimana **${topik}** bekerja
- ✅ Kita menemukan contoh di kehidupan sehari-hari
- ✅ Kita memahami mengapa **${topik}** penting
- ✅ Kita bermain dan berdiskusi bersama!

> 🎉 Hebat! Kalian sudah menjadi ahli ${topik}!

![Ilustrasi anak-anak SD memegang sertifikat/piala dengan latar belakang confetti](suggestion: generate dengan AI)

<!-- Catatan: Background biru tua, teks putih, animasi confetti, ikon checklist -->
---
---
# 💬 Mari Berdiskusi!
## Pertanyaan untuk Kalian

- 🤔 Apa yang paling menarik dari ${topik}?
- 🤔 Pernahkah kalian melihat contoh ${topik} di rumah?
- 🤔 Apa yang ingin kalian ketahui lebih lanjut?
- 🤔 Bagaimana cara kita menjaga/memanfaatkan ${topik}?

> 📣 Angkat tangan dan ceritakan pendapatmu!

![Ilustrasi anak-anak SD berdiskusi dalam lingkaran, dengan balon pikiran di atas kepala mereka](suggestion: generate dengan AI)

<!-- Catatan: Background hangat, animasi balon pikiran muncul, ikon chat -->
---
---
# 🙏 Terima Kasih!
## Sampai Jumpa di Pelajaran Berikutnya!

- Jangan lupa belajar di rumah, ya!
- Ceritakan ke orang tua tentang ${topik}
- Baca buku untuk menambah pengetahuan
- Tetap semangat belajar! 💪

> ⭐ Kalian semua luar biasa!

![Ilustrasi guru dan murid-murid SD melambaikan tangan dengan senyum lebar, background pelangi](suggestion: generate dengan AI)

<!-- Catatan: Background pelangi/gradient, font besar, animasi wave, musik ceria -->
---
===SLIDES_END===`
}

export function generateDemoSlides(params: DemoParams): ReadableStream {
  const content = generateDemoContent(params)
  const encoder = new TextEncoder()
  const words = content.split(/(\s+)/)
  let index = 0

  return new ReadableStream({
    async pull(controller) {
      // Send 3-8 words at a time to simulate streaming
      const batchSize = Math.floor(Math.random() * 6) + 3
      let batch = ''
      
      for (let i = 0; i < batchSize && index < words.length; i++) {
        batch += words[index]
        index++
      }

      if (batch) {
        controller.enqueue(encoder.encode(`data: ${JSON.stringify({ content: batch })}\n\n`))
        // Small delay to simulate streaming
        await new Promise(resolve => setTimeout(resolve, 30 + Math.random() * 50))
      }

      if (index >= words.length) {
        controller.enqueue(encoder.encode(`data: ${JSON.stringify({ done: true })}\n\n`))
        controller.close()
      }
    }
  })
}
