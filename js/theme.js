(() => {
    const system = window.matchMedia('(prefers-color-scheme: dark)');
    const key = 'theme';
    const defaultTheme = 'dark';
    let preference = defaultTheme;

    function restorePreference() {
        try {
            const saved = localStorage.getItem(key);
            preference = ['system', 'light', 'dark'].includes(saved) ? saved : defaultTheme;
        } catch {
            // Retain the current choice if storage is blocked.
        }
        applyTheme();
    }

    function updateBackgrounds() {
        const theme = document.documentElement.dataset.theme;
        const images = document.querySelectorAll(
            '.background-layer source[data-light][data-dark], .background-layer img[data-light][data-dark]'
        );
        images.forEach(element => {
            const url = element.dataset[theme];
            const attribute = element.tagName === 'SOURCE' ? 'srcset' : 'src';
            if (url && element.getAttribute(attribute) !== url) element.setAttribute(attribute, url);
        });
    }

    function resolvedTheme() {
        if (preference !== 'system') return preference;
        return system.matches ? 'dark' : 'light';
    }

    function applyTheme() {
        const theme = resolvedTheme();
        const current = document.documentElement.dataset.theme;
        if (current && current !== theme && document.startViewTransition &&
            document.visibilityState === 'visible' &&
            !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            document.startViewTransition(renderTheme);
        } else {
            renderTheme();
        }
    }

    function renderTheme() {
        document.documentElement.dataset.theme = resolvedTheme();
        const selected = document.querySelector(`[data-theme-picker] input[value="${preference}"]`);
        if (selected) selected.checked = true;
        updateBackgrounds();
    }

    restorePreference();
    system.addEventListener('change', applyTheme);
    window.addEventListener('storage', event => {
        if (event.key === key || event.key === null) restorePreference();
    });
    window.addEventListener('pageshow', event => {
        if (event.persisted) restorePreference();
        else applyTheme();
    });

    document.addEventListener('DOMContentLoaded', applyTheme);
    document.addEventListener('includes-ready', renderTheme);
    document.addEventListener('change', event => {
        if (!event.target.matches('[data-theme-picker] input[name="theme"]')) return;
        preference = event.target.value;
        applyTheme();
        try {
            localStorage.setItem(key, preference);
        } catch {
            // Keep the selected theme for this page.
        }
    });
})();
