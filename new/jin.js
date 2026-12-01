(function () {

    const section = document.querySelector(
        ".czDesignSection"
    );

    if (!section) return;

    if (!("IntersectionObserver" in window)) {
        section.classList.add("czVisible");
        return;
    }

    const observer = new IntersectionObserver(
        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {
                    section.classList.add("czVisible");
                } else {
                    section.classList.remove("czVisible");
                }

            });

        },
        {
            threshold: 0.15
        }
    );

    observer.observe(section);

})();
(function () {

    const mobileScroll =
        document.getElementById("mobileScroll");

    if (!mobileScroll) return;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    let ticking = false;
    let maxMove = mobileScroll.clientHeight;

    function updateFrames() {

        if (reducedMotion.matches) {

            mobileScroll.style.transform = "none";
            ticking = false;

            return;
        }

        const scrollY = Math.max(
            0,
            window.scrollY
        );

        const moveY = Math.min(
            scrollY * 0.35,
            maxMove
        );

        mobileScroll.style.transform =
            `translate3d(0, ${moveY}px, 0)`;

        ticking = false;
    }

    window.addEventListener("scroll", function () {

        if (!ticking) {

            ticking = true;

            requestAnimationFrame(updateFrames);
        }

    }, { passive: true });


    window.addEventListener("resize", function () {

        maxMove = mobileScroll.clientHeight;

        updateFrames();

    }, { passive: true });


    if (reducedMotion.addEventListener) {

        reducedMotion.addEventListener(
            "change",
            updateFrames
        );

    } else if (reducedMotion.addListener) {

        reducedMotion.addListener(updateFrames);
    }

    updateFrames();

})();


(function () {

    const cards = document.querySelectorAll(
        ".czProcessCard"
    );

    if (!cards.length) return;

    if (!("IntersectionObserver" in window)) {
        return;
    }

    const observer = new IntersectionObserver(

        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "czProcessVisible"
                    );

                    observer.unobserve(entry.target);
                }

            });

        },

        {
            threshold: 0.15
        }

    );

    cards.forEach(function (card) {
        observer.observe(card);
    });

})();


(function () {


    /* ONLY 5 INSTAGRAM REELS */

    const reels = [

        "https://www.instagram.com/reel/DZPPcAGPJy4/",

        "https://www.instagram.com/reel/DbTRSnbv4d-/",

        "https://www.instagram.com/reel/DbgGytFvcM1/",

        "https://www.instagram.com/reel/Dd9NMf8oRTa/",

        "https://www.instagram.com/reel/DeCHMJiMF9h/"

    ];


    const container =
        document.getElementById("czReelsScroll");

    if (!container) return;


    /* CREATE REEL BOXES */

    reels.forEach(function (url, index) {


        const card = document.createElement("article");

        card.className = "czReelCard";


        const embed = document.createElement("blockquote");

        embed.className = "instagram-media";


        embed.setAttribute(
            "data-instgrm-permalink",
            url
        );

        embed.setAttribute(
            "data-instgrm-version",
            "14"
        );


        /* LOADING VIEW AND FALLBACK LINK */

        const link = document.createElement("a");

        link.className = "czReelPlaceholder";

        link.href = url;

        link.target = "_blank";

        link.rel = "noopener noreferrer";


        link.innerHTML = `

            <i class="fa-brands fa-instagram"></i>

            <span>Watch Reel ${index + 1}</span>

        `;


        embed.appendChild(link);

        card.appendChild(embed);

        container.appendChild(card);


    });


    /* LOAD INSTAGRAM PLAYER */

    function loadInstagramReels() {


        if (window.instgrm && window.instgrm.Embeds) {

            window.instgrm.Embeds.process();

            return;

        }


        let script = document.querySelector(

            'script[src="https://www.instagram.com/embed.js"]'

        );


        function processEmbeds() {

            if (window.instgrm && window.instgrm.Embeds) {

                window.instgrm.Embeds.process();

            }

        }


        if (!script) {

            script = document.createElement("script");

            script.src =
                "https://www.instagram.com/embed.js";

            script.async = true;


            script.addEventListener(
                "load",
                processEmbeds,
                { once: true }
            );


            document.body.appendChild(script);


        } else {

            script.addEventListener(
                "load",
                processEmbeds,
                { once: true }
            );

        }

    }


    /* LAZY LOAD INSTAGRAM REELS */

    if ("IntersectionObserver" in window) {


        const observer = new IntersectionObserver(

            function (entries) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        loadInstagramReels();

                        observer.disconnect();

                    }

                });

            },

            {
                rootMargin: "300px"
            }

        );


        observer.observe(container);


    } else {

        loadInstagramReels();

    }


})();

(function () {

    const stack = document.getElementById("czBehindStack");

    if (!stack) return;

    const photos = Array.from(
        stack.querySelectorAll(".czBehindPhoto")
    );

    const total = photos.length;

    if (total < 2) return;


    let active = 0;

    let startX = 0;
    let startY = 0;
    let moveX = 0;

    let dragging = false;
    let horizontal = false;
    let busy = false;

    let pointerId = null;
    let entering = false;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );


    /* UPDATE STACK */

    function updatePhotos() {

        photos.forEach(function (photo, index) {

            const position =
                (index - active + total) % total;

            photo.classList.remove(
                "czBehindFront",
                "czBehindLeft",
                "czBehindRight"
            );

            photo.style.transform = "";
            photo.style.transition = "";
            photo.style.opacity = "";

            if (position === 0) {

                photo.classList.add("czBehindFront");

            } else if (position === 1) {

                photo.classList.add("czBehindRight");

            } else {

                photo.classList.add("czBehindLeft");

            }

            photo.setAttribute(
                "aria-hidden",
                position === 0 ? "false" : "true"
            );

        });

    }


    /* CHANGE PHOTO */

    function changePhoto(direction) {

        if (busy || entering) return;

        const next =
            (active + direction + total) % total;

        if (reducedMotion.matches) {

            active = next;
            updatePhotos();
            return;

        }

        busy = true;

        const front = photos[active];

        const exitDirection =
            direction > 0 ? -1 : 1;

        front.style.transition =
            "transform .32s ease, opacity .32s ease";

        front.style.transform =
            `translateX(${exitDirection * 180 - 50}%)
             rotate(${exitDirection * 25}deg)`;

        front.style.opacity = "0";


        setTimeout(function () {

            active = next;

            updatePhotos();

            busy = false;

        }, 320);

    }


    /* SWIPE START */

    stack.addEventListener("pointerdown", function (e) {

        if (busy || dragging || entering) return;

        if (
            e.pointerType === "mouse" &&
            e.button !== 0
        ) return;

        if (!e.target.closest(".czBehindFront")) return;

        startX = e.clientX;
        startY = e.clientY;

        moveX = 0;

        dragging = true;
        horizontal = false;

        pointerId = e.pointerId;

        stack.setPointerCapture(e.pointerId);

    });


    /* SWIPE MOVEMENT */

    stack.addEventListener("pointermove", function (e) {

        if (
            !dragging ||
            busy ||
            e.pointerId !== pointerId
        ) return;

        const dx = e.clientX - startX;
        const dy = e.clientY - startY;

        if (!horizontal) {

            if (
                Math.abs(dy) > 10 &&
                Math.abs(dy) > Math.abs(dx)
            ) {

                cancelSwipe();
                return;

            }

            if (Math.abs(dx) < 8) return;

            horizontal = true;

        }

        moveX = dx;

        const front = photos[active];

        front.style.transition = "none";

        front.style.transform =
            `translateX(calc(-50% + ${moveX}px))
             translateY(15px)
             rotate(${-3 + moveX * .06}deg)`;

    });


    /* SWIPE END */

    stack.addEventListener("pointerup", function (e) {

        if (
            !dragging ||
            e.pointerId !== pointerId
        ) return;

        dragging = false;

        photos[active].style.transition = "";

        if (horizontal && moveX < -45) {

            changePhoto(1);

        } else if (horizontal && moveX > 45) {

            changePhoto(-1);

        } else {

            updatePhotos();

        }

        moveX = 0;
        horizontal = false;
        pointerId = null;

    });


    /* CANCEL SWIPE */

    function cancelSwipe() {

        if (!dragging) return;

        dragging = false;
        horizontal = false;

        moveX = 0;
        pointerId = null;

        updatePhotos();

    }

    stack.addEventListener(
        "pointercancel",
        cancelSwipe
    );

    stack.addEventListener(
        "lostpointercapture",
        cancelSwipe
    );


    /* DESKTOP KEYBOARD SUPPORT */

    stack.addEventListener("keydown", function (e) {

        if (e.key === "ArrowRight") {

            e.preventDefault();
            changePhoto(1);

        }

        if (e.key === "ArrowLeft") {

            e.preventDefault();
            changePhoto(-1);

        }

    });


    /* LEFT AND RIGHT SCROLL ENTRY */

    if (
        "IntersectionObserver" in window &&
        !reducedMotion.matches
    ) {

        stack.classList.add("czBehindWaiting");

        entering = true;

        const observer = new IntersectionObserver(

            function (entries) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        stack.classList.add(
                            "czBehindEntering"
                        );

                        requestAnimationFrame(function () {

                            stack.classList.remove(
                                "czBehindWaiting"
                            );

                        });

                        setTimeout(function () {

                            stack.classList.remove(
                                "czBehindEntering"
                            );

                            entering = false;

                        }, 1400);

                        observer.unobserve(stack);

                    }

                });

            },

            {
                threshold: 0.20
            }

        );

        observer.observe(stack);

    }


    /* INITIALIZE */

    updatePhotos();

})();

(function () {

    const deck = document.getElementById("czServiceDeck");

    if (!deck) return;

    const section = deck.closest(".czServiceSection");

    const cards = Array.from(
        deck.querySelectorAll(".czServiceCard")
    );

    const dots = Array.from(
        section.querySelectorAll(".czServiceDot")
    );

    const prev = document.getElementById("czServicePrev");
    const next = document.getElementById("czServiceNext");

    const total = cards.length;

    if (!total) return;

    let active = 0;
    let startX = 0;
    let startY = 0;
    let moveX = 0;

    let dragging = false;
    let horizontal = false;
    let busy = false;
    let pointerId = null;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );


    /* UPDATE CARD STACK */

    function updateCards() {

        cards.forEach(function (card, index) {

            const position =
                (index - active + total) % total;

            card.classList.remove(
                "czServiceFront",
                "czServiceMiddle",
                "czServiceBack"
            );

            card.style.transform = "";
            card.style.opacity = "";
            card.style.transition = "";

            if (position === 0) {

                card.classList.add("czServiceFront");

            } else if (position === 1) {

                card.classList.add("czServiceMiddle");

            } else {

                card.classList.add("czServiceBack");

            }

            card.setAttribute(
                "aria-hidden",
                position === 0 ? "false" : "true"
            );

        });


        dots.forEach(function (dot, index) {

            dot.classList.toggle(
                "czServiceDotActive",
                index === active
            );

            dot.setAttribute(
                "aria-pressed",
                index === active ? "true" : "false"
            );

        });

    }


    /* CHANGE SERVICE */

    function changeService(index, direction) {

        if (busy) return;

        const target =
            (index + total) % total;

        if (target === active) {

            updateCards();
            return;

        }

        if (reducedMotion.matches) {

            active = target;
            updateCards();
            return;

        }

        busy = true;

        const front = cards[active];

        front.style.transition =
            "transform .3s ease, opacity .3s ease";

        front.style.transform =
            `translateX(${direction * 110}%) ` +
            `rotate(${direction * 12}deg)`;

        front.style.opacity = "0";


        setTimeout(function () {

            front.style.transition = "none";

            active = target;

            updateCards();

            busy = false;

        }, 300);

    }


    /* NEXT AND PREVIOUS BUTTONS */

    next.addEventListener("click", function () {

        changeService(active + 1, -1);

    });

    prev.addEventListener("click", function () {

        changeService(active - 1, 1);

    });


    /* PAGINATION */

    dots.forEach(function (dot, index) {

        dot.addEventListener("click", function () {

            changeService(
                index,
                index > active ? -1 : 1
            );

        });

    });


    /* START SWIPE */

    deck.addEventListener("pointerdown", function (e) {

        if (busy || dragging) return;

        if (e.pointerType === "mouse" && e.button !== 0) {
            return;
        }

        if (!e.target.closest(".czServiceFront")) {
            return;
        }

        startX = e.clientX;
        startY = e.clientY;

        moveX = 0;

        dragging = true;
        horizontal = false;
        pointerId = e.pointerId;

        deck.setPointerCapture(e.pointerId);

    });


    /* DRAG CARD */

    deck.addEventListener("pointermove", function (e) {

        if (!dragging || busy ||
            e.pointerId !== pointerId) return;

        const dx = e.clientX - startX;
        const dy = e.clientY - startY;

        if (!horizontal) {

            if (Math.abs(dy) > 10 &&
                Math.abs(dy) > Math.abs(dx)) {

                cancelSwipe();
                return;

            }

            if (Math.abs(dx) < 8) return;

            horizontal = true;

        }

        moveX = dx;

        const front = cards[active];

        front.style.transition = "none";

        front.style.transform =
            `translateX(${moveX}px) ` +
            `rotate(${moveX * .035}deg)`;

    });


    /* END SWIPE */

    deck.addEventListener("pointerup", function (e) {

        if (!dragging ||
            e.pointerId !== pointerId) return;

        dragging = false;

        cards[active].style.transition = "";

        if (horizontal && moveX < -45) {

            changeService(active + 1, -1);

        } else if (horizontal && moveX > 45) {

            changeService(active - 1, 1);

        } else {

            updateCards();

        }

        moveX = 0;
        horizontal = false;
        pointerId = null;

    });


    /* CANCEL SWIPE */

    function cancelSwipe() {

        if (!dragging) return;

        dragging = false;
        horizontal = false;

        moveX = 0;
        pointerId = null;

        updateCards();

    }

    deck.addEventListener(
        "pointercancel",
        cancelSwipe
    );

    deck.addEventListener(
        "lostpointercapture",
        cancelSwipe
    );


    /* INITIALIZE */

    updateCards();

})();




(function () {

    const banner =
        document.getElementById("czTeamBanner");

    const orbit =
        document.getElementById("czTeamOrbit");

    if (!banner || !orbit) return;


    /* ROTATING TEXT */

    const text = "OUR TEAM INFO   OUR TEAM INFO   ";

    orbit.innerHTML = "";


    /* CREATE LETTERS */

    const letters = Array.from(text).map(char => {

        const span = document.createElement("span");

        span.className = "czTeamOrbitLetter";
        span.textContent = char;

        orbit.appendChild(span);

        return span;

    });


    /* ACCESSIBILITY */

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );


    /* SMOOTH GLOBE ROTATION */

    function rotate(time) {

        const width = banner.clientWidth;
        const height = banner.clientHeight;

        const radiusX = Math.min(width * 0.43, 480);
        const radiusY = height * 0.13;


        /* ROTATION SPEED */

        const rotation = reducedMotion.matches
            ? 0
            : time * 0.00045;


        letters.forEach((letter, index) => {

            const angle =
                rotation +
                index * Math.PI * 2 / letters.length;


            const depth = Math.cos(angle);

            const x = Math.sin(angle) * radiusX;
            const y = depth * radiusY;

            const scale = 0.75 + depth * 0.25;


            letter.style.transform = `
                translate(-50%, -50%)
                translate3d(${x}px, ${y}px, 0)
                scale(${scale})
            `;


            /* FRONT AND BACK LAYERS */

            letter.style.zIndex =
                depth > 0 ? 3 : 1;


            /* TRANSPARENCY */

            letter.style.opacity =
                depth > 0 ? 1 : 0.45;

        });


        requestAnimationFrame(rotate);

    }


    requestAnimationFrame(rotate);

})();
