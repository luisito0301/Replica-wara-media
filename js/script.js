// Navbar cambia al hacer scroll

window.addEventListener("scroll", function() {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 50) {
    navbar.style.background = "rgba(0,0,0,0.9)";
  } else {
    navbar.style.background = "rgba(0,0,0,0.6)";
  }
});

// Hamburger toggle for mobile
document.addEventListener('DOMContentLoaded', function() {
  const hb = document.querySelector('.hamburger');
  const navbar = document.querySelector('.navbar');
  if (hb && navbar) {
    hb.setAttribute('aria-expanded', 'false');

    hb.addEventListener('click', function() {
      const nowOpen = navbar.classList.toggle('open');
      hb.setAttribute('aria-expanded', nowOpen ? 'true' : 'false');
    });

    // Close menu when a nav link is clicked
    document.querySelectorAll('.navbar nav a').forEach(a => {
      a.addEventListener('click', () => {
        navbar.classList.remove('open');
        hb.setAttribute('aria-expanded', 'false');
      });
    });

    // Ensure menu is closed when switching to large/fullscreen viewport
    const mq = window.matchMedia('(min-width: 881px)');
    function handleMqChange(e) {
      if (e.matches) {
        navbar.classList.remove('open');
        hb.setAttribute('aria-expanded', 'false');
      }
    }
    // run once to sync state
    handleMqChange(mq);
    // listen for changes
    if (mq.addEventListener) mq.addEventListener('change', handleMqChange);
    else mq.addListener(handleMqChange);
  }
});
