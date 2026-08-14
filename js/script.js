/* ==================================================
   DONDE FLORECE TU NOMBRE
   Script principal
   ================================================== */

const App = {

    book: null,
    intro: null,
    particles: null,
    startButton: null,
    nextButton: null,

    mouse: {
        x: 0,
        y: 0
    },

    rotation: {
        x: 0,
        y: 0
    },

    isOpening: false,

    init() {
        this.book = document.querySelector(".book");
        this.intro = document.querySelector(".intro");
        this.particles = document.getElementById("particles");
        this.startButton = document.getElementById("startButton");
        this.nextButton = document.getElementById("nextPage");
        this.typingText = document.getElementById("typingText");

        this.events();
        this.createFog();
        this.spawnFireflies();
        this.spawnSparkles();
        this.petalsLoop();
        this.updatePetals();
        this.animate();
        this.resize();
    },

   events() {

    document.addEventListener("mousemove", (e) => {

        this.mouse.x =
            e.clientX / window.innerWidth - .5;

        this.mouse.y =
            e.clientY / window.innerHeight - .5;

    });


    window.addEventListener("resize", () => {
        this.resize();
    });


    /* =========================
       PORTADA
       ========================= */

    this.startButton.addEventListener("click", () => {

        this.openBook();

    });


    /* =========================
       PRÓLOGO
       ========================= */

    this.nextButton.addEventListener("click", () => {

        /*
         * Si todavía está escribiendo,
         * muestra todo inmediatamente.
         */

        if (this.typing) {

            this.typing = false;

            const text = `Tú, hace poco más de dos años, te convertiste en mi persona favorita. Y hoy solo sé que, poco a poco, te convertiste en mi lugar favorito.

Este pequeño libro no puede expresar por completo todo lo que siento por ti. Pero espero que, al terminar de leerlo, sepas cuánto significas para mí.

No sé qué hice para merecerte, pero doy gracias a Dios y a la vida por darme el regalo de conocer a la mujer más increíble y perfecta que existe.

La mujer que siempre soñé y con la que quiero pasar toda mi vida.

Estos 25 meses, aunque hayan tenido sus cosas malas, para mí han sido perfectos, porque en ninguno has dejado de hacerme feliz.

Espero que te guste. Te amo, mami ♡♤`;

            this.typingText.innerHTML =
                text
                    .split(/\n\s*\n/)
                    .map(paragraph => `
                        <span class="prologue-paragraph">
                            ${paragraph}
                        </span>
                    `)
                    .join("");

            const cursor =
                document.querySelector(".cursor");

            if (cursor) {
                cursor.style.display = "none";
            }

            this.nextButton.innerHTML =
                `Continuar <span>→</span>`;

            return;
        }


        /*
         * Si ya terminó el prólogo,
         * pasamos al Capítulo I.
         */

        this.goToChapterOne();

    });


    /* =========================
       CAPÍTULO I
       ========================= */

    this.nextChapter =
        document.getElementById("nextChapter");

    if (this.nextChapter) {

        this.nextChapter.addEventListener("click", () => {

            this.goToChapterTwo();

        });

    }


    /* =========================
       CAPÍTULO II
       ========================= */

    this.nextChapterTwo =
        document.getElementById("nextChapterTwo");

    if (this.nextChapterTwo) {

        this.nextChapterTwo.addEventListener("click", () => {

            this.goToChapterThree();

        });

    }


    /* =========================
       CAPÍTULO III
       ========================= */

    this.nextChapterThree =
        document.getElementById("nextChapterThree");

    if (this.nextChapterThree) {

        this.nextChapterThree.addEventListener("click", () => {

            this.goToChapterFour();

        });

    }


    /* =========================
       CAPÍTULO IV
       ========================= */

    this.nextChapterFour =
        document.getElementById("nextChapterFour");

    if (this.nextChapterFour) {

        this.nextChapterFour.addEventListener("click", () => {

            this.nextChapterFour.innerHTML =
                `♡  Fin`;

            this.nextChapterFour.disabled = true;

        });

    }

    const makeupBrushCursor =
    document.getElementById("makeupBrushCursor");

if (makeupBrushCursor) {

    document.addEventListener("mousemove", (e) => {

        makeupBrushCursor.style.display = "block";

        makeupBrushCursor.style.left =
            `${e.clientX}px`;

        makeupBrushCursor.style.top =
            `${e.clientY}px`;

    });

}

},

    resize() {
        if (window.innerWidth < 768) {
            this.book.style.maxWidth = "95vw";
        } else {
            this.book.style.maxWidth = "720px";
        }
    },

    animate() {

        this.rotation.x +=
            ((this.mouse.y * -6) - this.rotation.x) * .07;

        this.rotation.y +=
            ((this.mouse.x * 9) - this.rotation.y) * .07;

        if (!this.isOpening && this.book) {

            this.book.style.transform = `
                perspective(1800px)
                rotateX(${this.rotation.x}deg)
                rotateY(${this.rotation.y}deg)
            `;
        }

        requestAnimationFrame(() => this.animate());
    },

    createFog() {
        const fog = document.createElement("div");
        fog.className = "fog";
        document.body.appendChild(fog);
    },

    spawnFireflies() {

        setInterval(() => {

            const light = document.createElement("div");
            light.className = "sparkle";

            light.style.left = Math.random() * 100 + "vw";
            light.style.top =
                60 + Math.random() * 40 + "vh";

            this.particles.appendChild(light);

            setTimeout(() => light.remove(), 4000);

        }, 420);
    },

    spawnSparkles() {

        setInterval(() => {

            const dot = document.createElement("div");
            dot.className = "sparkle";

            dot.style.left = Math.random() * 100 + "vw";
            dot.style.top = Math.random() * 100 + "vh";
            dot.style.animationDuration =
                2 + Math.random() * 4 + "s";

            this.particles.appendChild(dot);

            setTimeout(() => dot.remove(), 5000);

        }, 320);
    },

    openBook() {

        if (this.isOpening) return;

        this.isOpening = true;
        this.startButton.disabled = true;

        const isMobile = window.innerWidth < 768;

        this.book.animate([
            {
                transform: `
                    perspective(1800px)
                    rotateY(0deg)
                    scale(1)
                `
            },
            {
                transform: `
                    perspective(1800px)
                    rotateY(${isMobile ? -10 : -18}deg)
                    scale(1.025)
                `
            },
            {
                transform: `
                    perspective(1800px)
                    rotateY(${isMobile ? -62 : -75}deg)
                    translateX(${isMobile ? -60 : -120}px)
                    scale(.96)
                `
            }
        ], {
            duration: 2100,
            easing: "cubic-bezier(.2,.8,.2,1)",
            fill: "forwards"
        });

        setTimeout(() => {

            this.intro.style.opacity = "0";

            setTimeout(() => {
                this.intro.style.display = "none";
                this.showPrologue();
            }, 550);

        }, 1750);
    },

   showPrologue() {

    const reader =
        document.getElementById("reader");

    reader.classList.remove("hidden");


    const text = `Tú, hace poco más de dos años, te convertiste en mi persona favorita. Y hoy solo sé que, poco a poco, te convertiste en mi lugar favorito.

Este pequeño libro no puede expresar por completo todo lo que siento por ti. Pero espero que, al terminar de leerlo, sepas cuánto significas para mí.

No sé qué hice para merecerte, pero doy gracias a Dios y a la vida por darme el regalo de conocer a la mujer más increíble y perfecta que existe.

La mujer que siempre soñé y con la que quiero pasar toda mi vida.

Estos 25 meses, aunque hayan tenido sus cosas malas, para mí han sido perfectos, porque en ninguno has dejado de hacerme feliz.

Espero que te guste. Te amo, mami ♡♤`;


    // Guardamos el texto completo
    // para poder mostrarlo al hacer clic.

    this.prologueText = text;


    // El typewriter está activo.

    this.typing = true;


    this.typeWriter(
        text,
        this.typingText
    );

},

typeWriter(text, element) {

    element.innerHTML = "";


    const next =
        document.getElementById("nextPage");


    const cursor =
        document.querySelector(".cursor");


    // ==========================================
    // MOSTRAMOS EL BOTÓN DESDE EL PRINCIPIO
    // ==========================================

    next.style.display = "inline-block";


    const paragraphs =
        text.split(/\n\s*\n/);


    let paragraphIndex = 0;
    let characterIndex = 0;


    const typeParagraph = () => {

        // Si el usuario pulsó el botón,
        // detenemos el typewriter.

        if (!this.typing) {
            return;
        }


        // Terminó todo el texto

        if (paragraphIndex >= paragraphs.length) {

            this.typing = false;


            if (cursor) {
                cursor.style.display = "none";
            }


            return;
        }


        const paragraph =
            document.createElement("span");


        paragraph.className =
            "prologue-paragraph";


        element.appendChild(paragraph);


        characterIndex = 0;


        this.typingInterval =
            setInterval(() => {


                // Si el usuario pulsó Continuar

                if (!this.typing) {

                    clearInterval(
                        this.typingInterval
                    );

                    this.typingInterval = null;

                    return;
                }


                paragraph.textContent +=
                    paragraphs[paragraphIndex]
                        .charAt(characterIndex);


                characterIndex++;


                // Terminó este párrafo

                if (
                    characterIndex >=
                    paragraphs[paragraphIndex].length
                ) {

                    clearInterval(
                        this.typingInterval
                    );

                    this.typingInterval = null;


                    paragraphIndex++;


                    this.typingTimeout =
                        setTimeout(() => {

                            this.typingTimeout = null;

                            typeParagraph();

                        }, 350);

                }

            }, 30);

    };


    typeParagraph();

},


goToChapterOne() {

    const prologue = document.getElementById("prologuePage");
    const chapter = document.getElementById("chapterOne");

    this.nextButton.disabled = true;

    prologue.classList.add("page-leaving");

    setTimeout(() => {

        prologue.style.display = "none";

        chapter.classList.remove("hidden-page");

        chapter.style.animation = "none";

        requestAnimationFrame(() => {

            chapter.style.animation =
                "chapterAppear 1.2s cubic-bezier(.2,.8,.2,1) both";

        });

    }, 850);
},

goToChapterTwo() {

    const chapterOne = document.getElementById("chapterOne");
    const chapterTwo = document.getElementById("chapterTwo");

    if (!chapterOne || !chapterTwo) return;

    this.nextChapter.disabled = true;

    chapterOne.classList.add("page-leaving");

    setTimeout(() => {

        chapterOne.style.display = "none";

        chapterTwo.classList.remove("hidden-page");

        chapterTwo.style.animation = "none";

        requestAnimationFrame(() => {

            chapterTwo.style.animation =
                "chapterAppear 1.2s cubic-bezier(.2,.8,.2,1) both";

        });

    }, 850);
},

goToChapterThree() {

    const chapterTwo = document.getElementById("chapterTwo");
    const chapterThree = document.getElementById("chapterThree");

    if (!chapterTwo || !chapterThree) {
        console.log("No se encontró Chapter II o Chapter III");
        return;
    }

    chapterTwo.style.display = "none";

    chapterThree.classList.remove("hidden-page");

    chapterThree.style.display = "flex";

    chapterThree.style.opacity = "1";

},


goToChapterFour() {

    const chapterThree = document.getElementById("chapterThree");
    const chapterFour = document.getElementById("chapterFour");

    if (!chapterThree || !chapterFour) {
        console.log("No se encontró Chapter III o Chapter IV");
        return;
    }

    chapterThree.style.display = "none";

    chapterFour.classList.remove("hidden-page");

    chapterFour.style.display = "flex";

    chapterFour.style.opacity = "1";

},

    /* =========================
       PÉTALOS
       ========================= */

    createPetal() {

        const petal = document.createElement("img");

        petal.src = "img/petal.svg";
        petal.className = "petal";
        petal.alt = "";

        const startX = Math.random() * window.innerWidth;

        petal.style.left = startX + "px";
        petal.style.top = "-80px";

        petal.style.width =
            18 + Math.random() * 25 + "px";

        petal.style.opacity =
            .35 + Math.random() * .55;

        petal.dataset.speed =
            .6 + Math.random() * 1.5;

        petal.dataset.swing =
            30 + Math.random() * 80;

        petal.dataset.x = startX;
        petal.dataset.y = -80;

        petal.dataset.angle =
            Math.random() * 360;

        this.particles.appendChild(petal);
    },

    petalsLoop() {

        setInterval(() => {
            this.createPetal();
        }, 150);
    },

    updatePetals() {

        const petals =
            document.querySelectorAll(".petal");

        petals.forEach((petal) => {

            let y = parseFloat(petal.dataset.y);
            let x = parseFloat(petal.dataset.x);
            let angle = parseFloat(petal.dataset.angle);
            const speed = parseFloat(petal.dataset.speed);
            const swing = parseFloat(petal.dataset.swing);

            y += speed;
            angle += 1.2;

            x += Math.sin(angle / 18) * .9;

            petal.dataset.y = y;
            petal.dataset.x = x;
            petal.dataset.angle = angle;

            petal.style.top = y + "px";
            petal.style.left = x + "px";

            petal.style.transform = `
                rotate(${angle}deg)
                translateX(${Math.sin(angle / 10) * swing / 12}px)
            `;

            if (y > window.innerHeight + 120) {
                petal.remove();
            }
        });

        requestAnimationFrame(() => this.updatePetals());
    }
};

document.addEventListener("DOMContentLoaded", () => {
    App.init();
});
