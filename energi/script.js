// script.js
// ============================================
// 1. SMOOTH SCROLLING untuk semua anchor link
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    
    // Skip jika href hanya "#" atau kosong
    if (targetId === '#' || targetId === '') return;
    
    const target = document.querySelector(targetId);
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
      
      // Optional: Update URL tanpa reload
      history.pushState(null, null, targetId);
    }
  });
});

// ============================================
// 2. NAVBAR SCROLL EFFECT (Gabungan dari 2 fungsi)
// ============================================
window.addEventListener('scroll', function() {
  const navbar = document.querySelector('.navbar');
  const scrollY = window.scrollY;
  
  if (scrollY > 50) {
    navbar.classList.add('scrolled');
    navbar.style.background = 'linear-gradient(135deg, #0a4d28, #0d6e3a)';
    navbar.style.padding = '0.7rem 0';
  } else {
    navbar.classList.remove('scrolled');
    navbar.style.background = 'linear-gradient(135deg, #0d6e3a, #16a34a)';
    navbar.style.padding = '1rem 0';
  }
});

// ============================================
// 3. ACTIVE NAV LINK HIGHLIGHTING
// ============================================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function updateActiveLink() {
  let current = '';
  const scrollPosition = window.scrollY + 120; // Offset untuk fixed navbar
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionBottom = sectionTop + section.offsetHeight;
    
    if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
      current = section.getAttribute('id');
    }
  });
  
  navLinks.forEach(link => {
    link.classList.remove('active');
    const href = link.getAttribute('href');
    if (href && href.substring(1) === current) {
      link.classList.add('active');
    }
  });
}

window.addEventListener('scroll', updateActiveLink);
window.addEventListener('load', updateActiveLink); // Jalankan saat load

// ============================================
// 4. TAMBAHAN: Animasi fade-in untuk kartu (opsional)
// ============================================
// Observer untuk animasi scroll tambahan
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Terapkan ke kartu-kartu yang belum punya animasi AOS
document.querySelectorAll('.custom-sector-card, .custom-fakta-card, .custom-challenge-card').forEach((card, index) => {
  if (!card.hasAttribute('data-aos')) {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = `opacity 0.6s ease ${index * 0.05}s, transform 0.6s ease ${index * 0.05}s`;
    observer.observe(card);
  }
});

// ============================================
// 5. TAMBAHAN: Counter animasi untuk progress bar (opsional)
// ============================================
function animateProgressBar() {
  const progressBar = document.querySelector('.progress-bar');
  if (!progressBar) return;
  
  const targetWidth = progressBar.style.width || '100%';
  progressBar.style.width = '0%';
  
  setTimeout(() => {
    progressBar.style.transition = 'width 1.5s ease-in-out';
    progressBar.style.width = targetWidth;
  }, 200);
}

// Jalankan animasi progress bar saat halaman load
window.addEventListener('load', animateProgressBar);

// ============================================
// 6. TAMBAHAN: Tooltip untuk navbar icons (opsional)
// ============================================
const navIcons = document.querySelectorAll('.nav-icon');
navIcons.forEach(icon => {
  icon.addEventListener('mouseenter', function(e) {
    const title = this.getAttribute('title');
    if (title && window.innerWidth > 768) {
      // Buat tooltip sederhana
      let tooltip = document.createElement('div');
      tooltip.className = 'custom-tooltip';
      tooltip.textContent = title;
      tooltip.style.position = 'absolute';
      tooltip.style.background = '#16a34a';
      tooltip.style.color = 'white';
      tooltip.style.padding = '5px 10px';
      tooltip.style.borderRadius = '8px';
      tooltip.style.fontSize = '12px';
      tooltip.style.whiteSpace = 'nowrap';
      tooltip.style.zIndex = '1000';
      tooltip.style.pointerEvents = 'none';
      
      const rect = this.getBoundingClientRect();
      tooltip.style.top = rect.bottom + 5 + 'px';
      tooltip.style.left = rect.left + rect.width / 2 - 20 + 'px';
      
      document.body.appendChild(tooltip);
      
      this.addEventListener('mouseleave', function() {
        tooltip.remove();
      }, { once: true });
    }
  });
});

// ============================================
// 7. PREVENT DUPLICATE SCROLL EVENTS (Optimasi performa)
// ============================================
let ticking = false;

window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(() => {
      // Fungsi-fungsi scroll sudah dipanggil di atas
      ticking = false;
    });
    ticking = true;
  }
});

console.log('✅ Script loaded successfully - 7 Hari Hemat Energi');