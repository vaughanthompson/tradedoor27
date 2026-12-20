(() => {
    const system = window.matchMedia('(prefers-color-scheme: dark)');
    const key = 'theme';
    let preference = 'system';

    try {
        const saved = localStorage.getItem(key);
        if (saved === 'light' || saved === 'dark') preference = saved;
    } catch {
        // Storage may be unavailable in private browsing.
    }

    function updateBackgrounds() {
        const theme = document.documentElement.dataset.theme;
        document.querySelectorAll('picture[data-bg]').forEach(picture => {
            picture.querySelectorAll('source[data-size], img[data-size]').forEach(element => {
                const url = `/images/${picture.dataset.bg}-${theme}-${element.dataset.size}.webp`;
                const attribute = element.tagName === 'SOURCE' ? 'srcset' : 'src';
                if (element.getAttribute(attribute) !== url) element.setAttribute(attribute, url);
            });
        });
    }

    function applyTheme() {
        const automatic = system.matches ? 'dark' : 'light';
        document.documentElement.dataset.theme = preference === 'system' ? automatic : preference;
        updateBackgrounds();
    }

    applyTheme();
    system.addEventListener('change', applyTheme);

    document.addEventListener('DOMContentLoaded', () => {
        updateBackgrounds();
        const picker = document.querySelector('[data-theme-picker]');
        if (!picker) return;
        picker.querySelector(`input[value="${preference}"]`).checked = true;
        picker.addEventListener('change', event => {
            preference = event.target.value;
            applyTheme();
            try {
                localStorage.setItem(key, preference);
            } catch {
                // Keep the selected theme for this page.
            }
        });
    });
})();
