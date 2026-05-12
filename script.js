// ============================================================
//  Netflix India Clone — script.js
// ============================================================

// ── FAQ Accordion ────────────────────────────────────────────
function toggleFAQ(btn) {
    const answer = btn.nextElementSibling;
    const isOpen = answer.classList.contains('open');

    // Close all open FAQs
    document.querySelectorAll('.faq-a.open').forEach(a => a.classList.remove('open'));
    document.querySelectorAll('.faq-q.open').forEach(b => b.classList.remove('open'));

    // Open clicked one if it was closed
    if (!isOpen) {
        answer.classList.add('open');
        btn.classList.add('open');
    }
}

// ── Trending Row Scroll ──────────────────────────────────────
function scrollRow(trackId, direction) {
    const track = document.getElementById(trackId);
    if (!track) return;
    const cardWidth = track.querySelector('.poster-card')?.offsetWidth + 8 || 190;
    track.parentElement.scrollBy({ left: direction * cardWidth * 3, behavior: 'smooth' });
}

// Fix: make poster-track's parent scroll instead of using transform
document.addEventListener('DOMContentLoaded', () => {
    // Make trending rows scrollable containers
    document.querySelectorAll('.trending-row').forEach(row => {
        row.style.overflowX = 'auto';
        row.style.scrollbarWidth = 'none'; // Firefox
    });

    // Email validation on Get Started buttons
    document.querySelectorAll('.AA').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const input = btn.previousElementSibling;
            if (!input || input.type !== 'email') return;
            if (!input.value || !input.value.includes('@')) {
                input.style.borderColor = 'rgb(229,9,20)';
                input.placeholder = 'Please enter a valid email.';
                input.focus();
            } else {
                window.location.href = `https://www.netflix.com/in/signup?email=${encodeURIComponent(input.value)}`;
            }
        });
    });

    // Reset email input border on typing
    document.querySelectorAll('.input[type="email"]').forEach(input => {
        input.addEventListener('input', () => {
            input.style.borderColor = 'rgba(255,255,255,0.6)';
            input.placeholder = 'Email Address';
        });
    });

    // Sticky navbar on scroll
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(0,0,0,0.95)';
            navbar.style.position = 'fixed';
            navbar.style.top = '0';
            navbar.style.left = '0';
            navbar.style.right = '0';
            navbar.style.zIndex = '999';
            navbar.style.padding = '0.8em 4em';
            navbar.style.marginLeft = '0';
            navbar.style.marginTop = '0';
        } else {
            navbar.style.background = 'transparent';
            navbar.style.position = 'static';
            navbar.style.padding = '';
            navbar.style.marginLeft = '8em';
            navbar.style.marginTop = '1.7em';
        }
    });
});
