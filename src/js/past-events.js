// Hides finished events and shows the "this event is finished" banner, based on the visitor's date,
// so pages stay correct between site rebuilds.
(function () {
  var d = new Date();
  var today = d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  var isPast = function (v) { return v && v < today; };

  document.querySelectorAll('.ev-finished[data-last]').forEach(function (el) {
    if (isPast(el.getAttribute('data-last'))) el.hidden = false;
  });

  document.querySelectorAll('[data-until]').forEach(function (el) {
    if (isPast(el.getAttribute('data-until'))) el.remove();
  });

  var removed = 0;
  document.querySelectorAll('[data-end]').forEach(function (el) {
    if (isPast(el.getAttribute('data-end'))) {
      var grid = el.closest('.wo-featured-grid');
      el.remove();
      if (grid) {
        var left = grid.querySelectorAll('.wo-featured').length;
        if (left === 1) grid.classList.add('wo-featured-grid--single');
        if (left === 0) { var sec = grid.closest('section'); if (sec) sec.remove(); }
      }
      removed++;
    }
  });

  var home = document.querySelector('section[data-home-end]');
  if (home && isPast(home.getAttribute('data-home-end'))) {
    var fb = document.querySelector('[data-home-fallback]');
    if (fb) { fb.hidden = false; fb.id = 'whats-on'; }
    home.remove();
  }
})();
