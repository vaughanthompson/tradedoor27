document.addEventListener('includes-ready', () => {
    const menu = document.getElementById('mobile-menu');
    const toggle = document.querySelector('.menu-toggle');
    const close = document.querySelector('.menu-close');
    const sidebar = document.querySelector('.equipment-sidebar');
    const search = document.querySelector('.nav-search');
    if (!menu || !toggle || !close || !sidebar || !search) return;

    const desktopNav = search.parentElement;
    const mobile = window.matchMedia('(max-width: 767.98px)');

    const account = desktopNav.querySelector('.account-nav');
    function placeAccount() {
        if (!account) return;
        if (mobile.matches) toggle.before(account);
        else desktopNav.append(account);
    }
    placeAccount();
    mobile.addEventListener('change', placeAccount);

    // Move the existing controls so their values and event listeners stay intact.
    function restoreLayout() {
        if (menu.open || sidebar.parentElement !== menu) return;
        menu.after(sidebar);
        desktopNav.prepend(search);
        toggle.setAttribute('aria-expanded', 'false');
        document.documentElement.classList.remove('menu-open');
    }

    function dismiss() {
        if (!menu.open) return;
        menu.close();
        restoreLayout();
    }

    toggle.addEventListener('click', () => {
        if (!mobile.matches || menu.open) return;
        menu.append(sidebar);
        sidebar.querySelector('header').after(search);
        menu.showModal();
        document.documentElement.classList.add('menu-open');
        toggle.setAttribute('aria-expanded', 'true');
        close.focus({ preventScroll: true });
    });

    close.addEventListener('click', dismiss);
    menu.addEventListener('close', restoreLayout);
    menu.addEventListener('click', event => {
        if (event.target.closest('a')) dismiss();
    });
    mobile.addEventListener('change', () => {
        if (!mobile.matches) dismiss();
    });
    window.addEventListener('pagehide', dismiss);
});
