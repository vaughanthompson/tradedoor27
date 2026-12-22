// Run at the start of the dashboard body so the first layout uses the saved width.
(() => {
    const key = 'sidebarCollapsed';
    const dashboard = document.body;
    let toggle;

    function applyState(collapsed) {
        dashboard.classList.toggle('sidebar-collapsed', collapsed);
        if (!toggle) return;
        toggle.setAttribute('aria-expanded', String(!collapsed));
        toggle.setAttribute('aria-label', collapsed ? 'Expand sidebar' : 'Collapse sidebar');
    }

    function restoreState() {
        try {
            applyState(localStorage.getItem(key) === 'true');
        } catch {
            applyState(dashboard.classList.contains('sidebar-collapsed'));
        }
    }

    restoreState();
    window.addEventListener('storage', event => {
        if (event.key === key || event.key === null) restoreState();
    });
    window.addEventListener('pageshow', event => {
        if (event.persisted) restoreState();
    });

    document.addEventListener('includes-ready', () => {
        toggle = dashboard.querySelector('.sidebar-toggle');
        if (!toggle) return;
        restoreState();

        const links = dashboard.querySelectorAll('#equipment-links a[href]');
        const hintsAvailable = window.matchMedia('(min-width: 768px)');
        const hintLinks = dashboard.querySelectorAll('.equipment-sidebar a[data-hint]');
        const hints = dashboard.querySelector('#show-hints');
        const tooltip = dashboard.querySelector('#sidebar-hint');
        try {
            hints.checked = localStorage.getItem('sidebarHints') !== 'false';
        } catch {
            // Keep the switch usable without storage.
        }

        function hideHint() {
            tooltip.hidden = true;
            hintLinks.forEach(link => link.removeAttribute('aria-describedby'));
        }

        function showHint(link) {
            hideHint();
            if (!hintsAvailable.matches || !hints.checked || !link.dataset.hint || link.classList.contains('activeLink')) return;

            // Keep the tooltip outside the scrolling nav.
            dashboard.append(tooltip);
            tooltip.textContent = link.dataset.hint;
            tooltip.hidden = false;
            link.setAttribute('aria-describedby', tooltip.id);

            const rect = link.getBoundingClientRect();
            const width = tooltip.offsetWidth;
            const height = tooltip.offsetHeight;
            const beside = rect.right + width + 24 <= innerWidth;
            const left = beside ? rect.right + 12 : Math.min(rect.left, innerWidth - width - 12);
            const top = beside ? rect.top + (rect.height - height) / 2
                : rect.top >= height + 24 ? rect.top - height - 8 : rect.bottom + 8;
            tooltip.style.left = Math.max(12, left) + 'px';
            tooltip.style.top = Math.max(12, Math.min(top, innerHeight - height - 12)) + 'px';
        }

        hints.addEventListener('change', () => {
            hideHint();
            try {
                localStorage.setItem('sidebarHints', String(hints.checked));
            } catch {
                // The preference lasts for this page only.
            }
        });
        hintLinks.forEach(link => {
            link.addEventListener('pointerenter', event => {
                if (event.pointerType !== 'touch') showHint(link);
            });
            link.addEventListener('focus', () => {
                if (link.matches(':focus-visible')) showHint(link);
            });
            link.addEventListener('pointerleave', hideHint);
            link.addEventListener('blur', hideHint);
            link.addEventListener('click', hideHint);
        });
        document.addEventListener('keydown', event => {
            if (event.key === 'Escape') hideHint();
        });
        window.addEventListener('resize', hideHint);
        window.addEventListener('scroll', hideHint, true);

        function updateActiveLink() {
            hideHint();
            const hash = location.hash || '#' + dashboard.id;
            links.forEach(link => {
                const active = link.pathname === location.pathname && link.hash === hash;
                link.classList.toggle('activeLink', active);
                if (active) link.setAttribute('aria-current', 'location');
                else link.removeAttribute('aria-current');
            });
        }
        updateActiveLink();
        window.addEventListener('hashchange', updateActiveLink);

        toggle.addEventListener('click', () => {
            const collapsed = !dashboard.classList.contains('sidebar-collapsed');
            applyState(collapsed);
            try {
                localStorage.setItem(key, String(collapsed));
            } catch {
                // Keep the toggle usable when browser storage is blocked.
            }
        });
    });
})();
