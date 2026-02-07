import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { generateSlides } from './api/generate'
import { generateDemoSlides } from './api/demo'

type Bindings = {
  OPENAI_API_KEY: string
  OPENAI_BASE_URL: string
}

const app = new Hono<{ Bindings: Bindings }>()

app.use('/api/*', cors())

// API route for slide generation (streaming)
app.post('/api/generate', async (c) => {
  const body = await c.req.json()
  const { topik, kelas, kurikulum, gayaBelajar, jumlahSlide, demo } = body

  if (!topik) {
    return c.json({ error: 'Topik harus diisi' }, 400)
  }

  const apiKey = c.env?.OPENAI_API_KEY || (typeof process !== 'undefined' ? process.env?.OPENAI_API_KEY : '')
  const baseUrl = c.env?.OPENAI_BASE_URL || (typeof process !== 'undefined' ? process.env?.OPENAI_BASE_URL : '')

  // If no API key or demo mode requested, use demo generator
  if (!apiKey || demo) {
    const stream = generateDemoSlides({
      topik,
      kelas: kelas || '4',
      kurikulum: kurikulum || 'Kurikulum Merdeka',
      gayaBelajar: gayaBelajar || 'visual',
      jumlahSlide: jumlahSlide || 12,
    })

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      },
    })
  }

  try {
    const stream = await generateSlides({
      topik,
      kelas: kelas || '4',
      kurikulum: kurikulum || 'Kurikulum Merdeka',
      gayaBelajar: gayaBelajar || 'visual',
      jumlahSlide: jumlahSlide || 12,
      apiKey: apiKey as string,
      baseUrl: baseUrl as string,
    })

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      },
    })
  } catch (err: any) {
    // Fallback to demo on API error
    const stream = generateDemoSlides({
      topik,
      kelas: kelas || '4',
      kurikulum: kurikulum || 'Kurikulum Merdeka',
      gayaBelajar: gayaBelajar || 'visual',
      jumlahSlide: jumlahSlide || 12,
    })

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      },
    })
  }
})

// API health check
app.get('/api/health', (c) => {
  const hasApiKey = !!(c.env?.OPENAI_API_KEY || (typeof process !== 'undefined' ? process.env?.OPENAI_API_KEY : ''))
  return c.json({ 
    status: 'ok', 
    service: 'Generator Slide Presentasi SD Profesional',
    aiEnabled: hasApiKey,
    mode: hasApiKey ? 'ai' : 'demo'
  })
})

// Serve the main HTML page
app.get('/', (c) => {
  return c.html(getMainHTML())
})

function getMainHTML(): string {
  return `<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Generator Slide Presentasi SD Profesional</title>
    <link rel="icon" type="image/svg+xml" href="/static/favicon.svg">
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
    <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800;900&family=Comic+Neue:wght@400;700&display=swap" rel="stylesheet">
    <script src="https://cdn.jsdelivr.net/npm/marked/marked.min.js"></script>
    <script>
      tailwind.config = {
        theme: {
          extend: {
            fontFamily: {
              'nunito': ['Nunito', 'sans-serif'],
              'comic': ['Comic Neue', 'cursive'],
            },
            colors: {
              'primary': { 50: '#eff6ff', 100: '#dbeafe', 200: '#bfdbfe', 300: '#93c5fd', 400: '#60a5fa', 500: '#3b82f6', 600: '#2563eb', 700: '#1d4ed8' },
              'accent': { 50: '#fdf4ff', 100: '#fae8ff', 200: '#f5d0fe', 300: '#f0abfc', 400: '#e879f9', 500: '#d946ef' },
              'sunny': { 50: '#fffbeb', 100: '#fef3c7', 200: '#fde68a', 300: '#fcd34d', 400: '#fbbf24', 500: '#f59e0b' },
              'nature': { 50: '#ecfdf5', 100: '#d1fae5', 200: '#a7f3d0', 300: '#6ee7b7', 400: '#34d399', 500: '#10b981' },
            }
          }
        }
      }
    </script>
    <link rel="stylesheet" href="/static/style.css">
</head>
<body class="font-nunito bg-gradient-to-br from-primary-50 via-white to-accent-50 min-h-screen">
    <!-- Header -->
    <header class="bg-white/80 backdrop-blur-lg border-b border-primary-100 sticky top-0 z-50">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex items-center justify-between h-16">
                <div class="flex items-center gap-3">
                    <div class="w-10 h-10 bg-gradient-to-br from-primary-500 to-accent-500 rounded-xl flex items-center justify-center shadow-lg">
                        <i class="fas fa-chalkboard-teacher text-white text-lg"></i>
                    </div>
                    <div>
                        <h1 class="text-lg font-bold text-gray-800 leading-tight">Guru Slide Master SD</h1>
                        <p class="text-xs text-gray-500">Generator Presentasi Profesional untuk SD</p>
                    </div>
                </div>
                <div class="flex items-center gap-2">
                    <span class="hidden sm:inline-flex items-center gap-1 text-xs bg-nature-100 text-nature-700 px-3 py-1 rounded-full font-semibold">
                        <i class="fas fa-bolt"></i> AI-Powered
                    </span>
                    <span class="hidden sm:inline-flex items-center gap-1 text-xs bg-sunny-100 text-sunny-700 px-3 py-1 rounded-full font-semibold">
                        <i class="fas fa-star"></i> Chain of Thought
                    </span>
                </div>
            </div>
        </div>
    </header>

    <!-- Main Content -->
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <!-- Hero Section -->
        <div id="heroSection" class="text-center mb-10">
            <div class="inline-flex items-center gap-2 bg-white/60 backdrop-blur px-4 py-2 rounded-full border border-primary-100 mb-4">
                <i class="fas fa-magic text-accent-500"></i>
                <span class="text-sm text-gray-600 font-medium">Buat slide presentasi SD dalam hitungan detik!</span>
            </div>
            <h2 class="text-3xl sm:text-4xl font-extrabold text-gray-800 mb-3">
                Slide Presentasi <span class="bg-gradient-to-r from-primary-600 to-accent-500 bg-clip-text text-transparent">Profesional</span> untuk SD
            </h2>
            <p class="text-gray-500 max-w-2xl mx-auto">
                Masukkan topik pelajaran, pilih kelas, dan biarkan AI membuat presentasi yang menarik, edukatif, dan siap pakai untuk siswa sekolah dasar.
            </p>
        </div>

        <!-- Input Form -->
        <div id="inputForm" class="max-w-3xl mx-auto mb-10">
            <div class="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
                <!-- Form Header -->
                <div class="bg-gradient-to-r from-primary-500 to-primary-600 px-6 py-4">
                    <h3 class="text-white font-bold text-lg flex items-center gap-2">
                        <i class="fas fa-pencil-alt"></i> Konfigurasi Presentasi
                    </h3>
                </div>
                
                <div class="p-6 space-y-5">
                    <!-- Topic Input -->
                    <div>
                        <label class="block text-sm font-bold text-gray-700 mb-2">
                            <i class="fas fa-book-open text-primary-500 mr-1"></i> Topik Pelajaran <span class="text-red-400">*</span>
                        </label>
                        <input type="text" id="topikInput" placeholder="Contoh: Siklus Air, Fotosintesis, Penjumlahan Pecahan..." 
                            class="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary-400 focus:ring-4 focus:ring-primary-100 transition-all outline-none text-gray-700 placeholder-gray-400 text-base">
                    </div>

                    <!-- Grid Options -->
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <!-- Kelas -->
                        <div>
                            <label class="block text-sm font-bold text-gray-700 mb-2">
                                <i class="fas fa-graduation-cap text-sunny-500 mr-1"></i> Kelas
                            </label>
                            <select id="kelasSelect" class="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary-400 focus:ring-4 focus:ring-primary-100 transition-all outline-none text-gray-700 bg-white">
                                <option value="1">Kelas 1 SD</option>
                                <option value="2">Kelas 2 SD</option>
                                <option value="3">Kelas 3 SD</option>
                                <option value="4" selected>Kelas 4 SD</option>
                                <option value="5">Kelas 5 SD</option>
                                <option value="6">Kelas 6 SD</option>
                            </select>
                        </div>

                        <!-- Kurikulum -->
                        <div>
                            <label class="block text-sm font-bold text-gray-700 mb-2">
                                <i class="fas fa-clipboard-list text-nature-500 mr-1"></i> Kurikulum
                            </label>
                            <select id="kurikulumSelect" class="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary-400 focus:ring-4 focus:ring-primary-100 transition-all outline-none text-gray-700 bg-white">
                                <option value="Kurikulum Merdeka" selected>Kurikulum Merdeka</option>
                                <option value="K13">Kurikulum 2013 (K13)</option>
                            </select>
                        </div>

                        <!-- Gaya Belajar -->
                        <div>
                            <label class="block text-sm font-bold text-gray-700 mb-2">
                                <i class="fas fa-palette text-accent-500 mr-1"></i> Gaya Belajar
                            </label>
                            <select id="gayaSelect" class="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary-400 focus:ring-4 focus:ring-primary-100 transition-all outline-none text-gray-700 bg-white">
                                <option value="visual" selected>Visual (Gambar & Diagram)</option>
                                <option value="auditori">Auditori (Cerita & Lagu)</option>
                                <option value="kinestetik">Kinestetik (Aktivitas & Praktik)</option>
                                <option value="campuran">Campuran (Multi-Sensori)</option>
                            </select>
                        </div>

                        <!-- Jumlah Slide -->
                        <div>
                            <label class="block text-sm font-bold text-gray-700 mb-2">
                                <i class="fas fa-layer-group text-primary-500 mr-1"></i> Jumlah Slide
                            </label>
                            <select id="slideCountSelect" class="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary-400 focus:ring-4 focus:ring-primary-100 transition-all outline-none text-gray-700 bg-white">
                                <option value="8">8 Slide (Ringkas)</option>
                                <option value="10">10 Slide (Sedang)</option>
                                <option value="12" selected>12 Slide (Lengkap)</option>
                                <option value="15">15 Slide (Komprehensif)</option>
                            </select>
                        </div>
                    </div>

                    <!-- Quick Topic Buttons -->
                    <div>
                        <label class="block text-sm font-bold text-gray-700 mb-2">
                            <i class="fas fa-lightbulb text-sunny-500 mr-1"></i> Topik Populer
                        </label>
                        <div class="flex flex-wrap gap-2">
                            <button onclick="setTopic('Siklus Air')" class="quick-topic px-3 py-1.5 bg-blue-50 text-blue-600 rounded-lg text-xs font-semibold hover:bg-blue-100 transition-colors border border-blue-100">Siklus Air</button>
                            <button onclick="setTopic('Fotosintesis')" class="quick-topic px-3 py-1.5 bg-green-50 text-green-600 rounded-lg text-xs font-semibold hover:bg-green-100 transition-colors border border-green-100">Fotosintesis</button>
                            <button onclick="setTopic('Tata Surya')" class="quick-topic px-3 py-1.5 bg-purple-50 text-purple-600 rounded-lg text-xs font-semibold hover:bg-purple-100 transition-colors border border-purple-100">Tata Surya</button>
                            <button onclick="setTopic('Penjumlahan Pecahan')" class="quick-topic px-3 py-1.5 bg-orange-50 text-orange-600 rounded-lg text-xs font-semibold hover:bg-orange-100 transition-colors border border-orange-100">Pecahan</button>
                            <button onclick="setTopic('Panca Indera')" class="quick-topic px-3 py-1.5 bg-pink-50 text-pink-600 rounded-lg text-xs font-semibold hover:bg-pink-100 transition-colors border border-pink-100">Panca Indera</button>
                            <button onclick="setTopic('Pahlawan Nasional Indonesia')" class="quick-topic px-3 py-1.5 bg-red-50 text-red-600 rounded-lg text-xs font-semibold hover:bg-red-100 transition-colors border border-red-100">Pahlawan</button>
                        </div>
                    </div>

                    <!-- Generate Button -->
                    <button id="generateBtn" onclick="generatePresentation()" 
                        class="w-full bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white font-bold py-4 px-6 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 text-lg flex items-center justify-center gap-3">
                        <i class="fas fa-wand-magic-sparkles"></i>
                        <span>Generate Presentasi</span>
                    </button>
                    <p class="text-center text-xs text-gray-400">Tekan Ctrl+Enter untuk generate cepat</p>
                </div>
            </div>
        </div>

        <!-- Output Section (hidden initially) -->
        <div id="outputSection" class="hidden">
            <!-- Progress Steps -->
            <div id="progressSection" class="max-w-3xl mx-auto mb-8">
                <div class="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
                    <h3 class="font-bold text-gray-800 mb-4 flex items-center gap-2">
                        <i class="fas fa-brain text-accent-500"></i> Chain of Thought — Proses Berpikir AI
                    </h3>
                    <div class="space-y-3" id="cotSteps">
                        <div class="cot-step flex items-start gap-3" id="step1">
                            <div class="step-icon w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                                <i class="fas fa-search text-gray-400 text-sm"></i>
                            </div>
                            <div class="flex-1">
                                <p class="font-semibold text-gray-600 text-sm">Step 1: Analisis Topik</p>
                                <p class="text-xs text-gray-400" id="step1Text">Menunggu...</p>
                            </div>
                        </div>
                        <div class="cot-step flex items-start gap-3" id="step2">
                            <div class="step-icon w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                                <i class="fas fa-sitemap text-gray-400 text-sm"></i>
                            </div>
                            <div class="flex-1">
                                <p class="font-semibold text-gray-600 text-sm">Step 2: Struktur Outline</p>
                                <p class="text-xs text-gray-400" id="step2Text">Menunggu...</p>
                            </div>
                        </div>
                        <div class="cot-step flex items-start gap-3" id="step3">
                            <div class="step-icon w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                                <i class="fas fa-paint-brush text-gray-400 text-sm"></i>
                            </div>
                            <div class="flex-1">
                                <p class="font-semibold text-gray-600 text-sm">Step 3: Rancang Setiap Slide</p>
                                <p class="text-xs text-gray-400" id="step3Text">Menunggu...</p>
                            </div>
                        </div>
                        <div class="cot-step flex items-start gap-3" id="step4">
                            <div class="step-icon w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                                <i class="fas fa-gamepad text-gray-400 text-sm"></i>
                            </div>
                            <div class="flex-1">
                                <p class="font-semibold text-gray-600 text-sm">Step 4: Elemen Kreatif & Interaktif</p>
                                <p class="text-xs text-gray-400" id="step4Text">Menunggu...</p>
                            </div>
                        </div>
                        <div class="cot-step flex items-start gap-3" id="step5">
                            <div class="step-icon w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                                <i class="fas fa-check-double text-gray-400 text-sm"></i>
                            </div>
                            <div class="flex-1">
                                <p class="font-semibold text-gray-600 text-sm">Step 5: Final Review</p>
                                <p class="text-xs text-gray-400" id="step5Text">Menunggu...</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Tabs -->
            <div class="max-w-5xl mx-auto">
                <div class="flex gap-2 mb-4 bg-white rounded-xl p-1 shadow-sm border border-gray-100 w-fit">
                    <button onclick="switchTab('preview')" id="tabPreview" class="tab-btn px-5 py-2 rounded-lg text-sm font-bold transition-all bg-primary-500 text-white shadow">
                        <i class="fas fa-eye mr-1"></i> Preview Slide
                    </button>
                    <button onclick="switchTab('markdown')" id="tabMarkdown" class="tab-btn px-5 py-2 rounded-lg text-sm font-bold transition-all text-gray-500 hover:bg-gray-100">
                        <i class="fas fa-code mr-1"></i> Markdown
                    </button>
                    <button onclick="switchTab('reasoning')" id="tabReasoning" class="tab-btn px-5 py-2 rounded-lg text-sm font-bold transition-all text-gray-500 hover:bg-gray-100">
                        <i class="fas fa-brain mr-1"></i> Reasoning
                    </button>
                </div>

                <!-- Preview Tab -->
                <div id="previewTab" class="tab-content">
                    <div id="slidePreview" class="space-y-6">
                    </div>
                </div>

                <!-- Markdown Tab -->
                <div id="markdownTab" class="tab-content hidden">
                    <div class="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
                        <div class="flex items-center justify-between bg-gray-800 px-4 py-3">
                            <span class="text-gray-300 text-sm font-mono">slide-presentasi.md</span>
                            <button onclick="copyMarkdown()" class="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-1">
                                <i class="fas fa-copy"></i> Salin
                            </button>
                        </div>
                        <pre id="markdownOutput" class="p-5 text-sm text-gray-300 bg-gray-900 overflow-x-auto font-mono leading-relaxed max-h-[600px] overflow-y-auto"></pre>
                    </div>
                </div>

                <!-- Reasoning Tab -->
                <div id="reasoningTab" class="tab-content hidden">
                    <div class="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
                        <div class="bg-gradient-to-r from-accent-500 to-primary-500 px-6 py-3">
                            <h3 class="text-white font-bold flex items-center gap-2">
                                <i class="fas fa-brain"></i> Chain of Thought Reasoning
                            </h3>
                        </div>
                        <div id="reasoningOutput" class="p-6 prose prose-sm max-w-none text-gray-700 max-h-[600px] overflow-y-auto">
                        </div>
                    </div>
                </div>
            </div>

            <!-- Action Buttons -->
            <div class="max-w-5xl mx-auto mt-6 flex flex-wrap gap-3 justify-center">
                <button onclick="copyMarkdown()" class="bg-white border-2 border-gray-200 hover:border-primary-300 text-gray-700 font-bold py-2.5 px-5 rounded-xl transition-all text-sm flex items-center gap-2">
                    <i class="fas fa-copy text-primary-500"></i> Salin Markdown
                </button>
                <button onclick="downloadMarkdown()" class="bg-white border-2 border-gray-200 hover:border-nature-300 text-gray-700 font-bold py-2.5 px-5 rounded-xl transition-all text-sm flex items-center gap-2">
                    <i class="fas fa-download text-nature-500"></i> Download .md
                </button>
                <button onclick="resetForm()" class="bg-white border-2 border-gray-200 hover:border-sunny-300 text-gray-700 font-bold py-2.5 px-5 rounded-xl transition-all text-sm flex items-center gap-2">
                    <i class="fas fa-redo text-sunny-500"></i> Buat Lagi
                </button>
            </div>
        </div>

        <!-- Loading Overlay -->
        <div id="loadingOverlay" class="hidden fixed inset-0 bg-black/30 backdrop-blur-sm z-50 flex items-center justify-center">
            <div class="bg-white rounded-2xl shadow-2xl p-8 max-w-sm mx-4 text-center">
                <div class="loading-spinner mb-4"></div>
                <h3 class="font-bold text-gray-800 text-lg mb-1">Sedang membuat presentasi...</h3>
                <p class="text-gray-500 text-sm" id="loadingStatus">Menganalisis topik...</p>
            </div>
        </div>
    </main>

    <!-- Footer -->
    <footer class="text-center py-6 text-sm text-gray-400 mt-10">
        <p><i class="fas fa-heart text-red-400"></i> Dibuat dengan AI untuk pendidikan Indonesia</p>
        <p class="mt-1">Generator Slide Presentasi SD Profesional &mdash; Powered by Chain of Thought</p>
    </footer>

    <script src="/static/app.js"></script>
</body>
</html>`
}

export default app
