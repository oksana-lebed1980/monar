(function () {
  'use strict';

  // Scroll progress
  var progress = document.getElementById('progress');
  function onScroll() {
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    progress.style.width = (max ? (100 * h.scrollTop / max) : 0) + '%';
  }
  document.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Reveal on scroll
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      window.revealReady = true;
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
      });
    }, { threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    window.revealReady = true;
    items.forEach(function (el) { el.classList.add('visible'); });
  }

  // Close mobile menu after click on a link
  var menu = document.getElementById('menu');
  document.querySelectorAll('#menu a').forEach(function (a) {
    a.addEventListener('click', function () {
      if (menu.classList.contains('show')) {
        bootstrap.Collapse.getOrCreateInstance(menu).hide();
      }
    });
  });

  // Documents: show the clicked document in the modal
  var docModal = document.getElementById('docModal');
  if (docModal) {
    var docImg = document.getElementById('docModalImg');
    docModal.addEventListener('show.bs.modal', function (e) {
      var btn = e.relatedTarget;
      if (!btn) return;
      docImg.src = btn.getAttribute('data-doc');
      docImg.alt = btn.querySelector('img').alt;
    });
    docModal.addEventListener('hidden.bs.modal', function () { docImg.src = ''; });
  }

  // Hide sticky CTA near contact block
  var cta = document.querySelector('.sticky-cta');
  var contact = document.getElementById('contact');
  if (cta && contact && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (e) {
      cta.classList.toggle('hide', e[0].isIntersecting);
    }, { threshold: 0.2 }).observe(contact);
  }
})();
