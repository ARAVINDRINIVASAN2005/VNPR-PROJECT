/*=========================================================
    DATABASE.JS
=========================================================*/

document.addEventListener("DOMContentLoaded", () => {

    console.log(
        "%cVNPR Database Loaded Successfully",
        "color:#8B0000;font-size:20px;font-weight:bold;"
    );

    /*=====================================================
        PAGE FADE-IN
    =====================================================*/

    document.body.style.opacity = "0";

    window.addEventListener("load", () => {

        document.body.style.transition = "opacity .5s ease";

        document.body.style.opacity = "1";

    });

    /*=====================================================
        IMAGE PREVIEW MODAL
    =====================================================*/

    const modal = document.getElementById("imageModal");

    const modalImage = document.getElementById("modalImage");

    const closeModal = document.getElementById("closeModal");

    const vehicleImages =
        document.querySelectorAll(".vehicle-image");

    if (modal && modalImage) {

        vehicleImages.forEach(image => {

            image.addEventListener("click", () => {

                modal.classList.add("show");

                modalImage.src = image.src;

            });

        });

    }

    if (closeModal && modal) {

        closeModal.addEventListener("click", () => {

            modal.classList.remove("show");

        });

    }

    if (modal) {

        modal.addEventListener("click", (e) => {

            if (e.target === modal) {

                modal.classList.remove("show");

            }

        });

    }

    document.addEventListener("keydown", (e) => {

        if (e.key === "Escape" && modal) {

            modal.classList.remove("show");

        }

    });
        /*=====================================================
        BULK SELECTION
    =====================================================*/

    const selectAll = document.getElementById("selectAll");

    const checkboxes = document.querySelectorAll(".recordCheckbox");

    const selectedCount = document.getElementById("selectedCount");

    function updateCounter() {

        if (!selectedCount) return;

        const selected = document.querySelectorAll(
            ".recordCheckbox:checked"
        );

        selectedCount.textContent =
            selected.length + " Selected";

    }

    if (selectAll) {

        selectAll.addEventListener("change", () => {

            checkboxes.forEach(box => {

                box.checked = selectAll.checked;

            });

            updateCounter();

        });

    }

    checkboxes.forEach(box => {

        box.addEventListener("change", updateCounter);

    });

    updateCounter();


    /*=====================================================
        DELETE SELECTED RECORDS
    =====================================================*/

    const deleteSelectedBtn =
        document.getElementById("deleteSelected");

    if (deleteSelectedBtn) {

        deleteSelectedBtn.addEventListener("click", () => {

            const selected =
                document.querySelectorAll(
                    ".recordCheckbox:checked"
                );

            if (selected.length === 0) {

                alert("Please select at least one record.");

                return;

            }

            if (!confirm(
                "Are you sure you want to delete the selected records?"
            )) {

                return;

            }

            const ids = [];

            selected.forEach(box => {

                ids.push(parseInt(box.value));

            });

            fetch("/delete-selected", {

                method: "POST",

                headers: {

                    "Content-Type": "application/json"

                },

                body: JSON.stringify({

                    ids: ids

                })

            })

            .then(response => response.json())

            .then(data => {

                if (data.success) {

                    location.reload();

                }

                else {

                    alert("Failed to delete records.");

                }

            })

            .catch(error => {

                console.error(error);

                alert("Server Error.");

            });

        }); 
    }

            /*=====================================================
        DATABASE ANALYTICS CHART
    =====================================================*/

    const chartCanvas = document.getElementById("databaseChart");

    if (chartCanvas) {

        fetch("/database-chart-data")

            .then(response => response.json())

            .then(chartData => {

                const ctx = chartCanvas.getContext("2d");

                new Chart(ctx, {

                    type: "line",

                    data: {

                        labels: chartData.labels,

                        datasets: [{

                            label: "Vehicle Detections",

                            data: chartData.values,

                            borderColor: "#8B0000",

                            backgroundColor: "rgba(139, 0, 0, 0.15)",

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

                        },

                        scales: {

                            y: {

                                beginAtZero: true,

                                ticks: {

                                    precision: 0

                                }

                            }

                        }

                    }

                });

            })

            .catch(error => {

                console.error("Chart Error:", error);

            });

    }

});
