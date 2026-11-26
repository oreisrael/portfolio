// Footer year and a subtle scroll reveal. No dependencies.
(function () {
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  if (!('IntersectionObserver' in window)) return;
  var items = document.querySelectorAll('.stats, .row, .list li, .skills, .contact');
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  items.forEach(function (el) {
    el.classList.add('reveal');
    io.observe(el);
  });
})();
