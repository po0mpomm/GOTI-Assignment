console.log('GOTI Shop Script Loaded');

document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const mobileBtn = document.getElementById('mobile-menu-toggle');
    const closeBtn = document.getElementById('close-menu');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileBtn && mobileMenu && closeBtn) {
        mobileBtn.addEventListener('click', () => {
            mobileMenu.classList.add('active');
            document.body.style.overflow = 'hidden'; // Disable scroll
        });

        closeBtn.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            document.body.style.overflow = ''; // Enable scroll
        });

        // Close menu when clicking outside (on overlay part if visible) or on a link
        const mobileLinks = mobileMenu.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // Sticky Header Effect
    const header = document.getElementById('header');

    // Initial check
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    }

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Add to Cart Simulation
    const cartBtns = document.querySelectorAll('.add-to-cart-btn, .cart-icon');
    const cartCount = document.querySelector('.cart-count');
    let count = 0;

    cartBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            if (btn.classList.contains('add-to-cart-btn')) {
                // Animate button
                const originalText = btn.innerText;
                btn.innerText = 'Added!';
                btn.style.backgroundColor = '#27ae60';
                btn.style.color = '#fff';
                btn.style.border = '1px solid #27ae60';

                setTimeout(() => {
                    btn.innerText = originalText;
                    btn.style.backgroundColor = '';
                    btn.style.color = '';
                    btn.style.border = '';
                }, 1500);

                count++;
                if (cartCount) cartCount.innerText = count;
            }
        });
    });
});
