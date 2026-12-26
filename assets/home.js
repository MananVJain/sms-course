// Moving pictures of the home page: for each chapter, small random experiments on its topics, one after the other.
(() => {
	const BL = '#4477AA', OR = '#EE7733', GN = '#228833', PU = '#AA3377', TE = '#009988', RD = '#CC3311', SK = '#8fb8d8', NAVY = '#16294a', GREY = '#c9ced6';
	const U = Math.random, G = () => Math.sqrt(-2 * Math.log(1 - U())) * Math.cos(2 * Math.PI * U()), P2 = 2 * Math.PI, ease = t => t * t * (3 - 2 * t);
	const W = 240, H = 130;   // every scene is drawn in these units
	const dot = (x, X, Y, r, c, a = 1) => { x.globalAlpha = a; x.fillStyle = c; x.beginPath(); x.arc(X, Y, r, 0, P2); x.fill(); x.globalAlpha = 1; };
	const line = (x, pts, c, w = 2, a = 1, dash = []) => { x.globalAlpha = a; x.strokeStyle = c; x.lineWidth = w; x.lineJoin = 'round'; x.lineCap = 'round'; x.setLineDash(dash); x.beginPath(); pts.forEach(p => x.lineTo(p[0], p[1])); x.stroke(); x.setLineDash([]); x.globalAlpha = 1; };
	const curve = (f, a = 8, b = 232, n = 120) => Array.from({ length: n + 1 }, (_, i) => { const X = a + (b - a) * i / n; return [X, f(X)]; });
	const fill = (x, pts, base, c, a) => { x.globalAlpha = a; x.fillStyle = c; x.beginPath(); x.moveTo(pts[0][0], base); pts.forEach(p => x.lineTo(p[0], p[1])); x.lineTo(pts[pts.length - 1][0], base); x.fill(); x.globalAlpha = 1; };
	const g = (m, s) => X => Math.exp(-(((X - m) / s) ** 2) / 2), base = 118;
	const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), axis = (x, a = 4, b = 236, y = base) => line(x, [[a, y], [b, y]], NAVY, 1.2), bar = (x, X, w, h, c, a = 0.6, y = base) => { x.globalAlpha = a; x.fillStyle = c; x.fillRect(X, y - h, w, h); x.globalAlpha = 1; };
	const cloud = (T, rgb = [68, 119, 170], al = 190) => { const c = document.createElement('canvas'); c.width = W; c.height = H; const y = c.getContext('2d'), im = y.createImageData(W, H); for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) im.data.set([...rgb, al * Math.min(1, T(i, j))], 4 * (j * W + i)); y.putImageData(im, 0, 0); return c; };
	// S[k]: the topics of chapter k, shown one after the other. A scene has step(dt in s) and draw(context) and lasts T seconds.
	const S = [
		[   // Chapter 0: a Galton board; many random walks; the average of many rolls; a plucked string
		() => {
			const n = 9, cnt = new Array(n + 1).fill(0), balls = []; let next = 0, t = 0; const X = (r, k) => 120 + (k - r / 2) * 17, Y = r => 9 + r * 6.6;
			return { T: 11, step(dt) { t += dt; while (t > next && t < 9.6) { next += 0.055; const p = [0]; for (let r = 0; r < n; r++) p.push(p[r] + (U() < 0.5)); balls.push({ p, s: 0 }); } for (const b of balls) { b.s += dt * 9; if (b.s >= n + 1 && !b.d) { b.d = 1; cnt[b.p[n]]++; } } while (balls.length && balls[0].d) balls.shift(); },
				draw(x) { const m = Math.max(16, ...cnt); cnt.forEach((c, k) => bar(x, X(n, k) - 7, 14, c / m * 50, BL, 0.85, 125)); for (let r = 0; r < n; r++) for (let k = 0; k <= r; k++) dot(x, X(r, k), Y(r), 1.5, NAVY, 0.45); line(x, [[36, 125], [204, 125]], NAVY, 1.2);
					for (const b of balls) { const r = Math.min(n, Math.floor(b.s)), f = Math.min(1, b.s - r); if (r < n) dot(x, X(r, b.p[r]) + (X(r + 1, b.p[r + 1]) - X(r, b.p[r])) * f, Y(r) - 3 + 6.6 * f - 3.5 * Math.sin(Math.PI * f), 2.7, OR); else dot(x, X(n, b.p[n]), Y(n) - 3 + (122 - Y(n) - cnt[b.p[n]] / m * 50) * f * f, 2.7, OR); } } };
		},
		() => {
			const N = 90, w = Array.from({ length: 60 }, () => { const p = [0]; for (let i = 0; i < N; i++) p.push(p[i] + (U() < 0.5 ? -1 : 1)); return p; }), X = i => 8 + i * 2, Y = v => 65 - v * 2; let t = 0;
			return { T: 9, step(dt) { t += dt; }, draw(x) { const n = clamp(t / 5.5) * N, m = Math.floor(n), env = k => Array.from({ length: m + 1 }, (_, i) => [X(i), Y(k * Math.sqrt(i))]); fill(x, [...env(2), ...env(-2).reverse()], 65, BL, 0.13); w.forEach((p, i) => line(x, p.slice(0, m + 1).map((v, j) => [X(j), Y(v)]), i ? BL : OR, i ? 0.8 : 2, i ? 0.22 : 1)); const L = X(m); w.forEach((p, i) => dot(x, L, Y(p[m]), i ? 1.5 : 3, i ? BL : OR, i ? 0.5 : 1));
				const c = {}; w.forEach(p => { const b = Math.round(p[m] / 4); c[b] = (c[b] || 0) + 1; }); const a = clamp((t - 5) / 0.8); for (const b in c) { x.globalAlpha = 0.8 * a; x.fillStyle = BL; x.fillRect(194, Y(b * 4) - 3.4, c[b] * 2.6 * a, 6.8); } x.globalAlpha = 1; } };
		},
		() => {
			const N = 400, r = Array.from({ length: 5 }, () => { let s = 0; const o = []; for (let i = 1; i <= N; i++) { s += Math.floor(6 * U()) - 2.5; o.push(s / i); } return o; }), X = i => 8 + 224 * Math.log(i) / Math.log(N), Y = v => 65 - v * 21; let t = 0;
			return { T: 8, step(dt) { t += dt; }, draw(x) { const m = Math.max(2, Math.floor(Math.exp(clamp(t / 5.5) * Math.log(N)))), e = s => Array.from({ length: 81 }, (_, i) => [8 + 2.8 * i, Y(s * 3.42 / Math.sqrt(Math.exp(i / 80 * Math.log(N))))].map((v, k) => k ? clamp(v, 3, 127) : v)); fill(x, [...e(1), ...e(-1).reverse()], 65, OR, 0.15); line(x, [[8, 65], [232, 65]], BL, 1.8, 1, [5, 4]); r.forEach((o, k) => { const p = o.slice(0, m).map((v, i) => [X(i + 1), Y(v)]); line(x, p, k ? OR : NAVY, k ? 1.4 : 2.2, k ? 0.65 : 1); dot(x, ...p[p.length - 1], k ? 2 : 3.2, k ? OR : NAVY); }); } };
		},
		() => {
			const n = 56; let b = Array.from({ length: n }, () => 2 * U() - 1), t = 0, q = 0, ph = 0;
			return { T: 8, step(dt) { t += dt; ph += dt * 20; q += dt * (t < 1.3 ? 0 : 26); while (q > 1) { q--; const m = b.reduce((s, v) => s + v, 0) / n; b = b.map((v, i) => 0.5 * (v + b[(i + 1) % n]) - m); } }, draw(x) { const m = Math.max(...b.map(Math.abs)), k = 50 * Math.exp(-0.06 * t) / m, p = Array.from({ length: 2 * n + 1 }, (_, i) => [8 + i * 2, 65 - k * b[(i + Math.floor(ph)) % n]]); line(x, [[4, 65], [236, 65]], GREY, 1.2); const s = clamp((t - 1.3) / 3); line(x, p, OR, 2.4, 1 - s); line(x, p, BL, 2.4, s); } };
		},
		],
		[   // Chapter 1: density; CDF; two variables; the central limit theorem
		() => {
			const nb = 23, c = new Array(nb).fill(0), f = X => base - 92 * g(120, 38)(X); let t = 0, n = 0, d = [];
			return { T: 9, step(dt) { t += dt; const w = Math.min(4000, Math.floor(4 * Math.exp(t * 0.75))); while (n < w) { const X = 120 + 38 * G(), b = Math.floor((X - 5) / 10); if (b >= 0 && b < nb) c[b]++; n++; d.push(X); if (d.length > 26) d.shift(); } },
				draw(x) { const k = 92 * 38 * Math.sqrt(P2) / 10 / Math.max(n, 1); c.forEach((v, b) => { const hh = Math.min(104, v * k); x.fillStyle = OR; x.globalAlpha = 0.6; x.fillRect(5.6 + b * 10, base - hh, 8.8, hh); x.globalAlpha = 1; }); line(x, curve(f), BL, 2.4); d.forEach((X, i) => line(x, [[X, base + 3], [X, base + 9]], OR, 1.4, (i + 1) / d.length)); line(x, [[4, base], [236, base]], NAVY, 1.2); } };
		},
		() => {
			const f = X => 40 * g(76, 20)(X) + 26 * g(158, 26)(X), F = [0]; for (let i = 0; i < 224; i++) F.push(F[i] + f(8 + i)); const Z = F[224]; let t = 0;
			return { T: 8, step(dt) { t += dt; }, draw(x) { const u = ease(clamp((t - 0.5) / 5.6)), n = Math.round(224 * u), X = 8 + n; fill(x, curve(f, 8, X, Math.max(2, n >> 1)).map(p => [p[0], 122 - p[1]]), 122, BL, 0.35); line(x, curve(X => 122 - f(X)), BL, 2.4); axis(x, 4, 236, 122); axis(x, 4, 236, 66); line(x, [[8, 10], [232, 10]], GREY, 1.1, 1, [4, 4]); line(x, F.slice(0, n + 1).map((v, i) => [8 + i, 66 - 56 * v / Z]), OR, 2.6); line(x, [[X, 122], [X, 66 - 56 * F[n] / Z]], NAVY, 1.1, 0.6, [3, 3]); dot(x, X, 122 - f(X), 3.4, BL); dot(x, X, 66 - 56 * F[n] / Z, 4, OR); } };
		},
		() => {
			const d = [], A = new Array(20).fill(0), B = new Array(12).fill(0); let t = 0, q = 0;
			return { T: 9, step(dt) { t += dt; q += dt * Math.min(130, 12 + 22 * t); while (q > 1) { q--; const a = G(), b = 0.72 * a + 0.694 * G(), X = 92 + 30 * a, Y = 80 - 17 * b; if (X < 8 || X > 176 || Y < 34 || Y > 126) continue; d.push([X, Y]); A[Math.floor((X - 8) / 8.4)]++; B[Math.floor((Y - 34) / 7.7)]++; } }, draw(x) { d.forEach((p, i) => dot(x, p[0], p[1], 1.5, OR, 0.5)); const n = Math.max(40, d.length); A.forEach((v, i) => v !== undefined && bar(x, 8.4 + 8.4 * i, 7.6, 110 * v / n, BL, 0.75, 28)); B.forEach((v, i) => { x.globalAlpha = 0.75; x.fillStyle = GN; x.fillRect(184, 34.4 + 7.7 * i, 230 * v / n, 6.9); x.globalAlpha = 1; }); line(x, [[8, 30], [176, 30]], NAVY, 1.2); line(x, [[182, 34], [182, 126]], NAVY, 1.2);
				const v = 92 + 52 * Math.sin(t * 0.9), c = 0.72 * (v - 92) / 30; line(x, [[v, 33], [v, 127]], PU, 1, 0.5); const p = Array.from({ length: 47 }, (_, i) => { const Y = 34 + 2 * i; return [v + 26 * g(c, 0.694)((80 - Y) / 17), Y]; }); line(x, p, PU, 2.2); } };
		},
		() => {
			const die = [6, 1, 2, 1, 2, 6].map(v => v / 18), K = [die]; for (let k = 1; k < 12; k++) { const a = K[k - 1], o = new Array(a.length + 5).fill(0); a.forEach((v, i) => die.forEach((w, j) => (o[i + j] += v * w))); K.push(o); } const mu = die.reduce((s, v, i) => s + i * v, 0), sd = Math.sqrt(die.reduce((s, v, i) => s + (i - mu) ** 2 * v, 0)); let t = 0;
			return { T: 9, step(dt) { t += dt; }, draw(x) { const k = Math.min(11, Math.floor(t / 0.62)), r = sd * Math.sqrt(k + 1), w = 32 / r; K[k].forEach((p, i) => { const X = 120 + (i - (k + 1) * mu) * w; if (X > 0 && X < 240) bar(x, X - w * 0.44, w * 0.88, Math.min(112, p * r * 230), OR, 0.65); }); line(x, curve(X => base - 230 * 0.3989 * g(120, 32)(X)), BL, 2.4, clamp((t - 2) / 2)); axis(x); } };
		},
		],
		[   // Chapter 2: a generator as a clock; inversion; accept–reject; a galaxy
		() => {
			const m = 31, P = Array.from({ length: m }, (_, i) => [120 + 56 * Math.sin(P2 * i / m), 65 - 56 * Math.cos(P2 * i / m)]), z = [1]; for (let i = 0; i < 30; i++) z.push(3 * z[i] % m); let t = 0;
			return { T: 9, step(dt) { t += dt; }, draw(x) { const q = Math.min(30, t / 0.24), n = Math.floor(q), f = ease(clamp((q - n) * 1.3)); P.forEach(p => dot(x, p[0], p[1], 2.2, NAVY, 0.4)); for (let i = 0; i < n; i++) line(x, [P[z[i]], P[z[i + 1]]], BL, 1.3, 0.35 + 0.65 * (i / Math.max(n, 1)) ** 3); for (let i = 0; i <= n; i++) dot(x, ...P[z[i]], 3, OR); if (n < 30) { const a = P[z[n]], b = P[z[n + 1]], p = [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]; line(x, [a, p], OR, 2); dot(x, ...p, 4, OR); } } };
		},
		() => {
			const f = X => g(80, 17)(X) + 0.75 * g(162, 22)(X), F = [0]; for (let i = 0; i < 210; i++) F.push(F[i] + f(22 + i)); const Z = F[210], c = new Array(30).fill(0), Yc = v => 78 - 70 * v; let t = 0, q = 0, n = 0, d = [];
			return { T: 11, step(dt) { t += dt; q += dt * (t < 3 ? 1.6 : 1.6 + 9 * (t - 3)); while (q > 1) { q--; const u = U(), i = Math.max(0, F.findIndex(v => v >= u * Z)); d.push({ u, X: 22 + i, a: 0 }); } d.forEach(e => { e.a += dt * 1.5; if (e.a >= 2 && !e.d) { e.d = 1; c[Math.min(29, Math.floor((e.X - 22) / 7))]++; n++; } }); d = d.filter(e => !e.d); }, draw(x) { c.forEach((v, i) => bar(x, 22.4 + 7 * i, 6.2, Math.min(40, 250 * v / Math.max(n, 25)), OR, 0.65, 124)); line(x, [[22, 6], [22, 78]], NAVY, 1.2); axis(x, 22, 234, 124); line(x, F.map((v, i) => [22 + i, Yc(v / Z)]), BL, 2.4);
				for (const e of d) { const y = Yc(e.u), h = clamp(e.a), v = clamp(e.a - 1), X = 22 + (e.X - 22) * ease(h), al = d.length > 25 ? 0.35 : 0.8; line(x, [[22, y], [X, y]], PU, 1.2, al); if (v) line(x, [[e.X, y], [e.X, y + (124 - y) * v * v]], PU, 1.2, al); dot(x, X, y + (124 - y) * v * v, 2.8, PU); } } };
		},
		() => {
			const f = X => 88 * g(78, 24)(X) + 52 * g(166, 26)(X), p = curve(X => base - f(X)); let t = 0, d = [], q = 0;
			return { T: 9, step(dt) { t += dt; q += dt * Math.min(60, 8 + 6 * t); while (q > 1) { q--; const X = 8 + 224 * U(), Y = 98 * U(); d.push({ X, Y: base - Y, ok: Y < f(X), a: 0 }); } d.forEach(e => (e.a += dt)); d = d.filter(e => e.ok || e.a < 0.9); if (d.length > 700) d.shift(); },
				draw(x) { fill(x, p, base, BL, 0.08); line(x, [[8, base - 98], [232, base - 98]], GREY, 1.3, 1, [4, 4]); for (const e of d) if (e.ok) dot(x, e.X, e.Y, 1.8 + Math.max(0, 1.6 - 5 * e.a), GN, 0.8); else { const a = 1 - e.a / 0.9; line(x, [[e.X - 2.4, e.Y - 2.4], [e.X + 2.4, e.Y + 2.4]], RD, 1.4, a); line(x, [[e.X + 2.4, e.Y - 2.4], [e.X - 2.4, e.Y + 2.4]], RD, 1.4, a); } line(x, p, BL, 2.4); line(x, [[4, base], [236, base]], NAVY, 1.2); } };
		},
		() => {
			const s = []; let t = 0, q = 0;
			return { T: 9, step(dt) { t += dt; q += dt * 260; while (q > 1 && s.length < 1500) { q--; const r = Math.min(4, -Math.log(1 - U())), a = P2 * Math.floor(2 * U()) / 2 + 2.3 * Math.log(r + 0.12) + 0.26 * G(); s.push([r * 27, a, 0.7 + 1.1 * U() * U(), U()]); } }, draw(x) { dot(x, 120, 65, 9, OR, 0.18); for (const [r, a, z, c] of s) { const b = a + 0.16 * t, X = 120 + r * Math.cos(b), Y = 65 + 0.52 * r * Math.sin(b); dot(x, X, Y, z, c < 0.24 ? OR : c < 0.5 ? SK : BL, 0.8); } } };
		},
		],
		[   // Chapter 3: a walk on three states; two starts, one long-run distribution; a melody
		() => {
			const N = [[58, 32], [182, 32], [120, 102]], c = [NAVY, BL, SK], P = [[0.6, 0.25, 0.15], [0.35, 0.5, 0.15], [0.2, 0.2, 0.6]], w = Array.from({ length: 26 }, () => ({ s: 0, to: 0, f: U(), dx: 9 * (U() - 0.5) * 2, dy: 9 * (U() - 0.5) * 2 })); const nx = s => { let u = U(); for (let j = 0; j < 3; j++) { u -= P[s][j]; if (u < 0) return j; } return 2; };
			const at = (a, b, f) => { const [p, q] = [N[a], N[b]], mx = (p[0] + q[0]) / 2 + (q[1] - p[1]) * 0.22, my = (p[1] + q[1]) / 2 - (q[0] - p[0]) * 0.22, k = 1 - f; return [k * k * p[0] + 2 * k * f * mx + f * f * q[0], k * k * p[1] + 2 * k * f * my + f * f * q[1]]; };
			return { T: 9, step(dt) { for (const e of w) { e.f += dt * 0.75; if (e.f >= 1) { e.f = 0; e.s = e.to; e.to = nx(e.s); } } },
				draw(x) { for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) if (a !== b) { line(x, Array.from({ length: 21 }, (_, i) => at(a, b, i / 20)), GN, 1.1, 0.55); const [p, q] = [at(a, b, 0.62), at(a, b, 0.55)], an = Math.atan2(p[1] - q[1], p[0] - q[0]); line(x, [[p[0] - 6 * Math.cos(an - 0.5), p[1] - 6 * Math.sin(an - 0.5)], p, [p[0] - 6 * Math.cos(an + 0.5), p[1] - 6 * Math.sin(an + 0.5)]], GN, 1.4, 0.8); }
					N.forEach((p, i) => { dot(x, p[0], p[1], 18, '#fff'); dot(x, p[0], p[1], 18, c[i], 0.2); x.strokeStyle = c[i]; x.lineWidth = 2.2; x.beginPath(); x.arc(p[0], p[1], 18, 0, P2); x.stroke(); }); for (const e of w) { const f = e.s === e.to ? 0 : ease(Math.max(0, Math.min(1, (e.f - 0.3) / 0.6))), p = at(e.s, e.to, f); dot(x, p[0] + e.dx, p[1] + e.dy, 2.7, OR, 0.95); } } };
		},
		() => {
			const P = [[0.8, 0.15, 0.05], [0.2, 0.7, 0.1], [0.1, 0.25, 0.65]], run = p => { const o = [p]; for (let n = 0; n < 24; n++) o.push(p = [0, 1, 2].map(j => p.reduce((s, v, i) => s + v * P[i][j], 0))); return o; }, A = run([1, 0, 0]), B = run([0, 0, 1]), c = [BL, OR, GN]; let t = 0;
			return { T: 8, step(dt) { t += dt; }, draw(x) { const q = clamp(t / 5.5) * 24, n = Math.floor(q), at = (R, j, i) => [10 + 150 * i / 24, 120 - 110 * (R[Math.floor(i)][j] + (R[Math.min(24, Math.floor(i) + 1)][j] - R[Math.floor(i)][j]) * (i % 1))]; line(x, [[10, 6], [10, 120], [162, 120]], NAVY, 1.2);
				c.forEach((k, j) => { line(x, [[10, 120 - 110 * A[24][j]], [236, 120 - 110 * A[24][j]]], k, 1, 0.35, [3, 4]); [A, B].forEach((R, w) => { const p = []; for (let i = 0; i <= n; i++) p.push(at(R, j, i)); p.push(at(R, j, q)); line(x, p, k, 2.3, 1, w ? [2, 4] : []); dot(x, ...p[p.length - 1], 2.8, k); const h = 120 - p[p.length - 1][1]; bar(x, 174 + j * 11 + w * 34 - (w ? 2 : 0), 9, h, k, w ? 0.45 : 0.85, 120); }); }); line(x, [[172, 120], [238, 120]], NAVY, 1.2); } };
		},
		() => {
			const st = [-1, -1, 1, 1, -2, 2, 0], Y = v => 98 - 7.5 * v; let v = 3, N = [];
			const add = X => { v = clamp(v + st[Math.floor(U() * st.length)], 0, 8); N.push({ v, X, l: U() < 0.35 }); };
			for (let X = 40; X < 232; X += 25) add(X);
			return { T: 9, step(dt) { N.forEach(e => (e.X -= 25 * dt)); N = N.filter(e => e.X > 6); if (N[N.length - 1].X < 215) add(N[N.length - 1].X + 25); }, draw(x) { for (let i = 0; i < 5; i++) line(x, [[4, 90.5 - 15 * i], [236, 90.5 - 15 * i]], GREY, 1.2); N.forEach((e, i) => { const y = Y(e.v), a = clamp((e.X - 6) / 18) * clamp((238 - e.X) / 14), up = e.v < 5, k = e.X < 124 ? OR : NAVY; if (i) line(x, [[N[i - 1].X, Y(N[i - 1].v)], [e.X, y]], BL, 1.1, 0.35 * a, [3, 3]); x.globalAlpha = a; x.fillStyle = k; x.save(); x.translate(e.X, y); x.rotate(-0.35); x.beginPath(); x.ellipse(0, 0, 6.6, 4.7, 0, 0, P2); x.fill(); x.restore(); x.globalAlpha = 1; line(x, up ? [[e.X + 5.7, y - 1], [e.X + 5.7, y - 32]] : [[e.X - 5.7, y + 1], [e.X - 5.7, y + 32]], k, 1.6, a); }); } };
		},
		],
		[   // Chapter 4: the area of a snowflake with its running estimate; an integral from heights; importance sampling
		() => {
			let K = [[65, 9], [113.5, 93], [16.5, 93]]; for (let d = 0; d < 3; d++) K = K.flatMap((p, i) => { const q = K[(i + 1) % K.length], u = [(q[0] - p[0]) / 3, (q[1] - p[1]) / 3], a = [p[0] + u[0], p[1] + u[1]], b = [p[0] + 2 * u[0], p[1] + 2 * u[1]]; return [p, a, [a[0] + u[0] / 2 + u[1] * 0.866, a[1] + u[1] / 2 - u[0] * 0.866], b]; });
			let A = 0; K.forEach((p, i) => { const q = K[(i + 1) % K.length]; A += p[0] * q[1] - q[0] * p[1]; }); const F = Math.abs(A) / 2 / 13924, ins = (X, Y) => { let c = false; for (let i = 0, j = K.length - 1; i < K.length; j = i++) if ((K[i][1] > Y) !== (K[j][1] > Y) && X < (K[j][0] - K[i][0]) * (Y - K[i][1]) / (K[j][1] - K[i][1]) + K[i][0]) c = !c; return c; };
			const d = [], e = []; let t = 0, q = 0, h = 0;
			return { T: 10, step(dt) { t += dt; q += dt * Math.min(170, 8 + 5 * t * t); while (q > 1 && d.length < 900) { q--; const X = 6 + 118 * U(), Y = 6 + 118 * U(), k = ins(X, Y); h += k; d.push([X, Y, k, t]); e.push(h / d.length); } }, draw(x) { K.forEach((p, i) => i ? x.lineTo(...p) : (x.beginPath(), x.moveTo(...p))); x.closePath(); x.fillStyle = BL; x.globalAlpha = 0.14; x.fill(); x.globalAlpha = 1; for (const p of d) dot(x, p[0], p[1], 1.4 + Math.max(0, 1.8 - 5 * (t - p[3])), p[2] ? OR : NAVY, p[2] ? 0.85 : 0.28); line(x, [...K, K[0]], BL, 1.8); x.strokeStyle = GN; x.lineWidth = 1.6; x.strokeRect(6, 6, 118, 118);
				const Xn = i => 138 + 98 * Math.log(i) / Math.log(900), Y = v => 65 - 150 * (v - F); line(x, [[136, 65], [237, 65]], BL, 1.8, 1, [5, 4]); if (e.length) { const p = e.map((v, i) => [Xn(i + 1), clamp(Y(v), 4, 126)]); line(x, p, OR, 2.2); dot(x, ...p[p.length - 1], 3.4, OR); } } };
		},
		() => {
			const f = X => 16 + 78 * g(82, 30)(X) + 34 * g(178, 26)(X); let ex = 0; for (let X = 8; X < 232; X++) ex += f(X) / 224; let t = 0, q = 0.9, s = 0, n = 0, d = [];
			return { T: 9, step(dt) { t += dt; q += dt * (1.5 + 2.6 * t); while (q > 1) { q--; const X = 8 + 224 * U(); d.push([X, 0]); s += f(X); n++; } d.forEach(e => (e[1] += dt)); }, draw(x) { const m = s / Math.max(1, n); fill(x, curve(X => base - f(X)), base, BL, 0.1); d.forEach(([X, a]) => { const e = ease(clamp(a * 3)); line(x, [[X, base], [X, base - f(X) * e]], OR, 1.6, 0.25 + 0.75 * Math.max(0, 1 - a / 1.5)); dot(x, X, base - f(X) * e, 1.8 + 1.4 * Math.max(0, 1 - a), OR); }); line(x, curve(X => base - f(X)), BL, 2.4); line(x, [[8, base - ex], [232, base - ex]], BL, 1.3, 0.8, [5, 4]); if (n) { line(x, [[8, base - m], [232, base - m]], PU, 2.4); } axis(x); } };
		},
		() => {
			const f = X => 88 * g(72, 13)(X), F = 88 * 13 * Math.sqrt(P2), n = 16, qs = [() => 8 + 134 * U(), () => 72 + 17 * G()], qd = [() => 1 / 134, X => g(72, 17)(X) / 17 / Math.sqrt(P2)], c = [0, 1].map(() => new Array(21).fill(0)); let t = 0, w = 0, k = 0, tk = [];
			const est = z => { let s = 0; tk = []; for (let i = 0; i < n; i++) { const X = qs[z](); tk.push(X); s += f(X) / qd[z](X); } return s / n / F; };
			return { T: 11, step(dt) { t += dt; w = t < 5.5 ? 0 : 1; k += dt * 16; while (k > 1) { k--; const e = est(w), b = Math.floor((e - 0.0) / 2 * 21); if (b >= 0 && b < 21) c[w][b]++; } }, draw(x) { fill(x, curve(X => base - f(X), 8, 142), base, BL, 0.1); const u = ease(clamp((t - 5.3) / 0.7)); line(x, curve(X => base - (1 - u) * 22 - u * 64 * g(72, 17)(X), 8, 142), GN, 2, 1, [5, 4]); tk.forEach(X => { if (X > 6 && X < 143) { line(x, [[X, base], [X, base - f(X)]], OR, 1.2, 0.5); dot(x, X, base - f(X), 2.3, OR); } }); line(x, curve(X => base - f(X), 8, 142), BL, 2.4); axis(x, 4, 146);
				c.forEach((h, z) => { const M = h.reduce((a, b) => a + b, 0) || 1; h.forEach((v, i) => { x.globalAlpha = 0.75; x.fillStyle = z ? GN : GREY; x.fillRect(160, 6 + 5.3 * i, Math.min(76, 170 * v / Math.max(M, 20)), 4.7); x.globalAlpha = 1; }); }); line(x, [[158, 61.6], [237, 61.6]], BL, 1.2, 0.8, [4, 3]); line(x, [[158, 5], [158, 118]], NAVY, 1.2); } };
		},
		],
		[   // Chapter 5: mirrored pairs; from points to lines; the spread of the three estimators
		() => {
			const f = X => base - 14 - 84 * ((X - 8) / 224) ** 2; let u = 0.15, a = 0, old = [];
			return { T: 8.4, step(dt) { a += dt; if (a > 1.7) { old.push(u); if (old.length > 7) old.shift(); a = 0; u = 0.03 + 0.94 * U(); } },
				draw(x) { line(x, curve(f), BL, 2.4); const X = u => 8 + 224 * u; old.forEach((v, i) => { const al = 0.08 + 0.3 * i / old.length; [v, 1 - v].forEach((w, k) => { line(x, [[X(w), base], [X(w), f(X(w))]], k ? TE : OR, 1.2, al); dot(x, X(w), f(X(w)), 2.6, k ? TE : OR, al * 1.5); }); });
					const e = ease(Math.min(1, a / 0.5)), m = ease(Math.max(0, Math.min(1, (a - 0.45) / 0.5))), p = X(u), q = X(u + (1 - 2 * u) * m), fa = f(p), fb = f(X(1 - u)); line(x, [[p, base], [p, base + (fa - base) * e]], OR, 1.8); dot(x, p, base + (fa - base) * e, 4.6, OR); if (a > 0.45) { line(x, [[q, base], [q, f(q)]], TE, 1.8); dot(x, q, f(q), 4.6, TE); } if (a > 1) { const k = Math.min(1, (a - 1) / 0.25), y = (fa + fb) / 2; line(x, [[p, y], [X(1 - u), y]], PU, 2.2, k); dot(x, (p + X(1 - u)) / 2, y, 3.8, PU, k); }
					line(x, [[4, base], [236, base]], NAVY, 1.2); } };
		},
		() => {
			const f = X => 26 + 34 * ((X - 8) / 224) + 34 * g(150, 36)(X); let t = 0, d = Array.from({ length: 13 }, (_, i) => ({ X: 14 + 212 * (i + 0.15 + 0.7 * U()) / 13, u: U(), h: 0.12 * i }));
			return { T: 9, step(dt) { t += dt; }, draw(x) { const p = curve(X => base - f(X)); fill(x, p, base, BL, 0.15); d.forEach(e => { const a = clamp((t - e.h) * 3), v = ease(clamp((t - 3 - e.h) * 1.6)), y = base - 108 * e.u, top = base - f(e.X), ok = y > top; if (a <= 0) return; if (v > 0) { line(x, [[e.X, y + (base - y) * v], [e.X, y + (top - y) * v]], PU, 2.6); dot(x, e.X, y + (top - y) * v, 3.2, PU); } if (v < 1) dot(x, e.X, y, 3.4 * a, ok ? OR : '#8b93a0', 1 - v); }); line(x, p, BL, 2.4); axis(x); } };
		},
		() => {
			const sd = [40, 24, 14], c = [GREY, TE, PU], h = sd.map(() => new Array(56).fill(0)); let t = 0, q = 0, n = [0, 0, 0];
			return { T: 9, step(dt) { t += dt; const k = Math.min(2, Math.floor(t / 2.4)); if (t < 7.6) q += dt * 700; while (q > 1) { q--; const b = Math.floor((120 + sd[k] * G()) / 4.3); if (b >= 0 && b < 56) h[k][b]++; n[k]++; } }, draw(x) { h.forEach((H, k) => { H.forEach((v, b) => bar(x, 4.3 * b, 3.8, v * 0.5, c[k], k ? 0.7 : 0.9)); }); line(x, [[120, 4], [120, base]], BL, 1.6, 1, [5, 4]); axis(x); } };
		},
		],
		[   // Chapter 6: Gibbs steps with their conditional distributions; a curved target; many starts, one target
		() => {
			const r = 0.8, sx = 38, sy = 21, q = Math.sqrt(1 - r * r), c = cloud((X, Y) => { const a = (X - 120) / sx, b = (65 - Y) / sy; return Math.exp(-(a * a - 2 * r * a * b + b * b) / 2 / q / q); }); let p = [-2.1, 1.2], n = null, h = true, a = 0, pts = [], tr = [p.slice()]; const X = v => 120 + sx * v, Y = v => 65 - sy * v, draw1 = () => { n = p.slice(); n[h ? 0 : 1] = r * p[h ? 1 : 0] + q * G(); }; draw1();
			return { T: 11, step(dt) { a += dt * 1.15; if (a >= 1) { a = 0; p = n; pts.push(p); tr.push(p); if (tr.length > 7) tr.shift(); h = !h; draw1(); } }, draw(x) { x.drawImage(c, 0, 0, W, H); pts.forEach(s => dot(x, X(s[0]), Y(s[1]), 1.8, NAVY, 0.6)); for (let i = 1; i < tr.length; i++) line(x, [[X(tr[i - 1][0]), Y(tr[i - 1][1])], [X(tr[i][0]), Y(tr[i][1])]], OR, 1.8, i / tr.length);
				const k = clamp(a * 4), e = ease(clamp((a - 0.35) / 0.55)), m = r * p[h ? 1 : 0], P = h ? curve(X0 => Y(p[1]) - 26 * k * g(X(m), sx * q)(X0), 4, 236) : Array.from({ length: 63 }, (_, i) => [X(p[0]) + 30 * k * g(Y(m), sy * q)(3 + 2 * i), 3 + 2 * i]); if (h) fill(x, P, Y(p[1]), PU, 0.2 * k); line(x, h ? [[4, Y(p[1])], [236, Y(p[1])]] : [[X(p[0]), 3], [X(p[0]), 127]], PU, 1, 0.5); line(x, P, PU, 2.2, k); const z = [p[0] + (n[0] - p[0]) * e, p[1] + (n[1] - p[1]) * e]; line(x, [[X(p[0]), Y(p[1])], [X(z[0]), Y(z[1])]], OR, 2.2); dot(x, X(z[0]), Y(z[1]), 4.6, OR); } };
		},
		() => {
			const c = document.createElement('canvas'); c.width = W; c.height = H; const y = c.getContext('2d'), im = y.createImageData(W, H), T = (X, Y) => { const a = (X - 120) / 42, b = (108 - Y) / 24; return Math.exp(-((b - 0.62 * a * a) ** 2) * 2.6 - a * a * 0.42); };
			for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) im.data.set([68, 119, 170, 190 * T(i, j)], 4 * (j * W + i)); y.putImageData(im, 0, 0);
			const slice = (h, v) => { const n = h ? W : H, w = []; let s = 0; for (let i = 0; i < n; i++) w.push(s += h ? T(i, v) : T(v, i)); const u = U() * s; return w.findIndex(z => z >= u); }; let p = [70, 60], q = p.slice(), a = 0, h = true, tr = [p.slice()], pts = [];
			return { T: 11, step(dt) { a += dt * 2.6; if (a >= 1) { p = q; tr.push(p); if (tr.length > 11) tr.shift(); pts.push(p); if (pts.length > 260) pts.shift(); q = p.slice(); q[h ? 0 : 1] = slice(h, p[h ? 1 : 0]); h = !h; a = 0; } },
				draw(x) { x.drawImage(c, 0, 0, W, H); pts.forEach(s => dot(x, s[0], s[1], 1.5, NAVY, 0.45)); const e = ease(Math.min(1, a * 1.25)), n = [p[0] + (q[0] - p[0]) * e, p[1] + (q[1] - p[1]) * e]; for (let i = 1; i < tr.length; i++) line(x, [tr[i - 1], tr[i]], OR, 1.8, i / tr.length); line(x, [tr[tr.length - 1], n], OR, 2); dot(x, n[0], n[1], 4.4, OR); } };
		},
		() => {
			const T = (X, Y) => g(78, 22)(X) * g(48, 15)(Y) + 0.9 * g(160, 26)(X) * g(82, 17)(Y) + 0.35 * g(118, 26)(X) * g(66, 14)(Y), c = cloud(T, [68, 119, 170], 170); const w = Array.from({ length: 90 }, (_, i) => { const k = i % 4; return { p: [k % 2 ? 228 + 6 * U() : 6 + 6 * U(), k > 1 ? 118 + 8 * U() : 4 + 8 * U()], v: null, h: U() < 0.5 }; }); w.forEach(e => (e.v = e.p.slice())); let t = 0, q = 0;
			const slice = (h, v) => { const n = h ? W : H, o = []; let s = 0; for (let i = 0; i < n; i += 2) o.push(s += (h ? T(i, v) : T(v, i)) + 1e-9); const u = U() * s; return 2 * o.findIndex(z => z >= u); };
			return { T: 8, step(dt) { t += dt; q += dt; if (t > 1 && q > 0.55) { q = 0; w.forEach(e => { e.p[e.h ? 0 : 1] = slice(e.h, e.p[e.h ? 1 : 0]); e.h = !e.h; }); } w.forEach(e => [0, 1].forEach(k => (e.v[k] += (e.p[k] - e.v[k]) * Math.min(1, dt * 9)))); }, draw(x) { x.drawImage(c, 0, 0, W, H); w.forEach(e => dot(x, e.v[0], e.v[1], 2.4, OR, 0.8)); } };
		},
		],
		[   // Chapter 7: Metropolis steps; a walk between two peaks; three step sizes; a posterior
		() => {
			const f = X => 90 * g(62, 17)(X) + 62 * g(126, 16)(X) + 40 * g(188, 17)(X), nb = 58, c = new Array(nb).fill(0), Z = 90 * 17 + 62 * 16 + 40 * 17; let X = 62, vis = 62, n = 0, t = 0, pr = null, tick = 0;
			const st = () => { const Y = X + 26 * G(), ok = Y > 4 && Y < 236 && U() < f(Y) / f(X); if (ok) X = Y; const b = Math.floor((X - 4) / 4); if (b >= 0 && b < nb) c[b]++; n++; return [Y, ok]; };
			return { T: 13, step(dt) { t += dt; tick += dt; if (tick > 0.3) { tick = 0; pr = st(); } const e = Math.min(30, Math.floor(0.5 * Math.exp(t / 2))); if (t > 3.5) for (let i = 0; i < e; i++) st(); vis += (X - vis) * Math.min(1, dt * 14); },
				draw(x) { const k = Z * Math.sqrt(P2) / 4 / Math.max(40, n); c.forEach((v, b) => { x.fillStyle = OR; x.globalAlpha = 0.6; const hh = Math.min(110, v * k); x.fillRect(4.3 + 4 * b, base - hh, 3.5, hh); x.globalAlpha = 1; }); line(x, curve(X => base - f(X)), BL, 2.4); if (pr && t < 6) { x.globalAlpha = 1 - tick / 0.3; x.strokeStyle = pr[1] ? GN : RD; x.lineWidth = 2; x.beginPath(); x.arc(pr[0], base - Math.max(0, f(pr[0])), 5, 0, P2); x.stroke(); x.globalAlpha = 1; } line(x, [[4, base], [236, base]], NAVY, 1.2); dot(x, vis, base - f(vis), 5, NAVY); dot(x, vis, base - f(vis), 2.4, '#fff'); } };
		},
		() => {
			const T = (X, Y) => g(76, 25)(X) * g(48, 17)(Y) + 0.85 * g(164, 28)(X) * g(80, 18)(Y), c = cloud((X, Y) => { const v = T(X, Y); return v; }); let p = [30, 105], a = 0, y, ok, pts = [], tr = [p.slice()]; const pr = () => { y = [p[0] + 23 * G(), p[1] + 16 * G()]; ok = U() < T(...y) / T(...p) && y[0] > 2 && y[0] < 238 && y[1] > 2 && y[1] < 128; }; pr();
			return { T: 12, step(dt) { a += dt * 4.2; if (a >= 1) { a = 0; if (ok) { p = y; tr.push(p); if (tr.length > 14) tr.shift(); } pts.push(p); pr(); } }, draw(x) { x.drawImage(c, 0, 0, W, H); pts.forEach(s => dot(x, s[0], s[1], 1.7, NAVY, 0.45)); for (let i = 1; i < tr.length; i++) line(x, [tr[i - 1], tr[i]], OR, 1.8, i / tr.length); const e = ease(clamp(a * 2)); line(x, [p, [p[0] + (y[0] - p[0]) * e, p[1] + (y[1] - p[1]) * e]], ok ? GN : RD, 1.7, 0.9, [4, 3]); x.globalAlpha = e; x.strokeStyle = ok ? GN : RD; x.lineWidth = 2; x.beginPath(); x.arc(y[0], y[1], 4.4, 0, P2); x.stroke(); x.globalAlpha = 1; if (!ok && a > 0.45) { line(x, [[y[0] - 3, y[1] - 3], [y[0] + 3, y[1] + 3]], RD, 1.8); line(x, [[y[0] + 3, y[1] - 3], [y[0] - 3, y[1] + 3]], RD, 1.8); } dot(x, p[0], p[1], 4.8, OR); } };
		},
		() => {
			const s = [0.12, 2.4, 22], N = 180, R = s.map((v, k) => { let X = k ? 0 : 2.2; const o = [X]; for (let i = 0; i < N; i++) { const Y = X + v * G(); if (U() < Math.exp((X * X - Y * Y) / 2)) X = Y; o.push(X); } return o; }), c = [SK, OR, PU]; let t = 0;
			return { T: 8, step(dt) { t += dt; }, draw(x) { const m = Math.floor(2 + clamp(t / 5.8) * (N - 2)); R.forEach((o, k) => { const y0 = 23 + 42 * k; x.globalAlpha = 0.1; x.fillStyle = BL; x.fillRect(6, y0 - 13, 184, 26); x.globalAlpha = 1; const p = o.slice(0, m).map((v, i) => [6 + i * 184 / N, y0 - 6.4 * v]); line(x, p, c[k], 1.8); dot(x, ...p[p.length - 1], 2.8, c[k]); const h = new Array(13).fill(0); o.slice(0, m).forEach(v => { const b = Math.floor((v + 3.25) * 2); if (b >= 0 && b < 13) h[b]++; }); h.forEach((v, b) => { x.globalAlpha = 0.8; x.fillStyle = c[k]; x.fillRect(196, y0 - 6.4 * (b / 2 - 2.75) - 3.2, Math.min(42, 90 * v / Math.max(m, 30)), 2.8); x.globalAlpha = 1; }); }); } };
		},
		() => {
			const th = 0.68; let n = 0, k = 0, t = 0, q = 0, c = []; const D = () => { const o = []; let m = -1e9; for (let i = 0; i <= 112; i++) { const u = (i + 0.5) / 113, v = k * Math.log(u) + (n - k) * Math.log(1 - u); o.push(v); m = Math.max(m, v); } return o.map((v, i) => [8 + 2 * i, base - 5 - 82 * Math.exp(v - m) * Math.min(1, 0.45 + 0.09 * Math.sqrt(n))]); };
			return { T: 9, step(dt) { t += dt; q += dt * (t < 3 ? 2.6 : 12); while (q > 1 && n < 70) { q--; const h = U() < th; n++; k += h; c.push(h); } }, draw(x) { const p = D(); fill(x, p, base - 5, OR, 0.22); line(x, p, OR, 2.4); line(x, [[8 + 224 * th, 24], [8 + 224 * th, base - 5]], BL, 1.8, 1, [5, 4]); axis(x, 4, 236, base - 5); c.slice(-17).forEach((h, i, a) => { const X = 232 - 13.6 * (a.length - 1 - i); dot(x, X, 11, 4.8, h ? '#d9a514' : '#fff'); x.strokeStyle = h ? '#a87c08' : '#8b93a0'; x.lineWidth = 1.3; x.beginPath(); x.arc(X, 11, 4.8, 0, P2); x.stroke(); }); } };
		},
		],
	];
	const still = matchMedia('(prefers-reduced-motion: reduce)').matches, FADE = 0.55;
	// one canvas for chapter k; it moves only while it is visible
	const homeScene = k => {
		const el = document.createElement('canvas'), x = el.getContext('2d'), L = S[k]; let i = 0, s, t, vis = false, last = 0, raf = 0; el.className = 'hs'; el.setAttribute('aria-hidden', 'true');
		const begin = sec => { s = L[i](); for (t = 0; t < sec; t += 0.04) s.step(0.04); };
		const paint = () => { const w = el.clientWidth || W, d = Math.min(2.5, devicePixelRatio || 1); if (el.width !== Math.round(w * d)) { el.width = Math.round(w * d); el.height = Math.round(w * d * H / W); } const z = el.width / W; x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, el.width, el.height); x.setTransform(z, 0, 0, z, 0, 0); el.style.opacity = still ? 1 : Math.max(0, Math.min(1, t / FADE, (s.T - t) / FADE)); s.draw(x); };
		const loop = now => { raf = 0; if (!vis) return; const dt = Math.max(0, Math.min(0.05, (now - last) / 1000)); last = now; t += dt; s.step(dt); if (t >= s.T) { i = (i + 1) % L.length; begin(0); } paint(); raf = requestAnimationFrame(loop); };
		begin(still ? 5 : 1 + 2 * U());
		new IntersectionObserver(e => { vis = e[e.length - 1].isIntersecting; if (vis) { paint(); if (!still && !raf) { last = performance.now(); raf = requestAnimationFrame(loop); } } }, { rootMargin: '300px' }).observe(el);
		return el;
	};
	document.querySelectorAll('main.home ol > li').forEach((li, j) => { const a = li.querySelector('a'), k = +(li.closest('ol').getAttribute('start') || 0) + j; if (a && S[k]) a.prepend(homeScene(k)); });
})();
