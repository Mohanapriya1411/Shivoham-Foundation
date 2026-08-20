/* =========================================================
   SHIVOHAM FOUNDATION — GALLERY JS
   Continuous Slider + Hover Pause + Individual Photo View
========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    const slider = document.getElementById("gallerySlider");
    const lightbox = document.getElementById("galleryLightbox");
    const lightboxImage = document.getElementById("galleryLightboxImage");
    const closeButton = document.getElementById("galleryLightboxClose");

    if (!slider || !lightbox || !lightboxImage || !closeButton) {
        console.error("Gallery elements not found.");
        return;
    }


    /* =====================================================
       EYE ICON — OPEN ONLY CLICKED PHOTO
    ===================================================== */

    const eyeButtons = slider.querySelectorAll(".gallery__eye");

    eyeButtons.forEach(function (button) {

        button.addEventListener("click", function (event) {

            event.preventDefault();
            event.stopPropagation();

            const galleryItem =
                button.closest(".gallery__single");

            if (!galleryItem) return;

            const image =
                galleryItem.querySelector("img");

            if (!image) return;


            /* Load only clicked image */

            lightboxImage.src =
                image.currentSrc || image.src;

            lightboxImage.alt =
                image.alt || "Shivoham Foundation Photo";


            /* Open lightbox */

            lightbox.classList.add("active");

            lightbox.setAttribute(
                "aria-hidden",
                "false"
            );


            /* Pause slider */

            slider.style.animationPlayState =
                "paused";


            /* Disable page scrolling */

            document.body.style.overflow =
                "hidden";

        });

    });


    /* =====================================================
       CLOSE LIGHTBOX
    ===================================================== */

    function closeGallery() {

        lightbox.classList.remove("active");

        lightbox.setAttribute(
            "aria-hidden",
            "true"
        );


        /* Resume slider */

        slider.style.animationPlayState =
            "running";


        /* Enable page scrolling */

        document.body.style.overflow = "";


        /* Clear image after animation */

        setTimeout(function () {

            if (
                !lightbox.classList.contains("active")
            ) {
                lightboxImage.removeAttribute("src");
            }

        }, 300);

    }


    /* =====================================================
       CLOSE BUTTON
    ===================================================== */

    closeButton.addEventListener(
        "click",
        function (event) {

            event.preventDefault();
            event.stopPropagation();

            closeGallery();

        }
    );


    /* =====================================================
       CLICK OUTSIDE IMAGE
    ===================================================== */

    lightbox.addEventListener(
        "click",
        function (event) {

            if (
                event.target === lightbox
            ) {
                closeGallery();
            }

        }
    );


    /* =====================================================
       ESC KEY
    ===================================================== */

    document.addEventListener(
        "keydown",
        function (event) {

            if (
                event.key === "Escape" &&
                lightbox.classList.contains("active")
            ) {
                closeGallery();
            }

        }
    );


    /* =====================================================
       PREVENT IMAGE DRAG
    ===================================================== */

    lightboxImage.addEventListener(
        "dragstart",
        function (event) {

            event.preventDefault();

        }
    );


    /* =====================================================
       PAUSE SLIDER WHILE MOUSE IS OVER GALLERY
    ===================================================== */

    slider.addEventListener(
        "mouseenter",
        function () {

            if (
                !lightbox.classList.contains("active")
            ) {
                slider.style.animationPlayState =
                    "paused";
            }

        }
    );


    slider.addEventListener(
        "mouseleave",
        function () {

            if (
                !lightbox.classList.contains("active")
            ) {
                slider.style.animationPlayState =
                    "running";
            }

        }
    );


});