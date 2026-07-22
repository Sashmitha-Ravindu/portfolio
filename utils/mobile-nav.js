const mobileNav = () => {
    const headerBtn = document.querySelector('.header__bars');
    const mobileNav = document.querySelector('.mobile-nav');
    const mobileLinks = document.querySelectorAll('.mobile-nav__link');

    let isMobileNavOpen = false;

    const setNav = (open) => {
        isMobileNavOpen = open;
        mobileNav.style.display = open ? 'flex' : 'none';
        document.body.style.overflowY = open ? 'hidden' : 'auto';
        headerBtn.setAttribute('aria-expanded', String(open));
        headerBtn.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    };

    headerBtn.addEventListener('click', () => setNav(!isMobileNavOpen));

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => setNav(false));
    });

    // Close on Escape for keyboard users
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && isMobileNavOpen) setNav(false);
    });

};

export default mobileNav;

