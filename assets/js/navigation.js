const header = document.querySelector('.site-header');
const menuToggle = header.querySelector('.menu-toggle');
const menu = document.getElementById('site-menu');
const mobileLayout = window.matchMedia('(max-width: 63.99rem)');

function isMenuOpen() {
    return menuToggle.getAttribute('aria-expanded') === 'true';
}

function updateMenu(open) {
    menuToggle.hidden = !mobileLayout.matches;
    menuToggle.setAttribute('aria-expanded', String(open));
    menu.hidden = mobileLayout.matches && !open;
}

function resetMenu() {
    const restoreFocus = mobileLayout.matches && menu.contains(document.activeElement);

    updateMenu(false);

    if (restoreFocus) {
        menuToggle.focus();
    }
}

menuToggle.addEventListener('click', () => {
    updateMenu(!isMenuOpen());
});

menu.addEventListener('click', (event) => {
    if (mobileLayout.matches && event.target.closest('a')) {
        updateMenu(false);
    }
});

header.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isMenuOpen()) {
        updateMenu(false);
        menuToggle.focus();
    }
});

function closeOutsideMenu(event) {
    if (isMenuOpen() && !header.contains(event.target)) {
        updateMenu(false);
    }
}

function updateCurrentLink() {
    for (const link of menu.querySelectorAll('a')) {
        if (link.hash === window.location.hash) {
            link.setAttribute('aria-current', 'location');
        } else {
            link.removeAttribute('aria-current');
        }
    }
}

document.addEventListener('pointerdown', closeOutsideMenu);
document.addEventListener('focusin', closeOutsideMenu);
window.addEventListener('hashchange', updateCurrentLink);
mobileLayout.addEventListener('change', resetMenu);
header.classList.add('menu-enhanced');
resetMenu();
updateCurrentLink();
