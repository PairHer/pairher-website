// Waitlist form: saves the email through the database's join_waitlist function.
(function () {
  var form = document.getElementById('waitlist'), msg = document.getElementById('msg');
  if (!form) return;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var email = form.email.value.trim(), area = form.area.value.trim(), btn = form.querySelector('button');
    msg.className = 'msg'; msg.textContent = '';
    if (form.website.value) { msg.className = 'msg ok'; msg.textContent = "Thanks! You're on the list."; return; } // bots
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { msg.className = 'msg err'; msg.textContent = 'Please enter a valid email address.'; return; }
    var cfg = window.PAIRHER || {};
    if (!cfg.publishableKey || cfg.publishableKey.indexOf('PASTE') === 0) { msg.className = 'msg err'; msg.textContent = 'Sign-ups open very soon. Please email hello@pairher.com for now.'; return; }
    btn.disabled = true; btn.textContent = 'Saving…';
    fetch(cfg.supabaseUrl + '/rest/v1/rpc/join_waitlist', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', apikey: cfg.publishableKey },
      body: JSON.stringify({ p_email: email, p_area: area || null })
    }).then(function (r) {
      if (!r.ok) return r.json().then(function (j) { throw new Error((j && j.message) || 'Something went wrong. Please try again.'); });
      form.reset(); msg.className = 'msg ok'; msg.textContent = "Thanks! You're on the list. We'll be in touch.";
    }).catch(function (err) {
      msg.className = 'msg err'; msg.textContent = err.message || 'Something went wrong. Please try again.';
    }).finally(function () { btn.disabled = false; btn.textContent = 'Notify me'; });
  });
})();

// How it works: tap a step to open its details (one at a time).
(function () {
  var grid = document.getElementById('steps'), panel = document.getElementById('step-panel');
  if (!grid || !panel) return;
  var buttons = grid.querySelectorAll('button.step'), open = null;
  var narrow = function () { return window.matchMedia('(max-width:860px)').matches; };
  function place(btn) { if (narrow()) btn.after(panel); else grid.after(panel); }
  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var n = btn.getAttribute('data-step');
      buttons.forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
      if (open === n) { panel.hidden = true; open = null; return; }
      panel.innerHTML = document.getElementById('detail-' + n).innerHTML;
      place(btn); panel.hidden = false; btn.setAttribute('aria-expanded', 'true'); open = n;
      if (narrow()) panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  });
  window.addEventListener('resize', function () {
    if (open) place(grid.querySelector('[data-step="' + open + '"]'));
  });
})();
