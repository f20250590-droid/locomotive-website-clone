
let scrollY = 0;
let targetScrollY = 0;
let currentScrollY = 0;
const smoothness = 0.1;
let isScrolling = false;
let scrollTimeout;

window.addEventListener('scroll', () => {
    targetScrollY = window.scrollY;
    
    checkVisibility();
    
    clearTimeout(scrollTimeout);
    isScrolling = true;
    s
    scrollTimeout = setTimeout(() => {
        isScrolling = false;
    }, 150);
});

// Smooth scroll animation loop
function smoothScroll() {
    currentScrollY += (targetScrollY - currentScrollY) * smoothness;
    
    if (Math.abs(targetScrollY - currentScrollY) < 0.5) {
        currentScrollY = targetScrollY;
    }
    
    updateParallax(currentScrollY);
    requestAnimationFrame(smoothScroll);
}

// Start smooth scroll loop
smoothScroll();

// Visibility detection
function checkVisibility() {
    const elements = document.querySelectorAll('.intro-left, .feature-item, .section-title, .speed-content, .speed-image, .skew-black, .skew-white, .lerp-content, .lerp-image, .more-features-content, .more-features-image, .fixed-content, .fixed-image, .scroll-black, .scroll-white, .github-left, .github-right, .final-text');
    
    elements.forEach(el => {
        const rect = el.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        
        if (rect.top < windowHeight * 0.85) {
            el.classList.add('visible');
        }
    });
}

// Enhanced parallax with multiple effects
function updateParallax(scroll) {
    const heroTitle = document.getElementById('heroTitle');
    const speedImage1 = document.getElementById('speedImage1');
    const skewText = document.getElementById('skewText');
    const lerpImage = document.getElementById('lerpImage');
    const fixedImage = document.getElementById('fixedImage');
    const scrollText = document.getElementById('scrollText');

    const windowHeight = window.innerHeight;
    
    // Hero parallax with rotation
    if (heroTitle) {
        const heroSection = heroTitle.closest('.hero');
        const heroRect = heroSection.getBoundingClientRect();
        const heroProgress = 1 - (heroRect.bottom / windowHeight);
        
        if (heroProgress > 0 && heroProgress < 1.5) {
            const translateY = scroll * 0.4;
            const scale = 1 - (heroProgress * 0.1);
            const opacity = 1 - (heroProgress * 0.7);
            heroTitle.style.transform = `translateY(${translateY}px) scale(${Math.max(scale, 0.8)})`;
            heroTitle.style.opacity = Math.max(opacity, 0);
        }
    }

    // Speed image with 3D effect
    if (speedImage1) {
        const speedSection = document.getElementById('speedSection');
        const speedRect = speedSection.getBoundingClientRect();
        const speedProgress = (windowHeight - speedRect.top) / windowHeight;
        
        if (speedProgress > 0 && speedProgress < 1.5) {
            const translateY = (speedProgress - 0.5) * -100;
            const rotateX = (speedProgress - 0.5) * 5;
            speedImage1.style.transform = `translateY(${translateY}px) rotateX(${rotateX}deg) perspective(1000px)`;
        }
    }

    // Skew text with dynamic skew
    if (skewText) {
        const skewSection = document.getElementById('skewSection');
        const skewRect = skewSection.getBoundingClientRect();
        const skewProgress = (windowHeight - skewRect.top) / windowHeight;
        
        if (skewProgress > 0 && skewProgress < 1.5) {
            const translateX = (skewProgress - 0.5) * 50;
            const skewAmount = -5 + (skewProgress * 10);
            skewText.style.transform = `translateX(${translateX}px) skewX(${skewAmount}deg)`;
        }
    }

    // Lerp image with scale
    if (lerpImage) {
        const lerpSection = document.getElementById('lerpSection');
        const lerpRect = lerpSection.getBoundingClientRect();
        const lerpProgress = (windowHeight - lerpRect.top) / windowHeight;
        
        if (lerpProgress > 0 && lerpProgress < 1.5) {
            const translateY = (lerpProgress - 0.5) * -80;
            const scale = 0.9 + (lerpProgress * 0.15);
            lerpImage.style.transform = `translateY(${translateY}px) scale(${Math.min(scale, 1.05)})`;
        }
    }

    // Fixed image sticky effect
    if (fixedImage) {
        const fixedSection = document.getElementById('fixedSection');
        const fixedRect = fixedSection.getBoundingClientRect();
        const fixedProgress = (windowHeight - fixedRect.top) / windowHeight;
        
        if (fixedProgress > 0 && fixedProgress < 1.5) {
            const translateY = (fixedProgress - 0.5) * -60;
            const rotate = (fixedProgress - 0.5) * -3;
            fixedImage.style.transform = `translateY(${translateY}px) rotate(${rotate}deg)`;
        }
    }

    // Scroll text with wave effect
    if (scrollText) {
        const scrollSection = document.getElementById('scrollSection');
        const scrollRect = scrollSection.getBoundingClientRect();
        const scrollProgress = (windowHeight - scrollRect.top) / windowHeight;
        
        if (scrollProgress > 0 && scrollProgress < 1.5) {
            const scale = 0.95 + (scrollProgress * 0.1);
            const translateY = (scrollProgress - 0.5) * -30;
            scrollText.style.transform = `translateY(${translateY}px) scale(${Math.min(scale, 1.05)})`;
        }
    }
}

// Initial check
checkVisibility();
updateParallax(0);

// Smooth scroll on load
window.addEventListener('load', () => {
    checkVisibility();
});

// Mouse parallax for images
document.addEventListener('mousemove', (e) => {
    const images = document.querySelectorAll('.speed-image img, .lerp-image img, .more-features-image img, .fixed-image img');
    const mouseX = e.clientX / window.innerWidth - 0.5;
    const mouseY = e.clientY / window.innerHeight - 0.5;
    
    images.forEach(img => {
        const rect = img.getBoundingClientRect();
        const imgCenterX = rect.left + rect.width / 2;
        const imgCenterY = rect.top + rect.height / 2;
        const distanceX = (e.clientX - imgCenterX) / window.innerWidth;
        const distanceY = (e.clientY - imgCenterY) / window.innerHeight;
        
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            img.style.transform = `translate(${distanceX * 20}px, ${distanceY * 20}px) scale(1.05)`;
        }
    });
});