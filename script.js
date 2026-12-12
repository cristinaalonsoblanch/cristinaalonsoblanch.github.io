'use strict';

// Keep both language pages fully readable without JavaScript.
const menu = document.querySelector('.menu');
const nav = document.querySelector('#navigation');
const bar = document.querySelector('.masthead');
const links = [...nav.querySelectorAll('a')];
const sections = links.map(link => document.querySelector(link.hash));
const compact = window.matchMedia('(max-width: 54rem)');

function setMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
}

menu.addEventListener('click', () => {
    setMenu(menu.getAttribute('aria-expanded') !== 'true');
});
nav.addEventListener('click', event => {
    if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        menu.focus();
    }
});
function closeOutside(event) {
    if (!nav.contains(event.target) && !menu.contains(event.target)) setMenu(false);
}
document.addEventListener('click', closeOutside);
document.addEventListener('focusin', closeOutside);
compact.addEventListener('change', () => setMenu(false));
menu.hidden = false;

// Keep the same résumé section when switching language.
function localizeLinks() {
    const section = links.find(link => link.hash === location.hash);
    document.querySelectorAll('.languages a').forEach(link => {
        link.hash = section ? section.hash : '';
    });
}
window.addEventListener('hashchange', localizeLinks);
localizeLinks();

// Mark the section at the top, including Contact when the last section is short.
let scheduled = false;
function highlight() {
    scheduled = false;
    const threshold = bar.offsetHeight + 48;
    const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    let current = 0;
    sections.forEach((section, index) => {
        if (section.getBoundingClientRect().top <= threshold || bottom) current = index;
    });
    links.forEach((link, index) => {
        if (index === current) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
    });
}
function scheduleHighlight() {
    if (!scheduled) requestAnimationFrame(highlight);
    scheduled = true;
}
window.addEventListener('scroll', scheduleHighlight, { passive: true });
window.addEventListener('resize', scheduleHighlight);
highlight();
