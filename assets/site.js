{
  const btn = document.querySelector('.menu');
  const nav = document.getElementById('nav');
  if (btn && nav) {
    btn.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
    });
  }

  const form = document.getElementById('contact-form');
  if (form) {
    const status = document.getElementById('form-status');
    const send = document.getElementById('form-btn');
    const setStatus = (msg, kind) => { status.textContent = msg; status.className = 'status ' + (kind || ''); };

    // Preselect the path when arriving from a "free findings" or "call" link.
    const want = location.hash.replace('#', '');
    const pre = form.querySelector('input[name="path"][value="' + (want === 'call' ? 'call' : 'findings') + '"]');
    if (pre) pre.checked = true;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      setStatus('');
      if (!form.checkValidity()) { form.reportValidity(); return; }
      if (form.action.includes('YOUR_FORM_ID')) {
        setStatus('This form isn’t connected yet. Email hello@acuitybureau.com and you’ll hear back within one business day.', 'err');
        return;
      }
      const label = send.textContent;
      send.disabled = true; send.textContent = 'Sending…';
      try {
        const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error(String(res.status));
        form.reset();
        send.textContent = 'Sent';
        setStatus('Message sent. You’ll hear back within one business day.', 'ok');
      } catch (err) {
        send.disabled = false; send.textContent = label;
        setStatus('Your message didn’t send. Check your connection and try again, or email hello@acuitybureau.com.', 'err');
      }
    });
  }
}
