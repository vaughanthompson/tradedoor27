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

    document.addEventListener('DOMContentLoaded', () => {
        toggle = dashboard.querySelector('.sidebar-toggle');
        restoreState();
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
