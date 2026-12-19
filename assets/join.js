// pairher.com/join: iPhone / Android choice, with the phone you're on chosen for you.
(function () {
  var ua = navigator.userAgent || '';
  var isAndroid = /Android/i.test(ua);
  var sections = document.querySelectorAll('.device');
  var buttons = document.querySelectorAll('[data-pick]');
  function show(which) {
    for (var i = 0; i < sections.length; i++) sections[i].hidden = sections[i].getAttribute('data-device') !== which;
    for (var j = 0; j < buttons.length; j++) {
      var on = buttons[j].getAttribute('data-pick') === which;
      buttons[j].setAttribute('aria-selected', on ? 'true' : 'false');
      buttons[j].className = on ? 'on' : '';
    }
  }
  for (var k = 0; k < buttons.length; k++) buttons[k].addEventListener('click', function (e) { show(e.currentTarget.getAttribute('data-pick')); });
  show(isAndroid ? 'android' : 'ios');
})();
