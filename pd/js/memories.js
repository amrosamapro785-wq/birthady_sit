/* =====================================================
   MEMORIES PAGE
   JavaScript
   Mobile First
===================================================== */


/* =====================================================
   DOM
===================================================== */

const revealElements =
document.querySelectorAll(".reveal");

const continueButton =
document.getElementById("continueJourney");

const images =
document.querySelectorAll(".memory-gallery img, .full-image img");

const videos =
document.querySelectorAll("video");


/* =====================================================
   REVEAL ON SCROLL
===================================================== */

const revealObserver = new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("active");

}

});

},

{

threshold:.18

}

);

revealElements.forEach(element=>{

revealObserver.observe(element);

});


/* =====================================================
   HERO ANIMATION
===================================================== */

window.addEventListener("load",()=>{

const hero=document.querySelector(".hero");

if(hero){

hero.classList.add("fade-up");

}

});


/* =====================================================
   IMAGE TOUCH EFFECT
===================================================== */

images.forEach(image=>{

image.addEventListener("touchstart",()=>{

image.style.transform="scale(1.03)";

});

image.addEventListener("touchend",()=>{

image.style.transform="";

});

});


/* =====================================================
   VIDEO AUTOPAUSE
===================================================== */

videos.forEach(video=>{

video.addEventListener("play",()=>{

videos.forEach(other=>{

if(other!==video){

other.pause();

}

});

});

});


/* =====================================================
   BUTTON CLICK
===================================================== */

if(continueButton){

continueButton.addEventListener("click",()=>{

continueButton.animate(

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

duration:250

}

);

});

}


/* =====================================================
   LIGHTBOX
===================================================== */

const galleryImages = document.querySelectorAll(
".memory-gallery img, .full-image img"
);

const lightbox = document.createElement("div");

lightbox.id = "lightbox";

lightbox.innerHTML = `

<div class="lightbox-overlay"></div>

<img class="lightbox-image">

<button class="lightbox-close">✕</button>

`;

document.body.appendChild(lightbox);

const lightboxImage =
lightbox.querySelector(".lightbox-image");

const closeButton =
lightbox.querySelector(".lightbox-close");


galleryImages.forEach(image=>{

image.addEventListener("click",()=>{

lightboxImage.src=image.src;

lightbox.classList.add("show");

document.body.style.overflow="hidden";

});

});


function closeLightbox(){

lightbox.classList.remove("show");

document.body.style.overflow="";

}

closeButton.addEventListener("click",closeLightbox);

lightbox.addEventListener("click",(e)=>{

if(

e.target.classList.contains("lightbox-overlay")

){

closeLightbox();

}

});


/* =====================================================
   PARALLAX
===================================================== */

const hero=document.querySelector(".hero");

window.addEventListener("scroll",()=>{

if(!hero)return;

const offset=window.scrollY;

hero.style.transform=

`translateY(${offset*.18}px)`;

});


/* =====================================================
   TOUCH FEEDBACK
===================================================== */

document.querySelectorAll(

".memory-card"

).forEach(card=>{

card.addEventListener("touchstart",()=>{

card.style.transform="scale(.98)";

});

card.addEventListener("touchend",()=>{

card.style.transform="";

});

});


/* =====================================================
   SMALL VIBRATION
===================================================== */

document.querySelectorAll(

"button"

).forEach(button=>{

button.addEventListener("click",()=>{

if("vibrate" in navigator){

navigator.vibrate(20);

}

});

});


/* =====================================================
   IMAGE PRELOAD
===================================================== */

galleryImages.forEach(img=>{

const preload=new Image();

preload.src=img.src;

});


/* =====================================================
   PAGE READY
===================================================== */

console.clear();

console.log(

"%c❤️ Memories Loaded ❤️",

`

color:#ff6db3;

font-size:18px;

font-weight:bold;

`

);


/* =====================================================
   SCROLL PROGRESS
===================================================== */

const progressBar = document.createElement("div");

progressBar.id = "scrollProgress";

document.body.appendChild(progressBar);

window.addEventListener("scroll", () => {

    const scrollTop = window.scrollY;

    const height =

        document.documentElement.scrollHeight -

        window.innerHeight;

    const progress = (scrollTop / height) * 100;

    progressBar.style.width = progress + "%";

});


/* =====================================================
   TYPEWRITER EFFECT
===================================================== */

document.querySelectorAll(

".memory-card p"

).forEach(text => {

    const original = text.textContent;

    text.textContent = "";

    text.dataset.text = original;

});


const textObserver = new IntersectionObserver(

(entries) => {

entries.forEach(entry => {

if(!entry.isIntersecting) return;

const element = entry.target;

const content = element.dataset.text;

let index = 0;

const timer = setInterval(() => {

element.textContent += content[index];

index++;

if(index >= content.length){

clearInterval(timer);

}

},18);

textObserver.unobserve(element);

});

},

{

threshold:.5

}

);

document.querySelectorAll(

".memory-card p"

).forEach(el=>{

textObserver.observe(el);

});


/* =====================================================
   SAVE SCROLL POSITION
===================================================== */

window.addEventListener("beforeunload",()=>{

sessionStorage.setItem(

"memoriesScroll",

window.scrollY

);

});

window.addEventListener("load",()=>{

const position =

sessionStorage.getItem(

"memoriesScroll"

);

if(position){

window.scrollTo(

0,

Number(position)

);

}

});


/* =====================================================
   CONTINUE BUTTON
===================================================== */

if(continueButton){

continueButton.addEventListener("click",()=>{

continueButton.disabled = true;

continueButton.textContent =

"جاري تجهيز المفاجأة... ❤️";

setTimeout(()=>{

window.location.href =

"letter.html";

},900);

});

}


/* =====================================================
   END MESSAGE
===================================================== */

console.log(

"%c✨ Memories Page Ready ✨",

"color:#ffd6ef;font-size:16px;font-weight:bold;"

);


