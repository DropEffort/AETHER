(() => {
  'use strict';
  const $ = (s) => document.querySelector(s);
  const main = $('#main');
  const dialog = $('#detail');
  const detail = $('#detail-content');
  const discoveries = [
    { id: 'pulsar', category: 'Cosmos', title: 'The Pulsar Clock', summary: 'A spinning stellar remnant that sends beams across the cosmos.', body: 'Pulsars are dense neutron stars. As their beams sweep past Earth, radio telescopes detect remarkably regular pulses. Some can rival atomic clocks in short-term timing stability.' },
    { id: 'light', category: 'Physics', title: 'A Slower Light', summary: 'Light changes its speed as it travels through different materials.', body: 'Light travels fastest in a vacuum. In materials such as water and glass, interactions with the material change how the light wave propagates, producing a lower effective speed and causing refraction.' },
    { id: 'mycelium', category: 'Nature', title: 'The Forest Network', summary: 'Fungal threads weave complex networks beneath the soil.', body: 'Mycelium is a branching network of fungal threads called hyphae. Many fungi form partnerships with plant roots, exchanging nutrients and carbon through structures known as mycorrhizae.' },
    { id: 'lenses', category: 'Cosmos', title: 'Gravity as a Lens', summary: 'Massive objects can bend light from distant galaxies.', body: 'In general relativity, mass curves spacetime. Light passing a massive galaxy or cluster follows that curvature, sometimes producing arcs or multiple images of a distant object.' },
    { id: 'entropy', category: 'Physics', title: 'The Arrow of Time', summary: 'Entropy helps explain why everyday processes have a direction.', body: 'The second law of thermodynamics describes how entropy tends to increase in an isolated system. It explains why heat flows from hot to cold and why a shattered glass does not spontaneously reassemble.' },
    { id: 'tardigrade', category: 'Nature', title: 'The Water Bear', summary: 'A microscopic animal can enter a remarkable dormant state.', body: 'Some tardigrades survive extreme conditions by entering cryptobiosis, a state in which their metabolism drops to extremely low levels. Their resilience varies by species and conditions.' },
    { id: 'rings', category: 'Cosmos', title: 'Saturn’s Ring Sculptors', summary: 'Small moons help shape the edges of planetary rings.', body: 'Some of Saturn’s moons gravitationally influence nearby ring particles. These shepherd moons help create sharp edges and gaps, while other orbital resonances also shape the rings.' },
    { id: 'prism', category: 'Physics', title: 'A Spectrum in a Drop', summary: 'A raindrop can separate sunlight into a rainbow.', body: 'Sunlight refracts as it enters a raindrop, reflects internally, and refracts again as it leaves. Different wavelengths bend by different amounts, separating white light into colors.' },
    { id: 'sleep', category: 'Nature', title: 'The Deep Sleep Cycle', summary: 'Sleep moves through distinct stages across the night.', body: 'Human sleep cycles through non-REM and REM stages. Deep non-REM sleep tends to be more common early in the night, while REM periods generally become longer toward morning.' }
  ];
  const emptyState = () => ({ saved: [], viewed: [], unlocked: false });
  let state = emptyState();
  try {
    const stored = JSON.parse(localStorage.getItem('aether-v1') || 'null');
    if (stored && Array.isArray(stored.saved) && Array.isArray(stored.viewed)) {
      const valid = new Set(discoveries.map(d => d.id));
      state = { saved: [...new Set(stored.saved.filter(id => valid.has(id)))], viewed: [...new Set(stored.viewed.filter(id => valid.has(id)))], unlocked: stored.unlocked === true };
    }
  } catch (_) { /* Storage can be unavailable in private contexts. */ }
  function persist() { try { localStorage.setItem('aether-v1', JSON.stringify(state)); } catch (_) { /* Session still works. */ } }
  const paths = {
    arrow: '<path d="M4 12h15M13 6l6 6-6 6"/>',
    search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
    bookmark: '<path d="M6 3h12v18l-6-4-6 4z"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>'
  };
  function icon(name) { return '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">' + paths[name] + '</svg>'; }
  const art = {
    discover: '<ellipse cx="48" cy="41" rx="32" ry="13" transform="rotate(-27 48 41)"/><ellipse cx="48" cy="41" rx="32" ry="13" transform="rotate(27 48 41)"/><ellipse cx="48" cy="41" rx="13" ry="32"/><circle cx="48" cy="41" r="5"/><circle cx="21" cy="29" r="3" fill="currentColor"/>',
    vault: '<path d="m48 8 31 17v33L48 75 17 58V25zM17 25l31 18 31-18M48 43v32M26 30v22l22 13 22-13V30M26 52l22-13 22 13M31 19l31 18M64 17 32 35"/><path d="m42 48 6-4 6 4v9l-6 4-6-4z"/>',
    command: '<path d="M17 56a32 32 0 0 1 62 0M23 56a25 25 0 0 1 50 0M30 56a18 18 0 0 1 36 0M38 56a10 10 0 0 1 20 0M15 62h66M48 55l15-24M19 43l6 3M28 28l5 5M48 22v7M68 28l-5 5M78 43l-6 3"/><circle cx="48" cy="56" r="3" fill="currentColor"/>'
  };
  function cardArt(type) { return '<svg class="card-art" viewBox="0 0 96 82" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.15" stroke-linejoin="round">' + art[type] + '</svg>'; }
  function context(name) {
    return '<div class="context-line"><span>Universe / <strong>' + name + '</strong></span><span class="status"><i class="status-dot"></i> System online</span></div>';
  }
  function gateway() {
    return context('Gateway') + `
      <section class="hero" aria-labelledby="hero-title">
        <canvas class="hero-art" id="portal" aria-hidden="true"></canvas>
        <div class="hero-copy">
          <div class="eyebrow">The Gateway · 001</div>
          <h1 id="hero-title">Beyond the <span>ordinary.</span></h1>
          <p>Enter an interactive universe of discoveries, hidden protocols, and ideas worth exploring.</p>
          <div class="actions">
            <a class="btn primary" href="#discover">Enter discovery ${icon('arrow')}</a>
            <a class="btn" href="#vault">${icon('bookmark')} Explore vault</a>
          </div>
        </div>
        <span class="art-caption" aria-hidden="true">AE–01 / PORTAL FIELD</span>
      </section>
      <div class="section-head"><div><h2>Explore the universe</h2><p>Choose a module to begin.</p></div><span class="section-index">MODULE DIRECTORY / 03</span></div>
      <section class="access-grid" aria-label="Universe modules">
        ${[
          ['discover','01','Discovery Engine','Explore ideas across space, physics, and nature.','Open discovery','#6deaff'],
          ['vault','02','The Vault','Save discoveries and unlock a hidden protocol.','Open vault','#b29aff'],
          ['command','03','Command Center','Track your exploration and personal progress.','View dashboard','#86aaff']
        ].map(([route,n,title,desc,link,color]) => `<a class="access-card" style="--accent:${color}" href="#${route}"><span class="card-index">MODULE / ${n}</span>${cardArt(route)}<h3>${title}</h3><p>${desc}</p><span class="card-link">${link} ${icon('arrow')}</span></a>`).join('')}
      </section>`;
  }
  function pageHead(kicker, title, desc) {
    return '<div class="page-head"><div class="eyebrow">' + kicker + '</div><h1>' + title + '</h1><p>' + desc + '</p></div>';
  }
  function discoveryCard(d) {
    const saved = state.saved.includes(d.id);
    return `<article class="discovery-card"><span class="tag">${d.category}</span><h3>${d.title}</h3><p>${d.summary}</p>
      <div class="card-actions"><button class="btn" data-action="read" data-id="${d.id}">Read ${icon('arrow')}</button>
      <button class="btn" data-action="save" data-id="${d.id}" aria-pressed="${saved}">${icon('bookmark')} ${saved ? 'Saved' : 'Save'}</button></div></article>`;
  }
  function discover() {
    return context('Discovery Engine') + pageHead('Module 01', 'Discovery Engine', 'Search the collection or let AETHER select a discovery for you.') + `
      <div class="toolbar">
        <label class="search">${icon('search')}<input id="query" type="search" placeholder="Search discoveries" aria-label="Search discoveries"></label>
        <select class="filter" id="category" aria-label="Filter by category"><option value="">All categories</option><option>Cosmos</option><option>Physics</option><option>Nature</option></select>
        <button class="btn primary" data-action="random">Random discovery ${icon('arrow')}</button>
      </div><div id="results" class="discovery-grid"></div>`;
  }
  function updateResults() {
    const results = $('#results');
    if (!results) return;
    const q = ($('#query')?.value || '').trim().toLowerCase();
    const category = $('#category')?.value || '';
    const list = discoveries.filter(d => (!category || d.category === category) && (!q || [d.title,d.summary,d.category,d.body].join(' ').toLowerCase().includes(q)));
    results.innerHTML = list.length ? list.map(discoveryCard).join('') : '<p class="empty">No discoveries match your search.</p>';
  }
  function vault() {
    const saved = discoveries.filter(d => state.saved.includes(d.id));
    return context('The Vault') + pageHead('Module 02', 'The Vault', 'Your saved discoveries and secret access protocol live here.') +
      '<div class="section-head"><h2>Saved discoveries</h2></div>' +
      (saved.length ? '<div class="discovery-grid">' + saved.map(discoveryCard).join('') + '</div>' : '<div class="empty">Your vault is empty. Save a discovery from the <a href="#discover" style="color:var(--cyan)">Discovery Engine</a> to keep it here.</div>') +
      '<div class="section-head"><h2>Secret protocol</h2></div><section class="panel"><span class="tag">Protocol AE–07</span><h2>' +
      (state.unlocked ? 'Access granted' : 'Access locked') + '</h2>' +
      (state.unlocked ? '<p>AETHER’s hidden message has been unlocked. Every discovery is a new point in your personal constellation.</p>' :
        '<p>To unlock the hidden message, name the five-letter path an object follows around another body in space.</p><form id="protocol-form"><input name="code" aria-label="Protocol answer" placeholder="Enter protocol answer" required autocomplete="off"><button class="btn primary" type="submit">Unlock</button></form>') + '</section>';
  }
  function command() {
    const viewed = discoveries.filter(d => state.viewed.includes(d.id));
    return context('Command Center') + pageHead('Module 03', 'Command Center', 'A local overview of your AETHER exploration.') +
      `<div class="stats">
        <div class="panel"><div class="stat">${state.viewed.length}/${discoveries.length}</div><div class="stat-label">Discovered</div></div>
        <div class="panel"><div class="stat">${state.saved.length}</div><div class="stat-label">Saved</div></div>
        <div class="panel"><div class="stat">${state.unlocked ? '1/1' : '0/1'}</div><div class="stat-label">Protocols</div></div>
      </div><div class="section-head"><h2>Exploration log</h2></div>` +
      (viewed.length ? '<div class="discovery-grid">' + viewed.map(discoveryCard).join('') + '</div>' : '<div class="empty">Your log is empty. Read a discovery to start tracking progress.</div>') +
      '<div class="actions"><a class="btn primary" href="#discover">Explore discoveries ' + icon('arrow') + '</a></div>';
  }
  const routes = { gateway, discover, vault, command };
  let current = 'gateway';
  function render() {
    const hash = location.hash.slice(1);
    current = Object.hasOwn(routes, hash) ? hash : 'gateway';
    document.querySelectorAll('[data-route]').forEach(a => {
      if (a.dataset.route === current) a.setAttribute('aria-current','page');
      else a.removeAttribute('aria-current');
    });
    main.innerHTML = routes[current]();
    if (current === 'gateway') drawPortal();
    if (current === 'discover') {
      updateResults();
      $('#query').addEventListener('input', updateResults);
      $('#category').addEventListener('change', updateResults);
    }
    if (current === 'vault' && $('#protocol-form')) {
      $('#protocol-form').addEventListener('submit', e => {
        e.preventDefault();
        if (new FormData(e.currentTarget).get('code').trim().toLowerCase() === 'orbit') {
          state.unlocked = true; persist(); render(); toast('Protocol unlocked'); beep();
        } else { toast('Access denied. Try the space-related clue.'); }
      });
    }
  }
  let toastTimer;
  function toast(message) {
    const el = $('#toast'); el.textContent = message; el.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }
  let soundOn = false, audio;
  function beep() {
    if (!soundOn) return;
    try {
      const Audio = window.AudioContext || window.webkitAudioContext;
      audio = audio || new Audio();
      if (audio.state === 'suspended') audio.resume();
      const osc = audio.createOscillator(), gain = audio.createGain();
      osc.type = 'sine'; osc.frequency.value = 620;
      gain.gain.setValueAtTime(.035, audio.currentTime);
      gain.gain.exponentialRampToValueAtTime(.001, audio.currentTime + .09);
      osc.connect(gain); gain.connect(audio.destination); osc.start(); osc.stop(audio.currentTime + .1);
    } catch (_) { /* Sound is optional. */ }
  }
  $('#sound').addEventListener('click', () => {
    soundOn = !soundOn;
    $('#sound').setAttribute('aria-pressed', String(soundOn));
    $('#sound').setAttribute('aria-label', soundOn ? 'Disable interface sounds' : 'Enable interface sounds');
    $('#sound-label').textContent = soundOn ? 'Sound on' : 'Sound off'; beep();
  });
  function openDetail(id) {
    const d = discoveries.find(item => item.id === id);
    if (!d) return;
    if (!state.viewed.includes(id)) { state.viewed.push(id); persist(); }
    detail.innerHTML = `<span class="tag">${d.category} / Discovery</span><h2>${d.title}</h2><p>${d.body}</p>
      <div class="actions"><button class="btn primary" data-action="save" data-id="${id}">${icon('bookmark')} ${state.saved.includes(id) ? 'Remove from vault' : 'Save to vault'}</button>
      <button class="btn" data-action="close">${icon('close')} Close</button></div>`;
    if (!dialog.open) dialog.showModal();
    beep();
  }
  document.addEventListener('click', e => {
    const el = e.target.closest('[data-action]');
    if (!el) return;
    const action = el.dataset.action, id = el.dataset.id;
    if (action === 'read') openDetail(id);
    if (action === 'random') {
      const unseen = discoveries.filter(d => !state.viewed.includes(d.id));
      const pool = unseen.length ? unseen : discoveries;
      openDetail(pool[Math.floor(Math.random() * pool.length)].id);
    }
    if (action === 'close') dialog.close();
    if (action === 'save' && discoveries.some(d => d.id === id)) {
      const wasSaved = state.saved.includes(id);
      state.saved = wasSaved ? state.saved.filter(x => x !== id) : [...state.saved, id];
      persist(); toast(wasSaved ? 'Removed from vault' : 'Saved to vault'); beep();
      if (dialog.open) el.innerHTML = icon('bookmark') + (wasSaved ? 'Save to vault' : 'Remove from vault');
      else if (current === 'discover') updateResults();
      else render();
    }
  });
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
  window.addEventListener('hashchange', () => { if (dialog.open) dialog.close(); render(); window.scrollTo(0, 0); });

  // Deterministic, locally drawn portal field. No external assets are required.
  function drawPortal() {
    const canvas = $('#portal');
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const w = rect.width, h = rect.height;
    if (!w || !h) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    let seed = 76123;
    const rand = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
    const cx = w * .53, cy = h * .47, scale = Math.min(w / 440, h / 360);
    const glow = (x,y,r,inner,outer) => {
      const g = ctx.createRadialGradient(x,y,0,x,y,r); g.addColorStop(0,inner); g.addColorStop(1,outer);
      ctx.fillStyle = g; ctx.fillRect(x-r,y-r,r*2,r*2);
    };
    glow(cx,cy,Math.min(w,h)*.58,'#644cff45','#22145000');
    for (let i=0;i<160;i++) {
      const x=rand()*w, y=rand()*h, r=rand()>.96?1.5:rand()*.8+.2;
      ctx.fillStyle = 'rgba(173,196,255,' + (rand()*.48+.12) + ')';
      ctx.beginPath(); ctx.arc(x,y,r,0,Math.PI*2); ctx.fill();
    }
    // Perspective lines below the portal.
    ctx.lineWidth = .7; ctx.strokeStyle = '#7464df30';
    const horizon = h*.72;
    for (let i=-8;i<=8;i++) {
      ctx.beginPath(); ctx.moveTo(cx+i*8*scale,horizon); ctx.lineTo(cx+i*43*scale,h); ctx.stroke();
    }
    for (let i=0;i<6;i++) {
      const y=horizon+(h-horizon)*Math.pow(i/5,1.7);
      ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(w,y); ctx.stroke();
    }
    ctx.save(); ctx.translate(cx,cy); ctx.scale(scale,scale);
    // Instrument arcs surrounding the field.
    for (let k=0;k<3;k++) {
      const radius=151+k*9;
      for (let j=0;j<12;j++) {
        const a=j*Math.PI/6+k*.13;
        ctx.strokeStyle = k===1 ? '#8d82f95c' : '#649dff44';
        ctx.lineWidth = k===1 ? 1.1 : .65;
        ctx.beginPath(); ctx.ellipse(0,0,radius,radius*.91,-.19,a,a+.32); ctx.stroke();
      }
    }
    for (let i=0;i<100;i++) {
      const a=i*Math.PI*2/100, r=162;
      ctx.strokeStyle = i%5===0 ? '#a5baff99' : '#8194d34d';
      ctx.beginPath(); ctx.moveTo(Math.cos(a)*r,Math.sin(a)*r*.91);
      ctx.lineTo(Math.cos(a)*(r+(i%5===0?5:2)),Math.sin(a)*(r+(i%5===0?5:2))*.91); ctx.stroke();
    }
    ctx.restore();
    function project(x,y,z) {
      const ay=.34, ax=-.19, az=-.23;
      let X=x*Math.cos(ay)+z*Math.sin(ay), Z=-x*Math.sin(ay)+z*Math.cos(ay);
      let Y=y*Math.cos(ax)-Z*Math.sin(ax); Z=y*Math.sin(ax)+Z*Math.cos(ax);
      const xx=X*Math.cos(az)-Y*Math.sin(az), yy=X*Math.sin(az)+Y*Math.cos(az);
      const p=480/(480+Z);
      return [cx+xx*p*scale,cy+yy*p*scale,Z];
    }
    const point = (u,v) => {
      const R=113, r=24;
      return project((R+r*Math.cos(v))*Math.cos(u),(R+r*Math.cos(v))*Math.sin(u),r*Math.sin(v));
    };
    glow(cx,cy,134*scale,'#5128ff50','#3222ee00');
    // Fine luminous strands trace the torus surface.
    ctx.save(); ctx.globalCompositeOperation='lighter';
    for (let s=0;s<42;s++) {
      const hue=188+s*1.8;
      ctx.strokeStyle='hsla('+hue+',100%,65%,'+(s%4===0?.52:.24)+')';
      ctx.lineWidth=(s%4===0?1.05:.65)*scale;
      ctx.beginPath();
      for (let n=0;n<=480;n++) {
        const u=n/480*Math.PI*2, v=u*7+s*Math.PI*2/42;
        const [x,y]=point(u,v);
        if(n===0) ctx.moveTo(x,y); else ctx.lineTo(x,y);
      }
      ctx.stroke();
    }
    const dots=[];
    for (let i=0;i<10500;i++) {
      const u=rand()*Math.PI*2, v=rand()*Math.PI*2;
      const [x,y,z]=point(u,v);
      dots.push({x,y,z,h:185+rand()*92,r:(rand()**3*1.25+.23)*scale,a:rand()*.64+.18});
    }
    dots.sort((a,b)=>b.z-a.z);
    for (const d of dots) {
      ctx.fillStyle='hsla('+d.h+',100%,72%,'+d.a+')';
      ctx.fillRect(d.x,d.y,d.r,d.r);
    }
    for (const u of [0.25,2.85,4.7]) {
      const [x,y]=point(u,1.1);
      glow(x,y,18*scale,'#a3eaffd0','#6c5aff00');
      ctx.fillStyle='#e2faff'; ctx.fillRect(x-1,y-1,2,2);
    }
    ctx.restore();
  }
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer); resizeTimer = setTimeout(() => { if (current === 'gateway') drawPortal(); }, 120);
  });
  render();
})();
