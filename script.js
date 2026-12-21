(() => {
  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#navigation');
  const setMenu = (open) => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', String(open)); menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation'); };
  menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); } });
  document.addEventListener('click', e => { if (!nav.contains(e.target) && !menu.contains(e.target)) setMenu(false); });
  const sections = [...nav.querySelectorAll('a')].map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  const links = [...nav.querySelectorAll('a')];
  const updateActive = () => {
    let current = null;
    for (const section of sections) if (section.getBoundingClientRect().top <= 150 && section.getBoundingClientRect().bottom > 150) current = section.id;
    links.forEach(a => { const active = a.getAttribute('href') === '#' + current; a.classList.toggle('current', active); if (active) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current'); });
  };
  window.addEventListener('scroll', updateActive, {passive:true}); updateActive();
  const toggle = document.querySelector('.project-toggle');
  const details = document.querySelector('#project-details');
  toggle.addEventListener('click', () => {
    const open = details.hidden;
    details.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Hide architecture' : 'View architecture';
  });
  const stages = {
    ingest: ['Document ingestion', 'Load PDF, DOCX or TXT files, extract their text and split it into manageable chunks for indexing.'],
    embed: ['Create vector embeddings', 'Convert each text chunk into a numerical embedding, then store these vectors in a FAISS index for efficient semantic search.'],
    retrieve: ['Retrieve relevant context', 'Embed the user’s question and search the FAISS index to retrieve related document passages. Provide the selected text as context to the model.'],
    generate: ['Generate a grounded answer', 'Use a Groq-hosted language model to generate a response informed by the retrieved passages, with source references displayed in the Streamlit interface.']
  };
  document.querySelectorAll('.stage').forEach(btn => btn.addEventListener('click', () => {
    document.querySelectorAll('.stage').forEach(stage => { const active = stage === btn; stage.classList.toggle('active', active); stage.setAttribute('aria-pressed', String(active)); });
    const [title, copy] = stages[btn.dataset.stage];
    document.querySelector('#stage-title').textContent = title;
    document.querySelector('#stage-copy').textContent = copy;
  }));
  // Switch between the supplied storefront screenshots rather than simulating the shop.
  const vibeButtons = [...document.querySelectorAll('.vibecart-theme')];
  const vibeScreenshot = document.querySelector('#vibecart-screenshot');
  const vibePreview = document.querySelector('#vibecart-preview-link');
  const vibeFull = document.querySelector('#vibecart-full-link');
  const vibeCaption = document.querySelector('#vibecart-preview-caption');
  const vibeThemes = {
    light: { src: 'assets/vibecart-light.png', name: 'Light' },
    dark: { src: 'assets/vibecart-dark.png', name: 'Dark' }
  };
  vibeButtons.forEach(button => button.addEventListener('click', () => {
    const theme = vibeThemes[button.dataset.theme];
    if (!theme) return;
    vibeButtons.forEach(item => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    vibeScreenshot.src = theme.src;
    vibeScreenshot.alt = 'VibeCart storefront in ' + theme.name.toLowerCase() + ' mode, with product search, categories, account, wishlist and shopping cart navigation';
    vibePreview.href = vibeFull.href = theme.src;
    vibePreview.setAttribute('aria-label', 'Open full-size ' + theme.name.toLowerCase() + ' mode screenshot');
    vibeCaption.textContent = theme.name + ' mode · Project screenshot';
  }));
  const email = 'devansh.sinha1730@gmail.com';
  const copy = document.querySelector('#copy-email');
  const status = document.querySelector('#copy-status');
  copy.addEventListener('click', async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(email);
      else {
        const field = document.createElement('textarea');
        field.value = email; field.style.position = 'fixed'; field.style.opacity = '0';
        document.body.appendChild(field); field.select();
        const success = document.execCommand('copy'); field.remove();
        if (!success) throw new Error('Copy unsupported');
      }
      status.textContent = 'Email copied!';
    } catch { status.textContent = 'Copy manually from the address below.'; }
  });
})();
