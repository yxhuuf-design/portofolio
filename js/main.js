document.addEventListener('DOMContentLoaded',()=>{
  const projects = [
    {title:'Portfolio Site',desc:'A modern portfolio built with HTML/CSS/JS, responsive layout and accessible components.',tags:['HTML','CSS','JS'],link:'#'},
    {title:'Todo App',desc:'Small todo application demonstrating DOM manipulation and localStorage.',tags:['JavaScript','localStorage'],link:'#'},
    {title:'Design Prototype',desc:'Prototype focusing on interaction and user flows with component-driven styles.',tags:['UX','Figma'],link:'#'}
  ];

  const grid = document.getElementById('projectsGrid');
  if(grid){
    projects.forEach(p=>{
      const card = document.createElement('article');
      card.className = 'card';
      const h3 = document.createElement('h3'); h3.textContent = p.title;
      const pEl = document.createElement('p'); pEl.textContent = p.desc;
      const tags = document.createElement('div'); tags.className='tags';
      p.tags.forEach(t=>{const span=document.createElement('span');span.className='tag';span.textContent=t;tags.appendChild(span)});
      const a = document.createElement('a'); a.className='btn'; a.href=p.link; a.textContent='View'; a.style.marginTop='10px';
      card.appendChild(h3); card.appendChild(pEl); card.appendChild(tags); card.appendChild(a);
      grid.appendChild(card);
    })
  }

  // set year
  const year = document.getElementById('year'); if(year) year.textContent = new Date().getFullYear();

  // theme handling
  const themeToggle = document.getElementById('themeToggle');
  const root = document.documentElement;
  function applyTheme(theme){
    if(theme === 'light'){
      root.setAttribute('data-theme','light');
      if(themeToggle) themeToggle.textContent = '☾';
      if(themeToggle) themeToggle.setAttribute('aria-label','Switch to dark theme');
    } else {
      root.removeAttribute('data-theme');
      if(themeToggle) themeToggle.textContent = '☀︎';
      if(themeToggle) themeToggle.setAttribute('aria-label','Switch to light theme');
    }
  }

  // determine initial theme: saved -> system -> dark
  const saved = localStorage.getItem('theme');
  if(saved){
    applyTheme(saved);
  } else if(window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches){
    applyTheme('light');
  } else {
    applyTheme('dark');
  }

  if(themeToggle){
    themeToggle.addEventListener('click',()=>{
      const isLight = root.getAttribute('data-theme') === 'light';
      const next = isLight ? 'dark' : 'light';
      applyTheme(next);
      localStorage.setItem('theme', next);
    })
  }

  // nav toggle for small screens
  const navToggle = document.getElementById('navToggle'); const nav = document.getElementById('nav');
  if(navToggle && nav){
    navToggle.addEventListener('click',()=>{
      const shown = nav.style.display === 'flex';
      nav.style.display = shown ? 'none' : 'flex';
    })
  }

  // simple contact handler
  const form = document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit',e=>{
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();
      if(!name||!email||!message){
        alert('Please fill all fields.');
        return;
      }
      // For a real site, send data to server here. We'll just simulate success.
      alert('Thanks, ' + name + "! Your message has been sent.");
      form.reset();
    })
  }
})
