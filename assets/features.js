// Progress, saved answers, reset, solutions and section links. Runs after runtime.js on every chapter page.
// Everything is saved in the reader's own browser (localStorage). Nothing is sent anywhere.
window.courseFeatures = (main, { chapter }) => {
	const store = 'sms-course-v1', el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
	const read = () => { try { return JSON.parse(localStorage.getItem(store) || '{}'); } catch (e) { return {}; } };
	const write = fn => { const S = read(); fn(S[chapter] = S[chapter] || { done: {}, val: {}, n: 0 }); try { localStorage.setItem(store, JSON.stringify(S)); } catch (e) { } };
	const mine = () => ({ done: {}, val: {}, ...(read()[chapter] || {}) });

	// every question and every code exercise, with a name that does not depend on its position in the chapter
	const units = [], names = {};
	main.querySelectorAll('.quiz, .fill, .cq:not(.cq-demo)').forEach(box => {
		const code = box.classList.contains('cq'), head = box.querySelector('.quiz-head'), base = code ? 'code ' + [...box.querySelectorAll('.cq-ln')].slice(0, 2).map(l => l.textContent.replace(/^\d+/, '').trim()).join(' ').slice(0, 60) : (head ? head.textContent.trim() : 'question');
		names[base] = (names[base] || 0) + 1; const id = base + (names[base] > 1 ? ' #' + names[base] : '');
		const kind = code ? 'code' : box.classList.contains('fill') ? 'fill' : box.querySelector('.tf-row') ? 'tf' : box.querySelector('.quiz-num') ? 'num' : 'mcq';
		units.push({ box, id, kind, tries: 0, shown: false });
	});
	const fieldsOf = u => [...u.box.querySelectorAll(u.kind === 'code' ? '.cq-in' : 'input, select')];
	const solved = u => u.kind === 'mcq' ? !!u.box.querySelector('.quiz-opt.right') : u.kind === 'tf' ? [...u.box.querySelectorAll('.tf-row')].every(r => r.classList.contains('right')) :
		u.kind === 'num' ? !!u.box.querySelector('.quiz-fb.yes:not([hidden])') && !u.shown : u.kind === 'fill' ? /All correct/.test(u.box.querySelector('.fill-msg').textContent) && !u.shown : !!u.box.querySelector('.cq-out .admonition.correct') && !u.shown;

	const bar = el('div', 'cp-bar'), fill = el('i'), lab = el('span');
	if (units.length) { const t = el('div', 'cp-track'); t.append(fill); bar.append(t, lab); main.prepend(bar); }
	function draw() {
		const d = mine().done; let n = 0; units.forEach(u => { const ok = !!d[u.id]; n += ok; u.box.classList.toggle('cp-done', ok); });
		fill.style.width = (units.length ? 100 * n / units.length : 0) + '%'; lab.textContent = `${n} of ${units.length} questions solved`;
	}
	write(S => { S.n = units.length; });

	for (const u of units) {
		const fs = fieldsOf(u), start = fs.map(f => f.value), tools = el('div', 'cp-tools');
		const v = mine().val[u.id]; if (Array.isArray(v) && v.length === fs.length) fs.forEach((f, i) => { if (typeof v[i] === 'string') f.value = v[i]; });
		fs.forEach(f => f.addEventListener(f.tagName === 'SELECT' ? 'change' : 'input', () => write(S => { S.val[u.id] = fs.map(x => x.value); })));
		const mo = new MutationObserver(() => { if (solved(u) && !mine().done[u.id]) { write(S => { S.done[u.id] = 1; }); draw(); } });
		mo.observe(u.box, { subtree: true, childList: true, attributes: true, attributeFilter: ['class', 'hidden'] });
		if (u.kind === 'fill' || u.kind === 'code') {
			const host = u.kind === 'code' ? u.box.parentElement : u.box, can = u.kind === 'fill' || typeof host.__solve === 'function';
			if (can) {
				const b = el('button', '', 'Show solution'); b.type = 'button'; b.hidden = true; b.title = 'Available after two incorrect answers'; tools.append(b); u.sol = b;
				const chk = u.kind === 'code' ? u.box.querySelector('.cq-run') : u.box.querySelector('.fill-bar button');
				chk.addEventListener('click', () => { if (u.busy) return; if (!solved(u) && fs.every(f => f.value && f.value !== '0')) { u.tries++; if (u.tries >= 2) b.hidden = false; } });
				b.onclick = () => { u.shown = true; u.busy = true; if (u.kind === 'code') host.__solve(); else { fs.forEach(s => { s.value = s.dataset.ok; }); chk.click(); } u.busy = false; b.hidden = true; };
			}
		}
		const b = el('button', '', 'Reset'); b.type = 'button'; b.title = 'Clear this answer'; tools.append(b);
		b.onclick = () => u.reset(); u.reset = () => {
			u.shown = false; u.tries = 0; if (u.sol) u.sol.hidden = true; fs.forEach((f, i) => { f.value = start[i]; f.classList.remove('right', 'wrong'); });
			u.box.querySelectorAll('.quiz-opt, .tf-row').forEach(x => x.classList.remove('right', 'wrong')); u.box.querySelectorAll('.quiz-fb').forEach(x => { x.hidden = true; }); u.box.querySelectorAll('.tf-fb').forEach(x => { x.style.display = 'none'; }); u.box.querySelectorAll('.ans').forEach(x => { x.hidden = true; });
			const m = u.box.querySelector('.fill-msg'); if (m) m.textContent = ''; const o = u.box.querySelector('.cq-out'); if (o) o.replaceChildren();
			write(S => { delete S.done[u.id]; delete S.val[u.id]; }); draw();
		};
		u.box.append(tools);
	}
	if (units.length) {
		const w = el('div', 'cp-all'), b = el('button', '', 'Reset all answers of this chapter'), y = el('button', '', 'Yes, clear all answers'), n = el('button', '', 'Cancel'); [b, y, n].forEach(x => { x.type = 'button'; }); y.hidden = n.hidden = true;
		b.onclick = () => { b.hidden = true; y.hidden = n.hidden = false; }; n.onclick = () => { b.hidden = false; y.hidden = n.hidden = true; }; y.onclick = () => { units.forEach(u => u.reset()); n.onclick(); }; w.append(b, y, n); main.append(w);
	}
	draw();

	// "Section 3.5" and "Chapter 4" become links with a one-line reminder. References to the lecture notes stay as they are.
	{
		const skip = 'a, script, style, code, pre, h1, h2, h3, textarea, button, select, option, .mc-in, .tex, mjx-container, .fig-tools', re = /\b(Sections?|Chapters?) (\d+(?:\.\d+)*(?:(?:, | and |–)\d+(?:\.\d+)*)*)/g;
		const heads = {}; main.querySelectorAll('h2, h3').forEach(x => { const m = /^(\d+(?:\.\d+)+)/.exec(x.textContent.trim()); if (!m) return; heads[m[1]] = x; const s = el('span'); s.id = 'sec-' + m[1].replace(/\./g, '-'); x.prepend(s); });
		if (/^#sec-[\d-]+$/.test(location.hash)) document.getElementById(location.hash.slice(1))?.scrollIntoView();
		const tip = el('div', 'cp-tip'); tip.hidden = true; tip.setAttribute('role', 'tooltip'); document.body.append(tip);
		const show = a => { tip.textContent = ''; tip.append(el('b', '', a.dataset.t), document.createTextNode(a.dataset.r)); tip.hidden = false; const r = a.getBoundingClientRect(), w = Math.min(320, innerWidth - 16); tip.style.width = w + 'px'; tip.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left)) + 'px'; tip.style.top = (r.bottom + 6 + tip.offsetHeight > innerHeight ? r.top - tip.offsetHeight - 6 : r.bottom + 6) + 'px'; }, hide = () => { tip.hidden = true; };
		const link = (num, isCh) => {
			const ch = num.split('.')[0], R = COURSE.remind[num]; if (!(ch in COURSE.chapters) || (isCh && num.includes('.'))) return null; const same = !isCh && +ch === +chapter; if (same && !heads[num]) return null;
			const a = el('a', 'xref xsec', num); a.href = same ? '#sec-' + num.replace(/\./g, '-') : 'chapter-' + ch + '.html' + (isCh ? '' : '#sec-' + num.replace(/\./g, '-')); a.dataset.sec = num;
			a.dataset.t = isCh ? `Chapter ${ch}: ${COURSE.chapters[ch]}. ` : `Section ${num}. `; a.dataset.r = R || (heads[num] ? heads[num].textContent.replace(/^[\d.]+\s*/, '') : COURSE.chapters[ch]);
			a.addEventListener('mouseenter', () => show(a)); a.addEventListener('focus', () => show(a)); a.addEventListener('mouseleave', hide); a.addEventListener('blur', hide); return a;
		};
		const W = document.createTreeWalker(main, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement.closest(skip) ? NodeFilter.FILTER_REJECT : /Section|Chapter/.test(n.data) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP }), nodes = []; while (W.nextNode()) nodes.push(W.currentNode);
		let inRef = null; main.querySelectorAll('h2').forEach(x => { if (/^(References|Further reading)/.test(x.textContent.trim()) && !inRef) inRef = x; });
		for (const n of nodes) {
			if (inRef && inRef.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_FOLLOWING) continue; const out = [], t = n.data; let last = 0, m, hit = false; re.lastIndex = 0;
			while ((m = re.exec(t))) { if (/lecture notes[^.;)]*$/.test(t.slice(0, m.index))) continue; const isCh = m[1].startsWith('C'), parts = [m[1] + ' ']; for (const p of m[2].split(/(, | and |–)/)) { const a = /^\d/.test(p) && link(p, isCh); if (a) hit = true; parts.push(a || p); } out.push(t.slice(last, m.index), ...parts); last = m.index + m[0].length; }
			if (hit) { out.push(t.slice(last)); n.replaceWith(...out); }
		}
	}
};
