/* =========================================================
   SHIVOHAM FOUNDATION
   COMMON FOOTER JAVASCRIPT
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    const backTop =
        document.getElementById("footerBackTop");

    const whatsapp =
        document.getElementById("whatsappWidget");


    /* =====================================================
       BACK TO TOP
       ===================================================== */

    function updateBackTop() {

        if (!backTop) return;

        if (window.scrollY > 450) {

            backTop.classList.add("show");

        } else {

            backTop.classList.remove("show");

        }
    }


    window.addEventListener(
        "scroll",
        updateBackTop,
        { passive: true }
    );


    updateBackTop();


    /* =====================================================
       SMOOTH BACK TO TOP
       ===================================================== */

    if (backTop) {

        backTop.addEventListener(
            "click",
            function () {

                window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                });

            }
        );

    }


    /* =====================================================
       YAGNA SECTION LINKS
       ===================================================== */

    document.querySelectorAll(
        '.footer-links a[href*="#"]'
    ).forEach(function (link) {

        link.addEventListener(
            "click",
            function () {

                const href =
                    this.getAttribute("href");

                if (!href) return;

                const parts =
                    href.split("#");

                if (parts.length !== 2) return;

                const targetId =
                    parts[1];

                const target =
                    document.getElementById(targetId);

                if (!target) return;

                setTimeout(function () {

                    target.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });

                }, 50);

            }
        );

    });


    /* =====================================================
       WHATSAPP DIRECT CHAT
       ===================================================== */

    if (whatsapp) {

        whatsapp.addEventListener(
            "click",
            function () {

                const phone =
                    "919944400815";

                const message =
                    "Hello Shivoham Foundation, I would like to know more.";

                const whatsappURL =
                    "https://wa.me/" +
                    phone +
                    "?text=" +
                    encodeURIComponent(message);

                window.open(
                    whatsappURL,
                    "_blank",
                    "noopener,noreferrer"
                );

            }
        );

    }

});