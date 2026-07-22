    // Tooltip Bootstrap
    document.addEventListener('DOMContentLoaded', function () {
      function initTooltips(root) {
        root.querySelectorAll('[data-bs-toggle="tooltip"]').forEach(function(el) {
          if (!bootstrap.Tooltip.getInstance(el)) {
            new bootstrap.Tooltip(el, { trigger: 'hover focus', delay: { show: 120, hide: 80 } });
          }
        });
      }
      initTooltips(document);
      document.querySelectorAll('.modal').forEach(function(modal) {
        modal.addEventListener('shown.bs.modal', function() { initTooltips(modal); });
      });
    });

    // IntersectionObserver per animazioni scroll
    var observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(e) {
        if (e.isIntersecting) e.target.classList.add('visible');
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.Fadeup').forEach(function(el) { observer.observe(el); });