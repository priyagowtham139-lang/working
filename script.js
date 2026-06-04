/* ==========================
   MOBILE MENU
========================== */

const hamburger = document.getElementById("hamburger");
const closeMenu = document.getElementById("closeMenu");
const navMenu = document.getElementById("navMenu");

hamburger.addEventListener("click", () => {
    navMenu.classList.add("active");
    closeMenu.classList.add("show");
});

closeMenu.addEventListener("click", () => {
    navMenu.classList.remove("active");
    closeMenu.classList.remove("show");
});

/* ==========================
   CLOSE MENU WHEN LINK CLICKED
========================== */

document.querySelectorAll("#navMenu a").forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("active");
        closeMenu.classList.remove("show");
    });
});

/* ==========================
   404 POPUP
========================== */

const errorLinks = document.querySelectorAll(".error-link");
const errorPopup = document.getElementById("error404");
const backHome = document.getElementById("backHome");

errorLinks.forEach(link => {
    link.addEventListener("click", (e) => {
        e.preventDefault();
        errorPopup.style.display = "flex";
    });
});

backHome.addEventListener("click", () => {
    errorPopup.style.display = "none";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

/* ==========================
   CLOSE POPUP ON OUTSIDE CLICK
========================== */

errorPopup.addEventListener("click", (e) => {
    if (e.target === errorPopup) {
        errorPopup.style.display = "none";
    }
});

/* ==========================
   ESC KEY CLOSE
========================== */

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        errorPopup.style.display = "none";
        navMenu.classList.remove("active");
        closeMenu.classList.remove("show");
    }
});

/* ==========================
   CURSOR GLOW EFFECT
========================== */

const glow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove", (e) => {
    glow.style.left = e.clientX + "px";
    glow.style.top = e.clientY + "px";
});

/* ==========================
   HEADER SCROLL EFFECT
========================== */

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {
        header.style.background = "rgba(0,0,0,0.85)";
        header.style.boxShadow = "0 5px 25px rgba(0,0,0,.4)";
    } else {
        header.style.background = "rgba(0,0,0,.4)";
        header.style.boxShadow = "none";
    }

});

/* ==========================
   STATS COUNTER ANIMATION
========================== */

const counters = document.querySelectorAll(".stats h2");

const animateCounter = (counter) => {

    const targetText = counter.innerText;

    const target = parseInt(targetText.replace(/\D/g, ""));

    let count = 0;

    const increment = Math.ceil(target / 80);

    const update = () => {

        count += increment;

        if (count >= target) {
            counter.innerText = targetText;
        } else {

            if (targetText.includes("%")) {
                counter.innerText = count + "%";
            }
            else if (targetText.includes("+")) {
                counter.innerText = count + "+";
            }
            else {
                counter.innerText = count;
            }

            requestAnimationFrame(update);
        }
    };

    update();
};

/* ==========================
   INTERSECTION OBSERVER
========================== */

const statSection = document.querySelector(".stats");

let started = false;

const statObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting && !started) {

            counters.forEach(counter => {
                animateCounter(counter);
            });

            started = true;
        }

    });

}, {
    threshold: 0.4
});

if (statSection) {
    statObserver.observe(statSection);
}

/* ==========================
   SCROLL REVEAL ANIMATION
========================== */

const revealElements = document.querySelectorAll(
    ".section, .card, .price-card, .portfolio-grid img, .testimonial-card"
);

revealElements.forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(60px)";
    el.style.transition = "all .8s ease";
});

const revealObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";

        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach(el => {
    revealObserver.observe(el);
});

/* ==========================
   HERO BUTTON EFFECT
========================== */

const heroButtons = document.querySelectorAll(
    ".btn-primary, .btn-secondary"
);

heroButtons.forEach(btn => {

    btn.addEventListener("mouseenter", () => {
        btn.style.transform = "translateY(-5px) scale(1.03)";
    });

    btn.addEventListener("mouseleave", () => {
        btn.style.transform = "translateY(0) scale(1)";
    });

});

/* ==========================
   PARALLAX FLOATING CIRCLES
========================== */

const circles = document.querySelectorAll(".floating-circle");

window.addEventListener("mousemove", (e) => {

    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;

    circles.forEach((circle, index) => {

        const speed = (index + 1) * 20;

        circle.style.transform =
            `translate(${x * speed}px, ${y * speed}px)`;

    });

});

/* ==========================
   AUTO CLOSE MENU ON RESIZE
========================== */

window.addEventListener("resize", () => {

    if (window.innerWidth > 991) {
        navMenu.classList.remove("active");
        closeMenu.classList.remove("show");
    }

});

/* ==========================
   PRELOADER (OPTIONAL)
========================== */

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

});

/* ==========================
   SMOOTH SCROLL TO TOP
========================== */

const logo = document.querySelector(".logo");

logo.addEventListener("click", (e) => {

    e.preventDefault();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

/* ==========================
   CONSOLE MESSAGE
========================== */

console.log(
"%cNova Business Solutions",
"color:#00e5ff;font-size:20px;font-weight:bold;"
);

console.log(
"%cWebsite Loaded Successfully",
"color:#8b5cf6;font-size:14px;"
);