import Lenis from 'lenis';
import { CHAPTERS, PROJECTS, KIT } from './data.js';
import { Scene } from './scene.js';
import './style.css';

const S = {
 pt: { work: 'Projetos', path: 'Experiência', skills: 'Competências', contact: 'Contato', cv: 'Currículo', pdf: 'Abrir PDF', mail: 'E-mail', see: 'Ver projetos', talk: 'Entrar em contato',
  h1: 'Engenheiro de software em transição para SOC', lead: 'Projeto sistemas que estão em produção e cuido da rede, dos acessos e dos logs por trás deles. Hoje coordeno infraestrutura e segurança na Cruz Vermelha Brasileira.',
  now: [['482 alunos', 'no sistema escolar que desenvolvi'], ['Splunk', 'em implantação para centralizar logs'], ['Security+', 'em andamento, previsão jan/2027']],
  thought: 'Escrevo sistemas que estão em produção. Por isso sei onde eles podem ser atacados. É esse olhar que levo para o SOC.', flowNote: 'Controles que implementei no sistema da escola da Cruz Vermelha. Representação simplificada. A ordem dos controles é ilustrativa.',
  gates: [['Limite de requisições', 'Contém tentativas repetidas'], ['Proteção CSRF', 'Confere a origem do formulário'], ['Validação com Zod', 'Recusa dados fora do formato'], ['Acesso por perfil', 'Libera só o que o perfil permite'], ['PostgreSQL', 'Senhas guardadas com argon2id']],
  reqs: [['Senhas em sequência', 0, 'Bloqueada no limite de requisições. Atividade suspeita leva a banimento automático.'], ['Formulário forjado', 1, 'Bloqueada na proteção CSRF: o pedido não partiu do próprio sistema.'], ['Dados inválidos', 2, 'Bloqueada na validação, antes de chegar às regras de negócio.'], ['Aluno abrindo o financeiro', 3, 'Bloqueada no controle de acesso: o perfil de aluno não tem essa permissão.'], ['Matrícula legítima', 5, 'Aceita. A matrícula é registrada e o pagamento é confirmado por webhook, com logs.']],
  workTitle: 'Projetos', pathTitle: 'De Canberra ao Rio', skillsTitle: 'Competências técnicas', endTitle: 'Pronto para o SOC', endText: 'Procuro vaga de SOC N1 ou de infraestrutura e segurança, no Rio de Janeiro ou remoto, com disponibilidade para escala, incluindo fins de semana e feriados. Inglês fluente.',
  open: 'Ver detalhes', copied: 'E-mail copiado', did: 'O que fiz', out: 'Resultado', role: 'Papel', stack: 'Tecnologias', links: 'Links', priv: 'Repositório privado', close: 'Fechar', prev: 'Anterior', next: 'Próximo', sw: 'Switch to English', to: ' a ', url: '/cv-matheus-neves.pdf' },
 en: { work: 'Projects', path: 'Experience', skills: 'Skills', contact: 'Contact', cv: 'Résumé', pdf: 'Open PDF', mail: 'Email', see: 'See projects', talk: 'Get in touch',
  h1: 'Software engineer moving into the SOC', lead: 'I design systems that run in production and look after the network, access and logs behind them. Today I lead infrastructure and security at the Brazilian Red Cross.',
  now: [['482 students', 'on the school system I developed'], ['Splunk', 'being deployed to centralize logs'], ['Security+', 'in progress, due Jan 2027']],
  thought: 'I write systems that run in production. So I know where they can be attacked. That is the eye I bring to the SOC.', flowNote: 'Controls I implemented in the Red Cross school system. Simplified view. The order of the controls is illustrative.',
  gates: [['Rate limiting', 'Contains repeated attempts'], ['CSRF protection', 'Checks where the form came from'], ['Zod validation', 'Rejects malformed data'], ['Role-based access', 'Allows only what the role permits'], ['PostgreSQL', 'Passwords stored with argon2id']],
  reqs: [['Password guessing', 0, 'Blocked by rate limiting. Suspicious activity leads to an automatic ban.'], ['Forged form', 1, 'Blocked by CSRF protection: the request did not come from the system itself.'], ['Invalid data', 2, 'Blocked by validation, before it reaches any business rule.'], ['Student opening finances', 3, 'Blocked by access control: the student role does not have that permission.'], ['Legitimate enrollment', 5, 'Accepted. The enrollment is recorded and payment is confirmed by webhook, with logs.']],
  workTitle: 'Projects', pathTitle: 'From Canberra to Rio', skillsTitle: 'Technical skills', endTitle: 'Ready for the SOC', endText: 'I am looking for a SOC L1 or infrastructure and security role, in Rio de Janeiro or remote. Available for shift work, including weekends and holidays. Fluent English.',
  open: 'See details', copied: 'Email copied', did: 'What I did', out: 'Outcome', role: 'Role', stack: 'Stack', links: 'Links', priv: 'Private repository', close: 'Close', prev: 'Previous', next: 'Next', sw: 'Mudar para português', to: ' to ', url: '/resume-matheus-neves.pdf' }
};
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), root = document.documentElement, dlg = $('#sheet');
const MOUSE = matchMedia('(hover:hover) and (pointer:fine)').matches, ease = x => x * x * (3 - 2 * x);
if ('scrollRestoration' in history) history.scrollRestoration = 'manual'; scrollTo(0, 0);
let lang = (navigator.language || 'pt').startsWith('pt') ? 'pt' : 'en', at = 0, step = -1, job = -1;
try { lang = localStorage.getItem('mn-lang') || lang; } catch { /* sem armazenamento */ }
const name = p => p.title[lang].replace(' — ', ', '), frame = p => p.logo ? ` logo${p.id === 'infra' ? ' uc' : ''}` : '';
const words = t => t.split(' ').map((w, i) => `<span class="wd"><i style="--i:${i}">${w}</i></span>`).join(' ');
const seen = new IntersectionObserver(l => l.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); } }), { rootMargin: '0px 0px -12%' });

const render = () => {
  const s = S[lang]; root.lang = lang === 'pt' ? 'pt-BR' : 'en'; document.title = lang === 'pt' ? 'Matheus Neves | Portfólio' : 'Matheus Neves | Portfolio';
  $$('[data-t]').forEach(e => { e.textContent = s[e.dataset.t]; }); $$('[data-w]').forEach(e => { e.setAttribute('aria-label', s[e.dataset.w]); e.innerHTML = words(s[e.dataset.w]); });
  $$('[data-cv]').forEach(e => { e.href = s.url; }); $('#lang').textContent = lang === 'pt' ? 'EN' : 'PT'; $('#lang').setAttribute('aria-label', s.sw);
  $('#now').innerHTML = s.now.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
  $('#thought').innerHTML = s.thought.split(' ').map(w => `<span>${w}</span>`).join(' ');
  $('#gates').innerHTML = s.gates.map(([a, b], k) => `<li style="--k:${k}"><b>${a}</b><span>${b}</span></li>`).join('');
  $('#picks').innerHTML = s.reqs.map((r, i) => `<button type="button" data-req="${i}">${r[0]}</button>`).join('');
  const all = PROJECTS.map((p, i) => ({ ...p, i }));
  $('#lead').innerHTML = all.slice(0, 2).map(p => `<button type="button" class="big" data-open="${p.i}"><span class="pic"><img src="${p.img}" alt="" decoding="async"></span><span class="txt"><h3>${name(p)}</h3><span><p>${p.context[lang]}</p><span class="more">${s.open}</span></span></span></button>`).join('');
  $('#list').innerHTML = all.slice(2).map(p => `<button type="button" class="item" data-open="${p.i}"><b>${name(p)}</b><span>${p.tag[lang]}</span><img src="${p.img}" alt=""></button>`).join('');
  $('#jobs').innerHTML = CHAPTERS.map(c => `<li><time>${c.when[lang].replace(' — ', s.to)}, ${c.place[lang]}</time><h3>${c.title[lang]}</h3><p>${c.text[lang]}</p></li>`).join('').replace(/, (Próximo capítulo|Next chapter)/, '');
  const tape = KIT.flatMap(g => g.items[lang]).filter(x => x.length < 18).slice(0, 16).map(x => `<span>${x}</span>`).join(''); $('#tape').innerHTML = tape + tape;
  $('#kit').innerHTML = KIT.map(g => `<div><h3>${g.k[lang]}</h3><ul>${g.items[lang].map((x, i) => `<li style="--i:${i}">${x}</li>`).join('')}</ul></div>`).join('');
  $('#big').setAttribute('aria-label', s.endTitle); $('#big').innerHTML = s.endTitle.split(' ').map(w => `<span style="white-space:nowrap" aria-hidden="true">${[...w].map(c => `<span class="c">${c}</span>`).join('')}</span>`).join(' ');
  $$('[data-w]:not(h1),#kit>div').forEach(e => seen.observe(e)); const was = step; step = job = -1; if (was >= 0) show(was); if (dlg.open) sheet(at);
};
// passo atual da demonstração: qual requisição está chegando
const show = i => {
  if (i === step) return; step = i; const [title, stop, text] = S[lang].reqs[i], h = $('#reqName');
  h.classList.remove('in'); h.innerHTML = words(title); h.offsetWidth; h.classList.add('in'); $('#verdict').textContent = text;
  $$('#gates li').forEach((g, k) => { g.className = k < stop ? 'past' : k === stop ? 'hit' : ''; if (stop === 5 && k === 4) g.className = 'past here'; });
  $$('#picks button').forEach((b, k) => b.setAttribute('aria-pressed', k === i));
};
const sheet = i => {
  at = (i + PROJECTS.length) % PROJECTS.length; const p = PROJECTS[at], s = S[lang];
  $('#sheet-body').innerHTML = `<div class="head"><div><h3 id="sheet-title">${name(p)}</h3><p>${p.tag[lang]}</p></div><button class="x" type="button" data-x aria-label="${s.close}">×</button></div><div class="shot${frame(p)}"><img src="${p.img}" alt=""></div>
  <div class="body"><div><section><h4>${s.role}</h4>${p.role[lang]}</section><section><h4>${s.stack}</h4>${p.stack.join(', ')}</section><section><h4>${s.links}</h4>${p.links.map(l => `<a href="${l.u}" target="_blank" rel="noopener">${l.l[lang]}</a>`).join(' ') || s.priv}</section></div><div><section><p>${p.context[lang]}</p></section><section><h4>${s.did}</h4><ul>${p.did[lang].map(d => `<li>${d}</li>`).join('')}</ul></section><section><h4>${s.out}</h4><p>${p.outcome[lang]}</p></section></div></div>
  <div class="foot"><button type="button" class="btn" data-go="-1">${s.prev}</button><button type="button" class="btn" data-go="1">${s.next}</button></div>`; dlg.scrollTop = 0;
};

/* rolagem suave; com "Reduzir movimento" a cena continua seguindo a rolagem, mas sem inércia */
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, lenis = !calm ? new Lenis({ lerp: .09 }) : null;
const go = y => lenis ? lenis.scrollTo(y, { duration: 1.5 }) : scrollTo({ top: y, behavior: 'smooth' }), topOf = e => e.getBoundingClientRect().top + scrollY;
const shut = () => { if (!dlg.open || dlg.classList.contains('bye')) return; dlg.classList.add('bye'); setTimeout(() => { dlg.classList.remove('bye'); dlg.close(); }, 480); };
document.addEventListener('click', e => {
  const f = s => e.target.closest(s), o = f('[data-open]'), g = f('[data-go]'), r = f('[data-req]'), a = f('a[href^="#"]');
  if (a) { e.preventDefault(); go(a.hash === '#top' ? 0 : topOf($(a.hash))); }
  else if (r) { const b = $('.flow'); go(topOf(b) + (b.offsetHeight - innerHeight) * (+r.dataset.req + .5) / 5); }
  else if (o) { peek(); sheet(+o.dataset.open); dlg.showModal(); lenis?.stop(); root.style.overflow = 'hidden'; }
  else if (g) sheet(at + +g.dataset.go); else if (f('[data-x]')) shut();
});
dlg.setAttribute('data-lenis-prevent', ''); dlg.addEventListener('cancel', e => { e.preventDefault(); shut(); }); dlg.addEventListener('close', () => { root.style.overflow = ''; lenis?.start(); });
dlg.addEventListener('keydown', e => { if (e.key === 'ArrowRight') sheet(at + 1); if (e.key === 'ArrowLeft') sheet(at - 1); });
$('#lang').addEventListener('click', () => { lang = lang === 'pt' ? 'en' : 'pt'; try { localStorage.setItem('mn-lang', lang); } catch { /* sem armazenamento */ } render(); measure(); });
$('#copy').addEventListener('click', async () => { try { await navigator.clipboard.writeText('matheusn.dev@gmail.com'); $('#said').textContent = S[lang].copied; } catch { getSelection().selectAllChildren($('#copy')); } });

/* só com mouse: lente no retrato, prévia presa à linha, letras e botões que reagem */
const m = { x: 0, y: 0, tx: 0, ty: 0, on: 0, px: -1, py: -1 }; let row = null;
const peek = r => { if (r === row) return; row = r; const p = $('#peek'); if (!r) { p.classList.remove('on'); return; } const d = PROJECTS[r.dataset.open], b = r.getBoundingClientRect(); p.innerHTML = `<div class="${frame(d)}"><img src="${d.img}" alt=""></div>`; const h = p.offsetWidth * .625; p.style.transform = `translateY(${clamp(b.top + b.height / 2 - h / 2, 84, innerHeight - h - 16)}px)`; p.classList.add('on'); };
if (MOUSE) {
  addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; m.px = e.clientX; m.py = e.clientY; m.tx = (e.clientX / innerWidth * 2 - 1) * innerWidth / innerHeight; m.ty = 1 - e.clientY / innerHeight * 2; if (!m.on) { m.x = m.tx; m.y = m.ty; } m.on = 1;
    const c = rel(box.big); if (c.top < innerHeight && c.bottom > 0 && !m.busy) { m.busy = 1; requestAnimationFrame(() => { m.busy = 0; const L = $$('#big .c'), K = L.map(l => { const b = l.getBoundingClientRect(); return clamp(1 - Math.hypot(m.px - b.x - b.width / 2, m.py - b.y - b.height / 2) / 240); }); L.forEach((l, i) => { put(l, 'fontWeight', String(Math.round(60 + 30 * K[i]) * 10)); put(l, 'color', K[i] > .45 ? 'var(--ice)' : ''); }); }); }
  });
  $$('footer .btn').forEach(b => { b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.x - r.width / 2) * .22}px,${(e.clientY - r.y - r.height / 2) * .3}px)`; }); b.addEventListener('pointerleave', () => { b.style.transform = ''; }); });
}

/* direção da cena: lê a rolagem e decide forma, câmera e luz */
const hero = $('.hero'), think = $('.thought'), flow = $('.flow'), path = $('.path'), foot = $('footer'), nav = $('nav'), say = $('.say'), days = $$('.light');
const u = { S: 0, A: 0, Show: 0, Low: .78, Gate: 0, Block: 1, Vert: 0, Arc: 0, Rect: [0, 0, 1, 1], Band: [0, 0, .1, 0], Globe: [0, 0, .7, 0], Spin: [0, 0], Mouse: [9, 9, 0] };
let box = {}, bigs = [], jobs = [], gates = [], spans = [];
const measure = () => {
  const y = scrollY, B = e => { const r = e.getBoundingClientRect(); return { e, top: r.top + y, height: r.height }; };
  box = { hero: B(hero), think: B(think), flow: B(flow), path: B(path), foot: B(foot), big: B($('#big')), end: root.scrollHeight - innerHeight, w: innerWidth, h: innerHeight, c: $('#scene').clientHeight };
  box.days = days.map(B); bigs = $$('.big').map(B); jobs = $$('#jobs li').map(B); spans = [...$('#thought').children];
  // no celular, retrato e globo ocupam o espaço que o texto deixa livre
  box.nav = nav.offsetHeight; box.say = say.offsetTop; box.text = Math.min(...jobs.map(j => j.e.offsetTop));
  const st = flow.firstElementChild.getBoundingClientRect(); gates = $$('#gates li').map(g => { const r = g.getBoundingClientRect(); return { left: r.left, top: r.top - st.top, width: r.width, height: r.height }; });
};
const rel = b => { const top = b.top - scrollY; return { top, bottom: top + b.height, height: b.height }; };
// só escreve no estilo quando o valor muda
const memo = new WeakMap(), put = (e, k, v) => { let o = memo.get(e); if (!o) memo.set(e, o = {}); if (o[k] === v) return; o[k] = v; k[0] === '-' ? e.style.setProperty(k, v) : e.style[k] = v; };
const now = { on: true, u }; let begun = 0, lens = 0, gate = null, spin = 149.13, arc = 0, glide = 0;
const through = b => clamp((scrollY - b.top) / (b.height - box.h));
let before = 0;
const direct = t => {
  // suavização pelo tempo: igual em telas de 60 e de 120 Hz
  const dt = Math.min(50, t - before || 16); before = t; const soft = k => 1 - Math.pow(1 - k, dt / 16.7);
  const w = box.w, innerHeight = box.h, h = box.c, asp = w / h, tall = w <= 900, X = v => (v / w * 2 - 1) * asp, Y = v => 1 - v / h * 2;
  put(nav, '--read', clamp(scrollY / box.end).toFixed(4));
  nav.classList.toggle('day', box.days.some(d => { const r = rel(d); return r.top < 36 && r.bottom > 36; }));
  bigs.forEach(b => tall ? rel(b).top < innerHeight * .85 && b.e.classList.add('seen') : put(b.e, '--p', ease(clamp((innerHeight - rel(b).top) / (innerHeight * .75))).toFixed(3)));
  if (row) { const e = document.elementFromPoint(m.px, m.py); if (!e?.closest('.item')) peek(); }
  // no toque a cena desliza até a posição do dedo, em vez de pular junto com ele
  const real = through(box.hero); glide = tall ? glide + (real - glide) * soft(.16) : real;
  const H = glide, F = rel(box.flow), K = rel(box.path), E = rel(box.foot);
  now.on = !dlg.open && !box.days.some(d => { const r = rel(d); return r.top <= 0 && r.bottom >= innerHeight; });
  // abertura: os pontos montam o rosto e a foto nítida assume
  const s = begun ? (t - begun) / 1000 : 0; u.A = clamp(s / 2.1); u.Show = ease(clamp((s - 1.5) / 1.3)) * (1 - clamp((H - .10) / .28));
  const ph = tall ? Math.min(box.say / .8, w * 1.62) : h * 1.13, pw = ph * 1023 / 1537, cx = tall ? w / 2 : Math.max(w - pw * .5 - w * .015, w * .7), top = tall ? Math.max(0, box.say / .8 - ph) * .7 : 0; u.Low = tall ? .58 : .97;
  u.Rect = [X(cx), Y(top + ph / 2), pw / h * 2, ph / h * 2];
  const out = clamp((H - .12) / .4); put(say, 'opacity', (1 - out).toFixed(3)); if (!tall) put(say, 'transform', `translate3d(0,${(-out * 90).toFixed(1)}px,0)`); if (root.classList.contains('flat')) put($('#scene'), 'opacity', (1 - out).toFixed(3)); put(say, 'visibility', out >= 1 ? 'hidden' : 'visible');
  // forma: retrato, tráfego, controles; depois o globo e a planície trocam escondidos atrás das seções claras
  const was = u.S, toGates = clamp(1 - F.top / (innerHeight * .9)); u.S = E.top < innerHeight ? 4 : K.top < innerHeight ? 3 : F.top < innerHeight * .9 ? 1 + toGates * .9999 : clamp((H - .34) / .66) * .9999;
  if (F.top <= 0 && u.S < 2) u.S = 2;
  if (tall && u.S <= 2 && was <= 2 && Math.abs(u.S - was) > .002) u.S = was + (u.S - was) * soft(.16);
  const R = through(box.think); spans.forEach((e, i) => put(e, 'opacity', (.13 + .87 * clamp(R * 1.45 * spans.length - i)).toFixed(2)));
  const r = rel(box.think); put(spans[0].parentNode, 'opacity', (clamp((innerHeight - r.top) / innerHeight * 2 - 1) * clamp((r.bottom - innerHeight * .35) / (innerHeight * .5))).toFixed(3));
  // controles: a posição vem dos próprios elementos da página
  if (F.top < innerHeight && F.bottom > 0) {
    show(Math.min(4, Math.floor(through(box.flow) * 5))); const stop = S[lang].reqs[step][1], b = gates[Math.min(stop, 4)], mid = b.top + b.height / 2, off = F.top > 0 ? F.top : Math.min(0, F.bottom - innerHeight);
    u.Vert = +tall; const goal = tall ? -Y(mid) : X(b.left); gate = gate === null ? goal : gate + (goal - gate) * soft(.09); u.Gate = gate; u.Block += ((stop < 5) - u.Block) * soft(.07);
    u.Band = tall ? [X(b.width * .56), -off / h * 2, b.width / h * .72, 0] : [0, Y(mid + off), b.height / h * .8, 0];
  }
  // globo: gira de Canberra ao Rio pelo Pacífico
  if (K.top < innerHeight && K.bottom > 0) {
    const lap = through(box.path) * 6, i = tall ? Math.min(4, Math.floor(lap) - 1) : jobs.reduce((a, l, k) => rel(l).top < innerHeight * .5 ? k : a, -1); if (i !== job) { job = i; jobs.forEach((l, k) => l.e.classList.toggle('at', k === i)); path.classList.toggle('told', i >= 0); }
    const rio = rel(jobs[2]), goal = tall ? clamp((lap - 2.5) / .8) : clamp((innerHeight * 1.15 - rio.top) / (innerHeight * .8)); arc += (goal - arc) * soft(.06); spin += (149.13 + 167.7 * ease(goal) - spin) * soft(.06);
    u.Arc = arc; u.Spin = [(spin + Math.sin(t / 4000) * 3 + (m.on ? m.tx * 4 : 0)) * Math.PI / 180, -(24 + 14 * Math.sin(Math.PI * clamp(arc))) * Math.PI / 180]; const room = box.text - box.nav, rad = Math.min(room * .46, w * .43); u.Globe = tall ? [0, Y(box.nav + room / 2 + Math.min(0, K.bottom - innerHeight)), rad / h * 2, 0] : [asp * .46, 0, Math.min(.8, asp * .5), 0];
  }
  const f = soft(.14); m.x += (m.tx - m.x) * f; m.y += (m.ty - m.y) * f; lens += ((m.on && u.S < 1.05 && s > 3 ? 1 : 0) - lens) * soft(.08); u.Mouse = [m.x, m.y, lens];
};
render(); measure();
// mede de novo quando o conteúdo muda de tamanho; a barra do celular aparecendo ou sumindo não conta
let bw = innerWidth, bh = innerHeight; new ResizeObserver(measure).observe($('main'));
addEventListener('resize', () => { if (MOUSE || innerWidth !== bw || Math.abs(innerHeight - bh) > 140) { bw = innerWidth; bh = innerHeight; measure(); } });
document.addEventListener('pointerover', e => { if (MOUSE && e.pointerType === 'mouse') peek(e.target.closest('.item')); }); document.addEventListener('pointerleave', () => { m.on = 0; });
const scene = Scene($('#scene'), () => now);
const loop = t => { lenis?.raf(t); direct(t); scene.draw?.(t); requestAnimationFrame(loop); }; requestAnimationFrame(loop);
PROJECTS.forEach(p => { const i = new Image(); i.src = p.img; i.decode?.().catch(() => {}); });
Promise.all([scene.ready, document.fonts?.ready]).then(() => { begun = performance.now(); setTimeout(() => { root.classList.add('go'); $('h1').classList.add('in');
  const d = $('#now dt'), n = d.textContent, a = performance.now(); const count = t => { const k = clamp((t - a) / 1700); d.textContent = n.replace('482', Math.round(482 * (1 - (1 - k) ** 4))); if (k < 1) requestAnimationFrame(count); }; if (n.includes('482')) requestAnimationFrame(count); }, 700); });
