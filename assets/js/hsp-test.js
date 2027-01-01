// HSP-test en emmertest: één stelling tegelijk, uitslag op het eigen apparaat (er wordt niets opgeslagen of verstuurd)
(() => {
  const test = document.querySelector('[data-hsptest]');
  if (!test) return;
  const grens = Number(test.dataset.grens) || 14;
  const middenGrens = Number(test.dataset.midden) || Math.round(grens * 0.55);
  const start = test.querySelector('[data-hsptest-start]');
  const begin = test.querySelector('[data-hsptest-begin]');
  const form = test.querySelector('[data-hsptest-form]');
  const vragen = [...form.querySelectorAll('[data-hsptest-vraag]')];
  const voortgang = test.querySelector('[data-hsptest-progress]');
  const teller = test.querySelector('[data-hsptest-teller]');
  const balk = test.querySelector('[data-hsptest-balk]');
  const balkRol = balk.parentElement;
  const vorige = test.querySelector('[data-hsptest-vorige]');
  const uitslag = test.querySelector('[data-hsptest-uitslag]');
  const totaal = vragen.length;
  let huidig = 0;
  let wachten = null;

  const toon = (i) => {
    huidig = i;
    vragen.forEach((v, n) => { v.hidden = n !== i; });
    teller.textContent = `Stelling ${i + 1} van ${totaal}`;
    const beantwoord = vragen.filter((v) => v.querySelector('input:checked')).length;
    balk.style.width = `${(beantwoord / totaal) * 100}%`;
    balkRol.setAttribute('aria-valuenow', String(beantwoord));
    vorige.hidden = i === 0;
    vragen[i].querySelector('input:checked, input')?.focus({ preventScroll: true });
  };

  const scrollNaar = (el) => {
    const top = el.getBoundingClientRect().top + window.scrollY - 24;
    if (top < window.scrollY || el.getBoundingClientRect().top > window.innerHeight * 0.4) {
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const toonUitslag = () => {
    const ja = vragen.filter((v) => v.querySelector('input:checked')?.value === 'ja');
    const score = ja.length;
    form.hidden = true;
    uitslag.hidden = false;
    uitslag.querySelector('[data-hsptest-score]').textContent = score;
    const stip = uitslag.querySelector('[data-hsptest-dot]');
    if (stip) stip.style.left = `${(score / totaal) * 100}%`;
    uitslag.style.setProperty('--vol', Math.min(1, (score / grens) * 0.85)); // emmer: bij de grens bijna vol
    const band = score >= grens ? 'hoog' : score >= middenGrens ? 'midden' : 'laag';
    uitslag.querySelectorAll('[data-hsptest-band]').forEach((b) => { b.hidden = b.dataset.hsptestBand !== band; });

    // "Wat bij jou opvalt": thema('s) met naar verhouding de meeste keren 'ja'
    const themas = [...uitslag.querySelectorAll('[data-hsptest-thema]')].map((el) => {
      const nummers = el.dataset.hsptestThema.split(',').map(Number);
      return { el, deel: nummers.filter((n) => ja.includes(vragen[n - 1])).length / nummers.length };
    });
    const hoogste = Math.max(0, ...themas.map((t) => t.deel));
    themas.forEach((t) => { t.el.hidden = hoogste < 0.3 || t.deel < hoogste; });
    const themaBlok = uitslag.querySelector('[data-hsptest-themas]');
    if (themaBlok) themaBlok.hidden = hoogste < 0.3;

    const lijst = uitslag.querySelector('[data-hsptest-herkend]');
    lijst.innerHTML = '';
    ja.forEach((v) => {
      const li = document.createElement('li');
      li.textContent = v.querySelector('.hsptest__text').textContent;
      lijst.appendChild(li);
    });
    uitslag.querySelector('[data-hsptest-herkend-aantal]').textContent = score;
    uitslag.querySelector('[data-hsptest-herkend-box]').hidden = score === 0;

    // Nieuwsbriefformulier één keer inladen, pas bij de uitslag
    const mail = uitslag.querySelector('[data-hsptest-mail]');
    const sjabloon = document.querySelector('[data-hsptest-mailsjabloon]');
    if (mail && sjabloon && !mail.hasChildNodes()) mail.appendChild(document.importNode(sjabloon.content, true));

    scrollNaar(uitslag);
    uitslag.focus({ preventScroll: true });
  };

  const opnieuw = () => {
    form.reset();
    uitslag.hidden = true;
    start.hidden = true;
    form.hidden = false;
    toon(0);
    scrollNaar(form);
  };

  // Met JavaScript: eerst alleen het startblok, daarna één stelling tegelijk
  form.hidden = true;
  begin.hidden = false;
  voortgang.hidden = false;
  test.classList.add('hsptest--stappen');

  begin.addEventListener('click', () => {
    start.hidden = true;
    form.hidden = false;
    toon(0);
    scrollNaar(form);
  });

  form.addEventListener('change', (e) => {
    const vraag = e.target.closest('[data-hsptest-vraag]');
    const i = vragen.indexOf(vraag);
    if (i !== huidig) return;
    clearTimeout(wachten);
    toon(i); // voortgangsbalk bijwerken
    wachten = setTimeout(() => {
      const open = vragen.findIndex((v) => !v.querySelector('input:checked'));
      if (open === -1) toonUitslag();
      else toon(i + 1 < totaal && !vragen[i + 1].querySelector('input:checked') ? i + 1 : open);
    }, 350);
  });

  vorige.addEventListener('click', () => {
    clearTimeout(wachten);
    if (huidig > 0) toon(huidig - 1);
  });

  form.addEventListener('submit', (e) => e.preventDefault());
  uitslag.querySelector('[data-hsptest-opnieuw]').addEventListener('click', opnieuw);
})();
