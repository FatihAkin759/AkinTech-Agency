/**
 * ==========================================================================
 * AkınTech - Admin Panel Controller (admin.js)
 * Authentication, Tab Switching, Projects CRUD, Inquiries Inbox & DB Backups
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  initAdminAuth();
  initAdminClock();
  initAdminTabs();
  renderAdminOverview();
  renderAdminProjects();
  renderAdminInquiries();
  initProjectCrudForm();
  initDatabaseBackupActions();
  initLucide();
});

function initLucide() {
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
}

/* ==========================================================================
   1. Authentication Gate
   ========================================================================== */
function initAdminAuth() {
  const loginOverlay = document.getElementById('admin-login-overlay');
  const adminApp = document.getElementById('admin-app');
  const loginForm = document.getElementById('admin-login-form');
  const passInput = document.getElementById('admin-password-input');
  const demoLoginBtn = document.getElementById('quick-demo-login-btn');
  const logoutBtn = document.getElementById('admin-logout-btn');

  function unlock() {
    sessionStorage.setItem('akintech_admin_session', 'true');
    loginOverlay.classList.add('hidden');
    adminApp.classList.remove('hidden');
    renderAdminOverview();
    renderAdminProjects();
    renderAdminInquiries();
    initLucide();
  }

  // Check if session already exists
  if (sessionStorage.getItem('akintech_admin_session') === 'true') {
    unlock();
  }

  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = passInput.value.trim();
      if (val === 'admin123' || val === 'admin') {
        unlock();
      } else {
        alert('Hatalı şifre! Varsayılan şifre: admin123');
      }
    });
  }

  if (demoLoginBtn) {
    demoLoginBtn.addEventListener('click', () => {
      unlock();
    });
  }

  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      sessionStorage.removeItem('akintech_admin_session');
      location.reload();
    });
  }
}

/* ==========================================================================
   2. Real-Time Admin Clock
   ========================================================================== */
function initAdminClock() {
  const clockEl = document.getElementById('admin-clock');
  if (!clockEl) return;

  function update() {
    const now = new Date();
    clockEl.textContent = `${now.toLocaleDateString('tr-TR')} • ${now.toLocaleTimeString('tr-TR')} (Canlı Sistem)`;
  }
  update();
  setInterval(update, 1000);
}

/* ==========================================================================
   3. Tab Navigation
   ========================================================================== */
function initAdminTabs() {
  const tabBtns = document.querySelectorAll('.admin-nav-btn');
  const contents = document.querySelectorAll('.admin-tab-content');

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-tab');

      tabBtns.forEach((b) => {
        b.classList.remove('active', 'bg-cyan-500/20', 'text-cyan-300', 'border', 'border-cyan-500/30');
        b.classList.add('text-gray-400');
      });

      btn.classList.add('active', 'bg-cyan-500/20', 'text-cyan-300', 'border', 'border-cyan-500/30');
      btn.classList.remove('text-gray-400');

      contents.forEach((content) => {
        if (content.id === targetId) {
          content.classList.remove('hidden');
        } else {
          content.classList.add('hidden');
        }
      });

      initLucide();
    });
  });

  const quickAddBtn = document.getElementById('quick-add-project-btn');
  if (quickAddBtn) {
    quickAddBtn.addEventListener('click', () => {
      document.querySelector('[data-tab="tab-projects"]').click();
      document.getElementById('add-new-project-btn').click();
    });
  }
}

/* ==========================================================================
   4. Render Overview Dashboard
   ========================================================================== */
function renderAdminOverview() {
  const projects = window.DB.getProjects();
  const inquiries = window.DB.getInquiries();

  const totalProjEl = document.getElementById('stat-total-projects');
  const totalInqEl = document.getElementById('stat-total-inquiries');
  const sidebarInqBadge = document.getElementById('sidebar-inquiry-badge');

  if (totalProjEl) totalProjEl.textContent = projects.length;
  if (totalInqEl) totalInqEl.textContent = inquiries.length;
  if (sidebarInqBadge) sidebarInqBadge.textContent = inquiries.length;

  const recentTbody = document.getElementById('overview-recent-inquiries-body');
  if (!recentTbody) return;

  recentTbody.innerHTML = '';
  const recent = inquiries.slice(0, 5);

  if (recent.length === 0) {
    recentTbody.innerHTML = '<tr><td colspan="5" class="py-4 text-center text-gray-500">Henüz gelen teklif talebi bulunmuyor.</td></tr>';
    return;
  }

  recent.forEach((inq) => {
    const tr = document.createElement('tr');
    tr.className = 'hover:bg-gray-900/50 transition-colors';

    let badgeClass = 'bg-cyan-950 text-cyan-400 border border-cyan-800';
    if (inq.status === 'İnceleniyor') badgeClass = 'bg-amber-950 text-amber-400 border border-amber-800';
    if (inq.status === 'Teklif İletildi') badgeClass = 'bg-emerald-950 text-emerald-400 border border-emerald-800';

    tr.innerHTML = `
      <td class="py-3 text-gray-400">${inq.date}</td>
      <td class="py-3 font-semibold text-white">${inq.name} <span class="text-gray-400 text-[10px]">(${inq.company})</span></td>
      <td class="py-3 text-cyan-300">${inq.service}</td>
      <td class="py-3 text-emerald-400 font-bold">${inq.budget}</td>
      <td class="py-3"><span class="px-2 py-0.5 rounded text-[10px] ${badgeClass}">${inq.status}</span></td>
    `;
    recentTbody.appendChild(tr);
  });
}

/* ==========================================================================
   5. Projects Table & CRUD
   ========================================================================== */
function renderAdminProjects() {
  const tbody = document.getElementById('admin-projects-table-body');
  if (!tbody) return;

  const projects = window.DB.getProjects();
  tbody.innerHTML = '';

  if (projects.length === 0) {
    tbody.innerHTML = '<tr><td colspan="7" class="py-6 text-center text-gray-500">Veritabanında kayıtlı proje yok. "Yeni Proje Ekle" ile başlayabilirsiniz.</td></tr>';
    return;
  }

  projects.forEach((proj) => {
    const tr = document.createElement('tr');
    tr.className = 'hover:bg-gray-900/50 transition-colors';

    tr.innerHTML = `
      <td class="py-3">
        <img src="${proj.coverImage}" alt="${proj.title}" class="w-14 h-10 object-cover rounded-lg border border-gray-800">
      </td>
      <td class="py-3">
        <div class="font-bold text-white text-sm">${proj.title}</div>
        <div class="text-[10px] text-gray-400">${proj.slug}</div>
      </td>
      <td class="py-3">
        <span class="px-2 py-0.5 rounded text-[10px] bg-gray-900 text-cyan-300 border border-gray-800 uppercase font-mono">
          ${proj.categoryLabel || proj.category}
        </span>
      </td>
      <td class="py-3 text-gray-300">${proj.client}</td>
      <td class="py-3 text-emerald-400 font-bold">${proj.metric}</td>
      <td class="py-3 text-gray-300">${proj.budget}</td>
      <td class="py-3 text-right">
        <div class="flex items-center justify-end gap-2">
          <a href="proje-detay.html?id=${proj.id}" target="_blank" class="p-1.5 rounded-lg bg-gray-800 hover:bg-cyan-950 text-gray-300 hover:text-cyan-300 transition-colors" title="İncele">
            <i data-lucide="eye" class="w-3.5 h-3.5"></i>
          </a>
          <button onclick="editProject('${proj.id}')" class="p-1.5 rounded-lg bg-gray-800 hover:bg-blue-950 text-gray-300 hover:text-blue-300 transition-colors" title="Düzenle">
            <i data-lucide="edit-3" class="w-3.5 h-3.5"></i>
          </button>
          <button onclick="deleteProject('${proj.id}')" class="p-1.5 rounded-lg bg-gray-800 hover:bg-rose-950 text-gray-300 hover:text-rose-400 transition-colors" title="Sil">
            <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
          </button>
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  });

  initLucide();
}

function initProjectCrudForm() {
  const modal = document.getElementById('project-form-modal');
  const addBtn = document.getElementById('add-new-project-btn');
  const closeBtn = document.getElementById('project-form-close-btn');
  const form = document.getElementById('project-crud-form');
  const heading = document.getElementById('modal-form-heading');

  if (!modal || !form) return;

  if (addBtn) {
    addBtn.addEventListener('click', () => {
      form.reset();
      document.getElementById('form-project-id').value = '';
      heading.textContent = 'Yeni Proje Ekle';
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const existingId = document.getElementById('form-project-id').value;
    const title = document.getElementById('form-title').value.trim();
    const client = document.getElementById('form-client').value.trim();
    const category = document.getElementById('form-category').value;
    const budget = document.getElementById('form-budget').value.trim() || '50.000 ₺';
    const duration = document.getElementById('form-duration').value.trim() || '3 Hafta';
    const metric = document.getElementById('form-metric').value.trim() || '+%200 Ciro Artışı';
    const coverImage = document.getElementById('form-cover-image').value.trim() || 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80';
    const summary = document.getElementById('form-summary').value.trim();
    const challenge = document.getElementById('form-challenge').value.trim() || 'Eski altyapıdaki yavaşlık ve optimizasyon ihtiyacı.';
    const solution = document.getElementById('form-solution').value.trim() || 'AkınTech modern kod mimarisi ve yüksek dönüşüm optimizasyonu.';
    const techStackRaw = document.getElementById('form-tech-stack').value.trim() || 'Next.js, Tailwind, Iyzico';

    const techStack = techStackRaw.split(',').map((t) => t.trim()).filter(Boolean);

    let categoryLabel = 'E-Ticaret';
    if (category === 'mobile') categoryLabel = 'Mobil Uygulama';
    if (category === 'b2b') categoryLabel = 'B2B Özel Yazılım';
    if (category === 'corporate') categoryLabel = 'Kurumsal Web';

    const projectPayload = {
      title,
      client,
      category,
      categoryLabel,
      budget,
      duration,
      metric,
      coverImage,
      gallery: [coverImage],
      summary,
      challenge,
      solution,
      techStack,
      results: [
        { label: 'Sonuç Metriği', value: metric, desc: 'Doğrulanmış iş performansı' },
        { label: 'Açılış Hızı', value: '0.6s', desc: 'Google PageSpeed 99' }
      ]
    };

    if (existingId) {
      window.DB.updateProject(existingId, projectPayload);
      alert('Proje başarıyla güncellendi!');
    } else {
      window.DB.addProject(projectPayload);
      alert('Yeni proje başarıyla eklendi ve portfolyoda yayına alındı!');
    }

    modal.classList.add('hidden');
    modal.classList.remove('flex');
    renderAdminProjects();
    renderAdminOverview();
  });
}

// Global Edit & Delete Handlers for inline onclick
window.editProject = function(id) {
  const p = window.DB.getProjectById(id);
  if (!p) return;

  document.getElementById('form-project-id').value = p.id;
  document.getElementById('form-title').value = p.title || '';
  document.getElementById('form-client').value = p.client || '';
  document.getElementById('form-category').value = p.category || 'ecommerce';
  document.getElementById('form-budget').value = p.budget || '';
  document.getElementById('form-duration').value = p.duration || '';
  document.getElementById('form-metric').value = p.metric || '';
  document.getElementById('form-cover-image').value = p.coverImage || '';
  document.getElementById('form-summary').value = p.summary || '';
  document.getElementById('form-challenge').value = p.challenge || '';
  document.getElementById('form-solution').value = p.solution || '';
  document.getElementById('form-tech-stack').value = p.techStack ? p.techStack.join(', ') : '';

  document.getElementById('modal-form-heading').textContent = `Projeyi Düzenle: ${p.title}`;
  const modal = document.getElementById('project-form-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
};

window.deleteProject = function(id) {
  if (confirm(`"${id}" projesini silmek istediğinize emin misiniz? Bu işlem geri alınamaz.`)) {
    window.DB.deleteProject(id);
    renderAdminProjects();
    renderAdminOverview();
  }
};

/* ==========================================================================
   6. Inquiries Table & Actions
   ========================================================================== */
function renderAdminInquiries() {
  const tbody = document.getElementById('admin-inquiries-table-body');
  if (!tbody) return;

  const inquiries = window.DB.getInquiries();
  tbody.innerHTML = '';

  if (inquiries.length === 0) {
    tbody.innerHTML = '<tr><td colspan="7" class="py-6 text-center text-gray-500">Henüz teklif talebi kaydedilmedi.</td></tr>';
    return;
  }

  inquiries.forEach((inq) => {
    const tr = document.createElement('tr');
    tr.className = 'hover:bg-gray-900/50 transition-colors';

    tr.innerHTML = `
      <td class="py-3 text-gray-400 whitespace-nowrap">${inq.date}</td>
      <td class="py-3">
        <div class="font-bold text-white">${inq.name}</div>
        <div class="text-[11px] text-gray-400">${inq.company || '-'}</div>
      </td>
      <td class="py-3">
        <div class="text-cyan-300">${inq.phone}</div>
        <div class="text-[11px] text-gray-400">${inq.email}</div>
      </td>
      <td class="py-3">
        <div class="text-white">${inq.service}</div>
        <div class="text-emerald-400 font-bold">${inq.budget}</div>
      </td>
      <td class="py-3 max-w-xs">
        <div class="text-gray-300 text-xs line-clamp-2" title="${inq.details}">${inq.details}</div>
      </td>
      <td class="py-3">
        <select onchange="changeInquiryStatus('${inq.id}', this.value)" class="bg-gray-900 border border-gray-700 text-xs text-white rounded-lg px-2 py-1 outline-none">
          <option value="Yeni" ${inq.status === 'Yeni' ? 'selected' : ''}>Yeni</option>
          <option value="İnceleniyor" ${inq.status === 'İnceleniyor' ? 'selected' : ''}>İnceleniyor</option>
          <option value="Teklif İletildi" ${inq.status === 'Teklif İletildi' ? 'selected' : ''}>Teklif İletildi</option>
        </select>
      </td>
      <td class="py-3 text-right">
        <button onclick="deleteInquiryItem('${inq.id}')" class="p-1.5 rounded-lg bg-gray-800 hover:bg-rose-950 text-gray-400 hover:text-rose-400 transition-colors" title="Sil">
          <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
        </button>
      </td>
    `;
    tbody.appendChild(tr);
  });

  initLucide();
}

window.changeInquiryStatus = function(id, newStatus) {
  window.DB.updateInquiryStatus(id, newStatus);
  renderAdminOverview();
};

window.deleteInquiryItem = function(id) {
  if (confirm('Bu teklif talebini silmek istediğinize emin misiniz?')) {
    window.DB.deleteInquiry(id);
    renderAdminInquiries();
    renderAdminOverview();
  }
};

/* ==========================================================================
   7. Database Backup, Export & Reset
   ========================================================================== */
function initDatabaseBackupActions() {
  const exportBtn = document.getElementById('db-export-btn');
  const importInput = document.getElementById('db-import-file-input');
  const resetBtn = document.getElementById('db-reset-btn');

  if (exportBtn) {
    exportBtn.addEventListener('click', () => {
      const dataStr = window.DB.exportDatabaseJSON();
      const blob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `akintech_veritabani_yedek_${Date.now()}.json`;
      a.click();
      URL.revokeObjectURL(url);
    });
  }

  if (importInput) {
    importInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (event) => {
        const success = window.DB.importDatabaseJSON(event.target.result);
        if (success) {
          alert('Veritabanı başarıyla geri yüklendi!');
          location.reload();
        } else {
          alert('Geçersiz JSON dosyası formatı!');
        }
      };
      reader.readAsText(file);
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (confirm('Tüm projeleri ve teklifleri orijinal fabrika ayarlarına sıfırlamak istiyor musunuz?')) {
        window.DB.resetToDefault();
        alert('Veritabanı sıfırlandı!');
        location.reload();
      }
    });
  }
}
