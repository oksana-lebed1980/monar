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

  // Menu links: close the mobile menu FIRST, then scroll to the block,
  // leaving room for the sticky header. Otherwise the page scrolls while the
  // open menu still makes the header taller; when the menu closes, the content
  // jumps up and the block's heading ends up under the header.
  var menu = document.getElementById('menu');
  var header = document.querySelector('.site-header');

  function scrollToBlock(target, hash) {
    var gap = 12;
    var top = target.getBoundingClientRect().top + window.pageYOffset - header.offsetHeight - gap;
    window.scrollTo({ top: Math.max(top, 0), behavior: 'smooth' });
    if (history.pushState) history.pushState(null, '', hash);
  }

  document.querySelectorAll('#menu a[href^="#"], a.navbar-brand[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var hash = a.getAttribute('href');
      var target = hash.length > 1 ? document.querySelector(hash) : null;
      if (!target) return;
      e.preventDefault();
      if (menu.classList.contains('show') || menu.classList.contains('collapsing')) {
        menu.addEventListener('hidden.bs.collapse', function () { scrollToBlock(target, hash); }, { once: true });
        bootstrap.Collapse.getOrCreateInstance(menu).hide();
      } else {
        scrollToBlock(target, hash);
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
