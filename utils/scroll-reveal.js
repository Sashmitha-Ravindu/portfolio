// Progressive-enhancement scroll reveal. Elements start hidden only when this
// runs, so the page stays fully visible if JS fails or is disabled.
const scrollReveal = () => {
    const selectors = [
        '.hero__subtitle', '.hero__title', '.hero__description', '.hero__btn',
        '.about__content', '.about__img-wrapper',
        '.featured__subtitle', '.featured__link-wrapper', '.featured__description',
        '.featured__info-container', '.featured__img-container',
        '.work__title', '.work__description', '.work__container > *',
        '.contact__title', '.contact__description', '.contact__btn'
    ];

    const els = document.querySelectorAll(selectors.join(','));
    if (!els.length) return;

    document.body.classList.add('reveal-enabled');
    els.forEach(el => el.classList.add('reveal'));

    // Stagger siblings that share a parent so groups cascade in.
    const groups = new Map();
    els.forEach(el => {
        const arr = groups.get(el.parentElement) || [];
        arr.push(el);
        groups.set(el.parentElement, arr);
    });
    groups.forEach(arr => arr.forEach((el, i) => {
        el.style.setProperty('--reveal-delay', `${Math.min(i, 5) * 90}ms`);
    }));

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || !('IntersectionObserver' in window)) {
        els.forEach(el => el.classList.add('is-visible'));
        return;
    }

    const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                io.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    els.forEach(el => io.observe(el));
};

export default scrollReveal;
