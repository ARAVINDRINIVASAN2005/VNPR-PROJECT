/*=========================================================
    RECOGNITION.JS
=========================================================*/

document.addEventListener("DOMContentLoaded", () => {

    /*=====================================================
        SELECT ELEMENTS
    =====================================================*/

    const imageInput = document.getElementById("imageInput");
    const previewImage = document.getElementById("previewImage");
    const uploadForm = document.getElementById("uploadForm");
    const detectBtn = document.getElementById("detectBtn");

    // Result Elements
    const resultCard = document.getElementById("resultCard");
    const resultImage = document.getElementById("resultImage");
    const plateImage = document.getElementById("plateImage");
    const plateNumber = document.getElementById("plateNumber");
    const detectStatus = document.getElementById("detectStatus");
    const detectTime = document.getElementById("detectTime");

    // Loading
    const loadingContainer = document.getElementById("loadingContainer");


    /*=====================================================
        IMAGE PREVIEW
    =====================================================*/

    imageInput.addEventListener("change", () => {

    const file = imageInput.files[0];

    if (!file) return;

    // Hide previous detection result
    resultCard.style.display = "none";

    // Reset previous values
    plateNumber.textContent = "-";
    detectStatus.textContent = "-";
    detectTime.textContent = "-";

    resultImage.src = "";
    plateImage.src = "";

    const reader = new FileReader();

    reader.onload = function (event) {

        previewImage.src = event.target.result;

    };

    reader.readAsDataURL(file);

});


    /*=====================================================
        UPLOAD IMAGE
    =====================================================*/

    uploadForm.addEventListener("submit", function (e) {

        e.preventDefault();

        if (imageInput.files.length === 0) {

            alert("Please select a vehicle image.");

            return;

        }

        resultCard.style.display = "none";

        loadingContainer.style.display = "flex";

        detectBtn.disabled = true;

        detectBtn.innerText = "Analyzing...";

        const formData = new FormData(uploadForm);

        fetch("/upload", {

            method: "POST",

            body: formData

        })

        .then(response => response.json())

        .then(data => {

            loadingContainer.style.display = "none";

            detectBtn.disabled = false;

            detectBtn.innerText = "Detect Number Plate";

           if (!data.success) {

    resultCard.style.display = "block";

    plateNumber.textContent = "-";

    detectStatus.innerHTML =
        "🔴 <strong style='color:#dc3545;'>Detection Failed</strong>";

    detectTime.textContent = "-";

    alert(data.message);

    return;

}

            resultCard.style.display = "block";

            // Vehicle Image
            resultImage.src = data.image_url;

            // Cropped Plate Image
            if (plateImage && data.plate_image_url) {

                plateImage.src = data.plate_image_url;

            }

            // Plate Number
            plateNumber.textContent = data.plate_number;

            // Status
           detectStatus.innerHTML =
    "🟢 <strong style='color:#28a745;'>Detected Successfully</strong>";

            // Detection Time
            detectTime.textContent = data.detected_at;

        })

        .catch(error => {

            console.error(error);

            loadingContainer.style.display = "none";

            detectBtn.disabled = false;

            detectBtn.innerText = "Detect Number Plate";

            alert("Something went wrong.");

        });

    });


    /*=====================================================
        PAGE LOADED
    =====================================================*/

    console.log(
        "%cRecognition Page Loaded Successfully",
        "color:#8B0000;font-size:18px;font-weight:bold;"
    );

});