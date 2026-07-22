// Async contact form submission (Formspree-compatible). Falls back to the
// browser's native form POST if JS is unavailable.
const contactForm = () => {
    const form = document.querySelector('.contact__form');
    if (!form) return;

    const status = form.querySelector('.contact__status');
    const submitBtn = form.querySelector('.contact__submit');

    const setStatus = (msg, state) => {
        status.textContent = msg;
        status.dataset.state = state; // 'ok' | 'error' | ''
    };

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        if (form.action.includes('YOUR_FORM_ID')) {
            setStatus('Contact form is not configured yet — add your Formspree endpoint.', 'error');
            return;
        }

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        submitBtn.disabled = true;
        setStatus('Sending…', '');

        try {
            const res = await fetch(form.action, {
                method: 'POST',
                body: new FormData(form),
                headers: { Accept: 'application/json' }
            });

            if (res.ok) {
                form.reset();
                setStatus('Thanks! Your message has been sent.', 'ok');
            } else {
                setStatus('Something went wrong. Please email me directly instead.', 'error');
            }
        } catch {
            setStatus('Network error. Please email me directly instead.', 'error');
        } finally {
            submitBtn.disabled = false;
        }
    });
};

export default contactForm;
