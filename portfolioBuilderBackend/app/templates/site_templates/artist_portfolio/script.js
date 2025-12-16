document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
    });
});

// Optional: Add fade-in animations for artwork
const artworks = document.querySelectorAll('.artwork-slide');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.2 });

artworks.forEach(artwork => {
    artwork.style.opacity = '0';
    artwork.style.transform = 'translateY(30px)';
    artwork.style.transition = 'all 0.8s ease';
    observer.observe(artwork);
});
