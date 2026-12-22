document.addEventListener('includes-ready', () => {
    const account = document.querySelector('.account-nav');
    if (!account) return;

    const notifications = account.querySelector('.notifications');
    const messages = notifications.querySelectorAll('.notification-message');
    const centre = document.querySelector('#equipment-links a[href="#message-centre"]');
    const unread = new Set(messages);

    function updateMessageCount() {
        if (!centre) return;
        const label = `Message centre (${unread.size} unread)`;
        centre.querySelector('.nav-label').textContent = label;
        centre.setAttribute('aria-label', label);
    }

    updateMessageCount();
    notifications.querySelector('.notification-dot').hidden = !messages.length;
    if (messages.length) {
        notifications.querySelector('summary').setAttribute('aria-label', `Notifications, ${messages.length} unread`);
    }

    messages.forEach(message => {
        const button = message.querySelector('button');
        const rest = message.querySelector('span');
        button.addEventListener('click', () => {
            rest.hidden = !rest.hidden;
            button.setAttribute('aria-expanded', String(!rest.hidden));
            button.textContent = rest.hidden ? '... Read more' : ' Show less';
            unread.delete(message);
            updateMessageCount();
        });
    });

    // Viewing the bell clears the alert independently of reading each message.
    notifications.addEventListener('toggle', () => {
        if (!notifications.open) return;
        notifications.querySelector('.notification-dot').hidden = true;
        notifications.querySelector('summary').setAttribute('aria-label', 'Notifications');
    });

    function dismissOutside(target) {
        document.querySelectorAll('.account-nav details[open], .company-nav[open]').forEach(panel => {
            if (!panel.contains(target)) panel.open = false;
        });
    }

    document.addEventListener('click', event => {
        dismissOutside(event.target);
        const link = event.target.closest('.company-links a');
        if (link) link.closest('details').open = false;
    });
    document.addEventListener('focusin', event => dismissOutside(event.target));
    document.addEventListener('keydown', event => {
        const panel = event.target.closest('.account-nav details[open], .company-nav[open]');
        if (event.key === 'Escape' && panel) {
            event.preventDefault();
            panel.open = false;
            panel.querySelector('summary').focus();
        }
    });

    // Sidebar demo only. No account session is changed.
    const signIn = account.querySelector('.sign-in');
    function setSignedIn(signedIn) {
        account.querySelectorAll('details').forEach(panel => {
            panel.open = false;
            panel.hidden = !signedIn;
        });
        signIn.hidden = signedIn;
        (signedIn ? account.querySelector('.profile summary') : signIn).focus();
    }
    account.querySelector('.sign-out').addEventListener('click', () => setSignedIn(false));
    signIn.addEventListener('click', () => setSignedIn(true));
});
