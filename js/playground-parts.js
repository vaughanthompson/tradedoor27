(() => {
    const card = document.querySelector('.parts-card');
    const table = card.querySelector('table');
    const sort = card.querySelector('select');
    const directions = card.querySelectorAll('.sort-direction');
    const columns = {
        name: '.part-info strong',
        number: '.part-meta span:first-child',
        brand: '.part-meta span:last-child',
        price: '.part-price strong',
    };
    let count = 0;

    // Keep each alternative in the same tbody as its primary part.
    function sortParts() {
        const direction = directions[0].getAttribute('aria-pressed') === 'true' ? 1 : -1;
        const value = group => group.querySelector(columns[sort.value]).textContent;
        const groups = Array.from(table.tBodies);
        groups.sort((a, b) => direction * (sort.value === 'price'
            ? Number(value(a).slice(1)) - Number(value(b).slice(1))
            : value(a).localeCompare(value(b), 'en', { numeric: true })));
        table.append(...groups);
    }

    sort.addEventListener('change', sortParts);
    directions.forEach(button => button.addEventListener('click', () => {
        directions.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
        sortParts();
    }));

    table.addEventListener('submit', event => {
        event.preventDefault();
        const quantity = event.target.querySelector('input').valueAsNumber;
        const part = event.target.closest('tr').querySelector('.part-info strong').textContent;
        count += quantity;
        card.querySelector('output').value = 'Added ' + quantity + ' × ' + part +
            ' · Demo cart: ' + count + (count === 1 ? ' item' : ' items');
    });
})();
