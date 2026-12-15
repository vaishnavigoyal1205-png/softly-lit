/* ============================================================
   SOFTLY LIT — INTERACTIONS
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  const navLinks = document.querySelectorAll('.nav-links a');
  const allAnchors = document.querySelectorAll('a[href^="#"]');

  // Smooth scroll and move the active pill when any anchor link is clicked
  allAnchors.forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      
      // Only run if it's an internal link (starts with #)
      if (href && href.startsWith('#')) {
        e.preventDefault();
        
        // 1. Remove 'active' class from all nav links
        navLinks.forEach(nav => nav.classList.remove('active'));
        
        // 2. Find the matching nav link and add 'active' to it
        const targetNavLink = document.querySelector(`.nav-links a[href="${href}"]`);
        if (targetNavLink) {
          targetNavLink.classList.add('active');
        }

        // 3. Smooth scroll to section
        const targetSection = document.querySelector(href);
        if (targetSection) {
          targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  // Fade-in on scroll animation
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.product-card, .step, .info-card, .testimonial').forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(20px)';
    item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(item);
  });

  console.log('%c🌸 Softly Lit', 'color:#9b7b5c;font-family:Playfair Display,serif;font-size:1.5rem;font-weight:600;');
});