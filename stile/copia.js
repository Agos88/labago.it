// Il pulsante «Copia». Senza JavaScript resta nascosto e il testo si seleziona a mano.
(() => {
  const b = document.getElementById('copia'), t = document.getElementById('richiesta'), e = document.getElementById('esito');
  if (!b || !t) return;
  b.hidden = false;
  const seleziona = () => { const r = document.createRange(); r.selectNodeContents(t); const s = getSelection(); s.removeAllRanges(); s.addRange(r); };
  let timer;
  b.addEventListener('click', async () => {
    let ok = false;
    try { await navigator.clipboard.writeText(t.textContent); ok = true; } catch { seleziona(); try { ok = document.execCommand('copy'); } catch { ok = false; } }
    b.textContent = ok ? 'Copiata' : 'Copia';
    e.textContent = ok ? 'Richiesta copiata: adesso incollala nella chat.' : 'Il browser non permette la copia. Il testo è selezionato: copialo a mano.';
    clearTimeout(timer); timer = setTimeout(() => { b.textContent = 'Copia'; e.textContent = ''; }, 6000);
  });
})();
