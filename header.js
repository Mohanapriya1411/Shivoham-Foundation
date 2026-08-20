// =========================================================
// COMMON NAVIGATION ACTIVE LINK
// =========================================================

document.addEventListener("DOMContentLoaded", function () {

    const currentPage =
        window.location.pathname
            .split("/")
            .pop()
            .toLowerCase() || "index.html";

    const navLinks = document.querySelectorAll(
        ".main-nav > a, .main-nav .nav-dropdown > a"
    );

    navLinks.forEach(function (link) {

        const href = link.getAttribute("href");

        if (!href || href === "#") {
            return;
        }

        const linkPage =
            href
                .split("#")[0]
                .split("/")
                .pop()
                .toLowerCase();

        // Remove existing active class
        link.classList.remove("active");

        // =================================================
        // HOME
        // =================================================

        if (
            (currentPage === "" || currentPage === "index.html") &&
            (linkPage === "" || linkPage === "index.html")
        ) {
            link.classList.add("active");
        }

        // =================================================
        // SERVICES
        // =================================================

        else if (
            currentPage === "service.html" &&
            linkPage === "service.html"
        ) {
            link.classList.add("active");
        }

        // =================================================
        // OTHER PAGES
        // =================================================

        else if (linkPage === currentPage) {
            link.classList.add("active");
        }

    });

});