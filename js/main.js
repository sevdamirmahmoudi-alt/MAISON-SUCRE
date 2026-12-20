
/* ==================================
   MAISON SUCRÉ
   GSAP ENTRANCE ANIMATIONS
================================== */

document.addEventListener("DOMContentLoaded", function () {

    // Check GSAP availability
    if (typeof gsap === "undefined") {
        return;
    }

    // Initial animation timeline
    const intro = gsap.timeline({
        defaults: {
            ease: "power3.out"
        }
    });

    // Logo animation
    intro.from(".logo", {
        y: -25,
        opacity: 0,
        duration: 0.8
    });

    // Navigation animation
    intro.from(".navigation a", {
        y: -15,
        opacity: 0,
        stagger: 0.1,
        duration: 0.6
    }, "-=0.5");

    // Header actions
    intro.from(".header-actions", {
        opacity: 0,
        x: 20,
        duration: 0.6
    }, "-=0.4");

    // Hero subtitle
    intro.from(".hero-subtitle", {
        y: 25,
        opacity: 0,
        duration: 0.7
    }, "-=0.2");

    // Hero title
    intro.from(".hero h1", {
        y: 45,
        opacity: 0,
        duration: 1
    }, "-=0.3");

    // Hero description
    intro.from(".hero-description", {
        y: 20,
        opacity: 0,
        duration: 0.7
    }, "-=0.5");

    // Hero button
    intro.from(".hero-btn", {
        y: 20,
        opacity: 0,
        duration: 0.7
    }, "-=0.4");

    // Hero image
    intro.from(".hero-image", {
        scale: 1.08,
        opacity: 0,
        duration: 1.4
    }, "-=1");

});
