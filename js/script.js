/**
 * ==========================================================================
 * AkınTech - Agency Interactive Scripts
 * Multi-page Navigation, Dynamic Pricing Calculator, Neural Mesh,
 * Project Filters, Confetti Submissions & Web Audio Synthesizer
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  initNeuralCanvas();
  initThemeSwitcher();
  initSoundEffects();
  initActiveNavLink();
  init3DTilt();
  initCounters();
  initProjectFilters();
  initDynamicPricingCalculator();
  initFaqAccordion();
  initContactForms();
  initMobileMenu();
  initModals();
  initLucide();
});

function initLucide() {
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
}

/* ==========================================================================
   1. Active Nav Link Detection
   ========================================================================== */
function initActiveNavLink() {
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach((link) => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

/* ==========================================================================
   2. Interactive Neural Network / Constellation Canvas
   ========================================================================== */
function initNeuralCanvas() {
  const canvas = document.getElementById('neural-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const particles = [];
  const particleCount = Math.min(Math.floor(window.innerWidth / 18), 70);
  const maxDistance = 140;

  const mouse = {
    x: null,
    y: null,
    radius: 160
  };

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.8;
      this.vy = (Math.random() - 0.5) * 0.8;
      this.radius = Math.random() * 2 + 1;
      this.baseAlpha = Math.random() * 0.5 + 0.3;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;

      if (mouse.x !== null && mouse.y !== null) {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          this.x -= (dx / dist) * force * 1.5;
          this.y -= (dy / dist) * force * 1.5;
        }
      }
    }

    draw() {
      const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent-primary').trim() || '#00f2fe';
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = accent;
      ctx.shadowBlur = 8;
      ctx.shadowColor = accent;
      ctx.globalAlpha = this.baseAlpha;
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.globalAlpha = 1;
    }
  }

  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent-primary').trim() || '#00f2fe';

    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();

      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < maxDistance) {
          const alpha = 1 - dist / maxDistance;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = accent;
          ctx.globalAlpha = alpha * 0.25;
          ctx.lineWidth = 1;
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
      }

      if (mouse.x !== null && mouse.y !== null) {
        const dx = particles[i].x - mouse.x;
        const dy = particles[i].y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius) {
          const alpha = 1 - dist / mouse.radius;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = accent;
          ctx.globalAlpha = alpha * 0.35;
          ctx.lineWidth = 1.2;
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
      }
    }

    requestAnimationFrame(animate);
  }

  animate();
}

/* ==========================================================================
   3. Web Audio API Sound Effects
   ========================================================================== */
let audioCtx = null;
let soundEnabled = false;

function initSoundEffects() {
  const soundToggleBtn = document.getElementById('sound-toggle-btn');
  if (!soundToggleBtn) return;

  soundToggleBtn.addEventListener('click', () => {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    soundEnabled = !soundEnabled;

    if (soundEnabled) {
      soundToggleBtn.classList.add('sound-active');
      soundToggleBtn.setAttribute('title', 'Ses: Açık');
      showToast('🔊 Efekt Sesleri Aktif', 'success');
      playTone(587.33, 'sine', 0.1, 0.15);
      setTimeout(() => playTone(880, 'sine', 0.15, 0.15), 100);
    } else {
      soundToggleBtn.classList.remove('sound-active');
      soundToggleBtn.setAttribute('title', 'Ses: Kapalı');
      showToast('🔇 Sesler Kapatıldı', 'info');
    }
  });

  document.querySelectorAll('button, a.btn-primary, a.btn-secondary, .filter-btn').forEach((btn) => {
    btn.addEventListener('mouseenter', () => {
      if (soundEnabled) playTone(440, 'triangle', 0.03, 0.04);
    });
    btn.addEventListener('click', () => {
      if (soundEnabled) playTone(660, 'sine', 0.08, 0.08);
    });
  });
}

function playTone(freq, type = 'sine', duration = 0.1, volume = 0.1) {
  if (!soundEnabled || !audioCtx) return;
  try {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

    gain.gain.setValueAtTime(volume, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch (e) {
    console.warn('Audio tone error:', e);
  }
}

/* ==========================================================================
   4. Theme Accent Switcher
   ========================================================================== */
function initThemeSwitcher() {
  const savedTheme = localStorage.getItem('akintech-accent') || 'cyan';
  setAccent(savedTheme);

  document.querySelectorAll('.theme-picker-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const accent = btn.getAttribute('data-accent');
      setAccent(accent);
      localStorage.setItem('akintech-accent', accent);
      if (soundEnabled) playTone(523.25, 'sine', 0.08, 0.1);
      showToast(`✨ Tema Vurgusu: ${accent.toUpperCase()} Uygulandı`, 'info');
    });
  });
}

function setAccent(accent) {
  if (accent === 'cyan') {
    document.documentElement.removeAttribute('data-theme-accent');
  } else {
    document.documentElement.setAttribute('data-theme-accent', accent);
  }

  document.querySelectorAll('.theme-picker-btn').forEach((b) => {
    if (b.getAttribute('data-accent') === accent) {
      b.classList.add('ring-2', 'ring-white');
    } else {
      b.classList.remove('ring-2', 'ring-white');
    }
  });
}

/* ==========================================================================
   5. Dynamic Pricing & Project Budget Calculator
   ========================================================================== */
function initDynamicPricingCalculator() {
  const serviceTypeSelect = document.getElementById('calc-service-type');
  const urgencySlider = document.getElementById('calc-urgency');
  const urgencyVal = document.getElementById('calc-urgency-val');
  const featureCheckboxes = document.querySelectorAll('.calc-feature');

  const resultPrice = document.getElementById('calc-result-price');
  const resultDuration = document.getElementById('calc-result-duration');
  const resultStack = document.getElementById('calc-result-stack');
  const resultSla = document.getElementById('calc-result-sla');

  if (!serviceTypeSelect || !resultPrice) return;

  function calculate() {
    const service = serviceTypeSelect.value;
    const urgency = parseInt(urgencySlider ? urgencySlider.value : 4, 10);
    if (urgencyVal) urgencyVal.textContent = `${urgency} Hafta`;

    let baseMin = 25000;
    let baseMax = 45000;
    let recommendedStack = 'Next.js + Tailwind + Iyzico';
    let baseWeeks = 3;

    if (service === 'ecommerce-pro') {
      baseMin = 55000;
      baseMax = 95000;
      recommendedStack = 'Headless E-Ticaret + Shopify / Next.js + ERP Entegrasyonu';
      baseWeeks = 5;
    } else if (service === 'ecommerce-enterprise') {
      baseMin = 120000;
      baseMax = 220000;
      recommendedStack = 'Microservice E-Commerce + Multi-Store + Özel Mobil App';
      baseWeeks = 8;
    } else if (service === 'mobile-app') {
      baseMin = 60000;
      baseMax = 110000;
      recommendedStack = 'Flutter / React Native (iOS & Android) + REST API';
      baseWeeks = 6;
    } else if (service === 'corporate-web') {
      baseMin = 18000;
      baseMax = 32000;
      recommendedStack = 'Ultra Hızlı Kurumsal Web + CMS Yönetim Paneli';
      baseWeeks = 2;
    } else if (service === 'saas-portal') {
      baseMin = 85000;
      baseMax = 160000;
      recommendedStack = 'Full-Stack Web App + PostgreSQL + Abonelik Altyapısı';
      baseWeeks = 7;
    }

    let extraCost = 0;
    let extraWeeks = 0;

    featureCheckboxes.forEach((cb) => {
      if (cb.checked) {
        const cost = parseInt(cb.getAttribute('data-cost') || '10000', 10);
        extraCost += cost;
        extraWeeks += 0.5;
      }
    });

    // Speed urgency multiplier
    let urgencyFactor = 1;
    if (urgency <= 3) urgencyFactor = 1.2; // Fast delivery premium

    const finalMin = Math.round((baseMin + extraCost) * urgencyFactor);
    const finalMax = Math.round((baseMax + extraCost * 1.3) * urgencyFactor);

    const formattedMin = new Intl.NumberFormat('tr-TR').format(finalMin);
    const formattedMax = new Intl.NumberFormat('tr-TR').format(finalMax);

    resultPrice.textContent = `${formattedMin} ₺ - ${formattedMax} ₺`;
    if (resultDuration) resultDuration.textContent = `~ ${Math.max(urgency, Math.ceil(baseWeeks + extraWeeks))} Hafta`;
    if (resultStack) resultStack.textContent = recommendedStack;
    if (resultSla) resultSla.textContent = '1 Yıl Ücretsiz Bakım & SLA Destek';
  }

  serviceTypeSelect.addEventListener('change', calculate);
  if (urgencySlider) urgencySlider.addEventListener('input', calculate);
  featureCheckboxes.forEach((cb) => cb.addEventListener('change', calculate));
  calculate();
}

/* ==========================================================================
   6. 3D Card Hover & Tilt Physics
   ========================================================================== */
function init3DTilt() {
  const cards = document.querySelectorAll('.tilt-card');
  if (!cards.length) return;

  cards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -10;
      const rotateY = ((x - centerX) / centerX) * 10;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    });
  });
}

/* ==========================================================================
   7. Metric Number Counters
   ========================================================================== */
function initCounters() {
  const counters = document.querySelectorAll('.counter-val');
  if (!counters.length) return;

  let hasAnimated = false;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !hasAnimated) {
          hasAnimated = true;
          counters.forEach((counter) => {
            const target = parseFloat(counter.getAttribute('data-target'));
            const suffix = counter.getAttribute('data-suffix') || '';
            const decimals = parseInt(counter.getAttribute('data-decimals') || '0', 10);
            const duration = 2000;
            const startTime = performance.now();

            function updateCounter(currentTime) {
              const elapsed = currentTime - startTime;
              const progress = Math.min(elapsed / duration, 1);
              const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
              const currentVal = easeProgress * target;

              counter.textContent = currentVal.toFixed(decimals) + suffix;

              if (progress < 1) {
                requestAnimationFrame(updateCounter);
              } else {
                counter.textContent = target.toFixed(decimals) + suffix;
              }
            }

            requestAnimationFrame(updateCounter);
          });
        }
      });
    },
    { threshold: 0.2 }
  );

  const statsSection = document.getElementById('stats-section');
  if (statsSection) observer.observe(statsSection);
}

/* ==========================================================================
   8. Project Filter Tabs
   ========================================================================== */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  if (!filterBtns.length) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active', 'bg-cyan-500/20', 'text-cyan-300', 'border-cyan-500/40'));
      btn.classList.add('active', 'bg-cyan-500/20', 'text-cyan-300', 'border-cyan-500/40');

      const filter = btn.getAttribute('data-filter');

      projectCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = 'block';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 40);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 250);
        }
      });
    });
  });
}

/* ==========================================================================
   9. Sıkça Sorulan Sorular (FAQ) Accordion
   ========================================================================== */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    const answer = item.querySelector('.faq-answer');
    const icon = item.querySelector('.faq-icon');

    if (!trigger || !answer) return;

    trigger.addEventListener('click', () => {
      const isOpen = !answer.classList.contains('hidden');

      faqItems.forEach((other) => {
        const otherAnswer = other.querySelector('.faq-answer');
        const otherIcon = other.querySelector('.faq-icon');
        if (otherAnswer && other !== item) {
          otherAnswer.classList.add('hidden');
          if (otherIcon) otherIcon.style.transform = 'rotate(0deg)';
        }
      });

      if (isOpen) {
        answer.classList.add('hidden');
        if (icon) icon.style.transform = 'rotate(0deg)';
      } else {
        answer.classList.remove('hidden');
        if (icon) icon.style.transform = 'rotate(180deg)';
        if (soundEnabled) playTone(550, 'sine', 0.05, 0.06);
      }
    });
  });
}

/* ==========================================================================
   10. Contact Forms with Automatic DB Saving, Confetti & Toast
   ========================================================================== */
function initContactForms() {
  const forms = document.querySelectorAll('form.contact-form-ajax, form#contact-form');
  if (!forms.length) return;

  forms.forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameInput = form.querySelector('[name="name"]') || form.querySelector('#contact-name');
      const companyInput = form.querySelector('[name="company"]');
      const emailInput = form.querySelector('[name="email"]') || form.querySelector('#contact-email');
      const phoneInput = form.querySelector('[name="phone"]');
      const serviceInput = form.querySelector('[name="service"]') || form.querySelector('#contact-service');
      const budgetInput = form.querySelector('[name="budget"]');
      const detailsInput = form.querySelector('[name="details"]') || form.querySelector('#contact-message');

      const name = nameInput ? nameInput.value.trim() : 'Değerli Müşterimiz';
      const company = companyInput ? companyInput.value.trim() : '-';
      const email = emailInput ? emailInput.value.trim() : '-';
      const phone = phoneInput ? phoneInput.value.trim() : '-';
      const service = serviceInput ? serviceInput.value : 'Standart E-Ticaret';
      const budget = budgetInput ? budgetInput.value : '50.000 ₺ - 100.000 ₺';
      const details = detailsInput ? detailsInput.value.trim() : '-';

      // Automatically Save to DB
      if (window.DB && typeof window.DB.addInquiry === 'function') {
        window.DB.addInquiry({
          name,
          company,
          email,
          phone,
          service,
          budget,
          details
        });
      }

      if (window.confetti) {
        window.confetti({
          particleCount: 130,
          spread: 85,
          origin: { y: 0.6 },
          colors: ['#00f2fe', '#4facfe', '#10b981', '#fbbf24', '#ffffff']
        });
      }

      if (soundEnabled) {
        playTone(523.25, 'triangle', 0.15, 0.2);
        setTimeout(() => playTone(659.25, 'triangle', 0.15, 0.2), 120);
        setTimeout(() => playTone(783.99, 'triangle', 0.25, 0.2), 240);
      }

      showToast(`🚀 Teşekkürler ${name}! Teklif talebiniz veritabanına kaydedildi, 15 dk içinde dönüş yapacağız.`, 'success');
      form.reset();
    });
  });
}

/* ==========================================================================
   11. Toast Notification System
   ========================================================================== */
function showToast(message, type = 'info') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast-message';

  let iconHtml = '✨';
  if (type === 'success') iconHtml = '✅';
  if (type === 'warning') iconHtml = '⚠️';
  if (type === 'error') iconHtml = '❌';

  toast.innerHTML = `
    <span class="text-xl">${iconHtml}</span>
    <span class="text-sm font-medium leading-snug">${message}</span>
  `;

  container.appendChild(toast);
  setTimeout(() => toast.classList.add('show'), 10);

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, 4500);
}

/* ==========================================================================
   12. Mobile Menu Navigation
   ========================================================================== */
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  if (!toggleBtn || !mobileMenu) return;

  toggleBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });

  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
    });
  });
}

/* ==========================================================================
   13. Interactive Project Preview Modal
   ========================================================================== */
function initModals() {
  const modal = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalTag = document.getElementById('modal-tag');
  const modalImage = document.getElementById('modal-image');
  const modalMetric = document.getElementById('modal-metric');

  if (!modal) return;

  document.querySelectorAll('.open-project-modal').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const card = trigger.closest('.project-card');
      if (!card) return;

      const title = card.getAttribute('data-title') || 'Proje Detayı';
      const desc = card.getAttribute('data-desc') || 'Yüksek performanslı e-ticaret & web çözümü.';
      const tag = card.getAttribute('data-tag') || 'E-Ticaret';
      const img = card.getAttribute('data-img') || '';
      const metric = card.getAttribute('data-metric') || '+%240 Ciro Artışı';

      if (modalTitle) modalTitle.textContent = title;
      if (modalDesc) modalDesc.textContent = desc;
      if (modalTag) modalTag.textContent = tag;
      if (modalImage && img) modalImage.src = img;
      if (modalMetric) modalMetric.textContent = metric;

      modal.classList.remove('hidden');
      modal.classList.add('flex');
    });
  });

  if (modalClose) {
    modalClose.addEventListener('click', () => {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    });
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }
  });
}
