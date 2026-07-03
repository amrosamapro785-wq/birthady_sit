/* =====================================================
   REVEAL ON SCROLL
===================================================== */

const revealElements = document.querySelectorAll(".reveal");

function revealOnScroll() {

    const windowHeight = window.innerHeight;

    revealElements.forEach(el => {

        const elementTop = el.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {

            el.classList.add("active");

        }

    });

}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();







/* =====================================================
   TYPING EFFECT
===================================================== */

const finalText = document.getElementById("finalTyping");

const message = `
يمكن الكلام ميكفيش...

بس أنا حبيت أعمل الصفحة دي علشان أقولك حاجة واحدة بس:

أنتِ من أجمل الحاجات اللي حصلت في حياتي ❤️

وكل سنة وانتي طيبة...
وبتمنالك كل حاجة حلوة تستاهليها ❤️
`;

let i = 0;

function typeEffect() {

    if (!finalText) return;

    if (i < message.length) {

        finalText.innerHTML += message.charAt(i);

        i++;

        setTimeout(typeEffect, 40);

    }

}

setTimeout(typeEffect, 1200);















/* =====================================================
   FINAL BUTTON ACTION
===================================================== */

const finishBtn = document.getElementById("finishJourney");

const endingScene = document.getElementById("endingScene");

const endingText = document.getElementById("endingText");

const endingTitle = document.getElementById("endingTitle");

finishBtn?.addEventListener("click", () => {

    // فتح المشهد

    endingScene.classList.add("active");

    // نص النهاية

    let text = "بحبك... ❤️";

    let j = 0;

    endingText.innerHTML = "";

    function typeEnd() {

        if (j < text.length) {

            endingText.innerHTML += text.charAt(j);

            j++;

            setTimeout(typeEnd, 80);

        }

    }

    typeEnd();

    // بعد شوية نقفل أو نثبت المشهد

    setTimeout(() => {

        endingTitle.innerHTML = "Happy Birthday ❤️✨";

    }, 2500);

});





/* =====================================================
   FIREWORKS CANVAS
===================================================== */

const canvas = document.getElementById("fireworksCanvas");

const ctx = canvas?.getContext("2d");

let particles = [];

function resizeCanvas() {

    if (!canvas) return;

    canvas.width = window.innerWidth;

    canvas.height = window.innerHeight;

}

window.addEventListener("resize", resizeCanvas);

resizeCanvas();

function createParticle(x, y) {

    return {

        x,

        y,

        radius: Math.random() * 3 + 1,

        color: `hsl(${Math.random() * 360}, 100%, 70%)`,

        speedX: (Math.random() - 0.5) * 6,

        speedY: (Math.random() - 0.5) * 6,

        life: 100

    };

}

function explode(x, y) {

    for (let i = 0; i < 40; i++) {

        particles.push(createParticle(x, y));

    }

}

function animateFireworks() {

    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p, index) => {

        p.x += p.speedX;

        p.y += p.speedY;

        p.life -= 1;

        ctx.beginPath();

        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);

        ctx.fillStyle = p.color;

        ctx.fill();

        if (p.life <= 0) {

            particles.splice(index, 1);

        }

    });

    requestAnimationFrame(animateFireworks);

}

animateFireworks();

/* تشغيل firework عند فتح النهاية */

document.addEventListener("click", (e) => {

    if (document.getElementById("endingScene")?.classList.contains("active")) {

        explode(e.clientX, e.clientY);

    }

});



/* =====================================================
   EXTRA FLOATING HEARTS (FINAL SCENE)
===================================================== */

const endingHearts = document.getElementById("endingHearts");

function createEndingHeart() {

    if (!endingHearts) return;

    const heart = document.createElement("div");

    heart.className = "floating-heart";

    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "%";

    heart.style.fontSize = (14 + Math.random() * 20) + "px";

    heart.style.animationDuration = (5 + Math.random() * 4) + "s";

    endingHearts.appendChild(heart);

    setTimeout(() => heart.remove(), 9000);

}

setInterval(createEndingHeart, 700);


/* =====================================================
   PETALS (OPTIONAL SIMPLE VERSION)
===================================================== */

const petals = document.getElementById("petals");

function createPetal() {

    if (!petals) return;

    const petal = document.createElement("div");

    petal.className = "petal";

    petal.innerHTML = "🌸";

    petal.style.left = Math.random() * 100 + "%";

    petal.style.fontSize = (12 + Math.random() * 18) + "px";

    petal.style.animationDuration = (6 + Math.random() * 5) + "s";

    petals.appendChild(petal);

    setTimeout(() => petal.remove(), 11000);

}

setInterval(createPetal, 1000);







