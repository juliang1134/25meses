/* ==================================================
   DONDE FLORECE TU NOMBRE — versión optimizada
   ================================================== */

const App = {
    book: null,
    intro: null,
    particles: null,
    startButton: null,
    nextButton: null,
    typingText: null,

    mouse: { x: 0, y: 0 },
    rotation: { x: 0, y: 0 },

    isOpening: false,
    effectsActive: false,
    animationFrame: null,
    petalTimer: null,
    sparkleTimer: null,
    fireflyTimer: null,
    typingInterval: null,
    typingTimeout: null,
    videoObserver: null,

    isMobile: window.matchMedia('(max-width: 767px)').matches,
    isTouch: window.matchMedia('(hover: none), (pointer: coarse)').matches,
    reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,

    init() {
        this.book = document.querySelector('.book');
        this.intro = document.querySelector('.intro');
        this.particles = document.getElementById('particles');
        this.startButton = document.getElementById('startButton');
        this.nextButton = document.getElementById('nextPage');
        this.typingText = document.getElementById('typingText');

        this.events();
        this.createFog();
        this.setupLazyVideos();
        this.resize();

        // La inclinación del libro solo es necesaria en la portada.
        if (!this.isTouch && !this.reducedMotion) {
            this.animateBook();
        }
    },

    events() {
        if (!this.isTouch && !this.reducedMotion) {
            document.addEventListener('mousemove', (e) => {
                this.mouse.x = e.clientX / window.innerWidth - 0.5;
                this.mouse.y = e.clientY / window.innerHeight - 0.5;
            }, { passive: true });
        }

        window.addEventListener('resize', () => this.resize(), { passive: true });

        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                this.stopEffects();
                document.querySelectorAll('video').forEach(video => video.pause());
            } else if (!this.reducedMotion && !this.isOpening) {
                this.startEffects();
            }
        });

        if (this.startButton) {
            this.startButton.addEventListener('click', () => this.openBook());
        }

        if (this.nextButton) {
            this.nextButton.addEventListener('click', () => {
                if (this.typing) {
                    this.finishTyping();
                    return;
                }
                this.goToChapterOne();
            });
        }

        this.nextChapter = document.getElementById('nextChapter');
        if (this.nextChapter) this.nextChapter.addEventListener('click', () => this.goToChapterTwo());

        this.nextChapterTwo = document.getElementById('nextChapterTwo');
        if (this.nextChapterTwo) this.nextChapterTwo.addEventListener('click', () => this.goToChapterThree());

        this.nextChapterThree = document.getElementById('nextChapterThree');
        if (this.nextChapterThree) this.nextChapterThree.addEventListener('click', () => this.goToChapterFour());

        this.nextChapterFour = document.getElementById('nextChapterFour');
        if (this.nextChapterFour) {
            this.nextChapterFour.addEventListener('click', () => {
                this.nextChapterFour.innerHTML = '♡  Fin';
                this.nextChapterFour.disabled = true;
            });
        }

        // Cursor de brocha solo en dispositivos con mouse.
        const brush = document.getElementById('makeupBrushCursor');
        if (brush && !this.isTouch) {
            document.addEventListener('mousemove', (e) => {
                brush.style.display = 'block';
                brush.style.left = `${e.clientX}px`;
                brush.style.top = `${e.clientY}px`;
            }, { passive: true });
        }
    },

    resize() {
        this.isMobile = window.innerWidth < 768;
        if (this.book) this.book.style.maxWidth = this.isMobile ? '95vw' : '720px';
    },

    animateBook() {
        const tick = () => {
            if (!this.book || this.isOpening || this.intro?.style.display === 'none') {
                this.animationFrame = null;
                return;
            }

            this.rotation.x += ((this.mouse.y * -6) - this.rotation.x) * 0.07;
            this.rotation.y += ((this.mouse.x * 9) - this.rotation.y) * 0.07;

            this.book.style.transform = `perspective(1800px) rotateX(${this.rotation.x}deg) rotateY(${this.rotation.y}deg)`;
            this.animationFrame = requestAnimationFrame(tick);
        };

        if (!this.animationFrame) this.animationFrame = requestAnimationFrame(tick);
    },

    createFog() {
        if (document.querySelector('.fog') || this.reducedMotion) return;
        const fog = document.createElement('div');
        fog.className = 'fog';
        document.body.appendChild(fog);
    },

    startEffects() {
        if (this.effectsActive || this.reducedMotion || document.hidden || !this.particles) return;
        this.effectsActive = true;

        const mobile = this.isMobile;
        const maxPetals = mobile ? 5 : 12;
        const petalEvery = mobile ? 650 : 300;

        this.petalTimer = setInterval(() => {
            if (document.querySelectorAll('.petal').length < maxPetals) this.createPetal();
        }, petalEvery);

        this.fireflyTimer = setInterval(() => this.createSparkle(true), mobile ? 1400 : 800);
        this.sparkleTimer = setInterval(() => this.createSparkle(false), mobile ? 1100 : 700);

        this.updatePetals();
    },

    stopEffects() {
        this.effectsActive = false;
        clearInterval(this.petalTimer);
        clearInterval(this.fireflyTimer);
        clearInterval(this.sparkleTimer);
        this.petalTimer = this.fireflyTimer = this.sparkleTimer = null;

        // Evita que se acumulen cientos de nodos si la pestaña queda abierta mucho tiempo.
        document.querySelectorAll('.petal').forEach(p => p.remove());
        document.querySelectorAll('#particles .sparkle').forEach(p => p.remove());
    },

    createSparkle(firefly) {
        if (!this.particles || document.hidden) return;
        const dot = document.createElement('div');
        dot.className = 'sparkle';
        dot.style.left = `${Math.random() * 100}vw`;
        dot.style.top = firefly
            ? `${60 + Math.random() * 40}vh`
            : `${Math.random() * 100}vh`;
        dot.style.animationDuration = `${2 + Math.random() * 3}s`;
        this.particles.appendChild(dot);
        setTimeout(() => dot.remove(), 4500);
    },

    openBook() {
        if (this.isOpening || !this.book) return;

        this.isOpening = true;
        if (this.startButton) this.startButton.disabled = true;

        const isMobile = window.innerWidth < 768;

        if (this.reducedMotion) {
            this.book.style.transform = 'none';
            this.intro.style.opacity = '0';
            setTimeout(() => {
                this.intro.style.display = 'none';
                this.showPrologue();
            }, 250);
            return;
        }

        this.book.animate([
            { transform: 'perspective(1800px) rotateY(0deg) scale(1)' },
            { transform: `perspective(1800px) rotateY(${isMobile ? -10 : -18}deg) scale(1.025)` },
            { transform: `perspective(1800px) rotateY(${isMobile ? -62 : -75}deg) translateX(${isMobile ? -60 : -120}px) scale(.96)` }
        ], {
            duration: isMobile ? 1500 : 1900,
            easing: 'cubic-bezier(.2,.8,.2,1)',
            fill: 'forwards'
        });

        setTimeout(() => {
            this.intro.style.opacity = '0';
            setTimeout(() => {
                this.intro.style.display = 'none';
                this.startEffects();
                this.showPrologue();
            }, 450);
        }, isMobile ? 1250 : 1550);
    },

    showPrologue() {
        const reader = document.getElementById('reader');
        if (reader) reader.classList.remove('hidden');

        const text = `Tú, hace poco más de dos años, te convertiste en mi persona favorita. Y hoy solo sé que, poco a poco, te convertiste en mi lugar favorito.

Este pequeño libro no puede expresar por completo todo lo que siento por ti. Pero espero que, al terminar de leerlo, sepas cuánto significas para mí.

No sé qué hice para merecerte, pero doy gracias a Dios y a la vida por darme el regalo de conocer a la mujer más increíble y perfecta que existe.

La mujer que siempre soñé y con la que quiero pasar toda mi vida.

Estos 25 meses, aunque hayan tenido sus cosas malas, para mí han sido perfectos, porque en ninguno has dejado de hacerme feliz.

Espero que te guste. Te amo, mami ♡♤`;

        this.prologueText = text;
        this.typing = true;
        this.typeWriter(text, this.typingText);
    },

    typeWriter(text, element) {
        if (!element) return;
        element.innerHTML = '';
        const next = document.getElementById('nextPage');
        const cursor = document.querySelector('.cursor');
        if (next) next.style.display = 'inline-block';

        const paragraphs = text.split(/\n\s*\n/);
        let paragraphIndex = 0;
        let characterIndex = 0;

        const typeParagraph = () => {
            if (!this.typing) return;
            if (paragraphIndex >= paragraphs.length) {
                this.typing = false;
                if (cursor) cursor.style.display = 'none';
                return;
            }

            const paragraph = document.createElement('span');
            paragraph.className = 'prologue-paragraph';
            element.appendChild(paragraph);
            characterIndex = 0;

            this.typingInterval = setInterval(() => {
                if (!this.typing) {
                    clearInterval(this.typingInterval);
                    this.typingInterval = null;
                    return;
                }

                paragraph.textContent += paragraphs[paragraphIndex].charAt(characterIndex++);

                if (characterIndex >= paragraphs[paragraphIndex].length) {
                    clearInterval(this.typingInterval);
                    this.typingInterval = null;
                    paragraphIndex++;
                    this.typingTimeout = setTimeout(typeParagraph, 300);
                }
            }, this.isMobile ? 24 : 30);
        };

        typeParagraph();
    },

    finishTyping() {
        clearInterval(this.typingInterval);
        clearTimeout(this.typingTimeout);
        this.typingInterval = null;
        this.typingTimeout = null;
        this.typing = false;

        const cursor = document.querySelector('.cursor');
        if (cursor) cursor.style.display = 'none';

        if (this.typingText && this.prologueText) {
            this.typingText.innerHTML = this.prologueText
                .split(/\n\s*\n/)
                .map(paragraph => `<span class="prologue-paragraph">${paragraph}</span>`)
                .join('');
        }

        if (this.nextButton) this.nextButton.innerHTML = 'Continuar <span>→</span>';
    },

    goToChapterOne() {
        const prologue = document.getElementById('prologuePage');
        const chapter = document.getElementById('chapterOne');
        if (!prologue || !chapter) return;
        if (this.nextButton) this.nextButton.disabled = true;
        prologue.classList.add('page-leaving');

        setTimeout(() => {
            prologue.style.display = 'none';
            chapter.classList.remove('hidden-page');
            chapter.style.animation = 'none';
            requestAnimationFrame(() => chapter.style.animation = 'chapterAppear 1.2s cubic-bezier(.2,.8,.2,1) both');
        }, 750);
    },

    goToChapterTwo() {
        const chapterOne = document.getElementById('chapterOne');
        const chapterTwo = document.getElementById('chapterTwo');
        if (!chapterOne || !chapterTwo) return;
        if (this.nextChapter) this.nextChapter.disabled = true;
        chapterOne.classList.add('page-leaving');

        setTimeout(() => {
            chapterOne.style.display = 'none';
            chapterTwo.classList.remove('hidden-page');
            chapterTwo.style.animation = 'none';
            requestAnimationFrame(() => chapterTwo.style.animation = 'chapterAppear 1.2s cubic-bezier(.2,.8,.2,1) both');
        }, 750);
    },

    goToChapterThree() {
        const chapterTwo = document.getElementById('chapterTwo');
        const chapterThree = document.getElementById('chapterThree');
        if (!chapterTwo || !chapterThree) return;
        chapterTwo.style.display = 'none';
        chapterThree.classList.remove('hidden-page');
        chapterThree.style.display = 'flex';
        chapterThree.style.opacity = '1';
    },

    goToChapterFour() {
        const chapterThree = document.getElementById('chapterThree');
        const chapterFour = document.getElementById('chapterFour');
        if (!chapterThree || !chapterFour) return;
        chapterThree.style.display = 'none';
        chapterFour.classList.remove('hidden-page');
        chapterFour.style.display = 'flex';
        chapterFour.style.opacity = '1';
    },

    createPetal() {
        if (!this.particles || !this.effectsActive) return;

        const petal = document.createElement('img');
        petal.src = 'img/petal.svg';
        petal.className = 'petal';
        petal.alt = '';

        const startX = Math.random() * window.innerWidth;
        const size = 18 + Math.random() * (this.isMobile ? 14 : 22);

        petal.style.width = `${size}px`;
        petal.style.opacity = `${0.35 + Math.random() * 0.5}`;
        petal.style.transform = `translate3d(${startX}px, -80px, 0) rotate(${Math.random() * 360}deg)`;

        petal._x = startX;
        petal._y = -80;
        petal._angle = Math.random() * 360;
        petal._speed = this.isMobile ? 1.1 + Math.random() * 1.1 : 0.8 + Math.random() * 1.4;
        petal._swing = 25 + Math.random() * 65;

        this.particles.appendChild(petal);
    },

    updatePetals() {
        if (!this.effectsActive || document.hidden) return;

        const petals = this.particles.querySelectorAll('.petal');
        const h = window.innerHeight;

        petals.forEach(petal => {
            petal._y += petal._speed;
            petal._angle += 1.2;
            petal._x += Math.sin(petal._angle / 18) * 0.55;

            const swing = Math.sin(petal._angle / 10) * petal._swing / 12;
            petal.style.transform = `translate3d(${petal._x + swing}px, ${petal._y}px, 0) rotate(${petal._angle}deg)`;

            if (petal._y > h + 120) petal.remove();
        });

        requestAnimationFrame(() => this.updatePetals());
    },

    setupLazyVideos() {
        const videos = document.querySelectorAll('video[data-src]');
        if (!videos.length) return;

        const loadAndPlay = (video) => {
            if (!video.src) {
                video.src = video.dataset.src;
                video.load();
            }
            const promise = video.play();
            if (promise?.catch) promise.catch(() => {});
        };

        if (!('IntersectionObserver' in window)) {
            videos.forEach(loadAndPlay);
            return;
        }

        this.videoObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                const video = entry.target;
                if (entry.isIntersecting) {
                    loadAndPlay(video);
                } else {
                    video.pause();
                }
            });
        }, {
            root: null,
            rootMargin: this.isMobile ? '180px 0px' : '350px 0px',
            threshold: 0.08
        });

        videos.forEach(video => this.videoObserver.observe(video));
    }
};

document.addEventListener('DOMContentLoaded', () => App.init());


/* ===== SMART VIDEO LOADING / PERFORMANCE ===== */
(function () {
  const videos = Array.from(document.querySelectorAll("video"));
  if (!videos.length) return;

  const mobile = matchMedia("(max-width: 768px)").matches;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const rootMargin = mobile ? "120px 0px" : "300px 0px";

  function prepare(video) {
    if (video.dataset.prepared === "1") return;
    // Keep poster/current visual state until the browser needs the media.
    video.preload = "metadata";
    video.dataset.prepared = "1";
    Array.from(video.querySelectorAll("source")).forEach(s => {
      if (s.dataset.src && !s.src) s.src = s.dataset.src;
    });
    if (video.dataset.src && !video.src) video.src = video.dataset.src;
    try { video.load(); } catch (_) {}
  }

  function pauseOthers(active) {
    videos.forEach(v => {
      if (v !== active && !v.paused) {
        try { v.pause(); } catch (_) {}
      }
    });
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      const v = entry.target;
      if (entry.isIntersecting) {
        prepare(v);
        if (!reduced) {
          pauseOthers(v);
          const p = v.play();
          if (p && p.catch) p.catch(() => {});
        }
      } else {
        try { v.pause(); } catch (_) {}
      }
    });
  }, { rootMargin, threshold: 0.15 });

  videos.forEach(v => {
    v.muted = true;
    v.playsInline = true;
    v.loop = v.loop || true;
    v.preload = "none";
    observer.observe(v);
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) videos.forEach(v => { try { v.pause(); } catch (_) {} });
  }, { passive: true });
})();
