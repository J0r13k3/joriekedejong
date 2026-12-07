// Mobiel menu openen en sluiten
const toggle = document.querySelector('.nav-toggle');
if (toggle) {
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!open));
    document.body.classList.toggle('nav-open', !open);
  });
}

// Blog filteren op zoekwoord, onderwerp en trefwoord (ook via /blog/?zoek=...&onderwerp=...&woord=...)
(() => {
  const blog = document.querySelector('[data-blog]');
  if (!blog) return;
  const kaarten = [...blog.querySelectorAll('.post-grid .post-card')];
  const catKnoppen = [...blog.querySelectorAll('[data-blog-cat]')];
  const woordKnoppen = [...blog.querySelectorAll('[data-blog-woord]')];
  const status = blog.querySelector('[data-blog-status]');
  const leeg = blog.querySelector('[data-blog-leeg]');
  const zoekForm = blog.querySelector('[data-blog-zoek]');
  const zoekVeld = zoekForm?.querySelector('input');
  const params = new URLSearchParams(location.search);
  let cat = params.get('onderwerp') || '';
  let woord = params.get('woord') || '';
  let zoek = (params.get('zoek') || '').trim();
  if (!catKnoppen.some((b) => b.dataset.blogCat === cat)) cat = '';
  if (!woordKnoppen.some((b) => b.dataset.blogWoord === woord)) woord = '';
  const woordBox = blog.querySelector('[data-woorden-box]');
  if (woordBox && woord) woordBox.open = true; // alleen open als er al een woord gekozen is
  if (zoekVeld) zoekVeld.value = zoek;

  // Zonder accenten en hoofdletters vergelijken (één = een, café = cafe)
  const plat = (t) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’‘`]/g, "'");
  kaarten.forEach((k) => { k._zoek = plat(k.dataset.zoek || ''); });

  // De volledige tekst van alle blogs wordt pas geladen als iemand gaat zoeken
  let volledig = null;
  const laadTekst = () => {
    if (volledig) return volledig;
    volledig = fetch(blog.dataset.zoekindex).then((r) => r.json()).then((lijst) => {
      const per = new Map(lijst.map((x) => [x.url, plat(x.tekst)]));
      kaarten.forEach((k) => { k._zoek += ' ' + (per.get(k.dataset.url) || ''); });
    }).catch(() => {});
    return volledig;
  };

  const esc = (t) => t.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const naam = (lijst, attr, waarde) => {
    const b = lijst.find((x) => x.dataset[attr] === waarde);
    return b ? b.firstChild.textContent.trim() : '';
  };

  const toon = () => {
    const termen = plat(zoek).split(/\s+/).filter(Boolean);
    let n = 0;
    kaarten.forEach((k) => {
      const ok = (!cat || k.dataset.categorie === cat)
        && (!woord || k.dataset.woorden.split(' ').includes(woord))
        && termen.every((t) => k._zoek.includes(t));
      k.hidden = !ok;
      if (ok) n++;
    });
    catKnoppen.forEach((b) => b.classList.toggle('is-active', b.dataset.blogCat === cat));
    woordKnoppen.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.blogWoord === woord)));
    leeg.hidden = n > 0;
    if (cat || woord || zoek) {
      const delen = [];
      if (zoek) delen.push(`met <strong>‘${esc(zoek)}’</strong>`);
      if (cat) delen.push(`in <strong>${naam(catKnoppen, 'blogCat', cat)}</strong>`);
      if (woord) delen.push(`over <strong>${naam(woordKnoppen, 'blogWoord', woord)}</strong>`);
      status.innerHTML = `${n} ${n === 1 ? 'blog' : 'blogs'} ${delen.join(' ')} <button type="button" class="blog-status__reset" data-blog-reset>Toon alles &times;</button>`;
      status.hidden = false;
    } else {
      status.hidden = true;
    }
    const q = new URLSearchParams();
    if (zoek) q.set('zoek', zoek);
    if (cat) q.set('onderwerp', cat);
    if (woord) q.set('woord', woord);
    history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q : ''));
  };

  catKnoppen.forEach((b) => b.addEventListener('click', () => { cat = b.dataset.blogCat; toon(); }));
  woordKnoppen.forEach((b) => b.addEventListener('click', () => { woord = woord === b.dataset.blogWoord ? '' : b.dataset.blogWoord; toon(); }));
  blog.addEventListener('click', (e) => {
    if (!e.target.closest('[data-blog-reset]')) return;
    cat = ''; woord = ''; zoek = '';
    if (zoekVeld) zoekVeld.value = '';
    toon();
  });
  if (zoekVeld) {
    let wacht;
    zoekVeld.addEventListener('focus', laadTekst, { once: true });
    zoekVeld.addEventListener('input', () => {
      clearTimeout(wacht);
      if (zoekVeld.value.trim() && woordBox && !woord) woordBox.open = false;
      wacht = setTimeout(() => { zoek = zoekVeld.value.trim(); laadTekst().then(toon); }, 150);
    });
    zoekForm.addEventListener('submit', (e) => {
      e.preventDefault();
      zoek = zoekVeld.value.trim();
      laadTekst().then(() => { toon(); status.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); });
      if (window.matchMedia('(max-width: 600px)').matches) zoekVeld.blur();
    });
  }
  if (zoek) laadTekst().then(toon); else toon();
})();

// Contactformulier: keuze "Wie ben je?", controleren en versturen
(() => {
  const form = document.getElementById('contactformulier');
  if (!form) return;
  const topic = form.querySelector('#cf-topic');
  const msg = form.querySelector('#cf-msg');
  const orgField = form.querySelector('.cf-field--org');
  const error = form.querySelector('.cf-error');
  const submit = form.querySelector('.cf-submit');

  const kiesOnderwerp = (tekst) => {
    const optie = [...topic.options].find((o) => o.value === tekst || o.textContent === tekst);
    if (optie) optie.selected = true;
  };
  const kiesWie = (radio) => {
    kiesOnderwerp(radio.dataset.onderwerp);
    msg.placeholder = radio.dataset.tekst || '';
    orgField.hidden = !('organisatie' in radio.dataset);
  };
  form.querySelectorAll('input[name="wie"]').forEach((r) => r.addEventListener('change', () => kiesWie(r)));
  const gekozen = form.querySelector('input[name="wie"]:checked');
  if (gekozen) kiesWie(gekozen);

  // Onderwerp vooraf kiezen via /contact/?onderwerp=startpakket
  const vooraf = new URLSearchParams(location.search).get('onderwerp');
  if (vooraf) {
    const optie = topic.querySelector(`option[data-onderwerp="${vooraf}"]`);
    if (optie) {
      optie.selected = true;
      const anders = form.querySelector('input[name="wie"][data-id="anders"]');
      if (anders && vooraf === 'startpakket') { anders.checked = true; msg.placeholder = 'Wil je het startpakket ophalen of laten opsturen? Dan hoor je van mij hoe je kunt betalen.'; }
    }
  }

  const toonFout = (tekst, veld) => {
    error.textContent = tekst;
    error.hidden = false;
    if (veld) { veld.setAttribute('aria-invalid', 'true'); veld.focus(); }
  };
  form.addEventListener('input', (e) => { e.target.removeAttribute('aria-invalid'); error.hidden = true; });

  const controleer = () => {
    const naam = form.querySelector('#cf-name');
    const mail = form.querySelector('#cf-email');
    const akkoord = form.querySelector('input[name="toestemming"]');
    if (!naam.value.trim()) return toonFout('Vul je naam in.', naam), false;
    if (!mail.value.trim() || !mail.checkValidity()) return toonFout('Vul een geldig e-mailadres in, zodat ik je kan antwoorden.', mail), false;
    if (!msg.value.trim()) return toonFout('Schrijf een kort bericht. Een paar zinnen is genoeg.', msg), false;
    if (!akkoord.checked) return toonFout('Vink aan dat ik je gegevens mag gebruiken om te reageren.', akkoord), false;
    return true;
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (form.querySelector('.cf-honey').value) { location.href = form.dataset.bedankt; return; }
    if (!controleer()) return;
    const data = new FormData(form);

    if ('mailto' in form.dataset) {
      const regels = [
        `Wie: ${data.get('wie')}`,
        `Naam: ${data.get('naam')}`,
        `E-mail: ${data.get('email')}`,
        data.get('telefoon') ? `Telefoon: ${data.get('telefoon')}` : '',
        data.get('organisatie') && !orgField.hidden ? `Organisatie: ${data.get('organisatie')}` : '',
        `Contact via: ${data.get('voorkeur')}`,
        '',
        data.get('bericht'),
      ].filter((r, i) => r !== '' || i === 6);
      const onderwerp = `${data.get('onderwerp')} - ${data.get('naam')}`;
      location.href = `mailto:${form.dataset.mailto}?subject=${encodeURIComponent(onderwerp)}&body=${encodeURIComponent(regels.join('\n'))}`;
      form.querySelector('.cf-mailnote').hidden = false;
      return;
    }

    submit.disabled = true;
    submit.classList.add('is-busy');
    try {
      if (orgField.hidden) data.delete('organisatie');
      data.set('_subject', `${data.get('onderwerp')} - ${data.get('naam')}`);
      // Antwoordadres instellen, zodat je in je mailprogramma direct op "beantwoorden" kunt drukken
      if ('formsubmit' in form.dataset) data.set('_replyto', data.get('email'));
      const res = await fetch(form.action, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      const antwoord = await res.json().catch(() => ({}));
      if (!res.ok || ('formsubmit' in form.dataset && String(antwoord.success) !== 'true')) {
        const reden = (antwoord.errors && antwoord.errors.map((e) => e.message).join(', ')) || antwoord.error || antwoord.message || `status ${res.status}`;
        throw new Error(reden);
      }
      location.href = form.dataset.bedankt;
    } catch (err) {
      const adres = form.dataset.email;
      error.textContent = 'Het versturen lukte niet. Probeer het nog eens, of mail me direct via ';
      const link = document.createElement('a'); link.href = 'mailto:' + adres; link.textContent = adres;
      error.append(link, '.');
      // Technische reden klein erbij, handig om problemen op te sporen
      const detail = document.createElement('small');
      detail.textContent = ` (${err.message})`;
      error.append(detail);
      console.error('Contactformulier:', err.message);
      error.hidden = false;
      submit.disabled = false;
      submit.classList.remove('is-busy');
    }
  });
})();
