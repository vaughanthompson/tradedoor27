// Keep a reset point only for the lifetime of this playground page.
document.querySelectorAll('.settings-form').forEach(form => {
    const status = form.querySelector('output');
    form.addEventListener('submit', event => {
        event.preventDefault();
        form.querySelectorAll('input, textarea, option').forEach(field => {
            if (field.tagName === 'OPTION') field.defaultSelected = field.selected;
            else if (field.matches('[type="checkbox"], [type="radio"]')) field.defaultChecked = field.checked;
            else field.defaultValue = field.value;
        });
        status.value = 'Saved until reload.';
    });
    form.addEventListener('input', () => { status.value = ''; });
    form.addEventListener('reset', () => { status.value = 'Changes discarded.'; });
});
