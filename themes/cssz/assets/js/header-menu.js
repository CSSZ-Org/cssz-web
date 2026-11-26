document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.getElementById('header-menu-toggle');
    const menu = document.getElementById('header-menu');

    if (menuToggle && menu) {
        menuToggle.addEventListener('click', function() {
            const open = menu.classList.toggle('active');
            menuToggle.setAttribute('aria-expanded', open);
        });
    }

    // Compact header on scroll (desktop only, see custom.scss)
    const wrapper = document.querySelector('.horizontal-header');
    if (!wrapper) return;

    const desktop = window.matchMedia('(min-width: 769px)');
    const THRESHOLD = 40; // px scrolled before the header shrinks
    let ticking = false;

    // Space reserved for the (fixed) header in its full size
    function measure() {
        if (!desktop.matches) {
            document.body.style.removeProperty('--header-height');
            return;
        }
        const wasCompact = wrapper.classList.contains('is-compact');
        wrapper.classList.remove('is-compact');
        document.body.style.setProperty('--header-height', wrapper.offsetHeight + 'px');
        wrapper.classList.toggle('is-compact', wasCompact);
    }

    function update() {
        wrapper.classList.toggle('is-compact', desktop.matches && window.scrollY > THRESHOLD);
    }

    measure();
    update();

    window.addEventListener('scroll', function() {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(function() {
            update();
            ticking = false;
        });
    }, { passive: true });

    window.addEventListener('resize', function() {
        measure();
        update();
    });
});
