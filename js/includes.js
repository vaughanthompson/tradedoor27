(() => {
    async function loadIncludes(root, parents = []) {
        const slots = root.querySelectorAll('template[data-include]');
        await Promise.all(Array.from(slots, async slot => {
            const name = slot.dataset.include;
            try {
                if (!/^[a-z0-9-]+$/.test(name) || parents.includes(name)) {
                    throw new Error('Invalid or circular include');
                }

                const response = await fetch(`/includes/${name}.html`);
                if (!response.ok) throw new Error(`HTTP ${response.status}`);

                slot.innerHTML = await response.text();
                await loadIncludes(slot.content, [...parents, name]);
                slot.replaceWith(slot.content);
            } catch (error) {
                console.error(`Could not load ${name}`, error);
                slot.replaceWith(`Unable to load ${name}.`);
            }
        }));
    }

    loadIncludes(document).then(() => {
        document.dispatchEvent(new Event('includes-ready'));
    });
})();
