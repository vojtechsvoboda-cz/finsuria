/* iDay · animované logo, jeden soubor pro všechny weby (zdroj pravdy: iday core/ui/iday-logo.js).
   Dva režimy, na každém webu se mění jen barvy (CSS proměnné níž):

   1) Logo nad horizontem (velké, nad zaoblením planety)
      <div class="horizon" data-iday-logo="horizon">…<div class="planet"></div></div>
      · jednou vystoupá zpoza horizontu (písmena po sobě), planeta se při tom rozsvítí
      · po najetí: sklo se světlem pod kurzorem, náklon za myší a světlo skrytou jedničkou (WebGL)
      · jednička projede i sama jednou za 5–9 s, když je logo vidět

   2) Logo v patičce (malé autorské)
      <a data-iday-logo="footer" href="https://iday.cz" aria-label="iDay"></a>   (data-top = klik vrátí stránku nahoru)
      · v klidu jednobarevné (--il-foot), náklon za myší
      · po najetí: barva --il-foot-hover (nebo data-hover="gradient" = přechod --il-g1 → --il-g3),
        světlo skrytou jedničkou a záře zdola pod logem (stojí na místě); jednička projede i sama, když je logo vidět

   Barvy (nastavit na :root nebo na prvku, hodnoty r,g,b bez rgb()):
     --il-solid        logo nad horizontem v klidu                    (#fff)
     --il-glass        výplň skla: světlo pod kurzorem, r,g,b          (223,241,255)
     --il-rim          dolní hrana obrysu skla, r,g,b                  (159,210,255)
     --il-beam-core    jádro světla v jedničce, r,g,b                  (255,255,255)
     --il-beam         barva světla v jedničce, r,g,b (záře kolem)     (143,196,255)
     --il-beam-amb     dozvuk světla, r,g,b                            (26,107,255)
     --il-foot         logo v patičce v klidu                          (#fff)
     --il-foot-hover   logo v patičce po najetí                        (stejné jako --il-foot)
     --il-g1/2/3       přechod pro data-hover="gradient"
     --il-sun          záře zdola v patičce, r,g,b                     (0,140,255)
   Velikost a poloha: horizont .elogo (šířka, bottom) a patička .il-f (height) nastaví web sám. */
(function () {
  'use strict';
  if (window.IdayLogo) return;
  var P = {"stem": "M17.3,55.95v96.86h42.44V26.7l-40.16,25.13C18.16,52.72,17.3,54.27,17.3,55.95Z", "flag": "M62.31,0L0,39v-19.14c0-1.63.84-3.16,2.23-4.03L24.07,2.17c2.26-1.42,4.88-2.17,7.55-2.17H62.31Z", "D": "M242.24,34.59q-10.07-16.91-29.38-25.75T165.94,0h-83.57v152.67h83.57q27.72,0,46.98-8.98,19.26-9,29.32-26.19,4.38-7.5,6.85-16.38h0c.69-2.49,1.27-5.03,1.73-7.67h0q1.46-8.26,1.46-17.58v-.23Q252.28,51.53,242.24,34.59ZM210.23,76.38q0,14.04-5.33,23.49-5.31,9.46-15.59,14.22-10.28,4.77-25.23,4.77h-40.2V33.81h40.2q15.12,0,25.41,4.86,10.26,4.86,15.5,14.31,5.23,9.47,5.24,23.22V76.38Z", "a": "M409,26.32q-9.81-12.81-28.19-19.56Q362.41,0,336.66,0q-23.85,0-40.99,6.27-17.14,6.27-27.22,17.5-10.05,11.23-12.53,25.7l-.27,1.79h41.32l.43-1.39c1.66-5.96,5.75-10.69,12.32-14.19q9.85-5.2,26.24-5.23,18.75,0,28.95,7.24c6.78,4.83,10.2,11.61,10.2,20.32v4.05l-62,1.33q-22.75.57-36.93,5.99c-9.46,3.64-16.41,8.63-20.81,15.03q-2.92,4.21-4.55,9.03h0c-.83,2.44-1.4,5-1.73,7.67h0q-.34,2.7-.34,5.55v.14c0,9.9,2.66,18.26,8.01,24.99q7.98,10.13,22.44,15.52,14.49,5.37,34.05,5.37,14.04,0,25.88-3.31,11.85-3.3,20.95-9.36,9.12-6.07,14.19-14.49h.84v24.66h43.65V57.06Q418.76,39.17,409,26.32ZM375.11,90.95c0,6.79-2.09,12.65-6.21,17.56-4.13,4.91-9.88,8.76-17.23,11.5-7.36,2.77-16.01,4.15-26.02,4.15s-18.24-1.63-24.4-4.83q-9.22-4.85-9.22-14.73v-.3q0-7.7,6.54-12.18,6.56-4.48,21.27-4.75l55.27-1.38V90.95Z", "y": "M594.66,3.31l-59.91,126.49q-9.65,19.82-20.6,31.75-10.94,11.92-25.2,17.14-14.29,5.25-33.97,5.24c-4.78,0-9.36-.24-13.7-.76-4.37-.49-8.12-1.17-11.24-1.98l-11.28-31.01c2.57.65,16.76,1.14,20.02,1.52,3.26.35,6.65.54,10.15.54q10.46,0,18.1-3.09c5.1-2.07,9.36-5.59,12.75-10.53l3.04-5.37L418.76,3.31h45.96l42.89,94.8h1.25L549.59,3.31H594.66Z"};
  var VB = [594.66, 183.93];
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, fine = matchMedia('(hover:hover) and (pointer:fine)').matches;

  /* ---------- světlo skrytou jedničkou (WebGL) ---------- */
  /* plátno pokrývá tuto oblast v jednotkách loga (viewBox 594.66 × 183.93) */
  var RX = -120, RY = -90, RW = 360, RH = 360;
  /* dráha začíná i končí mimo logo, náběh a doběh se ztrácí do ztracena */
  var A = [-52.15, 84.17], B = [71.06, 7.08], C = [71.06, 214];
  var LAB = Math.hypot(B[0] - A[0], B[1] - A[1]), TOT = LAB + (C[1] - B[1]);
  var VS = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
  var FS = [
    'precision highp float;',
    'uniform vec2 uRes;uniform float uHead,uTR,uE,uW,uT,uTot;uniform vec2 uHP;uniform vec3 WH,GLW,AMB;',
    'const vec2 A=vec2(' + A + ');const vec2 B=vec2(' + B + ');const vec2 C=vec2(' + C + ');const float LAB=' + LAB.toFixed(3) + ';',
    /* SDF mnohoúhelníku (Inigo Quilez): skrytá jednička */
    'void edge(vec2 p,vec2 vi,vec2 vj,inout float d,inout float s){vec2 e=vj-vi;vec2 w=p-vi;vec2 b=w-e*clamp(dot(w,e)/dot(e,e),0.,1.);d=min(d,dot(b,b));',
    ' bvec3 c=bvec3(p.y>=vi.y,p.y<vj.y,e.x*w.y>e.y*w.x);if(all(c)||all(not(c)))s*=-1.;}',
    'float sdOne(vec2 p){vec2 v0=vec2(0.,39.);vec2 v1=vec2(62.31,0.);vec2 v2=vec2(82.37,0.);vec2 v3=vec2(82.37,152.67);vec2 v4=vec2(59.74,152.67);vec2 v5=vec2(59.74,26.7);vec2 v6=vec2(17.3,53.26);vec2 v7=vec2(0.,64.09);',
    ' float d=dot(p-v0,p-v0);float s=1.;edge(p,v0,v7,d,s);edge(p,v1,v0,d,s);edge(p,v2,v1,d,s);edge(p,v3,v2,d,s);edge(p,v4,v3,d,s);edge(p,v5,v4,d,s);edge(p,v6,v5,d,s);edge(p,v7,v6,d,s);',
    ' return s*sqrt(d);}',
    /* úsek dráhy: vzdálenost k projeté části (stáří = jak dávno tudy hlava projela) */
    'void seg(vec2 p,vec2 a,vec2 b,float l0,inout float best,inout float age,inout float pos){float L=length(b-a);float s0=max(uHead-uTR,l0);float s1=min(uHead,l0+L);if(s1<=s0)return;',
    ' vec2 e=(b-a)/L;float t=clamp(dot(p-a,e),s0-l0,s1-l0);float d=length(p-a-e*t);if(d<best){best=d;age=uHead-(l0+t);pos=l0+t;}}',
    'void main(){vec2 uv=gl_FragCoord.xy/uRes;vec2 p=vec2((' + RX + '.)+uv.x*' + RW + '.,(' + RY + '.)+(1.-uv.y)*' + RH + '.);',
    ' float best=1e4,age=1e4,pos=0.;seg(p,A,B,0.,best,age,pos);seg(p,B,C,LAB,best,age,pos);',
    ' float f=exp(-age/(uTR*.32))*smoothstep(uTR,uTR*.55,age)*smoothstep(0.,58.,pos)*(1.-smoothstep(uTot-78.,uTot,pos));',
    ' float g=sdOne(p);float gl=smoothstep(3.,-3.,g);',
    /* pod sklem se světlo rozmělní: širší, měkčí, tlumenější jádro */
    ' float wc=mix(2.4,6.5,gl)*uW;float flick=1.+.12*sin(age*.12-uT*40.);',
    ' vec3 L=WH*exp(-best*best/(wc*wc))*f*mix(1.5,.85,gl)*flick',
    '   +GLW*exp(-best/(mix(6.,13.,gl)*uW))*f*mix(.6,.75,gl)',
    '   +AMB*exp(-best/(30.*sqrt(uW)))*f*.3;',
    ' float dh=length(p-uHP);',
    ' L+=WH*exp(-dh*dh/(mix(8.,40.,gl)*uW*uW))*.95+GLW*exp(-dh/(10.*uW))*.6+AMB*exp(-dh/(46.*sqrt(uW)))*.45;',
    ' L*=uE;',
    /* sklo: jemná výplň a hrana, které se rozsvítí u hlavy světla */
    ' float near=exp(-dh/(34.*uW))*uE;float rw=.55*uW;',
    ' L+=GLW*gl*(.05*uE+.35*near)+WH*exp(-g*g/(rw*rw))*(.12*uE+1.3*near)+GLW*exp(-pow((g+2.4)/1.3,2.))*near*.55;',
    ' float edge=smoothstep(0.,26.,min(min(uv.x,1.-uv.x)*' + RW + '.,min(uv.y,1.-uv.y)*' + RH + '.));',
    ' edge*=smoothstep(178.,96.,length(p-vec2(60.,90.)));',
    ' vec3 col=(1.-exp(-L*1.25))*edge;',
    ' col+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.*edge;',
    ' gl_FragColor=vec4(col,max(col.r,max(col.g,col.b)));}'
  ].join('\n');

  /* tah štětcem: rychlý sek nahoru, zasekne se ve špičce jedničky (v rohu), pak rychle cukne dolů (ššš – ššš) */
  function stroke(t) {
    var u, a = LAB - 3, b = LAB + 1;
    if (t < .3) { u = t / .3; return a * (1 - Math.pow(1 - u, 3)); }
    if (t < .44) { u = (t - .3) / .14; return a + (b - a) * u * u * (3 - 2 * u); }
    u = (t - .44) / .56; return b + (TOT + 40 - b) * Math.pow(u, 1.15);
  }
  function ss(a, b, x) { var t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); }
  function at(l) { if (l <= LAB) { var k = l / LAB; return [A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k]; } return [B[0], B[1] + (l - LAB)]; }

  function create(cv, o) {
    o = o || {};
    var gl, U = {};
    try { gl = cv.getContext('webgl', { antialias: false, depth: false, stencil: false, premultipliedAlpha: true }); } catch (e) {}
    if (!gl) return null;
    try {
      var sh = function (t, s) { var x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); return x; };
      var pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
      if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(pr));
      gl.useProgram(pr);
      var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      var al = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(al); gl.vertexAttribPointer(al, 2, gl.FLOAT, false, 0, 0);
      ['uRes', 'uHead', 'uTR', 'uE', 'uW', 'uT', 'uHP', 'uTot', 'WH', 'GLW', 'AMB'].forEach(function (n) { U[n] = gl.getUniformLocation(pr, n); });
    } catch (e) { if (window.console) console.warn('iDay beam:', e.message); return null; }
    gl.clearColor(0, 0, 0, 0);
    gl.uniform3fv(U.WH, o.core || [1, 1, 1]); gl.uniform3fv(U.GLW, o.glow || [.56, .77, 1]); gl.uniform3fv(U.AMB, o.amb || [.1, .42, 1]);
    var raf = 0, lost = false, W = o.w || 1, TR = o.trail || 120;
    cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); lost = true; });
    function size() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2), w = Math.max(1, Math.round(cv.clientWidth * dpr)), h = Math.max(1, Math.round(cv.clientHeight * dpr));
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; gl.viewport(0, 0, w, h); }
      gl.uniform2f(U.uRes, w, h);
    }
    function clear() { if (!lost) { gl.clear(gl.COLOR_BUFFER_BIT); } }
    return {
      /* jeden průlet: ms = délka, done = po doběhnutí */
      run: function (ms, done) {
        if (lost) { if (done) done(); return; }
        cancelAnimationFrame(raf); size(); gl.uniform1f(U.uTR, TR); gl.uniform1f(U.uW, W);
        var t0 = performance.now();
        gl.uniform1f(U.uTot, TOT);
        (function frame(now) {
          var p = Math.min(1, (now - t0) / ms), hl = stroke(p), q = at(Math.min(hl, TOT));
          gl.uniform1f(U.uHead, hl); gl.uniform2f(U.uHP, q[0], q[1]); gl.uniform1f(U.uT, (now / 1000) % 100);
          /* objeví se z ničeho, v rohu zesílí, na konci dohasne */
          gl.uniform1f(U.uE, ss(0, 58, hl) * (1 - ss(TOT - 78, TOT, hl)) * (1 + .45 * Math.exp(-Math.pow((hl - LAB) / 30, 2))));
          gl.drawArrays(gl.TRIANGLES, 0, 3);
          if (p < 1) raf = requestAnimationFrame(frame); else { raf = 0; clear(); if (done) done(); }
        })(t0);
      },
      busy: function () { return !!raf; },
      stop: function () { cancelAnimationFrame(raf); raf = 0; clear(); }
    };
  }
  /* poloha plátna vůči logu v procentech (logo = 100 % šířky i výšky) */
  var BOX = { left: RX / 594.66 * 100, top: RY / 183.93 * 100, width: RW / 594.66 * 100, height: RH / 183.93 * 100 };

  var BEAM = { create: create, box: BOX };

  /* ---------- styly (nízká specifičnost, web je může přebít) ---------- */
  var CSS = [
    ':root{--il-solid:#fff;--il-glass:223,241,255;--il-rim:159,210,255;--il-beam:143,196,255;--il-beam-amb:26,107,255;--il-foot:#fff;--il-sun:0,140,255;--il-g1:#C9EBFF;--il-g2:#33ADFF;--il-g3:#0A72F5}',
    ':where([data-iday-logo]) svg{overflow:visible;-webkit-user-drag:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}',
    ':where(.il-gl){position:absolute;display:block;pointer-events:none}',
    ':where([data-iday-logo=horizon]) .elogo{fill:var(--il-solid);transform:translateX(-50%) perspective(900px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));transition:transform .6s cubic-bezier(.2,.7,.15,1)}',
    ':where([data-iday-logo=horizon]) .e-solid{transition:opacity .5s cubic-bezier(.2,.7,.15,1)}',
    ':where([data-iday-logo=horizon]) .e-glass{opacity:0;transition:opacity .5s cubic-bezier(.2,.7,.15,1);pointer-events:none}',
    ':where([data-iday-logo=horizon].glass) .e-solid{opacity:0}',
    ':where([data-iday-logo=horizon].glass) .e-glass{opacity:1}',
    ':where([data-iday-logo=footer]){position:relative;display:inline-flex;align-items:center;vertical-align:middle;isolation:isolate;text-decoration:none}',
    ':where([data-iday-logo=footer]) .il-f{position:relative;z-index:1;display:block;height:18px;width:auto;transform:perspective(400px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));transition:transform .6s cubic-bezier(.2,.7,.15,1)}',
    ':where([data-iday-logo=footer]) .il-f .il-p{fill:var(--il-foot);transition:fill .4s}',
    ':where([data-iday-logo=footer]:hover,[data-iday-logo=footer]:focus-visible,[data-iday-logo=footer].on) .il-f .il-p{fill:var(--il-foot-hover,var(--il-foot))}',
    ':where([data-iday-logo=footer][data-hover=gradient]:hover,[data-iday-logo=footer][data-hover=gradient]:focus-visible,[data-iday-logo=footer][data-hover=gradient].on) .il-f .il-p{fill:url(#ilFootG)}',
    ':where([data-iday-logo=footer]) .il-gl{z-index:0}',
    ':where(.il-sunw){position:absolute;left:0;right:0;bottom:0;height:140px;overflow:hidden;pointer-events:none;z-index:0}',
    ':where(.il-sun){position:absolute;bottom:0;width:440px;height:116px;transform:translateX(-50%);background:radial-gradient(50% 100% at 50% 118%,rgba(var(--il-sun),.85),rgba(var(--il-sun),.38) 42%,rgba(var(--il-sun),.12) 64%,transparent 80%);opacity:0;filter:saturate(.8) brightness(.8);transition:opacity .9s ease,filter .9s ease}',
    ':where(.il-sunw.on) .il-sun{opacity:1;filter:none}'
  ].join('\n');
  function css() { if (document.getElementById('ilCss')) return; var s = document.createElement('style'); s.id = 'ilCss'; s.textContent = CSS; document.head.insertBefore(s, document.head.firstChild); }

  var uid = 0;
  var paths = function (cls) { return ['stem', 'flag', 'D', 'a', 'y'].map(function (k) { return '<path class="' + cls + k + '" d="' + P[k] + '"/>'; }).join(''); };
  var rgb = function (el, name, d) { var v = getComputedStyle(el).getPropertyValue(name).trim() || d; return v.split(',').map(function (x) { return (+x || 0) / 255; }); };
  var vis = function (el, fn, th) { if (!('IntersectionObserver' in window)) return fn(true); new IntersectionObserver(function (es) { fn(es[0].isIntersecting); }, { threshold: th || .6 }).observe(el); };
  function tilt(el, k) {
    if (!fine || reduce) return;
    el.addEventListener('pointermove', function (e) { var r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; el.style.setProperty('--rx', (-y * k).toFixed(2) + 'deg'); el.style.setProperty('--ry', (x * k).toFixed(2) + 'deg'); });
    el.addEventListener('pointerleave', function () { el.style.removeProperty('--rx'); el.style.removeProperty('--ry'); });
  }
  /* plátno se světlem: leží pod logem, logo samo světlo zakryje */
  function beamFor(host, lg, o) {
    if (reduce) return null;
    var cv = document.createElement('canvas'); cv.className = 'il-gl ' + (o.cls || ''); cv.setAttribute('aria-hidden', 'true'); host.insertBefore(cv, host.firstChild);
    var b = BEAM.create(cv, { w: o.w, trail: o.trail, core: rgb(host, '--il-beam-core', '255,255,255'), glow: rgb(host, '--il-beam', '143,196,255'), amb: rgb(host, '--il-beam-amb', '26,107,255') });
    if (!b) { cv.remove(); return null; }
    function place() { var l = lg.getBoundingClientRect(), h = host.getBoundingClientRect(), B = BEAM.box; cv.style.left = (l.left - h.left + l.width * B.left / 100) + 'px'; cv.style.top = (l.top - h.top + l.height * B.top / 100) + 'px'; cv.style.width = (l.width * B.width / 100) + 'px'; cv.style.height = (l.height * B.height / 100) + 'px'; }
    return { pass: function () { if (!b.busy()) { place(); b.run(448); } } };
  }
  /* jednička projede sama jednou za 5–9 s, když je logo vidět */
  function loop(el, pass, first) {
    var on = false, t = 0;
    var next = function () { clearTimeout(t); t = setTimeout(function () { if (on && !document.hidden) pass(); next(); }, 5200 + Math.random() * 4200); };
    vis(el, function (v) { var was = on; on = v; if (on && !was) { clearTimeout(t); t = setTimeout(function () { if (on) pass(); next(); }, first); } });
  }

  /* ---------- 1) logo nad horizontem ---------- */
  function horizon(hz) {
    var n = ++uid, id = function (s) { return s + n; };
    var lg = hz.querySelector('svg.elogo');
    if (!lg || !lg.querySelector('.e-glass')) {
      if (lg) lg.remove();
      hz.insertAdjacentHTML('afterbegin', '<svg class="elogo" viewBox="0 0 ' + VB.join(' ') + '" aria-hidden="true"><defs>' +
        '<radialGradient id="' + id('ilGl') + '" gradientUnits="userSpaceOnUse" cx="140" cy="60" r="230"><stop offset="0" style="stop-color:rgb(var(--il-glass))" stop-opacity=".7"/><stop offset=".4" style="stop-color:rgb(var(--il-glass))" stop-opacity=".24"/><stop offset="1" stop-color="#fff" stop-opacity=".06"/></radialGradient>' +
        '<linearGradient id="' + id('ilRim') + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset="1" style="stop-color:rgb(var(--il-rim))" stop-opacity=".35"/></linearGradient></defs>' +
        '<g class="e-solid"><g class="e-in" id="' + id('ilIn') + '">' + paths('e-') + '</g></g><use href="#' + id('ilIn') + '" class="e-glass" fill="url(#' + id('ilGl') + ')" stroke="url(#' + id('ilRim') + ')" stroke-width="1.2"/></svg>');
      lg = hz.querySelector('svg.elogo');
    }
    var gr = lg.querySelector('radialGradient'), parts = ['stem', 'flag', 'D', 'a', 'y'].map(function (k) { return lg.querySelector('.e-' + k); }), planet = hz.querySelector('.planet');
    /* jednou vystoupá zpoza horizontu */
    if (!reduce && 'IntersectionObserver' in window) {
      parts.forEach(function (p) { p.style.transform = 'translateY(230px)'; });
      var ob = new IntersectionObserver(function (es) {
        if (!es[0].isIntersecting) return; ob.disconnect();
        parts.forEach(function (p, i) { p.animate([{ transform: 'translateY(230px)' }, { transform: 'none' }], { duration: 620, delay: 80 + i * 50 + (i > 1 ? 130 : 0), easing: 'cubic-bezier(.16,.84,.2,1)', fill: 'both' }).onfinish = function () { p.style.transform = ''; }; });
        if (planet) planet.animate([{ filter: 'brightness(.4)' }, { filter: 'brightness(1.5)', offset: .35 }, { filter: 'brightness(1)' }], { duration: 1000, easing: 'ease-out' });
      }, { rootMargin: '0px 0px -18% 0px' }); ob.observe(hz);
    }
    tilt(lg, 6);
    var bm = beamFor(hz, lg, { w: 1.4, trail: 140, cls: 'e-gl' });
    function move(e) { var r = lg.getBoundingClientRect(); gr.setAttribute('cx', ((e.clientX - r.left) / r.width * VB[0]).toFixed(1)); gr.setAttribute('cy', ((e.clientY - r.top) / r.height * VB[1]).toFixed(1)); }
    lg.addEventListener('pointerenter', function (e) { move(e); hz.classList.add('glass'); if (bm) bm.pass(); });
    lg.addEventListener('pointermove', move);
    lg.addEventListener('pointerleave', function () { hz.classList.remove('glass'); });
    if (bm) loop(lg, bm.pass, 2200);
  }

  /* ---------- 2) logo v patičce ---------- */
  function footer(a) {
    var n = ++uid;
    a.insertAdjacentHTML('beforeend', '<svg class="il-f" viewBox="0 0 ' + VB.join(' ') + '" aria-hidden="true">' +
      (a.dataset.hover === 'gradient' ? '<defs><linearGradient id="ilFootG" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="' + VB[0] + '" y2="' + VB[1] + '"><stop offset="0" style="stop-color:var(--il-g1)"/><stop offset=".5" style="stop-color:var(--il-g2)"/><stop offset="1" style="stop-color:var(--il-g3)"/></linearGradient></defs>' : '') +
      paths('il-p il-') + '</svg>');
    a.setAttribute('draggable', 'false');
    var lg = a.querySelector('.il-f');
    tilt(lg, 6);
    var bm = beamFor(a, lg, { w: 3, trail: 150 });
    /* záře zdola pod logem: v nejbližší patičce (nebo v data-sun="selektor"), stojí na místě */
    var box = (a.dataset.sun && document.querySelector(a.dataset.sun)) || a.closest('footer') || a.parentNode;
    if (getComputedStyle(box).position === 'static') box.style.position = 'relative';
    var w = document.createElement('span'), sun = document.createElement('span'); w.className = 'il-sunw'; sun.className = 'il-sun'; w.setAttribute('aria-hidden', 'true'); w.appendChild(sun); box.appendChild(w);
    function sunAt() { var l = lg.getBoundingClientRect(), f = box.getBoundingClientRect(); sun.style.left = (l.left + l.width / 2 - f.left) + 'px'; }
    sunAt(); addEventListener('resize', sunAt);
    function on() { sunAt(); w.classList.add('on'); a.classList.add('on'); if (bm) bm.pass(); }
    function off() { w.classList.remove('on'); a.classList.remove('on'); }
    a.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') on(); });
    a.addEventListener('pointerleave', off); a.addEventListener('focus', on); a.addEventListener('blur', off);
    var tt = 0; a.addEventListener('touchstart', function () { on(); clearTimeout(tt); tt = setTimeout(off, 1600); }, { passive: true });
    if (a.hasAttribute('data-top')) a.addEventListener('click', function (e) { e.preventDefault(); if (window.lenis && window.lenis.scrollTo) window.lenis.scrollTo(0); else scrollTo({ top: 0, behavior: 'smooth' }); });
    if (bm) loop(lg, bm.pass, 1600);
  }

  function init(root) {
    css();
    [].forEach.call((root || document).querySelectorAll('[data-iday-logo]:not([data-il-done])'), function (el) {
      el.setAttribute('data-il-done', '');
      if (el.dataset.idayLogo === 'horizon') horizon(el); else footer(el);
    });
  }
  window.IdayLogo = { init: init, beam: BEAM };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { init(); }); else init();
})();
