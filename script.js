const menuButton = document.querySelector('.mobile-menu-btn');
const menu = document.querySelector('#menu-principal');

function setMenuOpen(open) {
    menu.classList.toggle('is-open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
}

menuButton.addEventListener('click', () => {
    setMenuOpen(!menu.classList.contains('is-open'));
});

menu.addEventListener('click', event => {
    if (event.target.closest('a')) setMenuOpen(false);
});

document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.classList.contains('is-open')) {
        setMenuOpen(false);
        menuButton.focus();
    }
});

window.matchMedia('(max-width: 768px)').addEventListener('change', () => setMenuOpen(false));
