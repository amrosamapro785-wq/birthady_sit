/* =====================================================
   LETTER PAGE
   JavaScript
===================================================== */


/* =====================================================
   DOM ELEMENTS
===================================================== */

const revealElements = document.querySelectorAll(".reveal");

const letterText = document.getElementById("typingLetter");

const nextButton = document.getElementById("nextJourney");



/* =====================================================
   REVEAL ON SCROLL
===================================================== */

const observer = new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("active");

}

});

},

{

threshold:.15

}

);

revealElements.forEach(element=>{

observer.observe(element);

});



/* =====================================================
   LETTER CONTENT
===================================================== */

const fullLetter = `

يمكن الكلمات دي متكونش كفاية...

لكن كل حرف فيها مكتوب بحب.

يمكن معرفش أوصف قد إيه وجودك فرق معايا...

لكن أقدر أقول إنك بقيتي سبب في لحظات جميلة كتير.

كل سنة وانتي بخير...

ويا رب تكون السنة دي مليانة راحة...

وفرحة...

وضحة من القلب.

❤️

`;



/* =====================================================
   TYPING EFFECT
===================================================== */

let letterIndex = 0;

let typingStarted = false;

function typeLetter(){

if(!letterText) return;

if(letterIndex >= fullLetter.length) return;

letterText.textContent += fullLetter.charAt(letterIndex);

letterIndex++;

setTimeout(typeLetter,40);

}



/* =====================================================
   START TYPING WHEN VISIBLE
===================================================== */

const typingObserver = new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting && !typingStarted){

typingStarted = true;

typeLetter();

}

});

},

{

threshold:.4

}

);

if(letterText){

typingObserver.observe(letterText);

}



/* =====================================================
   SMALL VIBRATION
===================================================== */

function vibrate(ms){

if("vibrate" in navigator){

navigator.vibrate(ms);

}

}





/* =====================================================
   FLOATING HEARTS
===================================================== */

const heartsContainer = document.getElementById("floatingHearts");

const heartShapes = [

    "❤",
    "💕",
    "💖",
    "💗",
    "💞"

];

function createHeart(){

    if(!heartsContainer) return;

    const heart = document.createElement("span");

    heart.textContent =
    heartShapes[Math.floor(Math.random()*heartShapes.length)];

    heart.className = "floating-heart";

    heart.style.left = Math.random()*100 + "%";

    heart.style.fontSize =
    (14 + Math.random()*18) + "px";

    heart.style.animationDuration =
    (8 + Math.random()*5) + "s";

    heart.style.opacity =
    (0.15 + Math.random()*0.25).toFixed(2);

    heartsContainer.appendChild(heart);

    heart.addEventListener("animationend",()=>{

        heart.remove();

    });

}

setInterval(createHeart,900);



/* =====================================================
   PARTICLES
===================================================== */

const particles =
document.getElementById("particles");

function createParticle(){

    if(!particles) return;

    const particle =
    document.createElement("span");

    particle.className = "particle";

    const size =
    Math.random()*4 + 2;

    particle.style.width = size + "px";
    particle.style.height = size + "px";

    particle.style.left =
    Math.random()*100 + "%";

    particle.style.animationDuration =
    (6 + Math.random()*5) + "s";

    particles.appendChild(particle);

    particle.addEventListener("animationend",()=>{

        particle.remove();

    });

}

setInterval(createParticle,350);



/* =====================================================
   ENVELOPE
===================================================== */

const envelope =
document.getElementById("envelope");

if(envelope){

    envelope.addEventListener("click",()=>{

        envelope.classList.toggle("opened");

        vibrate(30);

    });

}



/* =====================================================
   BUTTON
===================================================== */

if(nextButton){

nextButton.addEventListener("click",()=>{

    vibrate(40);

    nextButton.animate(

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

    setTimeout(()=>{

        window.location.href="final.html";

    },300);

});

}


/* =====================================================
   ENVELOPE AUTO OPEN
===================================================== */

const envelopeObserver = new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

setTimeout(()=>{

if(envelope){

envelope.classList.add("opened");

}

},700);

}

});

},

{

threshold:.55

}

);

if(envelope){

envelopeObserver.observe(envelope);

}



/* =====================================================
   BUTTON GLOW
===================================================== */

function pulseButton(){

if(!nextButton) return;

nextButton.animate(

[

{

transform:"scale(1)",

boxShadow:"0 0 0 rgba(255,105,180,0)"

},

{

transform:"scale(1.04)",

boxShadow:"0 0 35px rgba(255,105,180,.45)"

},

{

transform:"scale(1)"

}

],

{

duration:1800,

easing:"ease-in-out"

}

);

}

setInterval(pulseButton,5000);



/* =====================================================
   PAGE VISIBILITY
===================================================== */

document.addEventListener("visibilitychange",()=>{

if(document.hidden){

return;

}

});



/* =====================================================
   PRELOAD NEXT PAGE
===================================================== */

const preload=document.createElement("link");

preload.rel="prefetch";

preload.href="final.html";

document.head.appendChild(preload);



/* =====================================================
   DISABLE IMAGE DRAG
===================================================== */

document.querySelectorAll("img").forEach(img=>{

img.draggable=false;

});



/* =====================================================
   CONSOLE
===================================================== */

console.clear();

console.log(

"%c💌 Letter Page Loaded",

`

color:#ff7dbd;

font-size:20px;

font-weight:bold;

`

);

console.log(

"%cMade with ❤️",

"color:white;font-size:14px;"

);


