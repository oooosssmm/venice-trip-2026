// Venedik 2026 — Main Script
document.addEventListener('DOMContentLoaded', () => {
  // Theme is dark by default, nothing to toggle

  // Save checkbox state (packing page)
  document.querySelectorAll('.packing-category input[type="checkbox"]').forEach(cb => {
    const id = cb.parentElement.textContent.trim();
    const saved = localStorage.getItem('venice-' + id);
    if (saved === 'true') {
      cb.checked = true;
      cb.closest('label').classList.add('checked');
    }
    cb.addEventListener('change', () => {
      localStorage.setItem('venice-' + id, cb.checked);
      cb.closest('label').classList.toggle('checked', cb.checked);
    });
  });

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const href = this.getAttribute('href');
      if (href === '#') return;
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    });
  });
});