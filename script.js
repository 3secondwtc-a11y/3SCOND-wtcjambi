/* =====================================================
   WEBSITE CONFIGURATION
   GANTI LINK DI BAGIAN INI
===================================================== */

const WEBSITE_CONFIG = {

    // SHOP
    webShop:
        "https://3second.co.id/",

    tiktokShop:
        "https://www.tiktok.com/@3secondwtcjambi8",


    // CONTACT
    instagram:
        "https://www.instagram.com/3secondstorewtcbatanghari/",

    tiktok:
        "https://www.tiktok.com/@3secondwtcjambi8",

    whatsapp:
        "https://wa.me/6281313037505",

    email:
        "https://mail.google.com/mail/?view=cm&fs=1&to=3secondwtc@gmail.com",


    // GOOGLE MAPS
    maps:
        "https://share.google/EXLFcl6AS60x8zFut"

};


/* =====================================================
   SET LINKS
===================================================== */

// SHOP

document.getElementById("webShopLink").href =
    WEBSITE_CONFIG.webShop;

document.getElementById("webShopCard").href =
    WEBSITE_CONFIG.webShop;


document.getElementById("tiktokShopLink").href =
    WEBSITE_CONFIG.tiktokShop;

document.getElementById("tiktokShopCard").href =
    WEBSITE_CONFIG.tiktokShop;


// INSTAGRAM

document.getElementById("instagramLink").href =
    WEBSITE_CONFIG.instagram;

document.getElementById("instagramCard").href =
    WEBSITE_CONFIG.instagram;


// TIKTOK

document.getElementById("tiktokLink").href =
    WEBSITE_CONFIG.tiktok;

document.getElementById("tiktokCard").href =
    WEBSITE_CONFIG.tiktok;


// WHATSAPP

document.getElementById("whatsappLink").href =
    WEBSITE_CONFIG.whatsapp;

document.getElementById("whatsappCard").href =
    WEBSITE_CONFIG.whatsapp;


// EMAIL

document.getElementById("emailLink").href =
    WEBSITE_CONFIG.email;

document.getElementById("emailCard").href =
    WEBSITE_CONFIG.email;

document.getElementById("emailLink").target = "_blank";
document.getElementById("emailCard").target = "_blank";


// MAPS

document.getElementById("mapsLink").href =
    WEBSITE_CONFIG.maps;

document.getElementById("mapsButton").href =
    WEBSITE_CONFIG.maps;

document.getElementById("mapsLink").target = "_blank";
document.getElementById("mapsButton").target = "_blank";

/* =====================================================
   NAVBAR SCROLL EFFECT
===================================================== */

const navbar = document.getElementById("navbar");

window.addEventListener("scroll", function () {

    if (window.scrollY > 50) {

        navbar.classList.add("scrolled");

    } else {

        navbar.classList.remove("scrolled");

    }

});


/* =====================================================
   MOBILE MENU
===================================================== */

const menuToggle =
    document.getElementById("menuToggle");

const navMenu =
    document.getElementById("navMenu");


menuToggle.addEventListener("click", function () {

    navMenu.classList.toggle("active");

});


/* =====================================================
   CLOSE MOBILE MENU AFTER CLICK
===================================================== */

const navLinks =
    document.querySelectorAll(".nav-link");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navMenu.classList.remove("active");

    });

});


/* =====================================================
   AUTO YEAR FOOTER
===================================================== */

document.getElementById("year").textContent =
    new Date().getFullYear();


/* =====================================================
   SMOOTH SCROLL
===================================================== */

document.querySelectorAll('a[href^="#"]').forEach(
    function (anchor) {

        anchor.addEventListener("click", function (e) {

            const target =
                document.querySelector(
                    this.getAttribute("href")
                );

            if (!target) return;

            e.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });

        });

    }
);