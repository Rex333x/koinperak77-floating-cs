(function () {
  'use strict';
  if (window.__noCS) return;
  window.__noCS = 1;

  var C = {
    whatsapp: '6281958684402',            // nomor WhatsApp: 62..., tanpa + dan spasi
    telegram: 'Koinperak77',              // username Telegram, tanpa @
    message: 'Halo, saya ingin bertanya tentang layanan Anda.',
    bubbleText: 'LAYANAN CUSTOMER SERVICE 24 JAM',
    title: 'CS KOINPERAK77',              // teks 3D di atas tombol, '' = matikan
    position: 'right',                    // 'right' atau 'left'
    offsetX: 16,                          // jarak dari tepi kanan/kiri (px)
    offsetY: 80,                          // jarak dari bawah (px), makin besar makin naik
    accent: 'rgb(255,36,56)', ink: 'rgb(11,8,9)', bone: 'rgb(255,237,238)',
    z: 2147483000, first: 1500, visible: 8000, repeat: 30000, fonts: 1
  };

  var u = window.NovembrCS;
  if (u) { for (var k in u) { C[k] = u[k]; } }
  var tg = document.currentScript;
  if (tg && tg.dataset) {
    var d = tg.dataset;
    if (d.wa) { C.whatsapp = d.wa; }
    if (d.tg) { C.telegram = d.tg; }
    if (d.msg) { C.message = d.msg; }
    if (d.text) { C.bubbleText = d.text; }
    if (d.title !== undefined) { C.title = d.title; }
    if (d.pos) { C.position = d.pos; }
    if (d.offsetY) { C.offsetY = parseInt(d.offsetY, 10) || C.offsetY; }
    if (d.offsetX) { C.offsetX = parseInt(d.offsetX, 10) || C.offsetX; }
  }
  var L = C.position === 'left';
  var D = String.fromCharCode(45, 45);
  var NS = 'http://www.w3.org/2000/svg';

  var P = {
    wa: ['M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z'],
    tg: ['M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z'],
    chat: ['M4 14v-2a8 8 0 0 1 16 0v2', 'M3 14h4v6H3z', 'M17 14h4v6h-4z', 'M19 20.2c0 1.4-1.8 1.9-4.6 1.9'],
    x: ['M6 6l12 12M18 6L6 18']
  };

  var S = [
    '*{box-sizing:border-box;margin:0;padding:0}',
    ':host{all:initial}',
    '.root{position:absolute;inset:0;font-family:"Chakra Petch","Avenir Next","Helvetica Neue",Arial,sans-serif;-webkit-tap-highlight-color:transparent}',
    '@keyframes turn{to{transform:rotate(360deg)}}',
    '@keyframes halo{0%{transform:scale(1);opacity:.7}100%{transform:scale(3);opacity:0}}',
    '.ring{position:absolute;inset:-2px;border-radius:50%;background:conic-gradient(from 0deg,var(--accent),rgba(255,36,56,0) 38%,rgba(255,36,56,0) 62%,var(--accent));animation:turn 5s linear infinite;z-index:1}',
    '.open .ring{animation-duration:1.4s}',
    '.fab{position:absolute;inset:0;border:0;border-radius:50%;cursor:pointer;color:var(--bone);background:radial-gradient(120% 120% at 30% 15%,rgb(53,16,26) 0%,var(--ink) 62%);box-shadow:0 0 0 1px rgba(255,255,255,.07) inset,0 8px 18px -6px rgba(0,0,0,.65);display:grid;place-items:center;transition:transform .35s cubic-bezier(.34,1.56,.64,1);z-index:2}',
    '.fab:active{transform:scale(.92)!important}',
    '.fab:focus-visible,.item:focus-visible{outline:2px solid var(--accent);outline-offset:4px}',
    '.ic{position:absolute;display:grid;place-items:center;transition:transform .5s cubic-bezier(.34,1.56,.64,1),opacity .25s}',
    '.ic svg{width:20px;height:20px}',
    '.ic-x{opacity:0;transform:rotate(-90deg) scale(.4)}',
    '.open .ic-chat{opacity:0;transform:rotate(90deg) scale(.4)}',
    '.open .ic-x{opacity:1;transform:none}',
    '.dot{position:absolute;top:0;right:0;width:10px;height:10px;border-radius:50%;background:var(--accent);box-shadow:0 0 0 2px var(--ink);z-index:3;transition:transform .4s,opacity .3s}',
    '.dot::after{content:"";position:absolute;inset:0;border-radius:50%;background:var(--accent);animation:halo 2s ease-out infinite}',
    '.open .dot{transform:scale(0);opacity:0}',
    '.item{position:absolute;left:50%;top:50%;width:40px;height:40px;margin:-20px 0 0 -20px;border-radius:50%;display:grid;place-items:center;text-decoration:none;color:var(--c);background:var(--ink);box-shadow:0 0 0 1px rgba(255,255,255,.1) inset,0 8px 16px -6px rgba(0,0,0,.6);opacity:0;pointer-events:none;transform:translate(0,0) scale(.2) rotate(-50deg);transition:transform .3s cubic-bezier(.5,0,.75,0),opacity .2s,background .25s,color .25s;z-index:1}',
    '.item svg{width:19px;height:19px}',
    '.open .item{opacity:1;pointer-events:auto;transform:translate(var(--x),var(--y)) scale(1) rotate(0);transition:transform .6s cubic-bezier(.34,1.56,.64,1) var(--d),opacity .25s var(--d),background .25s,color .25s}',
    '.open .item:hover,.open .item:focus-visible{background:var(--c);color:white;transform:translate(var(--x),var(--y)) scale(1.1) rotate(0);transition-delay:0s}',
    '.tip{position:absolute;bottom:calc(100% + 8px);left:50%;padding:4px 8px;border-radius:5px;background:var(--bone);color:var(--ink);font-size:10.5px;font-weight:700;white-space:nowrap;opacity:0;transform:translate(-50%,4px);transition:opacity .2s,transform .25s;pointer-events:none}',
    '.item:hover .tip,.item:focus-visible .tip{opacity:1;transform:translate(-50%,0)}',
    '.bubble{position:absolute;bottom:7px;width:max-content;' + (L ? 'left' : 'right') + ':calc(100% + 12px);max-width:calc(100vw - 96px);padding:1px;overflow:hidden;cursor:pointer;border-radius:' + (L ? '10px 10px 10px 3px' : '10px 10px 3px 10px') + ';clip-path:inset(0 ' + (L ? '100% 0 0' : '0 0 100%') + ');opacity:0;pointer-events:none;transition:clip-path .6s cubic-bezier(.7,0,.2,1),opacity .3s;z-index:2}',
    '.bubble.on{clip-path:inset(0 0 0 0);opacity:1;pointer-events:auto}',
    '.bubble::before{content:"";position:absolute;left:50%;top:50%;width:240%;padding-bottom:240%;background:conic-gradient(from 0deg,transparent 0 55%,var(--accent) 78%,white 84%,transparent 90%);animation:spinC 3.4s linear infinite}',
    '@keyframes spinC{from{transform:translate(-50%,-50%) rotate(0)}to{transform:translate(-50%,-50%) rotate(360deg)}}',
    '.bin{position:relative;display:flex;align-items:center;gap:8px;overflow:hidden;padding:8px 12px 8px 10px;background:var(--ink);border-radius:' + (L ? '9px 9px 9px 2px' : '9px 9px 2px 9px') + '}',
    '.bin::after{content:"";position:absolute;top:0;bottom:0;left:-60%;width:36%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.12),transparent);transform:skewX(-20deg);animation:sweep 3.4s ease-in-out infinite;pointer-events:none}',
    '@keyframes sweep{0%,50%{left:-60%}100%{left:140%}}',
    '.live{position:relative;flex:none;width:6px;height:6px;border-radius:50%;background:var(--accent)}',
    '.live::after{content:"";position:absolute;inset:0;border-radius:50%;background:var(--accent);animation:halo 1.6s ease-out infinite}',
    '.txt{position:relative;z-index:1;font-size:10px;line-height:1.35;font-weight:700;letter-spacing:.13em;color:rgb(211,169,174);text-wrap:balance}',
    '.w{display:inline-block;white-space:nowrap}',
    '.l,.m{display:inline-block}',
    '.bubble.on .l{animation:letterIn .5s cubic-bezier(.2,.9,.3,1.3) both;animation-delay:calc(var(--i)*24ms + 340ms)}',
    '.bubble.on .m{animation:wave 3.6s ease-in-out infinite;animation-delay:calc(var(--i)*65ms + 1300ms)}',
    '@keyframes letterIn{from{opacity:0;transform:translateY(7px) scale(.6);filter:blur(3px)}to{opacity:1;transform:none;filter:none}}',
    '@keyframes wave{0%,36%,100%{color:rgb(211,169,174);text-shadow:none}14%{color:white;text-shadow:0 0 10px var(--accent),0 0 2px rgba(255,36,56,.9)}}',
    '.hud{position:absolute;bottom:calc(100% + 14px);' + (L ? 'left' : 'right') + ':0;perspective:520px;pointer-events:none;transition:opacity .3s,transform .4s}',
    '.open .hud{opacity:0;transform:translateY(8px)}',
    '.tilt{position:relative;display:block;padding:7px 12px 10px;transform-style:preserve-3d;transform:rotateX(12deg) rotateY(var(--ry));animation:float 3.2s ease-in-out infinite alternate}',
    '@keyframes float{from{transform:rotateX(10deg) rotateY(var(--ry)) translateY(0)}to{transform:rotateX(15deg) rotateY(calc(var(--ry)*.6)) translateY(-3px)}}',
    '.title{position:relative;display:block;white-space:nowrap;font-family:Orbitron,"Arial Black",Impact,sans-serif;font-weight:900;font-size:15px;line-height:1.2;letter-spacing:.09em;color:white;transform-style:preserve-3d;text-shadow:1px 1px 0 rgb(196,0,31),2px 2px 0 rgb(158,0,25),3px 3px 0 rgb(120,0,18),4px 4px 0 rgb(82,0,12),5px 7px 10px rgba(0,0,0,.45),0 0 18px rgba(255,36,56,.5)}',
    '.c{display:inline-block;transform-style:preserve-3d;animation:cIn 6.4s cubic-bezier(.2,.8,.2,1) infinite both;animation-delay:calc(var(--i)*65ms + 500ms)}',
    '@keyframes cIn{0%{opacity:0;transform:rotateX(-110deg) translateZ(-30px) translateY(10px);filter:blur(4px)}7%{opacity:1;transform:rotateX(14deg) translateZ(8px);filter:none}10%{transform:rotateX(0) translateZ(0)}68%{opacity:1;transform:none;filter:none}71%{opacity:.25}73%{opacity:1}75%{opacity:.15}77%{opacity:1}86%,100%{opacity:0;transform:rotateX(100deg) translateZ(-30px) translateY(-10px);filter:blur(4px)}}',
    '.title::before,.title::after{content:attr(data-text);position:absolute;left:0;top:0;font:inherit;letter-spacing:inherit;text-shadow:none;opacity:0;pointer-events:none;animation:gl 6.4s steps(1,end) infinite;animation-delay:.9s}',
    '.title::before{color:rgb(0,229,255);clip-path:inset(8% 0 52% 0);transform:translate(-3px,0)}',
    '.title::after{color:rgb(255,36,56);clip-path:inset(56% 0 4% 0);transform:translate(3px,0);animation-delay:1.02s}',
    '@keyframes gl{0%{opacity:0}38%{opacity:.95}41%{opacity:0}58%{opacity:.95}60%{opacity:0}100%{opacity:0}}',
    '.tilt::before,.tilt::after{content:"";position:absolute;width:9px;height:9px;border:2px solid var(--accent);opacity:0;animation:brk 6.4s ease-in-out infinite;animation-delay:.4s}',
    '.tilt::before{left:0;top:0;border-right:0;border-bottom:0}',
    '.tilt::after{right:0;bottom:0;border-left:0;border-top:0}',
    '@keyframes brk{0%{opacity:0;transform:scale(2.4)}9%,80%{opacity:1;transform:scale(1)}92%,100%{opacity:0;transform:scale(2.4)}}',
    '.bar{position:absolute;left:12px;right:12px;bottom:3px;height:2px;background:linear-gradient(90deg,transparent,var(--accent),white 50%,var(--accent),transparent);box-shadow:0 0 8px var(--accent);animation:bar 6.4s ease-in-out infinite;animation-delay:.5s}',
    '@keyframes bar{0%,6%{transform:scaleX(0);opacity:0}18%,78%{transform:scaleX(1);opacity:1}90%,100%{transform:scaleX(0);opacity:0}}',
    '@media (max-width:400px){.txt{font-size:9px;letter-spacing:.1em}.bubble{max-width:calc(100vw - 88px)}}',
    '@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition-duration:.01ms!important}.bubble::before{display:none}.bubble{padding:0}}'
  ].join('');

  function h(tag, cls, par) {
    var e = document.createElement(tag);
    if (cls) { e.className = cls; }
    if (par) { par.appendChild(e); }
    return e;
  }
  function vp(n, name, val) { n.style.setProperty(D + name, val); }
  function icon(key, stroke) {
    var s = document.createElementNS(NS, 'svg');
    s.setAttribute('viewBox', '0 0 24 24');
    s.setAttribute('aria-hidden', 'true');
    if (stroke) {
      s.setAttribute('fill', 'none');
      s.setAttribute('stroke', 'currentColor');
      s.setAttribute('stroke-width', '1.9');
      s.setAttribute('stroke-linecap', 'round');
      s.setAttribute('stroke-linejoin', 'round');
    } else {
      s.setAttribute('fill', 'currentColor');
    }
    P[key].forEach(function (d) {
      var p = document.createElementNS(NS, 'path');
      p.setAttribute('d', d);
      s.appendChild(p);
    });
    return s;
  }
  function font(f) {
    var l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=' + f;
    document.head.appendChild(l);
  }

  function build() {
    if (C.fonts) { font('Orbitron:wght@900'); font('Chakra+Petch:wght@700'); }

    var host = document.createElement('div');
    host.id = 'novembr-cs';
    host.style.cssText = 'position:fixed;width:46px;height:46px;bottom:' + C.offsetY + 'px;' + (L ? 'left:' : 'right:') + C.offsetX + 'px;z-index:' + C.z;
    var sh = host.attachShadow({ mode: 'open' });
    var st = h('style', '', sh);
    st.textContent = S;
    var root = h('div', 'root', sh);
    vp(root, 'accent', C.accent);
    vp(root, 'ink', C.ink);
    vp(root, 'bone', C.bone);

    if (C.title) {
      var hud = h('div', 'hud', root);
      hud.setAttribute('aria-hidden', 'true');
      var tilt = h('div', 'tilt', hud);
      vp(tilt, 'ry', L ? '10deg' : '-10deg');
      var ti = h('div', 'title', tilt);
      ti.setAttribute('data-text', C.title);
      C.title.split('').forEach(function (ch, i) {
        var c = h('span', 'c', ti);
        c.textContent = ch === ' ' ? '\u00a0' : ch;
        vp(c, 'i', i);
      });
      h('span', 'bar', tilt);
    }

    var bubble = h('div', 'bubble', root);
    bubble.setAttribute('aria-hidden', 'true');
    var bin = h('div', 'bin', bubble);
    h('span', 'live', bin);
    var txt = h('span', 'txt', bin);
    var idx = 0;
    C.bubbleText.split(' ').forEach(function (w, wi) {
      if (wi) { txt.appendChild(document.createTextNode(' ')); }
      var ws = h('span', 'w', txt);
      w.split('').forEach(function (ch) {
        var l = h('span', 'l', ws);
        vp(l, 'i', idx);
        idx += 1;
        h('span', 'm', l).textContent = ch;
      });
      idx += 1;
    });

    var menu = h('div', '', root);
    menu.setAttribute('role', 'menu');
    var links = [];
    var R = 64, ang = [16, 76], dir = L ? 1 : -1;
    [
      ['wa', 'WhatsApp', 'rgb(37,211,102)', 'https://wa.me/' + String(C.whatsapp).replace(/\D/g, '') + '?text=' + encodeURIComponent(C.message)],
      ['tg', 'Telegram', 'rgb(42,171,238)', 'https://t.me/' + String(C.telegram).replace('@', '')]
    ].forEach(function (it, i) {
      var t = ang[i] * Math.PI / 180;
      var a = h('a', 'item', menu);
      a.href = it[3];
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.tabIndex = -1;
      a.setAttribute('role', 'menuitem');
      a.setAttribute('aria-label', 'Chat via ' + it[1]);
      vp(a, 'c', it[2]);
      vp(a, 'x', Math.round(dir * Math.sin(t) * R) + 'px');
      vp(a, 'y', Math.round(-Math.cos(t) * R) + 'px');
      vp(a, 'd', (i * 70) + 'ms');
      h('span', 'tip', a).textContent = it[1];
      a.appendChild(icon(it[0], 0));
      links.push(a);
    });

    h('span', 'ring', root);
    var fab = h('button', 'fab', root);
    fab.type = 'button';
    fab.setAttribute('aria-expanded', 'false');
    fab.setAttribute('aria-label', 'Hubungi customer service, layanan 24 jam');
    h('span', 'ic ic-chat', fab).appendChild(icon('chat', 1));
    h('span', 'ic ic-x', fab).appendChild(icon('x', 1));
    h('span', 'dot', root);

    document.body.appendChild(host);

    var open = false, timer = null;
    function show() {
      if (open) { return; }
      bubble.classList.add('on');
      clearTimeout(timer);
      timer = setTimeout(function () { hide(true); }, C.visible);
    }
    function hide(again) {
      bubble.classList.remove('on');
      clearTimeout(timer);
      if (again && !open) { timer = setTimeout(show, C.repeat); }
    }
    function set(v) {
      open = v;
      root.classList.toggle('open', v);
      fab.setAttribute('aria-expanded', v ? 'true' : 'false');
      links.forEach(function (a) { a.tabIndex = v ? 0 : -1; });
      hide(!v);
    }
    fab.addEventListener('click', function () { set(!open); });
    bubble.addEventListener('click', function () { set(true); });
    document.addEventListener('pointerdown', function (e) {
      if (open && e.composedPath().indexOf(host) === -1) { set(false); }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && open) { set(false); fab.focus(); }
    });
    links.forEach(function (a) {
      a.addEventListener('click', function () { setTimeout(function () { set(false); }, 250); });
    });
    timer = setTimeout(show, C.first);
  }

  if (document.body) { build(); } else { document.addEventListener('DOMContentLoaded', build); }
})();
