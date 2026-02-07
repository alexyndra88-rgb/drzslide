// ===== State Management =====
let fullResponse = '';
let markdownContent = '';
let reasoningContent = '';
let outlineContent = '';
let slidesContent = '';
let isGenerating = false;
let currentStep = 0;

// ===== Core Functions =====

async function generatePresentation() {
  const topik = document.getElementById('topikInput').value.trim();
  if (!topik) {
    showToast('Silakan masukkan topik pelajaran terlebih dahulu!', 'warning');
    document.getElementById('topikInput').focus();
    return;
  }

  if (isGenerating) return;
  isGenerating = true;

  // Reset state
  fullResponse = '';
  markdownContent = '';
  reasoningContent = '';
  outlineContent = '';
  slidesContent = '';
  currentStep = 0;

  // Gather form data
  const kelas = document.getElementById('kelasSelect').value;
  const kurikulum = document.getElementById('kurikulumSelect').value;
  const gayaBelajar = document.getElementById('gayaSelect').value;
  const jumlahSlide = parseInt(document.getElementById('slideCountSelect').value);

  // Show output section and progress
  document.getElementById('outputSection').classList.remove('hidden');
  document.getElementById('heroSection').classList.add('hidden');
  document.getElementById('loadingOverlay').classList.remove('hidden');

  // Reset CoT steps
  resetCotSteps();
  activateStep(1);

  // Reset outputs
  document.getElementById('slidePreview').innerHTML = '';
  document.getElementById('markdownOutput').textContent = '';
  document.getElementById('reasoningOutput').innerHTML = '';

  // Switch to preview tab
  switchTab('preview');

  // Disable generate button
  const btn = document.getElementById('generateBtn');
  btn.disabled = true;
  btn.innerHTML = '<div class="loading-spinner" style="width:24px;height:24px;border-width:3px;"></div> <span>Membuat presentasi...</span>';

  try {
    const response = await fetch('/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ topik, kelas, kurikulum, gayaBelajar, jumlahSlide })
    });

    if (!response.ok) {
      const err = await response.json();
      throw new Error(err.error || 'Gagal membuat presentasi');
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      const text = decoder.decode(value, { stream: true });
      const lines = text.split('\n');

      for (const line of lines) {
        if (line.startsWith('data: ')) {
          try {
            const data = JSON.parse(line.slice(6));
            if (data.done) {
              finishGeneration();
              break;
            }
            if (data.error) {
              throw new Error(data.error);
            }
            if (data.content) {
              fullResponse += data.content;
              processStreamContent();
            }
          } catch (e) {
            if (e.message !== 'Unexpected end of JSON input') {
              console.error('Parse error:', e);
            }
          }
        }
      }
    }
  } catch (error) {
    showToast('Error: ' + error.message, 'error');
    document.getElementById('loadingOverlay').classList.add('hidden');
  } finally {
    isGenerating = false;
    btn.disabled = false;
    btn.innerHTML = '<i class="fas fa-wand-magic-sparkles"></i> <span>Generate Presentasi</span>';
  }
}

// ===== Stream Processing =====

function processStreamContent() {
  // Update CoT progress based on content
  updateCotProgress();

  // Parse sections
  parseReasoning();
  parseOutline();
  parseSlides();

  // Update displays
  updateMarkdownDisplay();
}

function updateCotProgress() {
  const text = fullResponse.toLowerCase();

  if (text.includes('step 1') || text.includes('analisis topik')) {
    if (currentStep < 1) activateStep(1);
    document.getElementById('loadingStatus').textContent = 'Step 1: Menganalisis topik...';
  }
  if (text.includes('step 2') || text.includes('struktur outline')) {
    if (currentStep < 2) { completeStep(1); activateStep(2); }
    document.getElementById('loadingStatus').textContent = 'Step 2: Menyusun outline...';
  }
  if (text.includes('step 3') || text.includes('rancang setiap slide')) {
    if (currentStep < 3) { completeStep(2); activateStep(3); }
    document.getElementById('loadingStatus').textContent = 'Step 3: Merancang slide...';
  }
  if (text.includes('step 4') || text.includes('elemen kreatif')) {
    if (currentStep < 4) { completeStep(3); activateStep(4); }
    document.getElementById('loadingStatus').textContent = 'Step 4: Menambahkan elemen kreatif...';
  }
  if (text.includes('step 5') || text.includes('final review')) {
    if (currentStep < 5) { completeStep(4); activateStep(5); }
    document.getElementById('loadingStatus').textContent = 'Step 5: Review akhir...';
  }
  if (fullResponse.includes('===SLIDES_START===')) {
    document.getElementById('loadingStatus').textContent = 'Membuat slide final...';
  }
}

function parseReasoning() {
  const startMarker = '===REASONING_START===';
  const endMarker = '===REASONING_END===';
  const startIdx = fullResponse.indexOf(startMarker);

  if (startIdx === -1) return;

  const endIdx = fullResponse.indexOf(endMarker);
  if (endIdx !== -1) {
    reasoningContent = fullResponse.substring(startIdx + startMarker.length, endIdx).trim();
  } else {
    reasoningContent = fullResponse.substring(startIdx + startMarker.length).trim();
  }

  // Render reasoning
  const el = document.getElementById('reasoningOutput');
  el.innerHTML = renderMarkdownSafe(reasoningContent);
}

function parseOutline() {
  const startMarker = '===OUTLINE_START===';
  const endMarker = '===OUTLINE_END===';
  const startIdx = fullResponse.indexOf(startMarker);

  if (startIdx === -1) return;

  const endIdx = fullResponse.indexOf(endMarker);
  if (endIdx !== -1) {
    outlineContent = fullResponse.substring(startIdx + startMarker.length, endIdx).trim();
  } else {
    outlineContent = fullResponse.substring(startIdx + startMarker.length).trim();
  }
}

function parseSlides() {
  const startMarker = '===SLIDES_START===';
  const endMarker = '===SLIDES_END===';
  const startIdx = fullResponse.indexOf(startMarker);

  if (startIdx === -1) return;

  const endIdx = fullResponse.indexOf(endMarker);
  if (endIdx !== -1) {
    slidesContent = fullResponse.substring(startIdx + startMarker.length, endIdx).trim();
  } else {
    slidesContent = fullResponse.substring(startIdx + startMarker.length).trim();
  }

  renderSlidePreview(slidesContent);
}

function updateMarkdownDisplay() {
  // Build full markdown for the markdown tab
  let md = '';
  if (slidesContent) {
    md = slidesContent;
  } else if (outlineContent) {
    md = outlineContent;
  }
  markdownContent = md || fullResponse;
  document.getElementById('markdownOutput').textContent = markdownContent;
}

// ===== Slide Rendering =====

function renderSlidePreview(content) {
  const container = document.getElementById('slidePreview');
  const slides = content.split(/^---$/m).filter(s => s.trim());

  if (slides.length === 0) return;

  let html = '';
  slides.forEach((slide, index) => {
    const theme = detectSlideTheme(slide, index, slides.length);
    const parsed = parseSlideContent(slide.trim());

    html += `
      <div class="slide-card" data-theme="${theme}">
        <div class="slide-number">${index + 1}</div>
        <div class="slide-header">
          <h2>${parsed.title}</h2>
          ${parsed.subtitle ? `<h3>${parsed.subtitle}</h3>` : ''}
        </div>
        ${parsed.body ? `<div class="slide-body">${parsed.body}</div>` : ''}
        ${parsed.quote ? `<blockquote>${parsed.quote}</blockquote>` : ''}
        ${parsed.image ? `
          <div class="image-suggestion">
            <i class="fas fa-image"></i>
            <span><strong>Saran gambar:</strong> ${parsed.image}</span>
          </div>
        ` : ''}
        ${parsed.comment ? `
          <div class="slide-comment">
            <i class="fas fa-info-circle"></i> ${parsed.comment}
          </div>
        ` : ''}
      </div>
    `;
  });

  container.innerHTML = html;
}

function parseSlideContent(slideText) {
  const lines = slideText.split('\n');
  let title = '';
  let subtitle = '';
  let bodyLines = [];
  let quote = '';
  let image = '';
  let comment = '';

  for (const line of lines) {
    const trimmed = line.trim();

    if (trimmed.startsWith('# ')) {
      title = trimmed.replace(/^#\s*/, '');
    } else if (trimmed.startsWith('## ')) {
      subtitle = trimmed.replace(/^##\s*/, '');
    } else if (trimmed.startsWith('> ')) {
      quote += (quote ? ' ' : '') + trimmed.replace(/^>\s*/, '');
    } else if (trimmed.startsWith('![')) {
      const match = trimmed.match(/!\[(.+?)\]/);
      if (match) image = match[1];
    } else if (trimmed.startsWith('<!--') && trimmed.endsWith('-->')) {
      comment = trimmed.replace('<!--', '').replace('-->', '').trim();
    } else if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
      bodyLines.push(`<li>${formatInlineMarkdown(trimmed.replace(/^[-*]\s*/, ''))}</li>`);
    } else if (/^\d+\.\s/.test(trimmed)) {
      bodyLines.push(`<li>${formatInlineMarkdown(trimmed.replace(/^\d+\.\s*/, ''))}</li>`);
    } else if (trimmed.length > 0) {
      bodyLines.push(`<p>${formatInlineMarkdown(trimmed)}</p>`);
    }
  }

  // Wrap list items
  let body = '';
  if (bodyLines.length > 0) {
    // Check if all items are list items
    const allLi = bodyLines.every(l => l.startsWith('<li>'));
    if (allLi) {
      body = `<ul>${bodyLines.join('')}</ul>`;
    } else {
      body = bodyLines.join('');
    }
  }

  return { title, subtitle, body, quote, image, comment };
}

function formatInlineMarkdown(text) {
  return text
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/`(.+?)`/g, '<code class="bg-gray-100 px-1 rounded text-sm">$1</code>');
}

function detectSlideTheme(content, index, total) {
  const lower = content.toLowerCase();

  if (index === 0) return 'title';
  if (index === total - 1) return 'closing';

  if (lower.includes('pendahuluan') || lower.includes('pengantar') || lower.includes('apa itu') || lower.includes('perkenalan'))
    return 'intro';
  if (lower.includes('aktivitas') || lower.includes('kegiatan') || lower.includes('ayo ') || lower.includes('mari ') || lower.includes('permainan'))
    return 'activity';
  if (lower.includes('kuis') || lower.includes('tebak') || lower.includes('pertanyaan') || lower.includes('diskusi') || lower.includes('tantangan'))
    return 'quiz';
  if (lower.includes('kesimpulan') || lower.includes('rangkuman') || lower.includes('ringkasan') || lower.includes('yang kita pelajari'))
    return 'conclusion';

  return '';
}

// ===== Markdown Rendering =====

function renderMarkdownSafe(text) {
  if (typeof marked !== 'undefined') {
    try {
      return marked.parse(text);
    } catch (e) {
      return text.replace(/\n/g, '<br>');
    }
  }
  return text.replace(/\n/g, '<br>');
}

// ===== CoT Step Management =====

function resetCotSteps() {
  for (let i = 1; i <= 5; i++) {
    const step = document.getElementById(`step${i}`);
    step.classList.remove('active', 'completed');
    document.getElementById(`step${i}Text`).textContent = 'Menunggu...';
    document.getElementById(`step${i}Text`).className = 'text-xs text-gray-400';
  }
  currentStep = 0;
}

function activateStep(n) {
  const step = document.getElementById(`step${n}`);
  step.classList.add('active');
  step.classList.remove('completed');
  document.getElementById(`step${n}Text`).textContent = 'Sedang diproses...';
  document.getElementById(`step${n}Text`).className = 'text-xs text-primary-500 font-semibold';
  currentStep = n;
}

function completeStep(n) {
  const step = document.getElementById(`step${n}`);
  step.classList.remove('active');
  step.classList.add('completed');
  const descriptions = [
    '', 'Analisis selesai', 'Outline tersusun', 'Slide dirancang',
    'Elemen kreatif ditambahkan', 'Review selesai'
  ];
  document.getElementById(`step${n}Text`).textContent = descriptions[n] || 'Selesai';
  document.getElementById(`step${n}Text`).className = 'text-xs text-nature-600 font-semibold';
}

// ===== Finish Generation =====

function finishGeneration() {
  // Complete all remaining steps
  for (let i = 1; i <= 5; i++) {
    completeStep(i);
  }

  // Hide loading overlay
  document.getElementById('loadingOverlay').classList.add('hidden');

  // Final parse
  processStreamContent();

  // If no slides were parsed using markers, try to detect slides from full response
  if (!slidesContent) {
    // Try to find markdown slide content anywhere in the response
    const slideMatch = fullResponse.match(/---\s*\n\s*#[^]*$/m);
    if (slideMatch) {
      slidesContent = slideMatch[0];
      renderSlidePreview(slidesContent);
    } else {
      // Fall back to rendering full response as slides
      renderSlidePreview(fullResponse);
    }
  }

  showToast('Presentasi berhasil dibuat!', 'success');
}

// ===== Tab Switching =====

function switchTab(tab) {
  // Hide all tabs
  document.querySelectorAll('.tab-content').forEach(el => el.classList.add('hidden'));
  document.querySelectorAll('.tab-btn').forEach(el => {
    el.classList.remove('bg-primary-500', 'text-white', 'shadow');
    el.classList.add('text-gray-500');
  });

  // Show selected tab
  document.getElementById(`${tab}Tab`).classList.remove('hidden');
  const btn = document.getElementById(`tab${tab.charAt(0).toUpperCase() + tab.slice(1)}`);
  btn.classList.add('bg-primary-500', 'text-white', 'shadow');
  btn.classList.remove('text-gray-500');
}

// ===== Copy & Download =====

function copyMarkdown() {
  const content = markdownContent || fullResponse;
  if (!content) {
    showToast('Belum ada konten untuk disalin', 'warning');
    return;
  }
  navigator.clipboard.writeText(content).then(() => {
    showToast('Markdown berhasil disalin!', 'success');
  }).catch(() => {
    // Fallback
    const textarea = document.createElement('textarea');
    textarea.value = content;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    showToast('Markdown berhasil disalin!', 'success');
  });
}

function downloadMarkdown() {
  const content = markdownContent || fullResponse;
  if (!content) {
    showToast('Belum ada konten untuk diunduh', 'warning');
    return;
  }

  const topik = document.getElementById('topikInput').value.trim() || 'presentasi';
  const filename = `slide-${topik.replace(/\s+/g, '-').toLowerCase()}.md`;

  const blob = new Blob([content], { type: 'text/markdown' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);

  showToast('File Markdown berhasil diunduh!', 'success');
}

// ===== Reset Form =====

function resetForm() {
  document.getElementById('outputSection').classList.add('hidden');
  document.getElementById('heroSection').classList.remove('hidden');
  document.getElementById('topikInput').value = '';
  fullResponse = '';
  markdownContent = '';
  reasoningContent = '';
  outlineContent = '';
  slidesContent = '';
  currentStep = 0;
  document.getElementById('topikInput').focus();
}

// ===== Toast Notification =====

function showToast(message, type = 'info') {
  const colors = {
    success: '#10b981',
    error: '#ef4444',
    warning: '#f59e0b',
    info: '#3b82f6'
  };
  const icons = {
    success: 'fa-check-circle',
    error: 'fa-exclamation-circle',
    warning: 'fa-exclamation-triangle',
    info: 'fa-info-circle'
  };

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.style.borderLeft = `4px solid ${colors[type]}`;
  toast.innerHTML = `<i class="fas ${icons[type]}" style="color:${colors[type]};margin-right:8px;"></i>${message}`;
  document.body.appendChild(toast);

  setTimeout(() => {
    if (toast.parentNode) toast.parentNode.removeChild(toast);
  }, 2500);
}

// ===== Set Topic from Quick Buttons =====
function setTopic(topic) {
  document.getElementById('topikInput').value = topic;
  document.getElementById('topikInput').focus();
}

// ===== Keyboard shortcuts =====
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && e.ctrlKey) {
    e.preventDefault();
    generatePresentation();
  }
});
