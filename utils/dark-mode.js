const darkMode = () => {
    const themeToggleBtns = document.querySelectorAll('.theme-toggle');
    const prefersLight = window.matchMedia('(prefers-color-scheme: light)');

    // Resolve initial theme: stored choice wins, otherwise follow the OS.
    const stored = localStorage.getItem('theme'); // 'light-mode' | 'dark' | null

    const apply = (isLight) => {
        document.body.classList.toggle('light-mode', isLight);
        themeToggleBtns.forEach(btn => btn.setAttribute('aria-pressed', String(isLight)));
    };

    apply(stored ? stored === 'light-mode' : prefersLight.matches);

    // If the user hasn't chosen explicitly, keep following the OS setting.
    prefersLight.addEventListener('change', (e) => {
        if (!localStorage.getItem('theme')) apply(e.matches);
    });

    const handleThemeToggle = () => {
        const isLight = !document.body.classList.contains('light-mode');
        apply(isLight);
        localStorage.setItem('theme', isLight ? 'light-mode' : 'dark');
    };

    themeToggleBtns.forEach(btn => btn.addEventListener('click', handleThemeToggle));
};

export default darkMode;
