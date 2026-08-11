/*=========================================================
    DASHBOARD.JS - PART 1
=========================================================*/

document.addEventListener("DOMContentLoaded", () => {

    /*=====================================================
        CHART.JS
    =====================================================*/
const chartCanvas = document.getElementById("vehicleChart");
if (chartCanvas) {

    fetch("/dashboard-data")

        .then(response => response.json())

        .then(chartData => {

            const ctx = chartCanvas.getContext("2d");

            new Chart(ctx, {

                type: "line",

                data: {

                    labels: chartData.labels,

                    datasets: [{

                        label: "Vehicle Detection",

                        data: chartData.values,

                        borderColor: "#8B0000",

                        backgroundColor: "rgba(139,0,0,.15)",

                        fill: true,

                        tension: 0.4,

                        borderWidth: 3,

                        pointRadius: 5,

                        pointBackgroundColor: "#8B0000"

                    }]

                },

                options: {

                    responsive: true,

                    maintainAspectRatio: false,

                    plugins: {

                        legend: {

                            display: false

                        }

                    }

                }

            });

        });

}
   

    /*=====================================================
        CARD HOVER EFFECT
    =====================================================*/

    const cards = document.querySelectorAll(

        ".card,.chart-card,.accuracy-card,.recent-card,.activity-card,.status-card"

    );

    cards.forEach(card=>{

        card.addEventListener("mouseenter",()=>{

            card.style.transform="translateY(-8px)";

        });

        card.addEventListener("mouseleave",()=>{

            card.style.transform="translateY(0)";

        });

    });

    /*=====================================================
        SEARCH BOX
    =====================================================*/

    const searchInput = document.querySelector(".search-box input");

    if(searchInput){

        searchInput.addEventListener("keyup",()=>{

            console.log(

                "Searching:",

                searchInput.value

            );

        });

    }

    /*=====================================================
        NOTIFICATION
    =====================================================*/

    const notification = document.querySelector(".notification");

    if(notification){

        notification.addEventListener("click",()=>{

            alert("No new notifications.");

        });

    }

});
/*=========================================================
    DASHBOARD.JS - PART 2
=========================================================*/

/*=====================================================
    ANIMATED COUNTERS
=====================================================*/

const dashboardCounters = document.querySelectorAll(".card h2");

dashboardCounters.forEach(counter => {

    const targetText = counter.innerText;

    const target = parseFloat(targetText.replace(/[^0-9.]/g, ""));

    if (!isNaN(target)) {

        let count = 0;
        const increment = target / 80;

        const updateCounter = () => {

            if (count < target) {

                count += increment;

                if (targetText.includes("%")) {
                    counter.innerText = Math.ceil(count) + "%";
                } else {
                    counter.innerText = Math.ceil(count).toLocaleString();
                }

                requestAnimationFrame(updateCounter);

            } else {

                counter.innerText = targetText;

            }

        };

        updateCounter();

    }

});


/*=====================================================
    STORAGE BAR ANIMATION
=====================================================*/

window.addEventListener("load", () => {

    document.querySelectorAll(".progress-fill").forEach(bar => {

        const finalWidth = bar.style.width || getComputedStyle(bar).width;

        bar.style.width = "0";

        setTimeout(() => {

            bar.style.transition = "width 1.8s ease";

            if (bar.classList.contains("storage-fill")) {

                bar.style.width = "78%";

            }

            if (bar.classList.contains("database-fill")) {

                bar.style.width = "52%";

            }

        }, 400);

    });

});


/*=====================================================
    LIVE CLOCK
=====================================================*/

const pageTitle = document.querySelector(".topbar p");

function updateClock() {

    if (!pageTitle) return;

    const now = new Date();

    const time = now.toLocaleTimeString([], {

        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"

    });

    pageTitle.innerHTML = "System Time : " + time;

}

setInterval(updateClock, 1000);

updateClock();


/*=====================================================
    SIDEBAR ACTIVE EFFECT
=====================================================*/

const sidebarItems = document.querySelectorAll(".sidebar li");

sidebarItems.forEach(item => {

    item.addEventListener("click", () => {

        sidebarItems.forEach(i => i.classList.remove("active"));

        item.classList.add("active");

    });

});


/*=====================================================
    RECENT ACTIVITY AUTO UPDATE
=====================================================*/

const activities = [

    "Vehicle recognized successfully.",
    "Database synchronized.",
    "OCR process completed.",
    "System backup created.",
    "Camera connection verified.",
    "Blacklisted vehicle detected.",
    "Daily analytics updated."

];

const activityText = document.querySelector(".activity p");

if (activityText) {

    setInterval(() => {

        const random = Math.floor(Math.random() * activities.length);

        activityText.innerHTML = activities[random];

    }, 5000);

}


/*=====================================================
    STATUS PULSE
=====================================================*/

const onlineStatus = document.querySelector(".online");

if (onlineStatus) {

    setInterval(() => {

        onlineStatus.style.opacity = ".5";

        setTimeout(() => {

            onlineStatus.style.opacity = "1";

        }, 500);

    }, 1200);

}


/*=====================================================
    RANDOM ALERT COUNT
=====================================================*/

const alertCard = document.querySelectorAll(".card h2")[3];

if (alertCard) {

    setInterval(() => {

        const alerts = Math.floor(Math.random() * 10);

        alertCard.innerHTML = alerts.toString().padStart(2, "0");

    }, 8000);

}


/*=====================================================
    PAGE FADE IN
=====================================================*/

document.body.style.opacity = "0";

window.addEventListener("load", () => {

    document.body.style.transition = "opacity .6s ease";

    document.body.style.opacity = "1";

});


/*=====================================================
    CONSOLE MESSAGE
=====================================================*/

console.log(
    "%cVNPR Dashboard Loaded Successfully",
    "color:#8B0000;font-size:18px;font-weight:bold;"
);

console.log("Developed by Aravind Srinivasan");