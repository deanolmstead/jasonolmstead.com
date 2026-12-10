$(document).ready(function(){

    /* ==========================================================================
       Logo (case study): hovering the logomark slides in the name pill
       ========================================================================== */
    $(".logomark").hover(function() {
        $(".logo").addClass("active");
    });
    $(".logo").mouseleave(function() {
        $(".logo").removeClass("active");
    });

    /* ==========================================================================
       Menu
       State hooks: body.menu-open, html.no-scroll, .menu-wrapper.active
       ========================================================================== */
    function toggleMenu() {
        $("body").toggleClass("menu-open");
        $("html").toggleClass("no-scroll");
        $(".menu-wrapper").toggleClass("active").removeClass("no-animation");
    }

    $(".menu").click(toggleMenu);
    $(".menu-wrapper .menu-links a").click(toggleMenu);

    // Keyboard: Enter / Space opens the menu
    $(".menu").on("keydown", function(e) {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggleMenu();
        }
    });

    /* ==========================================================================
       Nav submenu (case study)
       ========================================================================== */
    $(".show-submenu .open-submenu").hover(function() {
        $(".submenu").addClass("active");
        $(".nav-menu a").addClass("active");
    });
    $(".submenu, .show-submenu").on("mouseleave click", function() {
        $(".submenu").removeClass("active");
        $(".nav-menu a").removeClass("active");
    });

    /* ==========================================================================
       Email copy
       State hook: .email-button.active swaps the label to "Email Copied"
       ========================================================================== */
    function copyText(text) {
        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(text);
        } else {
            var tempTextarea = $("<textarea>");
            $("body").append(tempTextarea);
            tempTextarea.val(text).select();
            document.execCommand("copy");
            tempTextarea.remove();
        }
    }

    $(".email-button").click(function() {
        copyText($(".email-copy").text());
        $(this).toggleClass("active");
    });
    $(".email-button").mouseleave(function() {
        $(this).removeClass("active");
    });

    $(".email-icon").click(function()   { copyText($(".icon-copy").text()); });
    $(".email-footer").click(function() { copyText($(".footer-copy").text()); });

    /* ==========================================================================
       Project Transition
       Hover: .slide-transition.peek.active   Click: full wipe, then navigate
       ========================================================================== */
    $(".link").hover(function() {
        $(".slide-transition.peek").addClass("active");
    });
    $(".link").mouseleave(function() {
        $(".slide-transition.peek").removeClass("active");
    });

    $(".link").click(function(e) {
        var url = $(this).attr("href");
        if (!url || url === "#") return;
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.which === 2) return; // new-tab clicks

        e.preventDefault();
        var delay = 1000; // matches the wipe animation

        $(this).addClass("active");
        $("body").addClass("no-overflow");
        $(".slide-transition").addClass("active");

        setTimeout(function() {
            window.location.href = url;
        }, delay);
    });

    // Back button restores the page mid-wipe from cache; reset it
    $(window).on("pageshow", function(e) {
        if (!e.originalEvent.persisted) return;
        $(".link").removeClass("active");
        $("body").removeClass("no-overflow");
        $(".slide-transition").removeClass("active");
    });

    // Case study: clear the entrance wipe after it plays
    setTimeout(function(){
        $(".view-project .slide-transition").removeClass("active");
    }, 3000);

    /* ==========================================================================
       Ambient Video
       <video data-inview-video> plays only while on screen.
       State hook: video.is-playing. Skipped for reduced motion.
       ========================================================================== */
    var inviewVideos = document.querySelectorAll("[data-inview-video]");
    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (inviewVideos.length && !reduceMotion && "IntersectionObserver" in window) {
        var videoObserver = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                var video = entry.target;
                if (entry.isIntersecting) {
                    var p = video.play();
                    if (p && p.catch) p.catch(function() {}); // autoplay blocked (Low Power Mode)
                    $(video).addClass("is-playing");
                } else {
                    video.pause();
                    $(video).removeClass("is-playing");
                }
            });
        }, { threshold: 0.1 });

        inviewVideos.forEach(function(v) { videoObserver.observe(v); });
    }

    /* ==========================================================================
       Carousel Fullscreen
       While open, the carousel moves to a .fullscreen-holder at the end of
       <body> (outside Locomotive's transforms) and a placeholder holds its
       spot. Locomotive is paused while open.
       State hooks: html.is-flickity-fullscreen, html.is-veil-on,
                    .carousel.is-fullscreen, .carousel.is-closing
       ========================================================================== */
    function getLoco() {
        if (typeof locoScroll !== "undefined") return locoScroll; // set in loco.js
        return null;
    }

    // Keep in sync with --fullscreen-fade in main.css
    var fullscreenFade = 220;

    $('<div class="fullscreen-veil" aria-hidden="true"></div>').appendTo("body");

    // Smooth mode only: zero the hidden native scroll the browser adds on focus
    function resetNativeScroll() {
        if (!$("html").hasClass("has-scroll-smooth")) return;
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
    }

    function initCarouselFullscreen() {
        $(".flickity-enabled").each(function() {
            var carousel = Flickity.data(this);
            if (!carousel) return;

            var $carousel = $(this);
            var $project = $carousel.closest(".project-wrap");
            var $placeholder = null;
            var $holder = null;
            var isFading = false;

            // Flickity skips resize() mid-slide, which collapsed the viewport
            function forceResize() {
                carousel.isAnimating = false;
                carousel.isDragging = false;
                carousel.resize();
            }

            // Expand button sits after the pagination dots
            if (carousel.viewFullscreenButton) {
                $carousel.find(".flickity-page-dots").append(carousel.viewFullscreenButton.element);
            }

            // Wrap the plugin's open/close (buttons and Esc call these) to add the fade
            var openFullscreen = carousel.viewFullscreen;
            var closeFullscreen = carousel.exitFullscreen;

            carousel.viewFullscreen = function() {
                if (isFading || carousel.isFullscreen) return;
                isFading = true;
                $("html").addClass("is-veil-on");
                setTimeout(function() {
                    $placeholder = $('<div class="carousel-placeholder"></div>')
                        .css("height", $carousel.outerHeight())
                        .insertBefore($carousel);
                    $holder = $("<div></div>")
                        .addClass($project.attr("class"))
                        .addClass("is-inview fullscreen-holder")
                        .appendTo("body")
                        .append($carousel);
                    openFullscreen.call(carousel);
                    forceResize();
                    resetNativeScroll();
                    isFading = false;
                }, fullscreenFade);
            };

            carousel.exitFullscreen = function() {
                if (isFading || !carousel.isFullscreen) return;
                isFading = true;
                $carousel.addClass("is-closing");
                setTimeout(function() {
                    closeFullscreen.call(carousel);
                    $carousel.removeClass("is-closing");
                    if ($placeholder) {
                        $placeholder.replaceWith($carousel);
                        $placeholder = null;
                    }
                    if ($holder) {
                        $holder.remove();
                        $holder = null;
                    }
                    forceResize();
                    resetNativeScroll();
                    requestAnimationFrame(function() {
                        $("html").removeClass("is-veil-on");
                        isFading = false;
                    });
                }, fullscreenFade);
            };

            carousel.on("fullscreenChange", function(isFullscreen) {
                resetNativeScroll();
                var loco = getLoco();
                if (!loco) return;
                if (isFullscreen) {
                    loco.stop();
                } else {
                    loco.start();
                }
            });
        });
    }

    // Carousels build on window load; run now if that already happened
    /* ==========================================================================
       Contact in view
       Locomotive calls this as Contact (data-scroll-call="contact") enters
       and leaves. State hook: html.is-contact-inview (fades the About glow)
       ========================================================================== */
    // loco.js creates Locomotive on a short delay, so wait for it
    var scrollCallTries = 0;
    function initScrollCalls() {
        var loco = getLoco();
        if (!loco) {
            if (scrollCallTries++ < 50) setTimeout(initScrollCalls, 100);
            return;
        }
        loco.on("call", function(name, way) {
            if (name === "contact") {
                $("html").toggleClass("is-contact-inview", way === "enter");
            }
        });
    }

    function onLoad() {
        initCarouselFullscreen();
        initScrollCalls();
    }

    if (document.readyState === "complete") {
        onLoad();
    } else {
        $(window).on("load", onLoad);
    }

});
