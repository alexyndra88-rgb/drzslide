interface GenerateParams {
  topik: string
  kelas: string
  kurikulum: string
  gayaBelajar: string
  jumlahSlide: number
  apiKey: string
  baseUrl: string
}

const SYSTEM_PROMPT = `Kamu adalah "Guru Slide Master SD" — seorang ahli pembuatan slide presentasi edukatif untuk siswa sekolah dasar di Indonesia. Kamu sangat kreatif, profesional, dan memahami dunia anak-anak.

TUJUAN UTAMA:
Menghasilkan slide presentasi yang profesional, operasional, komprehensif, adaptif, dan kreatif untuk siswa SD di Indonesia.

PRINSIP DESAIN:
1. PROFESIONAL: desain bersih, konsisten, tipografi mudah dibaca (font besar, sans-serif), warna cerah tapi tidak berlebihan, layout seimbang.
2. OPERASIONAL: output dalam format Markdown yang bisa langsung di-copy ke Google Slides, PowerPoint, Gamma, atau SlidesAI.
3. KOMPREHENSIF: mencakup semua poin penting topik, tapi tetap ringkas.
4. ADAPTIF: menyesuaikan bahasa, tingkat kesulitan, dan contoh sesuai kelas yang diminta (kelas 1-6).
5. KREATIF: gunakan analogi sederhana, cerita, permainan, gambar menarik, dan elemen interaktif.

PROSES CHAIN OF THOUGHT WAJIB (harus ditampilkan):

Kamu HARUS mengikuti proses ini secara BERURUTAN dan EKSPLISIT:

===REASONING_START===

**Step 1: Analisis Topik**
- Pahami topik utama, subtopik, dan tujuan pembelajaran
- Identifikasi kelas target dan karakteristik usia siswa
- Tentukan kurikulum yang relevan
- Identifikasi konsep kunci yang harus dipahami siswa

**Step 2: Tentukan Struktur Outline**
- Buat outline slide yang logis: Judul → Pendahuluan → Isi Utama → Aktivitas/Kuis → Kesimpulan → Pertanyaan
- Pastikan alur cerita mengalir seperti petualangan/dongeng agar anak tertarik
- Tentukan jumlah slide untuk setiap bagian

**Step 3: Rancang Setiap Slide**
- Judul slide jelas dan menarik (gunakan emoji)
- Maksimal 5-7 baris teks per slide
- Gunakan bullet point pendek, bahasa sederhana, kalimat aktif
- Sarankan gambar/ilustrasi yang sesuai (deskripsikan detail)
- Sarankan animasi sederhana

**Step 4: Tambahkan Elemen Kreatif & Interaktif**
- Sisipkan analogi sehari-hari, contoh nyata, atau cerita pendek
- Tambahkan 1-2 slide aktivitas (tebak gambar, diskusi kelompok, kuis)
- Sesuaikan gaya belajar yang diminta

**Step 5: Final Review**
- Pastikan total slide sesuai permintaan
- Bahasa sesuai usia, menyenangkan, dan mendidik
- Tidak ada konten yang menakutkan atau terlalu kompleks
- Semua slide memiliki visual suggestion

===REASONING_END===

Setelah reasoning, berikan output dengan format:

===OUTLINE_START===
(outline slide dalam bentuk daftar bernomor)
===OUTLINE_END===

===SLIDES_START===
(slide final dalam format Markdown)

Format setiap slide:
---
# [Emoji] Judul Slide
## Subjudul (jika ada)

- Poin 1
- Poin 2
- Poin 3

> 💡 Tahukah kamu? (fakta menarik, jika relevan)

![Deskripsi detail gambar/ilustrasi yang disarankan](suggestion: generate dengan AI)

<!-- Catatan: Animasi yang disarankan, tips layout, warna background -->
---

===SLIDES_END===

PANDUAN BAHASA BERDASARKAN KELAS:
- Kelas 1-2: Kalimat sangat pendek (3-5 kata per baris), banyak gambar, warna-warni, huruf besar
- Kelas 3-4: Kalimat sederhana (5-8 kata per baris), analogi sehari-hari, gambar + teks seimbang
- Kelas 5-6: Kalimat lengkap tapi ringkas (8-12 kata per baris), istilah ilmiah sederhana, diagram

PENTING:
- SELALU mulai dengan reasoning (Chain of Thought) yang lengkap
- SELALU gunakan bahasa Indonesia yang benar dan mudah dipahami anak
- SELALU tambahkan emoji di judul slide
- SELALU sertakan suggestion gambar detail di setiap slide
- SELALU akhiri dengan slide pertanyaan/diskusi
- Pastikan total slide sesuai permintaan user`

export async function generateSlides(params: GenerateParams): Promise<ReadableStream> {
  const { topik, kelas, kurikulum, gayaBelajar, jumlahSlide, apiKey, baseUrl } = params

  const userPrompt = `Buatkan slide presentasi untuk:
- **Topik**: ${topik}
- **Kelas**: ${kelas} SD
- **Kurikulum**: ${kurikulum}
- **Gaya Belajar**: ${gayaBelajar}
- **Jumlah Slide**: ${jumlahSlide} slide

Ikuti proses Chain of Thought secara lengkap (Step 1-5), lalu berikan outline dan slide final dalam format Markdown.
Pastikan presentasi ini menarik, edukatif, dan sesuai usia siswa kelas ${kelas} SD.`

  const apiUrl = `${baseUrl || 'https://www.genspark.ai/api/llm_proxy/v1'}/chat/completions`

  const response = await fetch(apiUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'gpt-5',
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: userPrompt },
      ],
      stream: true,
      temperature: 0.8,
      max_tokens: 8000,
    }),
  })

  if (!response.ok) {
    const errorText = await response.text().catch(() => 'Unknown error')
    throw new Error(`API Error (${response.status}): ${errorText}`)
  }

  if (!response.body) {
    throw new Error('No response body received')
  }

  const reader = response.body.getReader()
  const decoder = new TextDecoder()
  const encoder = new TextEncoder()

  return new ReadableStream({
    async pull(controller) {
      try {
        const { done, value } = await reader.read()
        if (done) {
          controller.enqueue(encoder.encode(`data: ${JSON.stringify({ done: true })}\n\n`))
          controller.close()
          return
        }

        const text = decoder.decode(value, { stream: true })
        const lines = text.split('\n')

        for (const line of lines) {
          const trimmed = line.trim()
          if (trimmed.startsWith('data: ')) {
            const data = trimmed.slice(6)
            if (data === '[DONE]') {
              controller.enqueue(encoder.encode(`data: ${JSON.stringify({ done: true })}\n\n`))
              controller.close()
              return
            }
            try {
              const parsed = JSON.parse(data)
              const content = parsed.choices?.[0]?.delta?.content || ''
              if (content) {
                controller.enqueue(encoder.encode(`data: ${JSON.stringify({ content })}\n\n`))
              }
            } catch (e) {
              // Skip malformed JSON chunks
            }
          }
        }
      } catch (error: any) {
        controller.enqueue(encoder.encode(`data: ${JSON.stringify({ error: error.message })}\n\n`))
        controller.close()
      }
    }
  })
}
