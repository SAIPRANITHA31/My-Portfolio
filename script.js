/* ===============================
   CANVAS SPARKLES (UPGRADED)
================================ */

/* LOADER CONTROL */
window.addEventListener("load", () => {
    setTimeout(() => {
        document.getElementById("loader").style.display = "none";
    }, 2600);
});

const canvas = document.getElementById("sparkleCanvas");
const ctx = canvas.getContext("2d");

canvas.width = innerWidth;
canvas.height = innerHeight;

let sparks = [];

window.addEventListener("mousemove", e => {
    for (let i = 0; i < 6; i++) {
        sparks.push({
            x: e.clientX,
            y: e.clientY,
            size: Math.random() * 3 + 1,
            alpha: 1,
            dx: (Math.random() - 0.5) * 2,
            dy: Math.random() * -1.5
        });
    }
});

function drawSparkles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    sparks.forEach((s, i) => {
        ctx.fillStyle = `rgba(255,215,0,${s.alpha})`;
        ctx.shadowBlur = 20;
        ctx.shadowColor = "gold";
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();

        s.x += s.dx;
        s.y += s.dy;
        s.alpha -= 0.02;

        if (s.alpha <= 0) sparks.splice(i, 1);
    });
    requestAnimationFrame(drawSparkles);
}
drawSparkles();

/* ===============================
   TYPEWRITER INTRO
================================ */
const text = "Aspiring Data Engineer | AI Enthusiast | Fresher";
let i = 0;
const subtitle = document.getElementById("intro-sub");

function typeEffect() {
    if (i < text.length) {
        subtitle.textContent += text.charAt(i);
        i++;
        setTimeout(typeEffect, 80);
    }
}
setTimeout(typeEffect, 2000);

/* ===============================
   SCROLL REVEAL
================================ */
const reveals = document.querySelectorAll(".section");

window.addEventListener("scroll", () => {
    reveals.forEach(sec => {
        const top = sec.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) {
            sec.classList.add("reveal", "active");
        }
    });
});

/* ===============================
   PARALLAX EFFECT
================================ */
/*document.addEventListener("mousemove", e => {
    const x = (window.innerWidth / 2 - e.pageX) / 30;
    const y = (window.innerHeight / 2 - e.pageY) / 30;
    document.querySelectorAll(".section").forEach(s => {
        s.style.transform = `rotateY(${x}deg) rotateX(${y}deg)`;
    });
});
*/
/* ===============================
   SMOOTH NAV
================================ */
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", e => {
        e.preventDefault();
        document.querySelector(link.getAttribute("href"))
            .scrollIntoView({ behavior: "smooth" });
    });
});
/* STARFIELD */
const starCanvas = document.getElementById("stars");
const sctx = starCanvas.getContext("2d");

starCanvas.width = innerWidth;
starCanvas.height = innerHeight;

let stars = Array.from({ length: 120 }, () => ({
    x: Math.random() * innerWidth,
    y: Math.random() * innerHeight,
    r: Math.random() * 1.5,
    s: Math.random() * 0.5 + 0.2
}));

function drawStars() {
    sctx.clearRect(0,0,starCanvas.width,starCanvas.height);
    sctx.fillStyle = "rgba(255,215,0,0.8)";
    stars.forEach(star => {
        sctx.beginPath();
        sctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        sctx.fill();
        star.y += star.s;
        if (star.y > innerHeight) star.y = 0;
    });
    requestAnimationFrame(drawStars);
}
drawStars();
function openResume() {
    document.getElementById("resumeModal").style.display = "flex";
}

function closeResume() {
    document.getElementById("resumeModal").style.display = "none";
}
