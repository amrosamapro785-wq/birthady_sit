/* =====================================================
   HAPPY BIRTHDAY WEBSITE
   Main JavaScript
   Mobile First
===================================================== */


/* =====================================================
   DOM ELEMENTS
===================================================== */

const loadingScreen = document.getElementById("loading-screen");

const intro = document.getElementById("cinematicIntro");

const introTitle = document.getElementById("introTitle");

const introText = document.getElementById("introText");

const website = document.getElementById("website");



/* =====================================================
   WEBSITE STATE
===================================================== */

website.classList.add("hidden-site");



/* =====================================================
   LOADING SCREEN
===================================================== */

window.addEventListener("load", () => {

    setTimeout(() => {

        loadingScreen.classList.add("hide");

    },1800);

});



/* =====================================================
   INTRO MESSAGES
===================================================== */

const introMessages=[

{

title:"❤️",

text:"فيه شخص..."

},

{

title:"",

text:"وجوده غيّر حاجات كتير."

},

{

title:"",

text:"وعلشان كده..."

},

{

title:"🎁",

text:"عملتلك مفاجأة مخصوص."

},

{

title:"🎂",

text:"Happy Birthday"

}

];



/* =====================================================
   INTRO FUNCTION
===================================================== */

let introIndex=0;

function playIntro(){


if(introIndex>=introMessages.length){

finishIntro();

return;

}


const current=introMessages[introIndex];


introTitle.style.opacity="0";

introText.style.opacity="0";


setTimeout(()=>{


introTitle.textContent=current.title;

introText.textContent=current.text;


introTitle.style.opacity="1";

introText.style.opacity="1";


introIndex++;


setTimeout(playIntro,2400);


},500);

}



/* =====================================================
   FINISH INTRO
===================================================== */

function finishIntro(){


intro.classList.add("hide");


setTimeout(()=>{


website.classList.remove("hidden-site");


},1000);


}



/* =====================================================
   START INTRO
===================================================== */

setTimeout(()=>{

playIntro();

},2300);

/* =====================================================
   STARS
===================================================== */

const starsContainer = document.getElementById("stars");

function createStars() {

    if (!starsContainer) return;

    const starsCount = 70;

    for (let i = 0; i < starsCount; i++) {

        const star = document.createElement("span");

        star.className = "star";

        const size = Math.random() * 2 + 1;

        star.style.width = `${size}px`;
        star.style.height = `${size}px`;

        star.style.left = `${Math.random() * 100}%`;
        star.style.top = `${Math.random() * 100}%`;

        star.style.animationDuration = `${2 + Math.random() * 4}s`;
        star.style.animationDelay = `${Math.random() * 3}s`;

        starsContainer.appendChild(star);

    }

}

createStars();



/* =====================================================
   FLOATING HEARTS
===================================================== */

const heartsContainer = document.getElementById("hearts-container");

const heartIcons = [
    "❤",
    "💕",
    "💖",
    "💗",
    "💓"
];

function createHeart() {

    if (!heartsContainer) return;

    const heart = document.createElement("span");

    heart.className = "floating-heart";

    heart.textContent =
        heartIcons[Math.floor(Math.random() * heartIcons.length)];

    heart.style.left = `${Math.random() * 100}%`;

    heart.style.fontSize =
        `${16 + Math.random() * 18}px`;

    heart.style.animationDuration =
        `${8 + Math.random() * 6}s`;

    heart.style.opacity =
        (0.15 + Math.random() * 0.2).toFixed(2);

    heartsContainer.appendChild(heart);

    heart.addEventListener("animationend", () => {

        heart.remove();

    });

}

setInterval(createHeart, 900);



/* =====================================================
   MUSIC
===================================================== */

const music = document.getElementById("bgMusic");

const musicBtn = document.getElementById("musicBtn");

let musicPlaying = false;

musicBtn.addEventListener("click", () => {

    if (!musicPlaying) {

        music.play();

        musicPlaying = true;

        musicBtn.textContent = "🎵";

    } else {

        music.pause();

        musicPlaying = false;

        musicBtn.textContent = "🔇";

    }

    if ("vibrate" in navigator) {

        navigator.vibrate(25);

    }

});


/* =====================================================
   OPENING SCREEN
===================================================== */

const openingScreen = document.getElementById("opening-screen");
const startButton = document.getElementById("startJourney");


document.addEventListener("birthdayUnlocked", () => {

    openingScreen.style.display = "flex";

    setTimeout(() => {

        openingScreen.style.display = "none";

    }, 3000);

});



/* =====================================================
   START JOURNEY
===================================================== */

startButton.addEventListener("click", () => {

    if (startButton.disabled) return;

    if ("vibrate" in navigator) {

        navigator.vibrate(30);

    }

    startButton.animate(

        [

            {
                transform:"scale(1)"
            },

            {
                transform:"scale(.95)"
            },

            {
                transform:"scale(1)"
            }

        ],

        {

            duration:220

        }

    );

    setTimeout(() => {

        window.location.href = "memories.html";

    },300);

});

/* =====================================================
   PAGE VISIBILITY
===================================================== */

document.addEventListener("visibilitychange", () => {

    if (!music) return;

    if (document.hidden && musicPlaying) {

        music.pause();

    } else if (!document.hidden && musicPlaying) {

        music.play().catch(() => {});

    }

});



/* =====================================================
   SMALL TOUCH FEEDBACK
===================================================== */

document.querySelectorAll("button").forEach(button => {

    button.addEventListener("touchstart", () => {

        button.style.transform = "scale(.96)";

    });

    button.addEventListener("touchend", () => {

        button.style.transform = "";

    });

});



/* =====================================================
   BUTTON RIPPLE EFFECT
===================================================== */

document.querySelectorAll("button").forEach(button => {

    button.addEventListener("click", function (e) {

        const ripple = document.createElement("span");

        ripple.className = "ripple";

        const rect = this.getBoundingClientRect();

        const size = Math.max(rect.width, rect.height);

        ripple.style.width = `${size}px`;
        ripple.style.height = `${size}px`;

        ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
        ripple.style.top = `${e.clientY - rect.top - size / 2}px`;

        this.appendChild(ripple);

        setTimeout(() => {

            ripple.remove();

        }, 700);

    });

});


/* =====================================================
   BUTTON AUTO GLOW
===================================================== */

function pulseButton() {

    if (startButton.disabled) return;

    startButton.animate(

        [

            {

                transform: "scale(1)",

                boxShadow: "0 0 0 rgba(255,109,179,0)"

            },

            {

                transform: "scale(1.03)",

                boxShadow: "0 0 25px rgba(255,109,179,.45)"

            },

            {

                transform: "scale(1)"

            }

        ],

        {

            duration: 1800,

            easing: "ease-in-out"

        }

    );

}

setInterval(pulseButton, 5000);



/* =====================================================
   PERFORMANCE
===================================================== */

window.addEventListener("pageshow", () => {

    if (musicPlaying) {

        music.play().catch(() => {});

    }

});



/* =====================================================
   DISABLE IMAGE DRAG
===================================================== */

document.querySelectorAll("img").forEach(img => {

    img.draggable = false;

});



/* =====================================================
   PRELOAD NEXT PAGE
===================================================== */

const preload = document.createElement("link");

preload.rel = "prefetch";

preload.href = "memories.html";

document.head.appendChild(preload);



/* =====================================================
   CONSOLE MESSAGE
===================================================== */

console.clear();

console.log(

"%c❤️ Happy Birthday ❤️",

`

color:#ff6db3;

font-size:20px;

font-weight:bold;

`

);

console.log(

"%cالموقع معمول بحب مخصوص ❤️",

"color:white;font-size:14px;"

);
