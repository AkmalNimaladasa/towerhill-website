(() => {
  const page = document.body.dataset.page || 'home';
  const nav = [
    ['home','index.html','Home'],['programmes','programmes.html','Programmes'],['about','about.html','About'],['faculty','faculty.html','Faculty'],['life','student-life.html','Student life'],['contact','contact.html','Contact']
  ];
  const logo = `<span class="the-logo" aria-hidden="true"><b>THE</b></span><span class="identity-copy"><strong>Tower Hill</strong><small>Educational Institute</small></span>`;
  const themeIcon = `<svg viewBox="0 0 24 24"><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4"/><circle cx="12" cy="12" r="4"/></svg>`;
  const soundIcon = `<svg viewBox="0 0 24 24"><path d="M5 10v4h3l4 3V7l-4 3H5zM16 9c1.5 1.7 1.5 4.3 0 6M19 6c3.2 3.4 3.2 8.6 0 12"/></svg>`;
  const menuIcon = `<svg class="menu-icon" viewBox="0 0 24 24"><path class="menu-line menu-line-a" d="M4 8h16"/><path class="menu-line menu-line-b" d="M4 16h16"/></svg>`;
  document.querySelector('[data-header]').innerHTML = `
    <div class="topline"><span>Established 2017</span><span>Local · Cambridge · Edexcel · AQA</span><span>Panadura, Sri Lanka</span></div>
    <header class="site-header is-sticky">
      <a class="identity" href="index.html" aria-label="Tower Hill home">${logo}</a>
      <nav class="main-nav" aria-label="Main navigation">${nav.map(([id,url,label])=>`<a class="${page===id?'active':''}" href="${url}">${label}</a>`).join('')}</nav>
      <div class="header-tools">
        <button class="icon-btn" id="themeToggle" aria-label="Toggle dark mode" title="Toggle dark mode">${themeIcon}</button>
        <button class="icon-btn" id="soundToggle" aria-label="Enable interface sounds" aria-pressed="false" title="Sound effects: off">${soundIcon}</button>
        <a class="admissions-btn" href="contact.html#enquire">Find your class <i>↗</i></a>
        <button class="icon-btn mobile-trigger" id="menuToggle" aria-label="Open navigation" aria-expanded="false">${menuIcon}</button>
      </div>
    </header>
    <button class="mobile-backdrop" id="mobileBackdrop" aria-label="Close navigation" tabindex="-1"></button>
    <nav class="mobile-panel" id="mobilePanel" aria-label="Mobile navigation">${nav.map(([id,url,label])=>`<a class="${page===id?'active':''}" href="${url}" ${page===id?'aria-current="page"':''}>${label}</a>`).join('')}<a href="contact.html#enquire">Enquire now</a></nav>`;

  document.querySelector('[data-footer]').innerHTML = `
    <footer class="site-footer"><div class="shell footer-grid">
      <div class="footer-brand"><a class="identity" href="index.html" style="color:white">${logo}</a><p>Modern teaching, clear purpose and a learning experience built around understanding.</p></div>
      <div class="footer-col"><small>Explore</small><a href="programmes.html">Programmes</a><a href="about.html">Our story</a><a href="faculty.html">Faculty</a><a href="student-life.html">Student life</a></div>
      <div class="footer-col"><small>Contact</small><a href="tel:+94769158234">076 915 8234</a><a href="tel:+94719319734">071 931 9734</a><a href="mailto:towerhilledu@gmail.com">towerhilledu@gmail.com</a><a href="https://www.instagram.com/towerhill_edu/" target="_blank" rel="noopener">Instagram ↗</a></div>
      <div class="footer-col"><small>Visit</small><span>19/1, Circular Road</span><span>Sarikkamulla, Keselwatta</span><span>Panadura, Sri Lanka</span><a href="https://www.google.com/maps/search/?api=1&query=19%2F1%20Circular%20Road%20Sarikkamulla%20Keselwatta%20Panadura" target="_blank" rel="noopener">Open directions ↗</a></div>
    </div><div class="shell footer-bottom"><span>© <b data-year></b> Tower Hill Educational Institute</span><span>Seek knowledge from cradle to grave.</span></div></footer>`;

  document.querySelector('[data-year]').textContent = new Date().getFullYear();
  const storedTheme = localStorage.getItem('towerhill-theme');
  if (storedTheme) document.documentElement.dataset.theme = storedTheme;
  document.getElementById('themeToggle').addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    localStorage.setItem('towerhill-theme', next);
    clickTone(440, .035);
  });

  let soundOn = false, audio;
  function clickTone(freq=520, duration=.025){
    if(!soundOn) return;
    audio ||= new (window.AudioContext || window.webkitAudioContext)();
    const osc=audio.createOscillator(), gain=audio.createGain();
    osc.type='sine'; osc.frequency.value=freq; gain.gain.setValueAtTime(.025,audio.currentTime); gain.gain.exponentialRampToValueAtTime(.001,audio.currentTime+duration);
    osc.connect(gain); gain.connect(audio.destination); osc.start(); osc.stop(audio.currentTime+duration);
  }
  const soundToggle=document.getElementById('soundToggle');
  soundToggle.addEventListener('click',()=>{
    soundOn=!soundOn; soundToggle.setAttribute('aria-pressed',String(soundOn)); soundToggle.title=`Sound effects: ${soundOn?'on':'off'}`;
    if(soundOn){audio ||= new (window.AudioContext || window.webkitAudioContext)(); clickTone(660,.06)}
  });
  document.addEventListener('pointerdown',e=>{if(e.target.closest('a,button')) clickTone(500,.02)});

  const menuToggle=document.getElementById('menuToggle'), mobile=document.getElementById('mobilePanel'), backdrop=document.getElementById('mobileBackdrop');
  const setMenu=open=>{mobile.classList.toggle('open',open);backdrop.classList.toggle('open',open);menuToggle.classList.toggle('is-open',open);document.body.classList.toggle('menu-open',open);menuToggle.setAttribute('aria-expanded',open);menuToggle.setAttribute('aria-label',open?'Close navigation':'Open navigation')};
  menuToggle.addEventListener('click',()=>setMenu(!mobile.classList.contains('open')));
  backdrop.addEventListener('click',()=>setMenu(false));
  addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});

  document.querySelectorAll('a[href$=".html"],a[href*=".html#"]').forEach(a=>a.addEventListener('click',e=>{
    if(e.metaKey||e.ctrlKey||e.shiftKey) return; const target=a.getAttribute('href'); if(!target) return;
    e.preventDefault(); document.querySelector('.page-wipe').classList.add('go'); setTimeout(()=>location.href=target,330);
  }));

  if(matchMedia('(pointer:fine)').matches){
    const glow=document.querySelector('.cursor-light');
    addEventListener('pointermove',e=>{if(glow){glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px'}});
    document.querySelectorAll('[data-tilt]').forEach(card=>card.addEventListener('pointermove',e=>{
      const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      card.style.transform=`perspective(900px) rotateX(${-y*5}deg) rotateY(${x*7}deg) translateY(-4px)`;
    }));
    document.querySelectorAll('[data-tilt]').forEach(card=>card.addEventListener('pointerleave',()=>card.style.transform=''));
  }

  const canvas=document.querySelector('.hero-canvas');
  if(canvas && !matchMedia('(prefers-reduced-motion:reduce)').matches){
    const ctx=canvas.getContext('2d'); let w,h,dpr,points=[];
    const resize=()=>{dpr=Math.min(devicePixelRatio,2);w=canvas.clientWidth;h=canvas.clientHeight;canvas.width=w*dpr;canvas.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);points=Array.from({length:80},()=>({x:(Math.random()-.5)*w,y:(Math.random()-.5)*h,z:Math.random()*900+100}))};
    resize(); addEventListener('resize',resize);
    const draw=()=>{ctx.clearRect(0,0,w,h);const dark=document.documentElement.dataset.theme==='dark';points.forEach(p=>{p.z-=1.5;if(p.z<1)p.z=1000;const s=420/p.z,x=w/2+p.x*s,y=h/2+p.y*s,r=Math.max(.4,2.2*s);ctx.beginPath();ctx.fillStyle=dark?'rgba(242,174,60,.55)':'rgba(35,90,134,.35)';ctx.arc(x,y,r,0,7);ctx.fill()});requestAnimationFrame(draw)};draw();
  }

  const switcher=document.querySelector('.syllabus-switch');
  if(switcher) switcher.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;switcher.querySelectorAll('button').forEach(x=>x.classList.remove('active'));b.classList.add('active');const filter=b.dataset.filter;document.querySelectorAll('.course-card').forEach(c=>{c.hidden=filter!=='all'&&!c.dataset.syllabi.includes(filter)})});

  const form=document.querySelector('[data-whatsapp-form]');
  if(form) form.addEventListener('submit',e=>{
    e.preventDefault();const d=new FormData(form);const text=['Hi Tower Hill, I would like help finding the right class.','',`Student: ${d.get('name')}`,`Syllabus: ${d.get('syllabus')}`,`Level: ${d.get('level')}`,`Subject: ${d.get('subject')}`,d.get('message')?`Question: ${d.get('message')}`:'','', 'Please share the suitable class options.'].filter(Boolean).join('\n');
    window.open(`https://wa.me/94769158234?text=${encodeURIComponent(text)}`,'_blank','noopener,noreferrer');
  });
})();
