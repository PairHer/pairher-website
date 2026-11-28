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

// Sticky header shadow and gentle fade-ins as sections scroll into view.
(function () {
  var bar = document.querySelector('.topbar');
  if (bar) { var f = function () { bar.classList.toggle('scrolled', window.scrollY > 8); }; f(); window.addEventListener('scroll', f, { passive: true }); }
  var items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) { items.forEach(function (el) { el.classList.add('in'); }); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px' });
  items.forEach(function (el) { io.observe(el); });
})();
