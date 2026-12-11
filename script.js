document.addEventListener("DOMContentLoaded", () => {

    // PRELOADER

    const preloader = document.querySelector(".preloader");

    window.addEventListener("load", () => {
        setTimeout(() => {
            preloader.classList.add("hide");
        }, 700);
    });

    setTimeout(() => {
        preloader.classList.add("hide");
    }, 2500);


    // HEADER SCROLL

    const header = document.querySelector(".header");

    window.addEventListener("scroll", () => {

        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }

    });


    // MOBILE MENU

    const menuToggle = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".navigation");
    const navLinks = document.querySelectorAll(".nav-link");

    menuToggle.addEventListener("click", () => {

        menuToggle.classList.toggle("active");
        navigation.classList.toggle("open");

    });

    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            navigation.classList.remove("open");
            menuToggle.classList.remove("active");

        });

    });


    // SCROLL REVEAL

    const revealElements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12
    });

    revealElements.forEach(element => {
        observer.observe(element);
    });


    // NUMBER COUNTER

    const counters = document.querySelectorAll("[data-count]");

    const counterObserver = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            const counter = entry.target;
            const target = Number(counter.dataset.count);

            let current = 0;
            const duration = 1800;
            const startTime = performance.now();

            function updateCounter(now) {

                const progress = Math.min((now - startTime) / duration, 1);

                const eased = 1 - Math.pow(1 - progress, 4);

                current = Math.floor(target * eased);

                counter.textContent = current.toLocaleString("fa-IR");

                if (progress < 1) {
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target.toLocaleString("fa-IR");
                }

            }

            requestAnimationFrame(updateCounter);

            counterObserver.unobserve(counter);

        });

    }, {
        threshold: .6
    });

    counters.forEach(counter => {
        counterObserver.observe(counter);
    });


    // CURSOR GLOW

    const glow = document.querySelector(".cursor-glow");

    if (window.matchMedia("(pointer: fine)").matches) {

        window.addEventListener("mousemove", (event) => {

            glow.animate({

                left: `${event.clientX - 175}px`,
                top: `${event.clientY - 175}px`

            }, {

                duration: 700,
                fill: "forwards"

            });

        });

    }


    // 3D PRODUCT CARDS

    const cards = document.querySelectorAll("[data-tilt]");

    if (window.matchMedia("(pointer: fine)").matches) {

        cards.forEach(card => {

            card.addEventListener("mousemove", event => {

                const rect = card.getBoundingClientRect();

                const x = event.clientX - rect.left;
                const y = event.clientY - rect.top;

                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                const rotateX = (centerY - y) / 18;
                const rotateY = (x - centerX) / 18;

                card.style.transform =
                    `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

            });

            card.addEventListener("mouseleave", () => {

                card.style.transform =
                    "perspective(900px) rotateX(0) rotateY(0)";

            });

        });

    }


    // ACTIVE NAVIGATION

    const sections = document.querySelectorAll("main section[id]");

    const sectionObserver = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            navLinks.forEach(link => {

                link.classList.remove("active");

                if (link.getAttribute("href") === `#${entry.target.id}`) {
                    link.classList.add("active");
                }

            });

        });

    }, {
        rootMargin: "-35% 0px -55% 0px"
    });

    sections.forEach(section => {
        sectionObserver.observe(section);
    });


    // SMOOTH ANCHORS

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const target = document.querySelector(link.getAttribute("href"));

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    });

});