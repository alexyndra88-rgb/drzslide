# Generator Slide Presentasi SD Profesional

## Project Overview
- **Name**: Guru Slide Master SD
- **Goal**: AI generator slide presentasi yang profesional, operasional, dan edukatif khusus untuk pembelajaran siswa sekolah dasar (SD) di Indonesia
- **Type**: Custom Spark / Agent untuk Genspark AI

## Features

### Fitur Utama (Selesai)
- **Chain of Thought Reasoning**: Proses berpikir AI ditampilkan secara eksplisit (5 langkah)
  - Step 1: Analisis Topik
  - Step 2: Tentukan Struktur Outline
  - Step 3: Rancang Setiap Slide
  - Step 4: Tambahkan Elemen Kreatif & Interaktif
  - Step 5: Final Review
- **Adaptif Kelas 1-6 SD**: Menyesuaikan bahasa dan konten sesuai tingkat kelas
- **Dukungan Kurikulum**: Kurikulum Merdeka & K13
- **Gaya Belajar**: Visual, Auditori, Kinestetik, Campuran
- **Slide Preview**: Preview visual slide dengan tema warna otomatis
- **Markdown Output**: Output Markdown yang siap copy-paste ke Google Slides/PowerPoint
- **Streaming Response**: Real-time generation dengan SSE streaming
- **Topik Populer**: Quick-access buttons untuk topik pelajaran populer
- **Copy & Download**: Salin ke clipboard atau download sebagai file .md
- **Demo Mode**: Fallback otomatis jika API key tidak tersedia
- **Responsive Design**: UI optimized untuk desktop dan mobile

### Arsitektur
- **Frontend**: HTML + TailwindCSS CDN + Vanilla JS
- **Backend**: Hono framework on Cloudflare Workers
- **AI Integration**: OpenAI-compatible API (Genspark LLM Proxy)
- **Streaming**: Server-Sent Events (SSE) for real-time output

## URLs
- **Sandbox**: Running on port 3000
- **Health Check**: `/api/health`

## API Endpoints

### `GET /`
Main application page with slide generator UI.

### `GET /api/health`
Health check endpoint. Returns service status and AI mode (ai/demo).

### `POST /api/generate`
Generate slide presentation.

**Request Body:**
```json
{
  "topik": "Siklus Air",
  "kelas": "4",
  "kurikulum": "Kurikulum Merdeka",
  "gayaBelajar": "visual",
  "jumlahSlide": 12
}
```

**Response**: Server-Sent Events stream with slide content.

## Data Architecture
- **Data Models**: Slide presentation with reasoning, outline, and slide content sections
- **Storage**: Stateless - no persistent storage needed
- **API**: OpenAI-compatible LLM proxy for AI generation

## User Guide

### Cara Menggunakan:
1. Buka aplikasi di browser
2. Masukkan **topik pelajaran** (atau pilih dari topik populer)
3. Pilih **kelas** (1-6 SD)
4. Pilih **kurikulum** (Merdeka/K13)
5. Pilih **gaya belajar** dan **jumlah slide**
6. Klik **"Generate Presentasi"** atau tekan `Ctrl+Enter`
7. Tunggu proses Chain of Thought selesai
8. Lihat hasil di tab **Preview**, **Markdown**, atau **Reasoning**
9. **Salin** atau **Download** markdown untuk digunakan

### Tab Output:
- **Preview Slide**: Visual preview dengan tema warna per tipe slide
- **Markdown**: Raw markdown yang bisa di-copy ke tools presentasi
- **Reasoning**: Proses berpikir AI lengkap (Chain of Thought)

## Deployment
- **Platform**: Cloudflare Pages
- **Tech Stack**: Hono + TypeScript + TailwindCSS CDN
- **Runtime**: Cloudflare Workers (Edge)
- **Status**: Active

## Model Configuration (Custom Spark)
- **Primary**: GPT-5 via Genspark LLM Proxy
- **Fallback**: Built-in demo generator
- **System Prompt**: "Guru Slide Master SD" persona with 5-step Chain of Thought

## Output Format
1. `===REASONING_START===` ... `===REASONING_END===` - Chain of Thought
2. `===OUTLINE_START===` ... `===OUTLINE_END===` - Slide Outline
3. `===SLIDES_START===` ... `===SLIDES_END===` - Final Slides in Markdown

## Project Structure
```
webapp/
  src/
    index.tsx          # Main Hono app + HTML template
    api/
      generate.ts      # AI slide generation (streaming)
      demo.ts          # Demo/fallback slide generator
  public/
    static/
      app.js           # Frontend JavaScript
      style.css        # Custom styles
      favicon.svg      # App icon
  ecosystem.config.cjs # PM2 config
  wrangler.jsonc       # Cloudflare config
  package.json         # Dependencies
  vite.config.ts       # Vite build config
```

## Next Steps for Development
- [ ] Integrasi Google Slides API untuk export langsung
- [ ] Integrasi DALL-E/Gemini untuk generate gambar otomatis
- [ ] Database untuk menyimpan histori presentasi
- [ ] Template tema slide yang lebih beragam
- [ ] Export ke PowerPoint (.pptx) format
- [ ] Multi-bahasa (English, Bahasa Indonesia)
- [ ] Kolaborasi real-time
- [ ] Print-ready PDF export

## Last Updated
2026-02-07
