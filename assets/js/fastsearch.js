// Local PaperMod search override. Run the current query when the index arrives.
import { fuseOpts as options } from '@params';

const input = document.getElementById('searchInput');
const results = document.getElementById('searchResults');
const box = document.getElementById('searchbox');
let fuse;

function search() {
    if (!fuse) return;

    const query = input.value.trim();
    const matches = query ? fuse.search(query, { limit: options.limit }) : [];
    results.replaceChildren();
    for (const { item } of matches) {
        const row = document.createElement('li');
        row.className = 'post-entry';
        const header = document.createElement('header');
        header.className = 'entry-header';
        header.textContent = item.title + '\u00a0»';
        const link = document.createElement('a');
        link.href = item.permalink;
        link.setAttribute('aria-label', item.title);
        row.append(header, link);
        results.append(row);
    }
}

input.addEventListener('input', search);
box.addEventListener('keydown', event => {
    const row = event.target.closest('li');
    if (event.key === 'Escape') {
        input.value = '';
        input.focus();
        search();
    } else if (event.key === 'ArrowRight' && row) {
        event.target.click();
    } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        if (!results.firstElementChild) return;
        event.preventDefault();
        if (event.key === 'ArrowDown') {
            const next = row ? row.nextElementSibling : results.firstElementChild;
            next?.querySelector('a').focus();
        } else {
            (row?.previousElementSibling?.querySelector('a') ?? input).focus();
        }
    }
});

async function loadIndex() {
    try {
        const response = await fetch('../index.json');
        if (!response.ok) throw new Error(response.statusText);
        fuse = new Fuse(await response.json(), {
            keys: options.keys,
            isCaseSensitive: options.iscasesensitive,
            shouldSort: options.shouldsort,
            minMatchCharLength: options.minmatchcharlength,
            location: options.location,
            threshold: options.threshold,
            distance: options.distance,
            ignoreLocation: options.ignorelocation ?? true,
        });
        search();
    } catch (error) {
        results.textContent = 'Search is unavailable. Please reload the page.';
        console.error(error);
    }
}

loadIndex();
