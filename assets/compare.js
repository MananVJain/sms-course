// "compare" below a figure: two live copies of the same figure side by side, each with its own settings
(() => {
	'use strict';
	const LIST = new Set('0.5 1.28 1.29 1.30 1.31 2.1 2.7 2.11 3.4 3.11 3.12 4.2 4.3 4.4 4.6 5.5 5.10 6.4 6.9 6.10 7.4 7.7 7.8 7.9'.split(' '));
	const add = (p, tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; p.append(e); return e; };
	// name, opts: the call of the figure; title: "Figure 7.7"; state: the present settings, used for both copies
	const compare = (name, opts, title, state) => {
		const back = document.activeElement, box = add(document.body, 'div', 'cmp'); box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', title + ': two settings');
		let end; const gone = new Promise(r => { end = r; });
		const bar = add(box, 'div', 'cmp-bar'); add(bar, 'b', '', title);
		const start = add(bar, 'button', 'cmp-start', 'Start both'), close = add(bar, 'button', 'cmp-x', 'Close'); start.type = close.type = 'button';
		const row = add(box, 'div', 'cmp-row'), sides = ['Left', 'Right'].map(t => { const s = add(row, 'section', 'cmp-side'); s.setAttribute('aria-label', t); const w = add(s, 'div', 'mcw'), m = add(w, 'div', 'mc-in'); window.MC[name](m, { ...opts }, gone); return w; });
		sides.forEach(w => window.__figTools.applyState(w, state));
		const runs = () => sides.map(w => [...w.querySelectorAll('button')].find(b => b.offsetParent && (b.classList.contains('mc-play') || /^[▶❚]/.test(b.textContent.trim())))).filter(Boolean);
		start.onclick = () => runs().forEach(b => b.click()); setTimeout(() => { start.hidden = !runs().length; }, 300);
		const leave = () => { end(); box.remove(); document.documentElement.classList.remove('cmp-on'); removeEventListener('keydown', key, true); back?.focus({ preventScroll: true }); };
		const key = e => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); leave(); } else if (e.key === 'Tab') { const f = [...box.querySelectorAll('button, select, input, textarea, a[href]')].filter(b => b.offsetParent && !b.disabled), i = f.indexOf(document.activeElement); if (e.shiftKey ? i <= 0 : i === f.length - 1 || i < 0) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); } } };
		close.onclick = leave; addEventListener('keydown', key, true); document.documentElement.classList.add('cmp-on'); close.focus();
	};
	// course pages: one more button in the tools of the figures of the list
	const main = document.querySelector('main.nb');
	if (main) main.querySelectorAll('.mcw[id^="fig-"]').forEach(fig => {
		const no = fig.id.slice(4).replace('-', '.'), tools = fig.querySelector('.fig-tools'), s = fig.parentElement.querySelector('script[type="text/pluto"]'), m = s && /window\.MC\.(\w+)\(root, (\{[^]*\}), invalidation\)/.exec(s.textContent);
		if (!LIST.has(no) || !tools || !m) return;
		const b = document.createElement('button'); b.type = 'button'; b.textContent = 'compare'; b.title = 'Show two copies of this figure side by side'; tools.firstChild.after(b);
		b.onclick = () => compare(m[1], new Function('return ' + m[2])(), 'Figure ' + no, window.__figTools.stateOf(fig));
	});
})();
