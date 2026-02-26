// ============================================
// Mafkoora PDF Reader — Client Logic
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Mobile menu toggle
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('open');
            menuToggle.textContent = navMenu.classList.contains('open') ? '✕' : '☰';
        });
    }

    // Detect which page we're on
    const page = document.body.querySelector('.hero') ? 'home' :
        document.body.querySelector('.reader-body') ? 'reader' : 'other';

    if (page === 'home') initHomePage();
    if (page === 'reader') initReaderPage();
});

// ---- HOME PAGE ---- //
function initHomePage() {
    renderFeatured();
    renderPDFGrid();
    initCategoryPills();
    initSearch();
}

function renderFeatured() {
    const container = document.getElementById('featuredScroll');
    if (!container) return;

    const featured = MOCK_PDFS.filter(pdf => pdf.featured);
    container.innerHTML = featured.map(pdf => `
    <div class="featured-card" onclick="navigateToReader(${pdf.id})">
      <div class="featured-card-emoji">${pdf.cover}</div>
      <h3>${pdf.title}</h3>
      <div class="featured-card-month">📅 ${pdf.month}</div>
      <p class="featured-card-desc">${pdf.description}</p>
      <span class="featured-card-cta">Read Now →</span>
    </div>
  `).join('');
}

function renderPDFGrid(filter = 'all') {
    const container = document.getElementById('pdfGrid');
    if (!container) return;

    let pdfs = MOCK_PDFS;
    if (filter !== 'all') {
        pdfs = pdfs.filter(pdf => pdf.category === filter);
    }

    container.innerHTML = pdfs.map((pdf, i) => `
    <div class="pdf-card animate-in" style="animation-delay: ${i * 0.08}s" onclick="navigateToReader(${pdf.id})">
      <div class="pdf-card-cover">
        <span>${pdf.cover}</span>
        <span class="pdf-card-badge">${pdf.category}</span>
        ${pdf.featured ? '<span class="pdf-card-featured">⭐ Featured</span>' : ''}
      </div>
      <div class="pdf-card-body">
        <h3 class="pdf-card-title">${pdf.title}</h3>
        <p class="pdf-card-description">${pdf.description}</p>
        <div class="pdf-card-meta">
          <span><span class="meta-icon">📅</span> ${pdf.month}</span>
          <span><span class="meta-icon">📄</span> ${pdf.pages} pages</span>
          <span><span class="meta-icon">📝</span> ${pdf.definedWords} words</span>
        </div>
      </div>
    </div>
  `).join('');
}

function initCategoryPills() {
    const pillsContainer = document.getElementById('categoryPills');
    if (!pillsContainer) return;

    pillsContainer.addEventListener('click', (e) => {
        const pill = e.target.closest('.pill');
        if (!pill) return;

        document.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
        pill.classList.add('active');

        const category = pill.dataset.category;
        renderPDFGrid(category);
    });
}

function initSearch() {
    const searchInput = document.getElementById('searchInput');
    if (!searchInput) return;

    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        const container = document.getElementById('pdfGrid');
        if (!container) return;

        const filtered = MOCK_PDFS.filter(pdf =>
            pdf.title.toLowerCase().includes(query) ||
            pdf.description.toLowerCase().includes(query) ||
            pdf.category.toLowerCase().includes(query)
        );

        container.innerHTML = filtered.map((pdf, i) => `
      <div class="pdf-card animate-in" style="animation-delay: ${i * 0.08}s" onclick="navigateToReader(${pdf.id})">
        <div class="pdf-card-cover">
          <span>${pdf.cover}</span>
          <span class="pdf-card-badge">${pdf.category}</span>
        </div>
        <div class="pdf-card-body">
          <h3 class="pdf-card-title">${pdf.title}</h3>
          <p class="pdf-card-description">${pdf.description}</p>
          <div class="pdf-card-meta">
            <span><span class="meta-icon">📅</span> ${pdf.month}</span>
            <span><span class="meta-icon">📄</span> ${pdf.pages} pages</span>
            <span><span class="meta-icon">📝</span> ${pdf.definedWords} words</span>
          </div>
        </div>
      </div>
    `).join('');

        if (filtered.length === 0) {
            container.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px; color: var(--warm-gray);">
          <div style="font-size: 2.5rem; margin-bottom: 12px;">🔍</div>
          <h3 style="color: var(--charcoal); margin-bottom: 6px;">No results found</h3>
          <p style="font-size: 0.9rem;">Try a different search term</p>
        </div>
      `;
        }
    });
}

function navigateToReader(id) {
    window.location.href = `reader.html?id=${id}`;
}


// ---- READER PAGE ---- //
function initReaderPage() {
    const urlParams = new URLSearchParams(window.location.search);
    const id = parseInt(urlParams.get('id')) || 1;

    const content = MOCK_PDF_CONTENT[id] || MOCK_PDF_CONTENT[1];
    const pdf = MOCK_PDFS.find(p => p.id === id) || MOCK_PDFS[0];

    // Set title
    const titleEl = document.getElementById('readerTitle');
    const subtitleEl = document.getElementById('readerSubtitle');
    const chapterTitle = document.getElementById('chapterTitle');
    const chapterSubtitle = document.getElementById('chapterSubtitle');

    if (titleEl) titleEl.textContent = content.title;
    if (subtitleEl) subtitleEl.textContent = content.subtitle;
    if (chapterTitle) chapterTitle.textContent = content.title;
    if (chapterSubtitle) chapterSubtitle.textContent = content.subtitle;

    // Render paragraphs with interactive words
    const contentArea = document.getElementById('contentArea');
    if (contentArea) {
        contentArea.innerHTML = content.paragraphs.map(para => {
            const processedText = para.text.replace(/\{(\w+)\}/g, (match, word) => {
                return `<span class="interactive-word" data-word="${word.toLowerCase()}">${word}</span>`;
            });
            return `<p class="reader-paragraph">${processedText}</p>`;
        }).join('');

        // Add word click handlers
        contentArea.querySelectorAll('.interactive-word').forEach(el => {
            el.addEventListener('click', () => {
                const wordKey = el.dataset.word;
                openWordPopup(wordKey);
            });
        });
    }

    // Scroll progress tracking
    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                const scrollTop = window.scrollY;
                const docHeight = document.documentElement.scrollHeight - window.innerHeight;
                const progress = Math.min(Math.round((scrollTop / docHeight) * 100), 100);

                const progressFill = document.getElementById('progressFill');
                const progressText = document.getElementById('progressText');
                if (progressFill) progressFill.style.width = progress + '%';
                if (progressText) progressText.textContent = progress + '%';

                ticking = false;
            });
            ticking = true;
        }
    });

    // Word popup close handlers
    const modal = document.getElementById('wordModal');
    const closeBtn = document.getElementById('popupClose');

    if (closeBtn) {
        closeBtn.addEventListener('click', closeWordPopup);
    }

    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeWordPopup();
        });
    }

    // Pronunciation button
    const pronBtn = document.getElementById('pronunciationBtn');
    if (pronBtn) {
        pronBtn.addEventListener('click', () => {
            pronBtn.classList.toggle('playing');
            setTimeout(() => pronBtn.classList.remove('playing'), 1500);
        });
    }

    // Escape key to close
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeWordPopup();
    });
}

function openWordPopup(wordKey) {
    const def = MOCK_WORD_DEFINITIONS[wordKey];
    if (!def) return;

    const modal = document.getElementById('wordModal');
    document.getElementById('popupWord').textContent = def.word;
    document.getElementById('popupPronunciation').textContent = def.pronunciation;
    document.getElementById('popupOrigin').textContent = `Origin: ${def.origin}`;
    document.getElementById('popupPos').textContent = def.partOfSpeech;
    document.getElementById('popupDefinition').textContent = def.definition;

    const relatedContainer = document.getElementById('popupRelated');
    relatedContainer.innerHTML = def.relatedWords.map(w =>
        `<span class="related-chip">${w}</span>`
    ).join('');

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeWordPopup() {
    const modal = document.getElementById('wordModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}
