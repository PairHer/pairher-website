// pairher.com/join: show only the steps for this phone.
// When Google approves the Android closed test, paste its "Join on the web" link here.
var ANDROID_JOIN_URL = 'https://play.google.com/apps/testing/com.pairher.app';
(function () {
  var ua = navigator.userAgent || '';
  var isAndroid = /Android/i.test(ua);
  var isIOS = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var sections = document.querySelectorAll('.device');
  function show(which) {
    for (var i = 0; i < sections.length; i++) sections[i].hidden = which && sections[i].getAttribute('data-device') !== which;
  }
  if (ANDROID_JOIN_URL) {
    var j = document.getElementById('android-join'); j.href = ANDROID_JOIN_URL; j.hidden = false;
    document.getElementById('android-get').hidden = false;
    document.getElementById('android-hint').hidden = false;
    document.getElementById('android-ask').hidden = true;
  }
  var other = document.getElementById('show-other');
  if (isAndroid || isIOS) { show(isAndroid ? 'android' : 'ios'); }
  else { other.parentNode.hidden = true; }
  other.addEventListener('click', function (e) { e.preventDefault(); show(null); other.parentNode.hidden = true; });
})();
