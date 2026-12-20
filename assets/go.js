// Download buttons pass through /go/... so Web Analytics can count the tap (anonymously),
// then send people straight on. A short pause lets the counter send first.
(function () {
  var a = document.getElementById('go');
  if (a) setTimeout(function () { window.location.replace(a.href); }, 500);
})();
