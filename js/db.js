/**
 * ==========================================================================
 * AkınTech - Database & State Management Layer (LocalDB Engine)
 * Offline-First, Reactive, Auto-Seeding Database for Projects & Inquiries
 * ==========================================================================
 */

const DB_KEYS = {
  PROJECTS: 'akintech_db_projects',
  INQUIRIES: 'akintech_db_inquiries',
  ANALYTICS: 'akintech_db_analytics',
  SETTINGS: 'akintech_db_settings'
};

// Initial Seed Projects with Deep Case Study Data
const INITIAL_PROJECTS = [
  {
    id: 'vogue-atelier',
    slug: 'vogue-atelier',
    title: 'Vogue Atelier Couture',
    client: 'Vogue Atelier Moda A.Ş.',
    category: 'ecommerce',
    categoryLabel: 'E-Ticaret & Mobil App',
    year: '2026',
    duration: '4 Hafta',
    budget: '75.000 ₺',
    metric: '+%310 Online Ciro Artışı',
    coverImage: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=1200&q=80'
    ],
    summary: 'Lüks kadın giyim markası için özel Shopify + Flutter iOS & Android mobil mağaza altyapısı. Tek tıkla ödeme, çoklu dil ve kargo entegrasyonu.',
    challenge: 'Müşterinin önceki e-ticaret sitesi mobilde 4.8 saniyede açılıyor, sepet terk oranı %72 seviyesindeydi. Ayrıca yurtdışı siparişlerinde çoklu para birimi ve kargo hesaplama sorunları yaşanıyordu.',
    solution: 'AkınTech ekibi, Next.js tabanlı ultra hızlı bir frontend mimarisi ve Flutter ile geliştirilen native iOS & Android mobil uygulamayı devreye aldı. Tek tıkla ödeme (one-page checkout), sepet terk eden kullanıcılara otomatik push bildirim/SMS motoru ve Iyzico çoklu kur altyapısı entegre edildi.',
    results: [
      { label: 'Ciro Artışı', value: '+%310', desc: 'İlk 90 gün içinde gerçekleşen online satış büyümesi' },
      { label: 'Sayfa Açılış Hızı', value: '0.54s', desc: 'Google PageSpeed skoru 99/100 seviyesine yükseltildi' },
      { label: 'Sepet Terk Azalması', value: '-%45', desc: 'One-page checkout sayesinde terk oranı %27ye düştü' },
      { label: 'Mobil Sipariş Payı', value: '%74', desc: 'Toplam cironun 3/4ü mobil uygulama üzerinden gelmeye başladı' }
    ],
    techStack: ['Shopify Plus', 'Flutter (iOS & Android)', 'Next.js', 'Tailwind CSS', 'Iyzico API', 'Yurtiçi Kargo API'],
    testimonial: {
      quote: 'AkınTech ile çalışmaya başladıktan sonra online satışlarımız 3 kattan fazla arttı. Mobil uygulamamız müşterilerimiz tarafından inanılmaz beğenildi.',
      author: 'Melis Soydan',
      role: 'Kreatif Direktör & Kurucu, Vogue Atelier'
    },
    featured: true
  },
  {
    id: 'paypulse-fintech',
    slug: 'paypulse-fintech',
    title: 'PayPulse Dijital Cüzdan & Sadakat',
    client: 'PayPulse Ödeme Sistemleri',
    category: 'mobile',
    categoryLabel: 'Fintech Mobil Uygulama',
    year: '2026',
    duration: '6 Hafta',
    budget: '95.000 ₺',
    metric: '120.000+ İndirme & 4.9 Puan',
    coverImage: 'https://images.unsplash.com/photo-1556742049-0a67c5574f73?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1556742049-0a67c5574f73?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80'
    ],
    summary: 'QR ile temassız ödeme, puan kazanımı, anlık bakiye aktarımı ve anlaşmalı işletmelerde nakit iade (cashback) sunan yeni nesil fintech mobil uygulaması.',
    challenge: 'Finansal güvenlik standartlarına (PCI-DSS) tam uyumlu, biyometrik doğrulamalı ve milisaniyeler içinde QR ödeme gerçekleştirebilen bir mobil mimariye ihtiyaç duyuluyordu.',
    solution: 'React Native ve Node.js mikroservisleri kullanılarak uçtan uca şifreli (End-to-End Encryption) bir cüzdan altyapısı inşa edildi. FaceID/Fingerprint desteği, anlık bildirim motoru ve CRM sadakat puan sistemi eklendi.',
    results: [
      { label: 'Uygulama İndirme', value: '120.000+', desc: 'İlk 4 ayda App Store ve Google Play toplamı' },
      { label: 'Ortalama Puan', value: '4.9 / 5.0', desc: '14.000 kullanıcı değerlendirmesi sonucu' },
      { label: 'İşlem Hızı', value: '180ms', desc: 'QR kod okuma ve ödeme onay süresi' }
    ],
    techStack: ['React Native', 'Node.js', 'PostgreSQL', 'Redis', 'WebSockets', 'PCI-DSS Compliant API'],
    testimonial: {
      quote: 'Uygulamanın akıcılığı ve güvenlik katmanı olağanüstü. Fintek sektöründeki en iyi arayüze sahibiz.',
      author: 'Caner Öztürk',
      role: 'CTO, PayPulse'
    },
    featured: true
  },
  {
    id: 'titan-lojistik',
    slug: 'titan-lojistik',
    title: 'Titan Lojistik & Depo Portalı',
    client: 'Titan Uluslararası Lojistik A.Ş.',
    category: 'b2b',
    categoryLabel: 'B2B Özel Web Yazılımı',
    year: '2026',
    duration: '5 Hafta',
    budget: '85.000 ₺',
    metric: '450+ Aktif Bayi & Sıfır Stok Hatası',
    coverImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80'
    ],
    summary: '450 bayinin anlık stok gördüğü, cari hesaplarını yönettiği ve toptan sipariş geçtiği Mikro ERP entegrasyonlu özel B2B bayi portalı.',
    challenge: 'Bayiler siparişlerini WhatsApp ve telefonla veriyordu. Stok uyuşmazlıkları ve faturalandırma gecikmeleri operasyon ekibini kilitliyordu.',
    solution: 'Mikro ERP ile çift yönlü çalışan, bayiye özel iskonto tanımlayabilen ve online tahsilat (Sanal POS) alabilen kapalı devre kurumsal B2B platformu geliştirildi.',
    results: [
      { label: 'Aktif Bayi', value: '450+', desc: 'Tüm bayiler dijital portala başarıyla aktarıldı' },
      { label: 'Zaman Tasarrufu', value: '%80', desc: 'Sipariş işleme süreleri 4 saatten 5 dakikaya indi' },
      { label: 'Stok Hatası', value: '%0', desc: 'Gerçek zamanlı ERP senkronizasyonu ile sıfır stok çakışması' }
    ],
    techStack: ['Next.js', 'TypeScript', 'Mikro ERP Connector', 'Tailwind CSS', 'Docker'],
    testimonial: {
      quote: 'Operasyonel yükümüzü tamamen hafifletti. Bayilerimiz artık 7/24 kendileri sipariş oluşturabiliyor.',
      author: 'Ahmet Karahan',
      role: 'Operasyon Direktörü, Titan Lojistik'
    },
    featured: true
  },
  {
    id: 'bella-vita-gurme',
    slug: 'bella-vita-gurme',
    title: 'Bella Vita Gurme Market',
    client: 'Bella Vita Organik Ltd.',
    category: 'ecommerce',
    categoryLabel: 'E-Ticaret & Hızlı Teslimat',
    year: '2026',
    duration: '3 Hafta',
    budget: '55.000 ₺',
    metric: '+%240 Sepet Hacmi Artışı',
    coverImage: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1506484381205-f7945653044d?auto=format&fit=crop&w=1200&q=80'
    ],
    summary: 'Soğuk zincir taze gurme gıda satış mağazası. Saat aralıklı teslimat seçimi, kurye canlı takip ve Iyzico Sanal POS altyapısı.',
    challenge: 'Müşteriler teslimat gün ve saatini seçmek istiyor, sıcaklık hassasiyeti olan ürünlerin kargo süreçlerinde rota optimizasyonu gerekiyordu.',
    solution: 'İlçe bazlı slot teslimat motoru, rota optimizasyonu ve sepet eşiğine göre dinamik indirim/ücretsiz kargo teşvik sistemi kuruldu.',
    results: [
      { label: 'Sepet Ortalaması', value: '₺ 1.450', desc: 'Dinamik teşvikler sayesinde sepet tutarı 2.4 katına çıktı' },
      { label: 'Zamanında Teslimat', value: '%98.6', desc: 'Akıllı saat slotu ile teslimat gecikmesi önlendi' }
    ],
    techStack: ['WooCommerce Engine', 'Custom Node Microservice', 'Iyzico', 'Google Maps API'],
    testimonial: {
      quote: 'Taze ürün işinde saatinde teslimat her şeydir. AkınTech’in kurduğu sistem saat gibi çalışıyor.',
      author: 'Serra Aksoy',
      role: 'Kurucu Ortak, Bella Vita'
    },
    featured: false
  },
  {
    id: 'medikacare-health',
    slug: 'medikacare-health',
    title: 'MedikaCare Sağlık & Randevu',
    client: 'MedikaCare Sağlık Grubu',
    category: 'mobile',
    categoryLabel: 'Sağlık Mobil Uygulama & Web',
    year: '2026',
    duration: '5 Hafta',
    budget: '80.000 ₺',
    metric: '45.000+ Aktif Hasta & Sıfır Bekleme',
    coverImage: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80'
    ],
    summary: 'Online doktor randevusu, dijital tahlil sonuçları ve canlı tele-tıp muayenesi sağlayan sağlık ekosistemi.',
    challenge: 'Hastane çağrı merkezindeki aşırı yoğunluk ve randevu iptallerinin son dakikaya kalması.',
    solution: 'Web ve mobil üzerinden 3 adımda doktor randevusu alma, SMS/WhatsApp hatırlatmaları ve canlı video muayene modülü devreye alındı.',
    results: [
      { label: 'Aktif Hasta', value: '45.000+', desc: 'Uygulamayı aktif kullanan kayıtlı hasta sayısı' },
      { label: 'Çağrı Merkezi Yükü', value: '-%60', desc: 'Randevuların büyük bölümü dijitale kaydı' }
    ],
    techStack: ['Flutter', 'WebRTC Canlı Görüntü', 'Python FastAPI', 'PostgreSQL'],
    testimonial: {
      quote: 'Hastalarımızın memnuniyeti tavan yaptı, hekimlerimizin zaman planlaması çok daha verimli hale geldi.',
      author: 'Dr. Levent Yılmaz',
      role: 'Medikal Direktör, MedikaCare'
    },
    featured: false
  },
  {
    id: 'nova-enerji',
    slug: 'nova-enerji',
    title: 'Nova Enerji & Çevre Teknolojileri',
    client: 'Nova Holding Enerji Grubu',
    category: 'corporate',
    categoryLabel: 'Kurumsal Web & Telemetri',
    year: '2026',
    duration: '2.5 Hafta',
    budget: '32.000 ₺',
    metric: '99+ PageSpeed & 4 Dilli Prestij',
    coverImage: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80'
    ],
    summary: 'Güneş ve rüzgar enerjisi santralleri için canlı üretim telemetrisi, yatırımcı ilişkileri ve 4 dilli küresel kurumsal web sitesi.',
    challenge: 'Eski sitenin kurumsal kimliği yansıtmaması, santral üretim verilerini canlı gösterememesi.',
    solution: 'Özel Figma UI/UX tasarımı, santral API entegrasyonu ve sıfır gecikmeli statik site üretimi (SSG) ile 99+ hız puanı sağlandı.',
    results: [
      { label: 'Google PageSpeed', value: '99/100', desc: 'Mobilde ve masaüstünde sıfır gecikme' },
      { label: 'Yatırımcı Talepleri', value: '+%140', desc: 'Yabancı fonlardan gelen kurumsal teklif artışı' }
    ],
    techStack: ['Next.js SSG', 'Tailwind CSS', 'IoT Telemetry API', 'i18n (4 Dil)'],
    testimonial: {
      quote: 'Global yatırımcı toplantılarımızda sitemizi gururla açıp santrallerimizin canlı verilerini gösteriyoruz.',
      author: 'Burak Serter',
      role: 'Genel Sekreter, Nova Enerji'
    },
    featured: false
  }
];

// Initial Seed Inquiries (Gelen Teklifler)
const INITIAL_INQUIRIES = [
  {
    id: 'inq-101',
    date: '2026-10-13 11:20',
    name: 'Serdar Keskin',
    company: 'Keskin Ayakkabı Sanayi',
    email: 'serdar@keskinshoes.com',
    phone: '0533 456 78 90',
    service: 'Profesyonel E-Ticaret + App',
    budget: '50.000 ₺ - 100.000 ₺',
    details: '2000 çeşit ayakkabı satıyoruz. Trendyol ve Hepsiburada ile stoklarımızın anlık eşitlenmesi gerekiyor. Ayrıca kendi mobil uygulamamızı istiyoruz.',
    status: 'Yeni'
  },
  {
    id: 'inq-102',
    date: '2026-10-12 16:45',
    name: 'Gizem Vural',
    company: 'Vural Hukuk & Danışmanlık',
    email: 'gizem@vuralhukuk.av.tr',
    phone: '0542 321 09 87',
    service: 'Kurumsal Web Sitesi',
    budget: '25.000 ₺ - 50.000 ₺',
    details: 'Maslak ofisimiz için İngilizce ve Türkçe prestijli bir kurumsal web sitesi istiyoruz. Makale ve bültenlerimizi kolayca kendimiz yükleyebilmeliyiz.',
    status: 'İnceleniyor'
  },
  {
    id: 'inq-103',
    date: '2026-10-11 14:10',
    name: 'Bora Yalçın',
    company: 'FitKurye Lojistik',
    email: 'bora@fitkurye.com',
    phone: '0535 999 12 34',
    service: 'iOS & Android Mobil Uygulama',
    budget: '100.000 ₺ ve Üzeri',
    details: 'Kuryelerimizin canlı haritada görülebileceği ve kullanıcıların paket takibi yapabileceği Uber benzeri bir kurye uygulaması planlıyoruz.',
    status: 'Teklif İletildi'
  }
];

// ============================================================================
// Core Database Object (DB Engine)
// ============================================================================
const DB = {
  // Initialization
  init() {
    if (!localStorage.getItem(DB_KEYS.PROJECTS)) {
      this.saveProjects(INITIAL_PROJECTS);
    }
    if (!localStorage.getItem(DB_KEYS.INQUIRIES)) {
      this.saveInquiries(INITIAL_INQUIRIES);
    }
  },

  // 1. PROJECTS API
  getProjects() {
    this.init();
    try {
      return JSON.parse(localStorage.getItem(DB_KEYS.PROJECTS)) || INITIAL_PROJECTS;
    } catch (e) {
      console.error('DB Parse error:', e);
      return INITIAL_PROJECTS;
    }
  },

  getProjectById(id) {
    const projects = this.getProjects();
    return projects.find((p) => p.id === id || p.slug === id) || projects[0];
  },

  saveProjects(projects) {
    localStorage.setItem(DB_KEYS.PROJECTS, JSON.stringify(projects));
  },

  addProject(projectData) {
    const projects = this.getProjects();
    const newId = projectData.slug || 'proj-' + Date.now();
    const newProject = {
      id: newId,
      slug: newId,
      title: projectData.title || 'Yeni Proje',
      client: projectData.client || 'Gizli Müşteri',
      category: projectData.category || 'ecommerce',
      categoryLabel: projectData.categoryLabel || 'E-Ticaret',
      year: projectData.year || new Date().getFullYear().toString(),
      duration: projectData.duration || '3 Hafta',
      budget: projectData.budget || '45.000 ₺',
      metric: projectData.metric || '+%150 Başarı Artışı',
      coverImage: projectData.coverImage || 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
      gallery: projectData.gallery || [projectData.coverImage],
      summary: projectData.summary || 'Proje özeti.',
      challenge: projectData.challenge || 'Karşılaşılan operasyonel zorluklar.',
      solution: projectData.solution || 'AkınTech tarafından sunulan mimari çözüm.',
      results: projectData.results || [
        { label: 'Ciro Artışı', value: '+%180', desc: 'İlk çeyrek performansı' },
        { label: 'Açılış Hızı', value: '0.6s', desc: 'PageSpeed 99' }
      ],
      techStack: projectData.techStack || ['Next.js', 'Tailwind', 'Iyzico'],
      testimonial: projectData.testimonial || {
        quote: 'Harika bir mühendislik çalışması.',
        author: 'Firma Yetkilisi',
        role: 'Yönetici'
      },
      featured: !!projectData.featured
    };

    projects.unshift(newProject);
    this.saveProjects(projects);
    return newProject;
  },

  updateProject(id, updatedFields) {
    const projects = this.getProjects();
    const index = projects.findIndex((p) => p.id === id || p.slug === id);
    if (index !== -1) {
      projects[index] = { ...projects[index], ...updatedFields };
      this.saveProjects(projects);
      return projects[index];
    }
    return null;
  },

  deleteProject(id) {
    let projects = this.getProjects();
    projects = projects.filter((p) => p.id !== id && p.slug !== id);
    this.saveProjects(projects);
    return true;
  },

  // 2. INQUIRIES (Gelen Teklifler) API
  getInquiries() {
    this.init();
    try {
      return JSON.parse(localStorage.getItem(DB_KEYS.INQUIRIES)) || INITIAL_INQUIRIES;
    } catch (e) {
      return INITIAL_INQUIRIES;
    }
  },

  saveInquiries(inquiries) {
    localStorage.setItem(DB_KEYS.INQUIRIES, JSON.stringify(inquiries));
  },

  addInquiry(data) {
    const inquiries = this.getInquiries();
    const now = new Date();
    const formattedDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    const newInquiry = {
      id: 'inq-' + Date.now(),
      date: formattedDate,
      name: data.name || 'İsimsiz',
      company: data.company || '-',
      email: data.email || '-',
      phone: data.phone || '-',
      service: data.service || 'Standart E-Ticaret',
      budget: data.budget || '50.000 ₺ - 100.000 ₺',
      details: data.details || data.message || '-',
      status: 'Yeni'
    };

    inquiries.unshift(newInquiry);
    this.saveInquiries(inquiries);
    return newInquiry;
  },

  updateInquiryStatus(id, newStatus) {
    const inquiries = this.getInquiries();
    const item = inquiries.find((i) => i.id === id);
    if (item) {
      item.status = newStatus;
      this.saveInquiries(inquiries);
      return item;
    }
    return null;
  },

  deleteInquiry(id) {
    let inquiries = this.getInquiries();
    inquiries = inquiries.filter((i) => i.id !== id);
    this.saveInquiries(inquiries);
    return true;
  },

  // 3. BACKUP & RESET API
  resetToDefault() {
    this.saveProjects(INITIAL_PROJECTS);
    this.saveInquiries(INITIAL_INQUIRIES);
    return true;
  },

  exportDatabaseJSON() {
    return JSON.stringify({
      version: '2.0',
      exportedAt: new Date().toISOString(),
      projects: this.getProjects(),
      inquiries: this.getInquiries()
    }, null, 2);
  },

  importDatabaseJSON(jsonStr) {
    try {
      const data = JSON.parse(jsonStr);
      if (data.projects && Array.isArray(data.projects)) {
        this.saveProjects(data.projects);
      }
      if (data.inquiries && Array.isArray(data.inquiries)) {
        this.saveInquiries(data.inquiries);
      }
      return true;
    } catch (e) {
      console.error('Import error:', e);
      return false;
    }
  }
};

// Auto initialize on load
DB.init();

// Export globally for browser window
window.DB = DB;
