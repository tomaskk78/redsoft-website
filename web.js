// Rozbalování menu na mobilu. Bez JavaScriptu zůstává menu vidět celé.
const toggle = document.querySelector('.menu-toggle');
if (toggle) {
	document.documentElement.classList.add('js');
	const set = open => {
		toggle.setAttribute('aria-expanded', String(open));
		toggle.textContent = open ? 'Zavřít' : 'Menu';
	};
	toggle.addEventListener('click', () => set(toggle.getAttribute('aria-expanded') !== 'true'));
	document.addEventListener('keydown', e => e.key === 'Escape' && set(false));
}
