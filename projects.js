// Project cards, drawn from content.js.
// Home: the featured projects in #featured-projects, as small cards (picture, title, one line, link).
// /projects: every project in #projects-list, ordered by the #sort-order select.
(function () {
    'use strict';

    const projects = (window.SiteContent && window.SiteContent.projects) || [];

    // Each page says where the site root is (<html data-root="../"> on sub-pages)
    const ROOT = document.documentElement.dataset.root || '';
    const isExternal = (url) => /^[a-z]+:/i.test(url);
    const url = (path) => (isExternal(path) ? path : ROOT + path);

    const esc = (text) => String(text).replace(/[&<>"']/g, (c) => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));

    const ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"></path><polyline points="8 7 17 7 17 16"></polyline></svg>';

    // The link at the bottom of a card (new tab for other sites)
    const cardLink = (p) => `<a href="${esc(url(p.link))}" class="github-link"${isExternal(p.link) ? ' target="_blank" rel="noopener noreferrer"' : ''}>${esc(p.linkLabel)} ${ARROW}</a>`;

    // Small card for the home page: the full text and tags are on the projects page
    function renderCompactCard(p) {
        return `
            <article class="project project-compact" id="project-${esc(p.id)}">
                <img class="project-media" src="${esc(url(p.image))}" alt="${esc(p.title)} preview" loading="lazy" width="640" height="360">
                <div class="project-card">
                    <h3 class="project-card-title">${esc(p.title)}</h3>
                    <p class="project-summary">${esc(p.tagline)}</p>
                    <div class="project-card-foot">${cardLink(p)}</div>
                </div>
            </article>`;
    }

    // The "Featured" label can be switched off in content.js (showFeaturedLabel)
    const showFeaturedLabel = window.SiteContent?.showFeaturedLabel !== false;

    function renderProjectCard(p, { eyebrow = p.featured && showFeaturedLabel ? 'Featured' : '' } = {}) {
        const fullId = `${p.id}-full`;
        return `
            <article class="project" id="project-${esc(p.id)}">
                <img class="project-media" src="${esc(url(p.image))}" alt="${esc(p.title)} preview" loading="lazy" width="640" height="360">
                <div class="project-card">
                    ${eyebrow ? `<span class="project-eyebrow">${esc(eyebrow)}</span>` : ''}
                    <h3 class="project-card-title">${esc(p.title)}</h3>
                    <p class="project-summary">${esc(p.summary)}</p>
                    <p class="project-full" id="${esc(fullId)}">${esc(p.desc)}</p>
                    <ul class="project-tags" aria-label="Technologies">${p.tags.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
                    <div class="project-card-foot">
                        <button type="button" class="read-more" aria-expanded="false" aria-controls="${esc(fullId)}">Read more</button>
                        ${cardLink(p)}
                    </div>
                </div>
            </article>`;
    }

    // "Read more" swaps the summary for the full description (one listener per grid)
    function wireReadMore(container) {
        container.addEventListener('click', (e) => {
            const btn = e.target.closest('.read-more');
            if (!btn) return;
            const expanded = btn.closest('.project').classList.toggle('expanded');
            btn.textContent = expanded ? 'Show less' : 'Read more';
            btn.setAttribute('aria-expanded', String(expanded));
        });
    }

    const SORTS = {
        recent: (a, b) => b.date.localeCompare(a.date),
        cool: (a, b) => a.cool - b.cool
    };

    // Home page
    const featured = document.getElementById('featured-projects');
    if (featured) {
        featured.innerHTML = projects.filter(p => p.featured).map(renderCompactCard).join('');
    }

    // Projects page
    const list = document.getElementById('projects-list');
    const select = document.getElementById('sort-order');
    if (list) {
        wireReadMore(list);
        const draw = (order) => {
            const sorted = projects.slice().sort(SORTS[order]);
            list.innerHTML = sorted.map(p => renderProjectCard(p)).join('');
        };
        const params = new URLSearchParams(location.search);
        const initial = SORTS[params.get('sort')] ? params.get('sort') : 'recent';
        if (select) {
            select.value = initial;
            // Picked with the mouse or a finger: let go of the focus afterwards, so the
            // green focus ring goes away. Keyboard users keep the focus (they need the ring).
            let byPointer = false;
            select.addEventListener('pointerdown', () => { byPointer = true; });
            select.addEventListener('keydown', () => { byPointer = false; });
            select.addEventListener('change', () => {
                draw(select.value);
                const next = new URLSearchParams(location.search);
                if (select.value === 'recent') next.delete('sort');
                else next.set('sort', select.value);
                const query = next.toString();
                history.replaceState(null, '', location.pathname + (query ? `?${query}` : '') + location.hash);
                if (byPointer) select.blur();
            });
        }
        draw(initial);
    }

    window.ProjectCards = { renderProjectCard, url, isExternal };
})();
