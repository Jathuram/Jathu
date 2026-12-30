/* ==========================================================================
   JATHURAM — FUTURISTIC DARK THEME PORTFOLIO INTERACTIONS
   ========================================================================== */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const CONTACT_EMAIL = 'jathuramuthayakumar@gmail.com';
  const VALID_THEMES = ['cyan', 'magenta', 'matrix', 'crimson'];

  /* ------------------------------------------------------------------------
     1. Mobile Navigation Menu
     ------------------------------------------------------------------------ */
  const menuButton = document.querySelector('.menu-toggle');
  const navLinksContainer = document.querySelector('#nav-links');

  const closeMenu = () => {
    if (!menuButton || !navLinksContainer) return;
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
    navLinksContainer.classList.remove('open');
  };

  if (menuButton && navLinksContainer) {
    menuButton.addEventListener('click', () => {
      const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
      navLinksContainer.classList.toggle('open', !isOpen);
    });

    navLinksContainer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
    });
  }

  /* ------------------------------------------------------------------------
     2. Futuristic Color Theme Switcher
     ------------------------------------------------------------------------ */
  const themeDots = document.querySelectorAll('[data-theme-set]');
  const root = document.documentElement;
  let accentRGB = '94, 231, 245';
  let accent2RGB = '167, 139, 250';

  const syncThemeColors = () => {
    const styles = getComputedStyle(root);
    accentRGB = styles.getPropertyValue('--accent-rgb').trim() || '94, 231, 245';
    accent2RGB = styles.getPropertyValue('--accent-2-rgb').trim() || '167, 139, 250';
  };

  const applyTheme = (themeName, persist = true) => {
    const safeTheme = VALID_THEMES.includes(themeName) ? themeName : 'cyan';
    root.setAttribute('data-theme', safeTheme);

    themeDots.forEach((dot) => {
      const active = dot.getAttribute('data-theme-set') === safeTheme;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-pressed', String(active));
    });

    syncThemeColors();

    if (persist) {
      try {
        localStorage.setItem('jathuram-theme', safeTheme);
      } catch {
        // Ignore storage errors in restricted browsing modes.
      }
    }
  };

  try {
    const savedTheme = localStorage.getItem('jathuram-theme');
    if (savedTheme && VALID_THEMES.includes(savedTheme)) {
      applyTheme(savedTheme, false);
    } else {
      syncThemeColors();
    }
  } catch {
    syncThemeColors();
  }

  themeDots.forEach((dot) => {
    dot.addEventListener('click', () => {
      applyTheme(dot.getAttribute('data-theme-set'));
    });
  });

  /* ------------------------------------------------------------------------
     3. Animated Particle Constellation Canvas
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById('particleCanvas');
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let particles = [];
    const mouse = { x: null, y: null, radius: 140 };

    const resizeCanvas = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      const count = Math.min(72, Math.max(26, Math.floor((width * height) / 22000)));
      particles = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.42,
        size: Math.random() * 1.8 + 0.9,
        alt: i % 3 === 0,
      }));
    };

    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('mousemove', (event) => {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
    }, { passive: true });
    window.addEventListener('mouseout', () => {
      mouse.x = null;
      mouse.y = null;
    });

    const animateParticles = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.alt
          ? `rgba(${accent2RGB}, 0.55)`
          : `rgba(${accentRGB}, 0.65)`;
        ctx.fill();

        // Connect nearby particles
        for (let j = i + 1; j < particles.length; j += 1) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);

          if (dist < 130) {
            const alpha = (1 - dist / 130) * 0.16;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${accentRGB}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        // Subtle mouse link
        if (mouse.x !== null && mouse.y !== null) {
          const mdx = p.x - mouse.x;
          const mdy = p.y - mouse.y;
          const mDist = Math.hypot(mdx, mdy);

          if (mDist < mouse.radius) {
            const alpha = (1 - mDist / mouse.radius) * 0.28;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(${accent2RGB}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }
      }

      window.requestAnimationFrame(animateParticles);
    };

    resizeCanvas();
    animateParticles();
  }

  /* ------------------------------------------------------------------------
     4. Typing Animation in Hero
     ------------------------------------------------------------------------ */
  const typingTarget = document.getElementById('typingText');
  const roles = [
    'Full-Stack Developer in Training',
    'Web Developer',
    'HTML & CSS Builder',
    'Future JavaScript Engineer',
  ];

  if (typingTarget && !prefersReducedMotion) {
    let roleIndex = 0;
    let charIndex = roles[0].length;
    let isDeleting = true;

    const tickTyping = () => {
      const current = roles[roleIndex];
      let delay = isDeleting ? 38 : 72;

      if (isDeleting) {
        charIndex -= 1;
        typingTarget.textContent = current.slice(0, charIndex);
        if (charIndex === 0) {
          isDeleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          delay = 360;
        }
      } else {
        charIndex += 1;
        typingTarget.textContent = current.slice(0, charIndex);
        if (charIndex === current.length) {
          isDeleting = true;
          delay = 1900;
        }
      }

      window.setTimeout(tickTyping, delay);
    };

    window.setTimeout(tickTyping, 1800);
  }

  /* ------------------------------------------------------------------------
     5. Scroll Progress HUD & Active Section Indicator
     ------------------------------------------------------------------------ */
  const scrollBar = document.getElementById('scrollProgress');
  const hudSection = document.getElementById('hudSection');
  const hudPercent = document.getElementById('hudPercent');
  const navLinks = document.querySelectorAll('.nav-link[data-section]');
  const sections = [
    { id: 'home', label: '00 / HOME' },
    { id: 'about', label: '01 / ABOUT' },
    { id: 'skills', label: '02 / SKILLS' },
    { id: 'projects', label: '03 / PROJECTS' },
    { id: 'contact', label: '04 / CONTACT' },
  ];

  const updateScrollHUD = () => {
    const scrollTop = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const percent = Math.min(100, Math.max(0, Math.round((scrollTop / maxScroll) * 100)));

    if (scrollBar) scrollBar.style.width = `${percent}%`;
    if (hudPercent) hudPercent.textContent = `${percent}%`;

    let currentSection = sections[0];
    const probe = scrollTop + window.innerHeight * 0.34;

    for (const section of sections) {
      const el = document.getElementById(section.id);
      if (el && el.offsetTop <= probe) {
        currentSection = section;
      }
    }

    if (hudSection) hudSection.textContent = currentSection.label;

    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('data-section') === currentSection.id);
    });
  };

  window.addEventListener('scroll', updateScrollHUD, { passive: true });
  updateScrollHUD();

  /* ------------------------------------------------------------------------
     6. Scroll Reveal & Skill Progress Bar Animations
     ------------------------------------------------------------------------ */
  const revealItems = document.querySelectorAll('.reveal');
  const skillBars = document.querySelectorAll('.skill-progress-fill[data-progress]');

  const fillSkillBar = (bar) => {
    const value = bar.getAttribute('data-progress') || '0';
    bar.style.width = `${value}%`;
  };

  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          entry.target.querySelectorAll('.skill-progress-fill[data-progress]').forEach(fillSkillBar);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14 });

    revealItems.forEach((item) => {
      if (!item.classList.contains('is-visible')) {
        revealObserver.observe(item);
      }
    });
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
    skillBars.forEach(fillSkillBar);
  }

  /* ------------------------------------------------------------------------
     7. 3D Card Tilt & Spotlight Cursor Glow
     ------------------------------------------------------------------------ */
  const tiltCards = document.querySelectorAll('[data-tilt]');
  const glassCards = document.querySelectorAll('.glass-card');

  const canHoverFine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (canHoverFine) {
    glassCards.forEach((card) => {
      card.addEventListener('mousemove', (event) => {
        const rect = card.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        card.style.setProperty('--spot-x', `${x}px`);
        card.style.setProperty('--spot-y', `${y}px`);
      });
    });

    if (!prefersReducedMotion) {
      tiltCards.forEach((card) => {
        let targetRX = 0;
        let targetRY = 0;
        let targetY = 0;
        let currentRX = 0;
        let currentRY = 0;
        let currentY = 0;
        let rafId = null;

        const animateTilt = () => {
          currentRX += (targetRX - currentRX) * 0.085;
          currentRY += (targetRY - currentRY) * 0.085;
          currentY += (targetY - currentY) * 0.085;

          const settled =
            Math.abs(targetRX - currentRX) < 0.01 &&
            Math.abs(targetRY - currentRY) < 0.01 &&
            Math.abs(targetY - currentY) < 0.01;

          if (settled && targetRX === 0 && targetRY === 0 && targetY === 0) {
            card.style.transform = '';
            rafId = null;
            return;
          }

          card.style.transform = `perspective(1000px) rotateX(${currentRX.toFixed(3)}deg) rotateY(${currentRY.toFixed(3)}deg) translateY(${currentY.toFixed(2)}px)`;
          rafId = window.requestAnimationFrame(animateTilt);
        };

        const startTilt = () => {
          if (rafId === null) {
            rafId = window.requestAnimationFrame(animateTilt);
          }
        };

        card.addEventListener('mousemove', (event) => {
          const rect = card.getBoundingClientRect();
          const px = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
          const py = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
          targetRY = (px - 0.5) * 5;
          targetRX = (0.5 - py) * 5;
          targetY = -3;
          startTilt();
        });

        card.addEventListener('mouseleave', () => {
          targetRX = 0;
          targetRY = 0;
          targetY = 0;
          startTilt();
        });
      });
    }
  }

  /* ------------------------------------------------------------------------
     8. Interactive Developer Terminal Widget
     ------------------------------------------------------------------------ */
  const terminalForm = document.getElementById('terminalForm');
  const terminalInput = document.getElementById('terminalInput');
  const terminalOutput = document.getElementById('terminalOutput');
  const quickCmdButtons = document.querySelectorAll('.terminal-quick-cmds button[data-cmd]');

  const appendLine = (text, className = '') => {
    const p = document.createElement('p');
    p.className = `term-line ${className}`.trim();
    p.textContent = text;
    return p;
  };

  const runTerminalCommand = (rawInput) => {
    if (!terminalOutput) return;
    const cmd = rawInput.trim();
    if (!cmd) return;

    const lower = cmd.toLowerCase();

    if (lower === 'clear') {
      terminalOutput.innerHTML = '';
      terminalOutput.appendChild(appendLine('Terminal cleared. Type "help" for available commands.', 'term-muted'));
      return;
    }

    const block = document.createElement('div');
    block.className = 'term-block';

    const promptLine = document.createElement('p');
    promptLine.className = 'term-line';
    const promptSpan = document.createElement('span');
    promptSpan.className = 'term-prompt';
    promptSpan.textContent = 'jathuram@lk:~$';
    promptLine.appendChild(promptSpan);
    promptLine.appendChild(document.createTextNode(cmd));
    block.appendChild(promptLine);

    if (lower === 'help') {
      block.appendChild(appendLine('Available commands:', 'term-accent'));
      block.appendChild(appendLine('  whoami     -> name & role'));
      block.appendChild(appendLine('  about      -> quick bio summary'));
      block.appendChild(appendLine('  skills     -> current tech stack'));
      block.appendChild(appendLine('  projects   -> projects status'));
      block.appendChild(appendLine('  education  -> education details'));
      block.appendChild(appendLine('  location   -> address & city'));
      block.appendChild(appendLine('  roadmap    -> learning path'));
      block.appendChild(appendLine('  contact    -> email address'));
      block.appendChild(appendLine('  theme <cyan|magenta|matrix|crimson>'));
      block.appendChild(appendLine('  clear      -> clear terminal'));
    } else if (lower === 'whoami') {
      block.appendChild(appendLine('Jathuram Uthayakumar — Full-Stack Developer in Training', 'term-accent'));
    } else if (lower === 'about') {
      block.appendChild(appendLine('Full-Stack Developer in Training based in Batticaloa, Sri Lanka.'));
      block.appendChild(appendLine('Finished G.C.E O/L Examination. Currently growing skills toward full-stack development.', 'term-muted'));
    } else if (lower === 'skills') {
      block.appendChild(appendLine('All 10 roadmap stages completed:', 'term-success'));
      block.appendChild(appendLine('  Frontend : HTML5, CSS3, Responsive Web Design, Flexbox, Grid'));
      block.appendChild(appendLine('  JS       : JavaScript, DOM Manipulation, Events, Functions, Arrays & Objects'));
      block.appendChild(appendLine('  Backend  : PHP, Laravel, MySQL'));
      block.appendChild(appendLine('  Tools    : Git, GitHub'));
    } else if (lower === 'projects') {
      block.appendChild(appendLine('3 projects showcased:', 'term-accent'));
      block.appendChild(appendLine('  1. Car365 – Car Rental Platform (Live)'));
      block.appendChild(appendLine('  2. LEM – Event Management Platform (Live)'));
      block.appendChild(appendLine('  3. Apex Calculator'));
    } else if (lower === 'education') {
      block.appendChild(appendLine('Finished G.C.E O/L Examination', 'term-success'));
    } else if (lower === 'location') {
      block.appendChild(appendLine('73/1, New Boundary Road, Sinna Urani, Batticaloa, Sri Lanka', 'term-accent'));
    } else if (lower === 'roadmap') {
      block.appendChild(appendLine('10/10 stages completed: HTML5 -> CSS3 -> Flexbox & Grid -> JS -> DOM & Events -> Functions/Arrays/Objects -> Git & GitHub -> PHP -> Laravel -> MySQL', 'term-success'));
    } else if (lower === 'contact') {
      block.appendChild(appendLine(`Email: ${CONTACT_EMAIL}`, 'term-success'));
    } else if (lower.startsWith('theme ')) {
      const requested = lower.split(/\s+/)[1];
      if (VALID_THEMES.includes(requested)) {
        applyTheme(requested);
        block.appendChild(appendLine(`Theme switched to "${requested}".`, 'term-success'));
      } else {
        block.appendChild(appendLine(`Unknown theme "${requested}". Try: cyan, magenta, matrix, or crimson.`, 'term-warn'));
      }
    } else {
      block.appendChild(appendLine(`Command not found: "${cmd}". Type "help" to see commands.`, 'term-warn'));
    }

    terminalOutput.appendChild(block);
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
  };

  if (terminalForm && terminalInput) {
    terminalForm.addEventListener('submit', (event) => {
      event.preventDefault();
      runTerminalCommand(terminalInput.value);
      terminalInput.value = '';
    });
  }

  quickCmdButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      runTerminalCommand(btn.getAttribute('data-cmd') || '');
      if (terminalInput) terminalInput.focus();
    });
  });

  /* ------------------------------------------------------------------------
     9. Copy Email Button
     ------------------------------------------------------------------------ */
  const copyBtn = document.getElementById('copyEmailBtn');
  const copyBtnText = document.getElementById('copyEmailText');

  if (copyBtn && copyBtnText) {
    let resetTimer = null;

    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.getAttribute('data-email') || CONTACT_EMAIL;
      let copied = false;

      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(email);
          copied = true;
        } catch {
          copied = false;
        }
      }

      if (!copied) {
        const helper = document.createElement('textarea');
        helper.value = email;
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        try {
          copied = document.execCommand('copy');
        } catch {
          copied = false;
        }
        document.body.removeChild(helper);
      }

      copyBtnText.textContent = copied ? 'Email Copied!' : email;
      if (resetTimer) window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => {
        copyBtnText.textContent = 'Copy Email';
      }, 2200);
    });
  }

  /* ------------------------------------------------------------------------
     10. Contact Form (Validates & Launches Pre-filled Mailto Draft)
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const name = contactForm.name.value.trim();
      const email = contactForm.email.value.trim();
      const subject = contactForm.subject.value.trim();
      const message = contactForm.message.value.trim();

      if (!name || !email || !subject || !message) {
        formStatus.className = 'form-note is-error';
        formStatus.textContent = 'Please fill in all fields before sending.';
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        formStatus.className = 'form-note is-error';
        formStatus.textContent = 'Please enter a valid email address.';
        return;
      }

      const body = `Hi Jathuram,\n\n${message}\n\n---\nFrom: ${name}\nReply to: ${email}`;
      const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      formStatus.className = 'form-note is-success';
      formStatus.textContent = `Opening your email app with a draft to ${CONTACT_EMAIL}...`;
      window.location.href = mailtoUrl;
    });
  }

  /* ------------------------------------------------------------------------
     11. Dynamic Footer Year
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     12. Custom Dot Cursor & Coding Symbols Trail
     ------------------------------------------------------------------------ */
  const cursorDot = document.getElementById('customCursorDot');
  const cursorRing = document.getElementById('customCursorRing');
  const cursorSymbols = document.getElementById('cursorSymbols');

  if (canHoverFine && !prefersReducedMotion && cursorDot && cursorRing && cursorSymbols) {
    document.body.classList.add('has-custom-cursor');

    const symbols = [
      '</>', '{}', '=>', '()', '[]', ';', '&&', '||',
      '//', '!=', '===', '#', '$', '+', '0', '1',
      '<html>', 'CSS', 'JS', 'const', 'let', 'fn()',
    ];

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let ringStretchX = 1;
    let ringStretchY = 1;
    let cursorVisible = false;
    let lastSpawnX = 0;
    let lastSpawnY = 0;
    let lastSpawnTime = 0;
    let lastScrollY = window.scrollY;
    let scrollAccum = 0;
    let scrollStopTimer = null;
    let activeParticles = 0;
    const MAX_PARTICLES = 40;
    const SCROLL_SPAWN_STEP = 22;
    const SPAWN_COOLDOWN = 40;

    const spawnCodeSymbol = (x, y, options = {}) => {
      if (activeParticles >= MAX_PARTICLES) return;

      const burst = Boolean(options.burst);
      const scrollDir = options.scrollDir || 0;
      const velocity = options.velocity || 0;

      const el = document.createElement('span');
      const symbol = symbols[Math.floor(Math.random() * symbols.length)];
      let dx;
      let dy;

      if (scrollDir !== 0) {
        // Stream opposite to scroll direction so a stationary dot animates like moving across the page.
        const dir = scrollDir > 0 ? -1 : 1;
        const speedBoost = Math.min(2.1, 0.9 + Math.abs(velocity) / 36);
        dx = (Math.random() - 0.5) * 58;
        dy = dir * (40 + Math.random() * 52) * speedBoost;
      } else {
        const angle = Math.random() * Math.PI * 2;
        const spread = burst ? 36 + Math.random() * 42 : 18 + Math.random() * 34;
        dx = Math.cos(angle) * spread;
        dy = Math.sin(angle) * spread - (burst ? 14 : 22);
      }

      const rot = (Math.random() - 0.5) * 44;
      const size = burst ? 11 + Math.random() * 5 : (scrollDir !== 0 ? 11 + Math.random() * 4 : 10 + Math.random() * 4);
      const dur = scrollDir !== 0 ? 780 + Math.random() * 320 : 760 + Math.random() * 360;

      el.className = Math.random() > 0.45 ? 'code-symbol-particle' : 'code-symbol-particle is-alt';
      el.textContent = symbol;
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      el.style.setProperty('--dx', `${dx.toFixed(1)}px`);
      el.style.setProperty('--dy', `${dy.toFixed(1)}px`);
      el.style.setProperty('--rot', `${rot.toFixed(1)}deg`);
      el.style.setProperty('--size', `${size.toFixed(1)}px`);
      el.style.setProperty('--dur', `${Math.round(dur)}ms`);

      activeParticles += 1;
      cursorSymbols.appendChild(el);

      el.addEventListener('animationend', () => {
        el.remove();
        activeParticles = Math.max(0, activeParticles - 1);
      }, { once: true });
    };

    const interactiveSelector = 'a, button, label, [role="button"], .theme-dot, .roadmap-step, .project-slot, .skill-card';
    const textSelector = 'input, textarea, [contenteditable="true"]';

    const updateCursorStateForElement = (target) => {
      const el = target instanceof Element ? target : null;
      const isText = Boolean(el && el.closest(textSelector));
      const isInteractive = !isText && Boolean(el && el.closest(interactiveSelector));

      cursorDot.classList.toggle('is-text', isText);
      cursorRing.classList.toggle('is-text', isText);
      cursorDot.classList.toggle('is-hovering', isInteractive);
      cursorRing.classList.toggle('is-hovering', isInteractive);

      return isText;
    };

    const animateCursorRing = () => {
      ringX += (targetX - ringX) * 0.18;
      ringY += (targetY - ringY) * 0.18;
      ringStretchX += (1 - ringStretchX) * 0.14;
      ringStretchY += (1 - ringStretchY) * 0.14;
      cursorRing.style.left = `${ringX.toFixed(1)}px`;
      cursorRing.style.top = `${ringY.toFixed(1)}px`;
      cursorRing.style.transform = `translate(-50%, -50%) scale(${ringStretchX.toFixed(3)}, ${ringStretchY.toFixed(3)})`;
      window.requestAnimationFrame(animateCursorRing);
    };

    animateCursorRing();

    document.addEventListener('mousemove', (event) => {
      targetX = event.clientX;
      targetY = event.clientY;
      cursorVisible = true;

      cursorDot.style.left = `${targetX}px`;
      cursorDot.style.top = `${targetY}px`;
      cursorDot.classList.add('is-visible');
      cursorRing.classList.add('is-visible');

      updateCursorStateForElement(event.target);

      const now = performance.now();
      const moved = Math.hypot(targetX - lastSpawnX, targetY - lastSpawnY);
      if (moved >= 22 && now - lastSpawnTime >= SPAWN_COOLDOWN) {
        spawnCodeSymbol(targetX, targetY);
        lastSpawnX = targetX;
        lastSpawnY = targetY;
        lastSpawnTime = now;
      }
    }, { passive: true });

    window.addEventListener('scroll', () => {
      const currentScrollY = window.scrollY;
      const deltaY = currentScrollY - lastScrollY;
      lastScrollY = currentScrollY;

      if (!cursorVisible || deltaY === 0) return;

      const hoveredEl = document.elementFromPoint(targetX, targetY);
      const isText = updateCursorStateForElement(hoveredEl);
      if (isText) return;

      const stretch = Math.min(0.42, Math.abs(deltaY) * 0.012);
      ringStretchY = 1 + stretch;
      ringStretchX = 1 - stretch * 0.45;
      cursorRing.classList.add('is-scrolling');

      scrollAccum += Math.abs(deltaY);
      const now = performance.now();
      if (scrollAccum >= SCROLL_SPAWN_STEP && now - lastSpawnTime >= SPAWN_COOLDOWN) {
        spawnCodeSymbol(targetX, targetY, { scrollDir: deltaY, velocity: deltaY });
        scrollAccum = 0;
        lastSpawnTime = now;
      }

      if (scrollStopTimer) window.clearTimeout(scrollStopTimer);
      scrollStopTimer = window.setTimeout(() => {
        cursorRing.classList.remove('is-scrolling');
      }, 180);
    }, { passive: true });

    document.addEventListener('mousedown', (event) => {
      cursorDot.classList.add('is-clicking');
      cursorRing.classList.add('is-clicking');

      const target = event.target instanceof Element ? event.target : null;
      if (!target || !target.closest(textSelector)) {
        for (let i = 0; i < 4; i += 1) {
          spawnCodeSymbol(event.clientX, event.clientY, { burst: true });
        }
      }
    });

    document.addEventListener('mouseup', () => {
      cursorDot.classList.remove('is-clicking');
      cursorRing.classList.remove('is-clicking');
    });

    document.addEventListener('mouseleave', () => {
      cursorVisible = false;
      cursorDot.classList.remove('is-visible');
      cursorRing.classList.remove('is-visible');
      cursorRing.classList.remove('is-scrolling');
    });
  }
})();
