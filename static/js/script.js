/*=========================================================
    VNPR - script.js
    PART 1
=========================================================*/

document.addEventListener("DOMContentLoaded", () => {

    /*====================================
        LOADER
    ====================================*/

    const loader = document.querySelector(".loader");

    window.addEventListener("load", () => {

        setTimeout(() => {

            loader.style.opacity = "0";

            loader.style.visibility = "hidden";

            loader.style.transition = "0.6s ease";

        }, 1200);

    });



    /*====================================
        STICKY NAVBAR
    ====================================*/

    const header = document.querySelector("header");

    window.addEventListener("scroll", () => {

        if (window.scrollY > 40) {

            header.style.background = "rgba(255,255,255,.96)";
            header.style.boxShadow = "0 10px 30px rgba(0,0,0,.08)";

        } else {

            header.style.background = "rgba(255,255,255,.88)";
            header.style.boxShadow = "0 2px 15px rgba(0,0,0,.05)";

        }

    });



    /*====================================
        COUNTER ANIMATION
    ====================================*/

    const counters = document.querySelectorAll(".counter");

    const speed = 100;

    const startCounter = () => {

        counters.forEach(counter => {

            const update = () => {

                const target = +counter.dataset.target;

                const count = +counter.innerText;

                const increment = Math.ceil(target / speed);

                if (count < target) {

                    counter.innerText = count + increment;

                    setTimeout(update, 20);

                } else {

                    counter.innerText = target;

                }

            };

            update();

        });

    };



    const statsSection = document.querySelector("#stats");

    let counterStarted = false;

    window.addEventListener("scroll", () => {

        if (!counterStarted &&
            window.scrollY >= statsSection.offsetTop - 300) {

            startCounter();

            counterStarted = true;

        }

    });



    /*====================================
        SMOOTH SCROLL
    ====================================*/

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function (e) {

            e.preventDefault();

            const target = document.querySelector(this.getAttribute("href"));

            if (target) {

                target.scrollIntoView({

                    behavior: "smooth"

                });

            }

        });

    });



    /*====================================
        ACTIVE NAVIGATION
    ====================================*/

    const sections = document.querySelectorAll("section");

    const navLinks = document.querySelectorAll(".nav-links a");

    window.addEventListener("scroll", () => {

        let current = "";

        sections.forEach(section => {

            const sectionTop = section.offsetTop - 150;

            const sectionHeight = section.clientHeight;

            if (pageYOffset >= sectionTop &&
                pageYOffset < sectionTop + sectionHeight) {

                current = section.getAttribute("id");

            }

        });

        navLinks.forEach(link => {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + current) {

                link.classList.add("active");

            }

        });

    });



    /*====================================
        SCROLL TO TOP BUTTON
    ====================================*/

    const topBtn = document.createElement("button");

    topBtn.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';

    topBtn.className = "top-btn";

    document.body.appendChild(topBtn);

    topBtn.style.display = "none";



    window.addEventListener("scroll", () => {

        if (window.scrollY > 500) {

            topBtn.style.display = "flex";

        } else {

            topBtn.style.display = "none";

        }

    });



    topBtn.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });



    /*====================================
        SIMPLE REVEAL EFFECT
    ====================================*/

    const revealElements = document.querySelectorAll(

        ".feature-card,.stat-card,.workflow-card,.tech-card"

    );



    const reveal = () => {

        revealElements.forEach(item => {

            const position = item.getBoundingClientRect().top;

            const screen = window.innerHeight - 100;

            if (position < screen) {

                item.classList.add("show");

            }

        });

    };



    window.addEventListener("scroll", reveal);

    reveal();

});
/*=========================================================
    MOBILE MENU
=========================================================*/

const menuBtn = document.querySelector(".menu-btn");
const navMenu = document.querySelector(".nav-links");

if(menuBtn){

    menuBtn.addEventListener("click",()=>{

        navMenu.classList.toggle("show-menu");

    });

}

/*=========================================================
    RIPPLE BUTTON EFFECT
=========================================================*/

const buttons = document.querySelectorAll("button");

buttons.forEach(btn=>{

    btn.addEventListener("click",function(e){

        const circle = document.createElement("span");

        const diameter = Math.max(this.clientWidth,this.clientHeight);

        const radius = diameter / 2;

        circle.style.width = circle.style.height = `${diameter}px`;

        circle.style.left = `${e.clientX - this.getBoundingClientRect().left - radius}px`;

        circle.style.top = `${e.clientY - this.getBoundingClientRect().top - radius}px`;

        circle.classList.add("ripple");

        const ripple = this.getElementsByClassName("ripple")[0];

        if(ripple){

            ripple.remove();

        }

        this.appendChild(circle);

    });

});


/*=========================================================
    HERO CARD PARALLAX
=========================================================*/

const hero = document.querySelector(".hero");
const glassCard = document.querySelector(".glass-card");

if(hero && glassCard){

hero.addEventListener("mousemove",(e)=>{

const x = (window.innerWidth/2 - e.pageX)/35;

const y = (window.innerHeight/2 - e.pageY)/35;

glassCard.style.transform =
`rotateY(${x}deg) rotateX(${-y}deg)`;

});

hero.addEventListener("mouseleave",()=>{

glassCard.style.transform =
"rotateY(0deg) rotateX(0deg)";

});

}


/*=========================================================
    FLOATING CARDS
=========================================================*/

const floatingCards =
document.querySelectorAll(".floating-card");

floatingCards.forEach((card,index)=>{

setInterval(()=>{

card.style.transform =
`translateY(${Math.sin(Date.now()/800+index)*10}px)`;

},30);

});


/*=========================================================
    PROGRESS BAR
=========================================================*/

const progress =
document.querySelector(".progress-fill");

if(progress){

window.addEventListener("load",()=>{

progress.style.width="0";

setTimeout(()=>{

progress.style.transition="2s ease";

progress.style.width="98%";

},600);

});

}


/*=========================================================
    TYPING EFFECT
=========================================================*/

const title =
document.querySelector(".hero-left h1 span");

if(title){

const text = "System";

title.innerHTML="";

let i=0;

function typing(){

if(i<text.length){

title.innerHTML+=text.charAt(i);

i++;

setTimeout(typing,120);

}

}

typing();

}


/*=========================================================
    HERO IMAGE FLOAT
=========================================================*/

const heroCard =
document.querySelector(".glass-card");

if(heroCard){

setInterval(()=>{

heroCard.animate([

{

transform:"translateY(0px)"

},

{

transform:"translateY(-10px)"

},

{

transform:"translateY(0px)"

}

],{

duration:3000,

iterations:1

});

},3000);

}


/*=========================================================
    CTA BUTTON ANIMATION
=========================================================*/

const ctaButton =
document.querySelector(".cta button");

if(ctaButton){

ctaButton.addEventListener("mouseenter",()=>{

ctaButton.style.letterSpacing="2px";

});

ctaButton.addEventListener("mouseleave",()=>{

ctaButton.style.letterSpacing="0px";

});

}


/*=========================================================
    CARD HOVER GLOW
=========================================================*/

const cards =
document.querySelectorAll(

".feature-card,.stat-card,.workflow-card,.tech-card"

);

cards.forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.boxShadow=
"0 20px 40px rgba(139,0,0,.18)";

});

card.addEventListener("mouseleave",()=>{

card.style.boxShadow="";

});

});


/*=========================================================
    RANDOM NUMBER PLATE DEMO
=========================================================*/

const plateBox =
document.querySelector(".plate-box");

if(plateBox){

const plates=[

"TN09AB4582",

"TN22CD8899",

"KA01MN2234",

"KL07AA7845",

"AP10XY9090",

"MH12FG4556"

];

setInterval(()=>{

const random=
plates[Math.floor(Math.random()*plates.length)];

plateBox.innerHTML=random;

},4000);

}


/*=========================================================
    CONSOLE MESSAGE
=========================================================*/

console.log(

"%cVNPR System Loaded Successfully",

"color:#8B0000;font-size:18px;font-weight:bold;"

);

console.log(

"Developed by Aravind Srinivasan"

);