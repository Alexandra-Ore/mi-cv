// ============================================
// ALEXANDRA ORE — script.js
// ============================================

// === CURSOR ===
const cursor = document.querySelector('.cursor');
const follower = document.querySelector('.cursor-follower');
document.addEventListener('mousemove', e => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top = e.clientY + 'px';
  setTimeout(() => {
    follower.style.left = e.clientX + 'px';
    follower.style.top = e.clientY + 'px';
  }, 80);
});
document.querySelectorAll('a,button,.glass-card,.cert-card,.tech-badge').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform = 'translate(-50%,-50%) scale(1.8)';
    follower.style.transform = 'translate(-50%,-50%) scale(1.4)';
    follower.style.borderColor = 'rgba(236,72,153,0.6)';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.transform = 'translate(-50%,-50%) scale(1)';
    follower.style.transform = 'translate(-50%,-50%) scale(1)';
    follower.style.borderColor = 'rgba(139,92,246,0.5)';
  });
});

// === CANVAS PARTÍCULAS ===
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
let particles = [];
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  initParticles();
});
function initParticles() {
  particles = [];
  const count = Math.floor((canvas.width * canvas.height) / 18000);
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.3,
      dx: (Math.random() - 0.5) * 0.3,
      dy: (Math.random() - 0.5) * 0.3,
      color: ['rgba(139,92,246,','rgba(236,72,153,','rgba(59,130,246,'][Math.floor(Math.random()*3)],
      alpha: Math.random() * 0.5 + 0.1
    });
  }
}
function drawParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = p.color + p.alpha + ')';
    ctx.fill();
    p.x += p.dx; p.y += p.dy;
    if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
  });
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dist = Math.hypot(particles[i].x - particles[j].x, particles[i].y - particles[j].y);
      if (dist < 100) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `rgba(139,92,246,${0.08 * (1 - dist/100)})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    }
  }
  requestAnimationFrame(drawParticles);
}
initParticles();
drawParticles();

// === NAVBAR ===
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
  updateActiveNav();
});
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');
hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});
function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const scrollY = window.scrollY + 100;
  sections.forEach(section => {
    const id = section.getAttribute('id');
    const link = document.querySelector(`.nav-link[href="#${id}"]`);
    if (link) link.classList.toggle('active', scrollY >= section.offsetTop && scrollY < section.offsetTop + section.offsetHeight);
  });
}

// === TYPEWRITER ===
const roles = ['Estudiante de Ing. Sistemas','Cybersecurity Enthusiast','Ethical Hacker in Training','Docker & DevOps Learner','AI Tools Explorer','Problem Solver 💜'];
let roleIndex = 0, charIndex = 0, deleting = false;
const tw = document.getElementById('typewriter');
function typeWriter() {
  const current = roles[roleIndex];
  if (!deleting) {
    tw.textContent = current.substring(0, charIndex + 1);
    charIndex++;
    if (charIndex === current.length) { deleting = true; setTimeout(typeWriter, 1800); return; }
  } else {
    tw.textContent = current.substring(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) { deleting = false; roleIndex = (roleIndex + 1) % roles.length; }
  }
  setTimeout(typeWriter, deleting ? 60 : 90);
}
typeWriter();

// === CONTADORES ===
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  let current = 0;
  const step = target / 60;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) { el.textContent = target; clearInterval(timer); return; }
    el.textContent = Math.floor(current);
  }, 25);
}

// === SKILL BARS ===
function animateSkillBars(container) {
  container.querySelectorAll('.skill-progress').forEach(bar => {
    bar.style.width = bar.dataset.width + '%';
  });
}

// === XP BAR ===
function animateXP() {
  const fill = document.querySelector('.xp-fill');
  if (fill) fill.style.width = fill.dataset.width + '%';
}

// === INTERSECTION OBSERVER ===
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    el.style.opacity = '1';
    el.style.transform = 'translateY(0)';
    el.querySelectorAll('.stat-number').forEach(animateCounter);
    if (el.querySelector('.skill-progress')) animateSkillBars(el);
    el.querySelectorAll('.timeline-item').forEach((item, i) => setTimeout(() => item.classList.add('visible'), i * 200));
    animateXP();
    observer.unobserve(el);
  });
}, { threshold: 0.12 });
document.querySelectorAll('.section,.glass-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.7s ease,transform 0.7s ease';
  observer.observe(el);
});

// === TABS ===
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
    const tab = document.getElementById('tab-' + btn.dataset.tab);
    tab.classList.add('active');
    animateSkillBars(tab);
    showToast('📂 Sección: ' + btn.textContent);
  });
});

// === FILTROS CERTIFICADOS ===
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    document.querySelectorAll('.cert-card').forEach(card => {
      const show = filter === 'all' || card.dataset.category === filter;
      card.style.display = show ? 'block' : 'none';
      if (show) { card.style.animation = 'fadeUp 0.4s ease both'; }
    });
    showToast('🔍 Filtro: ' + btn.textContent);
  });
});

// === TOOLTIPS TECH ===
const tooltipEl = document.getElementById('tooltip-popup');
document.querySelectorAll('[data-tooltip]').forEach(el => {
  el.addEventListener('mouseenter', e => {
    tooltipEl.textContent = el.dataset.tooltip;
    tooltipEl.classList.add('show');
  });
  el.addEventListener('mousemove', e => {
    tooltipEl.style.left = (e.clientX + 15) + 'px';
    tooltipEl.style.top = (e.clientY - 35) + 'px';
  });
  el.addEventListener('mouseleave', () => tooltipEl.classList.remove('show'));
});

// === MODALES ===
function openModal(id) {
  document.getElementById(id).classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeModal(id) {
  document.getElementById(id).classList.remove('active');
  document.body.style.overflow = '';
}
document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(overlay.id); });
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.active').forEach(m => closeModal(m.id));
    closeLightbox();
  }
});

// === LIGHTBOX ===
const lightboxImgs = [
  { src: 'assets/cyberseguridad.jpg', caption: 'Ciberseguridad' },
  { src: 'assets/semilleros.jpg', caption: 'Proyecto Semilleros' },
  { src: 'assets/free_fire.jpg', caption: 'Free Fire' }
];
let currentLightboxIndex = 0;
let currentZoom = 1;
function openLightbox(src, caption, index) {
  currentLightboxIndex = index !== undefined ? index : 0;
  currentZoom = 1;
  const lb = document.getElementById('lightbox');
  const img = document.getElementById('lightbox-img');
  const cap = document.getElementById('lightbox-caption');
  img.src = src;
  img.style.transform = 'scale(1)';
  cap.textContent = caption;
  lb.classList.add('active');
  document.body.style.overflow = 'hidden';
  showToast('🖼️ ' + caption);
}
function closeLightbox() {
  document.getElementById('lightbox').classList.remove('active');
  document.body.style.overflow = '';
  currentZoom = 1;
}
function lightboxPrev() {
  currentLightboxIndex = (currentLightboxIndex - 1 + lightboxImgs.length) % lightboxImgs.length;
  const img = lightboxImgs[currentLightboxIndex];
  document.getElementById('lightbox-img').src = img.src;
  document.getElementById('lightbox-caption').textContent = img.caption;
  document.getElementById('lightbox-img').style.transform = 'scale(1)';
  currentZoom = 1;
}
function lightboxNext() {
  currentLightboxIndex = (currentLightboxIndex + 1) % lightboxImgs.length;
  const img = lightboxImgs[currentLightboxIndex];
  document.getElementById('lightbox-img').src = img.src;
  document.getElementById('lightbox-caption').textContent = img.caption;
  document.getElementById('lightbox-img').style.transform = 'scale(1)';
  currentZoom = 1;
}
function zoomIn() { currentZoom = Math.min(currentZoom + 0.3, 3); document.getElementById('lightbox-img').style.transform = `scale(${currentZoom})`; }
function zoomOut() { currentZoom = Math.max(currentZoom - 0.3, 0.5); document.getElementById('lightbox-img').style.transform = `scale(${currentZoom})`; }
function resetZoom() { currentZoom = 1; document.getElementById('lightbox-img').style.transform = 'scale(1)'; }

// Swipe en móvil
let touchStartX = 0;
document.getElementById('lightbox').addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; });
document.getElementById('lightbox').addEventListener('touchend', e => {
  const diff = touchStartX - e.changedTouches[0].clientX;
  if (Math.abs(diff) > 50) { diff > 0 ? lightboxNext() : lightboxPrev(); }
});

// === MODAL IMG SIMPLE ===
function openImgModal(src, title) {
  document.getElementById('modal-img-src').src = src;
  document.getElementById('modal-img-title').textContent = title;
  openModal('modal-img');
  showToast('🖼️ ' + title);
}

// === TOAST ===
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// === FORMULARIO ===
function enviarMensaje() {
  const nombre = document.getElementById('nombre-input').value.trim();
  const email = document.getElementById('email-input').value.trim();
  const mensaje = document.getElementById('mensaje-input').value.trim();
  const status = document.getElementById('form-status');
  if (!nombre || !email || !mensaje) {
    status.style.color = '#f472b6';
    status.textContent = '⚠️ Por favor completa todos los campos.';
    return;
  }
  const mailtoLink = `mailto:alexandraore0408@gmail.com?subject=Mensaje de ${encodeURIComponent(nombre)}&body=${encodeURIComponent(mensaje)}%0A%0ARemitente: ${encodeURIComponent(nombre)}%0AEmail: ${encodeURIComponent(email)}`;
  window.open(mailtoLink, '_blank');
  status.style.color = '#4ade80';
  status.textContent = '✅ ¡Abriendo tu cliente de correo!';
  document.getElementById('nombre-input').value = '';
  document.getElementById('email-input').value = '';
  document.getElementById('mensaje-input').value = '';
  showToast('💜 ¡Mensaje listo para enviar!');
  setTimeout(() => status.textContent = '', 4000);
}

// === VISTA PREVIA Y DESCARGA CV ===
function descargarCV() {
  openModal('modal-cv-preview');
  showToast('📄 Cargando vista previa del CV...');
}
function confirmarDescarga() {
  const cvContent = generarCVHTML();
  const blob = new Blob([cvContent], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'CV_Alexandra_Ore_Rous.html';
  a.click();
  URL.revokeObjectURL(url);
  showToast('✅ ¡CV descargado exitosamente!');
  closeModal('modal-cv-preview');
}
function generarCVHTML() {
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8"/>
<title>CV — Yances Ore Rous Alexandra</title>
<style>
  *{margin:0;padding:0;box-sizing:border-box}
  body{font-family:'Times New Roman',serif;color:#1a1a1a;background:#fff;font-size:11pt;line-height:1.4}
  .page{max-width:210mm;margin:0 auto;padding:20mm 18mm}
  .header{text-align:center;border-bottom:3px solid #1a1a6e;padding-bottom:12px;margin-bottom:18px}
  .header h1{font-size:22pt;color:#1a1a6e;font-weight:bold;text-transform:uppercase;letter-spacing:2px}
  .header .subtitle{font-size:12pt;color:#555;margin-top:4px;font-style:italic}
  .contact-bar{display:flex;justify-content:center;flex-wrap:wrap;gap:16px;margin-top:8px;font-size:9.5pt;color:#333}
  .contact-bar span{display:flex;align-items:center;gap:4px}
  .section{margin-bottom:16px}
  .section-title{font-size:11.5pt;font-weight:bold;color:#1a1a6e;text-transform:uppercase;letter-spacing:1px;border-bottom:1.5px solid #1a1a6e;padding-bottom:3px;margin-bottom:10px}
  .edu-item,.exp-item{margin-bottom:10px}
  .edu-item h3,.exp-item h3{font-size:11pt;font-weight:bold;color:#1a1a1a}
  .edu-item .inst,.exp-item .company{font-size:10.5pt;color:#1a1a6e;font-style:italic}
  .edu-item .period,.exp-item .period{font-size:9.5pt;color:#666;float:right}
  .edu-item p,.exp-item p{font-size:10pt;color:#444;margin-top:4px}
  .skills-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:6px}
  .skill-item{display:flex;align-items:center;gap:8px;font-size:10pt}
  .skill-bar-cv{flex:1;height:6px;background:#e0e0e0;border-radius:3px}
  .skill-fill{height:100%;background:#1a1a6e;border-radius:3px}
  .tags{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}
  .tag{padding:2px 10px;border:1px solid #1a1a6e;border-radius:4px;font-size:9pt;color:#1a1a6e}
  .clearfix::after{content:'';display:table;clear:both}
  .profile-text{font-size:10.5pt;color:#333;line-height:1.6;text-align:justify}
  @media print{body{print-color-adjust:exact;-webkit-print-color-adjust:exact}}
</style>
</head>
<body>
<div class="page">
  <div class="header">
    <h1>Yances Ore Rous Alexandra</h1>
    <div class="subtitle">Estudiante de Ingeniería de Sistemas — 7mo Ciclo</div>
    <div class="contact-bar">
      <span>✉ alexandraore0408@gmail.com</span>
      <span>📞 +51 926 226 198</span>
      <span>📍 Huánuco, Perú</span>
      <span>💼 github.com/Alexandra-Ore</span>
    </div>
  </div>
  <div class="section">
    <div class="section-title">Perfil Profesional</div>
    <p class="profile-text">Estudiante de Ingeniería de Sistemas en la Universidad Nacional Hermilio Valdizán (UNHEVAL), cursando el 7mo ciclo. Persona perseverante, proactiva y con gran disposición para el aprendizaje continuo. Apasionada por el área de ciberseguridad y hacking ético. Manejo de lenguajes de programación, herramientas de inteligencia artificial y entornos Linux especializados en seguridad informática.</p>
  </div>
  <div class="section">
    <div class="section-title">Educación</div>
    <div class="edu-item clearfix">
      <span class="period">2022 — Actualidad</span>
      <h3>Ingeniería de Sistemas</h3>
      <div class="inst">Universidad Nacional Hermilio Valdizán — UNHEVAL · Huánuco, Perú</div>
      <p>7mo ciclo en curso. Formación en programación, redes, bases de datos y seguridad informática.</p>
    </div>
    <div class="edu-item clearfix">
      <span class="period">2019 — 2021</span>
      <h3>Educación Secundaria</h3>
      <div class="inst">Colegio de Alto Rendimiento — COAR Pasco · Pasco, Perú</div>
      <p>Institución de alto rendimiento académico a nivel nacional. Énfasis en ciencias y tecnología.</p>
    </div>
    <div class="edu-item clearfix">
      <span class="period">2009 — 2014</span>
      <h3>Educación Primaria</h3>
      <div class="inst">I.E. Nuestra Señora del Carmen · Huánuco, Perú</div>
    </div>
  </div>
  <div class="section">
    <div class="section-title">Habilidades Técnicas</div>
    <div class="skills-grid">
      <div class="skill-item"><span style="width:120px">Python</span><div class="skill-bar-cv"><div class="skill-fill" style="width:72%"></div></div><span>72%</span></div>
      <div class="skill-item"><span style="width:120px">Docker</span><div class="skill-bar-cv"><div class="skill-fill" style="width:65%"></div></div><span>65%</span></div>
      <div class="skill-item"><span style="width:120px">HTML / CSS</span><div class="skill-bar-cv"><div class="skill-fill" style="width:78%"></div></div><span>78%</span></div>
      <div class="skill-item"><span style="width:120px">SQL</span><div class="skill-bar-cv"><div class="skill-fill" style="width:70%"></div></div><span>70%</span></div>
      <div class="skill-item"><span style="width:120px">Linux / Kali</span><div class="skill-bar-cv"><div class="skill-fill" style="width:75%"></div></div><span>75%</span></div>
      <div class="skill-item"><span style="width:120px">Hacking Ético</span><div class="skill-bar-cv"><div class="skill-fill" style="width:55%"></div></div><span>55%</span></div>
    </div>
  </div>
  <div class="section">
    <div class="section-title">Habilidades Blandas</div>
    <div class="tags">
      <span class="tag">Pensamiento Crítico</span><span class="tag">Trabajo en Equipo</span>
      <span class="tag">Perseverancia</span><span class="tag">Aprendizaje Rápido</span>
      <span class="tag">Comunicación Efectiva</span><span class="tag">Gestión del Tiempo</span>
    </div>
  </div>
  <div class="section">
    <div class="section-title">Proyectos</div>
    <div class="edu-item clearfix">
      <span class="period">2024</span>
      <h3>Proyecto Semilleros</h3>
      <div class="inst">UNHEVAL — Proyecto Académico</div>
      <p>Proyecto orientado a la innovación tecnológica y el emprendimiento estudiantil universitario.</p>
    </div>
    <div class="edu-item clearfix">
      <span class="period">2025</span>
      <h3>CV Interactivo en Docker</h3>
      <div class="inst">Proyecto Personal — DevOps</div>
      <p>Despliegue de portafolio web en contenedor Docker con Nginx. Tecnologías: Docker, HTML, CSS, JavaScript.</p>
    </div>
  </div>
  <div class="section">
    <div class="section-title">Tecnologías</div>
    <div class="tags">
      <span class="tag">Python</span><span class="tag">Docker</span><span class="tag">Kali Linux</span>
      <span class="tag">HTML5</span><span class="tag">CSS3</span><span class="tag">JavaScript</span>
      <span class="tag">SQL</span><span class="tag">Git/GitHub</span><span class="tag">Wireshark</span><span class="tag">IA Tools</span>
    </div>
  </div>
  <div class="section">
    <div class="section-title">Idiomas</div>
    <div class="skills-grid">
      <div class="skill-item"><span style="width:120px">Español</span><div class="skill-bar-cv"><div class="skill-fill" style="width:100%"></div></div><span>Nativo</span></div>
      <div class="skill-item"><span style="width:120px">Inglés</span><div class="skill-bar-cv"><div class="skill-fill" style="width:35%"></div></div><span>Básico</span></div>
    </div>
  </div>
</div>
</body>
</html>`;
}

// === SMOOTH SCROLL ===
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(a.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});

// === HERO AL INICIO ===
window.addEventListener('load', () => {
  const hero = document.querySelector('.hero');
  hero.style.opacity = '1';
  hero.style.transform = 'translateY(0)';
  document.querySelectorAll('.stat-number').forEach(animateCounter);
});
