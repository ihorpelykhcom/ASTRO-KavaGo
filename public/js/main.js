// Universal vanilla interaction helper for Kava & Go
document.addEventListener('DOMContentLoaded', () => {
  // 1. Reliable autoplay/pause for visible videos
  const videos = document.querySelectorAll('video');
  videos.forEach((v) => {
    v.muted = true;
    v.setAttribute('muted', '');
    v.setAttribute('playsinline', '');
    v.setAttribute('loop', '');
  });

  if ('IntersectionObserver' in window) {
    const videoObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const v = entry.target;
          if (!(v instanceof HTMLVideoElement)) return;
          if (entry.isIntersecting) {
            v.muted = true;
            v.play().catch(() => {});
          } else {
            v.pause();
          }
        });
      },
      { threshold: 0.1 },
    );

    videos.forEach((v) => videoObserver.observe(v));
  }

  // 2. Smooth anchor scrolling + close mobile menu
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-nav-drawer');

  const closeMobileDrawer = () => {
    if (!mobileDrawer || !mobileBtn) return;
    mobileDrawer.classList.add('hidden');
    mobileBtn.setAttribute('aria-expanded', 'false');
  };

  document.querySelectorAll('a[href^="#"], a[href^="/#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const rawHref = anchor.getAttribute('href') || '';
      const hashIndex = rawHref.indexOf('#');
      if (hashIndex === -1) return;
      const slug = rawHref.slice(hashIndex + 1).trim();

      if (window.location.pathname !== '/' && rawHref.startsWith('/#')) {
        return; // Allow normal navigation back to homepage
      }

      if (!slug) {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        closeMobileDrawer();
        return;
      }

      const target = document.getElementById(slug);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
        closeMobileDrawer();
      }
    });
  });

  // 3. Mobile Hamburger Menu Toggle
  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener('click', () => {
      const isHidden = mobileDrawer.classList.toggle('hidden');
      mobileBtn.setAttribute('aria-expanded', String(!isHidden));
    });
  }
});
