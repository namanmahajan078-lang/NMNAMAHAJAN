/* ======================================
   NAMAN MAHAJAN — COMPLETE JAVASCRIPT
   ====================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ========== PRELOADER ==========
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
        setTimeout(() => preloader.classList.add('hidden'), 800);
    });
    // Safety fallback
    setTimeout(() => preloader.classList.add('hidden'), 3000);

    // ========== CUSTOM CURSOR ==========
    const dot = document.getElementById('cursorDot');
    const glow = document.getElementById('cursorGlow');
    let mouseX = 0, mouseY = 0, dotX = 0, dotY = 0, glowX = 0, glowY = 0;

    document.addEventListener('mousemove', e => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animateCursor() {
        dotX += (mouseX - dotX) * 0.15;
        dotY += (mouseY - dotY) * 0.15;
        glowX += (mouseX - glowX) * 0.08;
        glowY += (mouseY - glowY) * 0.08;

        if (dot) {
            dot.style.left = dotX + 'px';
            dot.style.top = dotY + 'px';
        }
        if (glow) {
            glow.style.left = glowX + 'px';
            glow.style.top = glowY + 'px';
        }
        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Cursor hover states
    document.querySelectorAll('a, button, .pricing-card').forEach(el => {
        el.addEventListener('mouseenter', () => dot && dot.classList.add('active'));
        el.addEventListener('mouseleave', () => dot && dot.classList.remove('active'));
    });

    // ========== MAGNETIC BUTTONS ==========
    document.querySelectorAll('.magnetic-btn').forEach(btn => {
        btn.addEventListener('mousemove', e => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        });
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'translate(0, 0)';
            btn.style.transition = 'transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        });
        btn.addEventListener('mouseenter', () => {
            btn.style.transition = 'none';
        });
    });

    // ========== NAVBAR SCROLL ==========
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 80);
    });

    // ========== MOBILE MENU ==========
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    if (hamburger && mobileMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            mobileMenu.classList.toggle('active');
        });
        mobileMenu.querySelectorAll('.mobile-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                mobileMenu.classList.remove('active');
            });
        });
    }

    // ========== PARALLAX (GSAP) ==========
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        // Parallax images
        document.querySelectorAll('.parallax-img').forEach(img => {
            const speed = parseFloat(img.dataset.speed) || 0.1;
            gsap.to(img, {
                y: () => window.innerHeight * speed * 2,
                ease: 'none',
                scrollTrigger: {
                    trigger: img.closest('section') || img.parentElement,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 1,
                }
            });
        });

        // Reveal animations
        document.querySelectorAll('.reveal-up').forEach(el => {
            const delay = parseFloat(el.dataset.delay) || 0;
            ScrollTrigger.create({
                trigger: el,
                start: 'top 85%',
                once: true,
                onEnter: () => {
                    setTimeout(() => el.classList.add('visible'), delay * 1000);
                }
            });
        });

        // Counter animation
        document.querySelectorAll('.stat-num').forEach(num => {
            const target = parseInt(num.dataset.count);
            ScrollTrigger.create({
                trigger: num,
                start: 'top 85%',
                once: true,
                onEnter: () => {
                    gsap.to({ val: 0 }, {
                        val: target, duration: 2, ease: 'power2.out',
                        onUpdate: function () {
                            num.textContent = Math.round(this.targets()[0].val);
                        }
                    });
                }
            });
        });

        // Pricing card 3D tilt
        document.querySelectorAll('.pricing-card').forEach(card => {
            card.addEventListener('mousemove', e => {
                const rect = card.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width - 0.5;
                const y = (e.clientY - rect.top) / rect.height - 0.5;
                card.style.transform = `perspective(800px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-10px) scale(1.02)`;
            });
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(800px) rotateY(0) rotateX(0) translateY(0) scale(1)';
                card.style.transition = 'transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            });
            card.addEventListener('mouseenter', () => {
                card.style.transition = 'none';
            });
        });
    }

    // ========== PAGE TRANSITIONS ==========
    const transitionOverlay = document.getElementById('pageTransition');
    const transPath = document.getElementById('transPath');

    function pageTransitionOut(href) {
        if (!transPath) { window.location.href = href; return; }
        // Animate SVG wave path
        gsap.timeline({
            onComplete: () => { window.location.href = href; }
        })
            .to(transPath, {
                attr: { d: 'M0,0 C30,100 70,100 100,0 L100,100 L0,100 Z' },
                duration: 0.4, ease: 'power2.in'
            })
            .to(transPath, {
                attr: { d: 'M0,0 C50,0 50,0 100,0 L100,100 L0,100 Z' },
                duration: 0.3, ease: 'power2.out'
            });
    }

    // Intercept nav links for transition
    document.querySelectorAll('a[href]').forEach(link => {
        const href = link.getAttribute('href');
        if (href && !href.startsWith('#') && !href.startsWith('http') && !href.startsWith('mailto')) {
            link.addEventListener('click', e => {
                e.preventDefault();
                pageTransitionOut(href);
            });
        }
    });

    // Page entrance animation
    if (transPath) {
        gsap.set(transPath, { attr: { d: 'M0,0 C50,0 50,0 100,0 L100,100 L0,100 Z' } });
        gsap.timeline({ delay: 0.1 })
            .to(transPath, {
                attr: { d: 'M0,100 C30,0 70,0 100,100 L100,100 L0,100 Z' },
                duration: 0.4, ease: 'power2.in'
            })
            .to(transPath, {
                attr: { d: 'M0,100 C50,100 50,100 100,100 L100,100 L0,100 Z' },
                duration: 0.3, ease: 'power2.out'
            });
    }

    // ========== EXPLORE BUTTON (special animation) ==========
    const exploreBtn = document.getElementById('exploreBtn');
    if (exploreBtn) {
        exploreBtn.addEventListener('click', e => {
            e.preventDefault();
            e.stopPropagation();
            pageTransitionOut('workspace.html');
        });
    }

    // ========== MODAL (Water Wave) ==========
    const modal = document.getElementById('modal');
    const modalTitle = document.getElementById('modalTitle');
    const modalPrice = document.getElementById('modalPrice');
    const modalDetails = document.getElementById('modalDetails');
    const modalClose = document.getElementById('modalClose');
    const waveCanvas = document.getElementById('waveCanvas');
    let waveCtx, waveAnimId;

    // Wave canvas animation
    function initWave() {
        if (!waveCanvas) return;
        waveCtx = waveCanvas.getContext('2d');
        waveCanvas.width = window.innerWidth;
        waveCanvas.height = window.innerHeight;
    }

    function drawWave(progress) {
        if (!waveCtx) return;
        const w = waveCanvas.width, h = waveCanvas.height;
        waveCtx.clearRect(0, 0, w, h);
        waveCtx.fillStyle = 'rgba(10, 10, 20, 0.85)';
        waveCtx.beginPath();
        waveCtx.moveTo(0, 0);
        for (let x = 0; x <= w; x++) {
            const wave = Math.sin((x / w) * Math.PI * 3 + progress * 6) * 30 * Math.sin(progress * Math.PI);
            const y = h * (1 - progress) + wave;
            waveCtx.lineTo(x, y);
        }
        waveCtx.lineTo(w, 0);
        waveCtx.closePath();
        waveCtx.fill();
    }

    function animateWaveIn() {
        initWave();
        let progress = 0;
        function step() {
            progress += 0.025;
            if (progress >= 1) { progress = 1; drawWave(progress); return; }
            drawWave(progress);
            waveAnimId = requestAnimationFrame(step);
        }
        step();
    }

    function animateWaveOut(callback) {
        let progress = 1;
        function step() {
            progress -= 0.03;
            if (progress <= 0) {
                progress = 0; drawWave(progress);
                if (callback) callback();
                return;
            }
            drawWave(progress);
            requestAnimationFrame(step);
        }
        step();
    }

    // Open modal
    document.querySelectorAll('.card-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const card = btn.closest('.pricing-card');
            if (!card || !modal) return;
            const plan = card.dataset.plan || '';
            const price = card.dataset.price || '';
            const details = (card.dataset.details || '').split('|');

            if (modalTitle) modalTitle.textContent = plan;
            if (modalPrice) modalPrice.textContent = price;
            if (modalDetails) {
                modalDetails.innerHTML = details.map(d => `<p>${d.trim()}</p>`).join('');
            }

            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
            animateWaveIn();
        });
    });

    // Close modal
    function closeModal() {
        if (!modal) return;
        animateWaveOut(() => {
            modal.classList.remove('active');
            document.body.style.overflow = '';
            cancelAnimationFrame(waveAnimId);
        });
    }
    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (modal) modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

    // ========== HERO PARTICLES ==========
    const particlesContainer = document.getElementById('heroParticles');
    if (particlesContainer) {
        const canvas = document.createElement('canvas');
        canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%';
        particlesContainer.appendChild(canvas);
        const ctx = canvas.getContext('2d');
        let particles = [];

        function resizeParticles() {
            canvas.width = particlesContainer.offsetWidth;
            canvas.height = particlesContainer.offsetHeight;
        }
        resizeParticles();
        window.addEventListener('resize', resizeParticles);

        for (let i = 0; i < 60; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 0.4,
                vy: (Math.random() - 0.5) * 0.4,
                size: Math.random() * 2 + 0.5,
                alpha: Math.random() * 0.4 + 0.1
            });
        }

        function drawParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => {
                p.x += p.vx;
                p.y += p.vy;
                if (p.x < 0) p.x = canvas.width;
                if (p.x > canvas.width) p.x = 0;
                if (p.y < 0) p.y = canvas.height;
                if (p.y > canvas.height) p.y = 0;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(139, 92, 246, ${p.alpha})`;
                ctx.fill();
            });

            // Draw connections
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < 120) {
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.strokeStyle = `rgba(139, 92, 246, ${0.06 * (1 - dist / 120)})`;
                        ctx.lineWidth = 0.5;
                        ctx.stroke();
                    }
                }
            }
            requestAnimationFrame(drawParticles);
        }
        drawParticles();
    }

    // ========== SMOOTH SCROLL for anchors ==========
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', e => {
            e.preventDefault();
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                // Close mobile menu if open
                if (hamburger) hamburger.classList.remove('active');
                if (mobileMenu) mobileMenu.classList.remove('active');
            }
        });
    });

    // ========== WINDOW RESIZE for wave canvas ==========
    window.addEventListener('resize', () => {
        if (waveCanvas) {
            waveCanvas.width = window.innerWidth;
            waveCanvas.height = window.innerHeight;
        }
    });

});