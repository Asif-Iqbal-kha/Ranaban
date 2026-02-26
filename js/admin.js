// ============================================
// Mafkoora PDF Reader — Admin Logic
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

    // Detect page
    const isUpload = !!document.getElementById('fileUpload');
    const isManage = !!document.getElementById('pdfSelector');
    const isDashboard = !!document.getElementById('adminTableBody');

    if (isDashboard) initAdminDashboard();
    if (isUpload) initUploadPage();
    if (isManage) initManagePage();
});


// ---- ADMIN DASHBOARD ---- //
function initAdminDashboard() {
    renderAdminTable();
}

function renderAdminTable() {
    const tbody = document.getElementById('adminTableBody');
    if (!tbody) return;

    tbody.innerHTML = MOCK_PDFS.map(pdf => `
    <tr>
      <td>
        <span class="table-pdf-title">
          <span>${pdf.cover}</span>
          ${pdf.title}
        </span>
      </td>
      <td><span class="table-category">${pdf.category}</span></td>
      <td style="font-size: 0.85rem; color: var(--warm-gray);">${pdf.month}</td>
      <td class="hide-mobile"><span class="table-word-count"><span>📝</span> ${pdf.definedWords}</span></td>
      <td>
        <div class="table-actions">
          <button class="action-btn" title="Edit" onclick="window.location.href='admin-manage.html?id=${pdf.id}'">✏️</button>
          <button class="action-btn" title="View" onclick="window.location.href='reader.html?id=${pdf.id}'">👁️</button>
          <button class="action-btn delete" title="Delete" onclick="confirmDelete(${pdf.id})">🗑️</button>
        </div>
      </td>
    </tr>
  `).join('');
}

function confirmDelete(id) {
    const pdf = MOCK_PDFS.find(p => p.id === id);
    if (pdf && confirm(`Delete "${pdf.title}"? This action cannot be undone.`)) {
        // UI only — show feedback
        const row = event.target.closest('tr');
        if (row) {
            row.style.opacity = '0.3';
            row.style.pointerEvents = 'none';
            setTimeout(() => {
                row.style.transition = 'all 0.3s ease';
                row.style.maxHeight = '0';
                row.style.overflow = 'hidden';
                row.style.padding = '0';
            }, 200);
        }
    }
}


// ---- UPLOAD PAGE ---- //
function initUploadPage() {
    const fileUpload = document.getElementById('fileUpload');
    const titleInput = document.getElementById('pdfTitle');
    const categoryInput = document.getElementById('pdfCategory');
    const monthInput = document.getElementById('pdfMonth');
    const descInput = document.getElementById('pdfDesc');
    const uploadBtn = document.getElementById('uploadBtn');

    // File upload area interaction
    if (fileUpload) {
        fileUpload.addEventListener('click', () => {
            const input = document.createElement('input');
            input.type = 'file';
            input.accept = '.pdf';
            input.click();
            input.addEventListener('change', () => {
                if (input.files.length) {
                    fileUpload.innerHTML = `
            <div class="file-upload-icon">✅</div>
            <p class="file-upload-text">${input.files[0].name}</p>
            <p class="file-upload-hint">${(input.files[0].size / 1024 / 1024).toFixed(2)} MB — Click to change</p>
          `;
                    fileUpload.style.borderColor = 'var(--success)';
                    fileUpload.style.background = 'var(--success-light)';
                }
            });
        });

        // Drag & drop
        fileUpload.addEventListener('dragover', (e) => {
            e.preventDefault();
            fileUpload.style.borderColor = 'var(--crimson)';
            fileUpload.style.background = 'var(--crimson-light)';
        });

        fileUpload.addEventListener('dragleave', () => {
            fileUpload.style.borderColor = '';
            fileUpload.style.background = '';
        });

        fileUpload.addEventListener('drop', (e) => {
            e.preventDefault();
            fileUpload.style.borderColor = 'var(--success)';
            fileUpload.style.background = 'var(--success-light)';
            if (e.dataTransfer.files.length) {
                fileUpload.innerHTML = `
          <div class="file-upload-icon">✅</div>
          <p class="file-upload-text">${e.dataTransfer.files[0].name}</p>
          <p class="file-upload-hint">${(e.dataTransfer.files[0].size / 1024 / 1024).toFixed(2)} MB — Click to change</p>
        `;
            }
        });
    }

    // Live preview
    const categoryEmojis = { 'ALIMA': '📖', 'RANABAN': '🏛️', 'AMUSEEN': '🎭', 'SARDARYAB': '🌿' };

    function updatePreview() {
        const title = titleInput?.value || 'Publication Title';
        const category = categoryInput?.value || 'CATEGORY';
        const month = monthInput?.value || '';
        const desc = descInput?.value || 'Description will appear here as you type...';

        const previewTitle = document.getElementById('previewTitle');
        const previewDesc = document.getElementById('previewDesc');
        const previewBadge = document.getElementById('previewBadge');
        const previewEmoji = document.getElementById('previewEmoji');
        const previewMonth = document.getElementById('previewMonth');

        if (previewTitle) previewTitle.textContent = title;
        if (previewDesc) previewDesc.textContent = desc;
        if (previewBadge) previewBadge.textContent = category;
        if (previewEmoji) previewEmoji.textContent = categoryEmojis[category] || '📄';
        if (previewMonth) {
            if (month) {
                const date = new Date(month + '-01');
                previewMonth.textContent = date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
            } else {
                previewMonth.textContent = 'Month';
            }
        }
    }

    [titleInput, categoryInput, monthInput, descInput].forEach(el => {
        if (el) el.addEventListener('input', updatePreview);
        if (el) el.addEventListener('change', updatePreview);
    });

    // Upload button
    if (uploadBtn) {
        uploadBtn.addEventListener('click', () => {
            uploadBtn.innerHTML = '⏳ Uploading...';
            uploadBtn.disabled = true;
            uploadBtn.style.opacity = '0.7';

            setTimeout(() => {
                uploadBtn.innerHTML = '✅ Uploaded Successfully!';
                uploadBtn.style.background = 'var(--success)';

                setTimeout(() => {
                    window.location.href = 'admin.html';
                }, 1200);
            }, 1500);
        });
    }
}


// ---- MANAGE WORDS PAGE ---- //
function initManagePage() {
    const selector = document.getElementById('pdfSelector');
    if (!selector) return;

    // Populate PDF selector
    selector.innerHTML = '<option value="">Choose a publication...</option>' +
        MOCK_PDFS.map(pdf => `<option value="${pdf.id}">${pdf.cover} ${pdf.title} — ${pdf.month}</option>`).join('');

    // Check URL for pre-selected PDF
    const urlParams = new URLSearchParams(window.location.search);
    const preselectedId = urlParams.get('id');
    if (preselectedId) {
        selector.value = preselectedId;
        showPdfWords(parseInt(preselectedId));
    }

    selector.addEventListener('change', () => {
        const id = parseInt(selector.value);
        if (id) {
            showPdfWords(id);
        } else {
            document.getElementById('selectedPdfInfo').style.display = 'none';
            document.getElementById('emptyState').style.display = 'block';
        }
    });

    // Word form modal handlers
    const addBtn = document.getElementById('addWordBtn');
    const modal = document.getElementById('wordFormModal');
    const closeBtn = document.getElementById('wordFormClose');
    const cancelBtn = document.getElementById('wordFormCancel');
    const saveBtn = document.getElementById('wordFormSave');

    if (addBtn) {
        addBtn.addEventListener('click', () => {
            document.getElementById('wordFormTitle').textContent = '📝 Add New Word';
            clearWordForm();
            modal.classList.add('active');
        });
    }

    [closeBtn, cancelBtn].forEach(btn => {
        if (btn) btn.addEventListener('click', () => modal.classList.remove('active'));
    });

    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.classList.remove('active');
        });
    }

    if (saveBtn) {
        saveBtn.addEventListener('click', () => {
            saveBtn.innerHTML = '⏳ Saving...';
            saveBtn.disabled = true;

            setTimeout(() => {
                saveBtn.innerHTML = '✅ Saved!';
                saveBtn.style.background = 'var(--success)';

                setTimeout(() => {
                    modal.classList.remove('active');
                    saveBtn.innerHTML = '💾 Save Word';
                    saveBtn.style.background = '';
                    saveBtn.disabled = false;

                    // Refresh word list
                    const selectedId = parseInt(selector.value);
                    if (selectedId) showPdfWords(selectedId);
                }, 800);
            }, 1000);
        });
    }

    // Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal) modal.classList.remove('active');
    });
}

function showPdfWords(pdfId) {
    const pdf = MOCK_PDFS.find(p => p.id === pdfId);
    if (!pdf) return;

    document.getElementById('emptyState').style.display = 'none';
    document.getElementById('selectedPdfInfo').style.display = 'block';

    document.getElementById('selectedPdfTitle').textContent = pdf.title;
    document.getElementById('selectedPdfMeta').textContent = `${pdf.category} • ${pdf.month}`;

    // Get words associated with this PDF
    const wordKeys = Object.keys(MOCK_WORD_DEFINITIONS);
    const wordCount = Math.min(wordKeys.length, pdf.definedWords);
    const pdfWords = wordKeys.slice(0, wordCount);

    document.getElementById('selectedWordCount').textContent = pdfWords.length;

    const wordList = document.getElementById('wordList');
    wordList.innerHTML = pdfWords.map((key, i) => {
        const def = MOCK_WORD_DEFINITIONS[key];
        return `
      <div class="word-item animate-in" style="animation-delay: ${i * 0.06}s">
        <div class="word-item-left">
          <div class="word-item-indicator"></div>
          <div>
            <div class="word-item-text">${def.word}</div>
            <div class="word-item-pronunciation">${def.pronunciation} — ${def.partOfSpeech}</div>
          </div>
        </div>
        <div class="table-actions">
          <button class="action-btn" title="Edit" onclick="editWord('${key}')">✏️</button>
          <button class="action-btn delete" title="Delete">🗑️</button>
        </div>
      </div>
    `;
    }).join('');
}

function editWord(key) {
    const def = MOCK_WORD_DEFINITIONS[key];
    if (!def) return;

    const modal = document.getElementById('wordFormModal');
    document.getElementById('wordFormTitle').textContent = '✏️ Edit Word';
    document.getElementById('wordInput').value = def.word;
    document.getElementById('pronunciationInput').value = def.pronunciation;
    document.getElementById('definitionInput').value = def.definition;
    document.getElementById('originInput').value = def.origin;
    document.getElementById('relatedInput').value = def.relatedWords.join(', ');

    // Match part of speech
    const posSelect = document.getElementById('posInput');
    for (let option of posSelect.options) {
        if (option.value === def.partOfSpeech) {
            option.selected = true;
            break;
        }
    }

    modal.classList.add('active');
}

function clearWordForm() {
    ['wordInput', 'pronunciationInput', 'definitionInput', 'originInput', 'relatedInput'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
    });
    const posSelect = document.getElementById('posInput');
    if (posSelect) posSelect.selectedIndex = 0;
}
