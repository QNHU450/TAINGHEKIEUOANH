// Gallery
const mainImage = document.getElementById('main-image');
const thumbnails = document.querySelectorAll('.gallery-thumbnails img');

thumbnails.forEach(img => {
  img.addEventListener('click', () => {
    if (mainImage) mainImage.src = img.src;
  });
});

// Scroll effect for header background
const header = document.getElementById('main-header');
window.addEventListener('scroll', () => {
  if (!header) return;
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// Intersection Observer for features
const features = document.querySelectorAll('.feature');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('fade-in');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

features.forEach(feature => {
  feature.classList.add('hidden');
  observer.observe(feature);
});
