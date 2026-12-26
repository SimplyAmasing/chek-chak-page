/* Language: ?lang= wins, then the last choice, then the browser, then Hebrew. */
(function () {
  var langs = ['he', 'ar', 'en'];
  function pick(value) {
    var code = String(value || '').slice(0, 2).toLowerCase();
    if (code === 'iw') code = 'he';
    return langs.indexOf(code) < 0 ? null : code;
  }
  function saved() { try { return localStorage.getItem('chekchak-lang'); } catch (e) { return null; } }
  function initial() {
    var found = pick(new URLSearchParams(location.search).get('lang')) || pick(saved());
    var list = navigator.languages || [navigator.language];
    for (var i = 0; !found && i < list.length; i++) found = pick(list[i]);
    return found || 'he';
  }
  function apply(lang) {
    var root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'en' ? 'ltr' : 'rtl';
    document.title = document.querySelector('article[lang="' + lang + '"]').dataset.title;
    document.querySelectorAll('[data-set]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.set === lang));
    });
    document.querySelectorAll('a[data-page], a[data-home]').forEach(function (a) {
      a.setAttribute('href', a.getAttribute('href').split('?')[0] + '?lang=' + lang);
    });
  }
  document.querySelectorAll('[data-set]').forEach(function (b) {
    b.addEventListener('click', function () {
      try { localStorage.setItem('chekchak-lang', b.dataset.set); } catch (e) {}
      history.replaceState(null, '', '?lang=' + b.dataset.set);
      apply(b.dataset.set);
    });
  });
  apply(initial());
})();
