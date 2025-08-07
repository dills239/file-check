document.addEventListener('DOMContentLoaded', () => {
  // Hero letter-by-letter animation
  const heroHeading = document.querySelector('#home h1');
  if (heroHeading) {
    const text = heroHeading.textContent;
    heroHeading.innerHTML = '';
    text.split('').forEach((char, i) => {
      const span = document.createElement('span');
      span.textContent = char;
      span.style.opacity = '0';
      span.style.display = 'inline-block';
      span.style.transition = `opacity 0.3s ease ${i * 0.1}s`;
      heroHeading.appendChild(span);
    });
    setTimeout(() => {
      heroHeading.querySelectorAll('span').forEach(span => {
        span.style.opacity = '1';
      });
    }, 500);
  }

  // Scroll-fade animations
  const sections = document.querySelectorAll('section');
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });
  sections.forEach(sec => observer.observe(sec));

  // Nav-link highlighting
  const links = document.querySelectorAll('nav .menu a');
  const current = window.location.pathname.split('/').pop() || 'index.html';
  links.forEach(link => {
    if (link.getAttribute('href') === current) {
      link.classList.add('active');
    }
  });
});

// Letter-by-letter animation
function animateLetters(el) {
  if (!el) return;
  const text = el.textContent;
  el.textContent = '';
  const frag = document.createDocumentFragment();
  [...text].forEach((ch, i) => {
    const span = document.createElement('span');
    span.textContent = ch;
    span.style.display = 'inline-block';
    span.style.transform = 'translateY(20px)';
    span.style.opacity = 0;
    span.style.transition = 'transform 500ms ease, opacity 500ms ease';
    span.style.transitionDelay = (i * 35) + 'ms';
    frag.appendChild(span);
  });
  el.appendChild(frag);
  requestAnimationFrame(() => {
    el.querySelectorAll('span').forEach(s => {
      s.style.transform = 'translateY(0)';
      s.style.opacity = 1;
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  // Animate all .title elements
  document.querySelectorAll('.title').forEach(animateLetters);

  // Staggered nav items on load
  const navLinks = document.querySelectorAll('nav .menu a');
  navLinks.forEach((a, i) => {
    a.style.opacity = 0;
    a.style.transform = 'translateY(-10px)';
    a.style.transition = 'transform 400ms ease, opacity 400ms ease';
    a.style.transitionDelay = (i * 80) + 'ms';
  });
  requestAnimationFrame(() => {
    navLinks.forEach(a => {
      a.style.opacity = 1;
      a.style.transform = 'translateY(0)';
    });
  });

  // Scroll reveal
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.reveal, .reveal-up, .card').forEach(el => io.observe(el));
});

// Compatibility: trigger letter animation on possible legacy IDs
document.addEventListener('DOMContentLoaded', () => {
  ['#home h1', '#index h1'].forEach(sel => {
    document.querySelectorAll(sel).forEach(animateLetters);
  });
});


document.addEventListener('DOMContentLoaded', () => {
  const navLinks = document.querySelectorAll('nav .menu a');
  navLinks.forEach((a, i) => {
    a.style.opacity = 0;
    a.style.transform = 'translateY(30px)';
    a.style.transition = 'transform 500ms ease, opacity 500ms ease';
    a.style.transitionDelay = (i * 100) + 'ms';
  });
  requestAnimationFrame(() => {
    navLinks.forEach(a => {
      a.style.opacity = 1;
      a.style.transform = 'translateY(0)';
    });
  });

  // Logo slide in from left (only on initial page load)
  const logo = document.querySelector('nav img, nav .logo');
  if (logo && !sessionStorage.getItem('logoAnimated')) {
    logo.style.opacity = 0;
    logo.style.transform = 'translateX(-40px)';
    logo.style.transition = 'transform 600ms ease, opacity 600ms ease';
    requestAnimationFrame(() => {
      logo.style.opacity = 1;
      logo.style.transform = 'translateX(0)';
    });
    sessionStorage.setItem('logoAnimated', 'true');
  }

  // Card slide in from under header when visible
  const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('slide-in');
        cardObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.card').forEach(card => {
    cardObserver.observe(card);
  });
});


// Nav slide-up animation for menu links
document.addEventListener('DOMContentLoaded', () => {
  const links = document.querySelectorAll('nav .menu a');
  links.forEach((a, i) => {
    a.style.opacity = 0;
    a.style.transform = 'translateY(24px)';
    a.style.transition = 'transform 420ms ease, opacity 420ms ease';
    a.style.transitionDelay = (i * 70) + 'ms';
  });
  requestAnimationFrame(() => {
    links.forEach(a => {
      a.style.opacity = 1;
      a.style.transform = 'translateY(0)';
    });
  });
});



// Logo slide-in from left ONLY on first load this session (animate the anchor itself)
document.addEventListener('DOMContentLoaded', () => {
  const brandEl = document.querySelector('nav .brand');
  if (!brandEl) return;
  const already = sessionStorage.getItem('logoAnimated');
  if (already) return;
  brandEl.style.opacity = 0;
  brandEl.style.transform = 'translateX(-28px)';
  brandEl.style.transition = 'transform 520ms ease, opacity 520ms ease';
  requestAnimationFrame(() => {
    brandEl.style.opacity = 1;
    brandEl.style.transform = 'translateX(0)';
  });
  sessionStorage.setItem('logoAnimated', '1');
});
