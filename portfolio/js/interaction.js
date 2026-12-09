$(document).ready(function(){

    /* ==========================================================================
       Logo
       Hovering the logomark slides the name pill in (.logo.active)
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
        $(".menu-overlay").toggleClass("active");
    }

    $(".menu, .menu-overlay").click(toggleMenu);

    // A11Y: the menu icon now opens with Enter / Space too
    $(".menu").on("keydown", function(e) {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggleMenu();
        }
    });

    // CLEANUP: was a long nth-child(1)…nth-child(5) selector; this catches every menu link
    $(".menu-wrapper .menu-links a").click(toggleMenu);

    /* ==========================================================================
       Email copy
       CLEANUP: three copy-pasted handlers → one function.
       Uses the modern clipboard API, falls back to the old textarea trick.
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

    // Contact button: .email-button.active swaps the label to "Email Copied"
    $(".email-button").click(function() {
        copyText($(".email-copy").text());
        $(this).toggleClass("active");
    });
    $(".email-button").mouseleave(function() {
        $(this).removeClass("active");
    });

    // Menu + footer envelope icons
    $(".email-icon").click(function()   { copyText($(".icon-copy").text()); });
    $(".email-footer").click(function() { copyText($(".footer-copy").text()); });

    /* ==========================================================================
       Project Transition
       Hover: .slide-transition.peek.active (the sliver that peeks in)
       Click: .slide-transition.active (full wipe), then go to the link's href

       FIX: there were two click handlers on .link. The new one targeted
       .page-transition, which doesn't exist on the page, so the wipe came
       from the old handler by accident. Merged into one.
       ========================================================================== */
    $(".link").hover(function() {
        $(".slide-transition.peek").addClass("active");
    });
    $(".link").mouseleave(function() {
        $(".slide-transition.peek").removeClass("active");
    });

    $(".link").click(function(e) {
        var url = $(this).attr("href");

        // No real href? Do nothing rather than navigate to "undefined"
        if (!url || url === "#") return;

        // Let cmd/ctrl/shift-click and middle-click open a new tab normally
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.which === 2) return;

        e.preventDefault();
        var delay = 1000; // match this to the wipe animation length

        $(this).addClass("active");
        $("body").addClass("no-overflow");
        $(".slide-transition").addClass("active");

        setTimeout(function() {
            window.location.href = url;
        }, delay);
    });

    // Back button: the browser may restore this page mid-wipe from cache; reset it
    // FIX: pageshow also fires on every normal load, so without the "persisted"
    // check it killed the case study's entrance screen (ROLE / Virtual Tabletop)
    // the moment the page opened. persisted = true only for a Back-button restore.
    $(window).on("pageshow", function(e) {
        if (!e.originalEvent.persisted) return;
        $(".link").removeClass("active");
        $("body").removeClass("no-overflow");
        $(".slide-transition").removeClass("active");
    });

    // Case study pages: clear the entrance wipe after it plays
    setTimeout(function(){
        $(".view-project .slide-transition").removeClass("active");
    }, 3000);

    /* ==========================================================================
       Ambient Video
       Any <video data-inview-video> plays only while on screen, pauses when
       scrolled away. State hook: video.is-playing (e.g. fade it in with CSS).
       Skipped for reduced motion; the poster frame shows instead.
       IntersectionObserver reads Locomotive's transforms, no extra setup.
       ========================================================================== */
    var inviewVideos = document.querySelectorAll("[data-inview-video]");
    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (inviewVideos.length && !reduceMotion && "IntersectionObserver" in window) {
        var videoObserver = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                var video = entry.target;
                if (entry.isIntersecting) {
                    // play() returns a promise; ignore it if autoplay is blocked (Low Power Mode)
                    var p = video.play();
                    if (p && p.catch) p.catch(function() {});
                    $(video).addClass("is-playing");
                } else {
                    video.pause();
                    $(video).removeClass("is-playing");
                }
            });
        }, { threshold: 0.1 }); // starts once 10% of the video is visible

        inviewVideos.forEach(function(v) { videoObserver.observe(v); });
    }

    /* ==========================================================================
       Carousel Fullscreen
       Plugin: flickity_fullscreen (css + js), turned on with "fullscreen": true
       in each carousel's data-flickity options.
       While open, the carousel is moved out to the end of <body> (into a
       .fullscreen-holder that copies its project's classes, so the CSS still
       applies), and a same-height placeholder keeps its spot in the page.
       That way Locomotive's transforms never have to be switched off and
       the page behind never moves or needs re-measuring.
       Locomotive is paused while open so the page can't scroll behind it.
       State hooks: html.is-flickity-fullscreen (plugin), html.is-veil-on
       ========================================================================== */
    function getLoco() {
        // loco.js creates the LocomotiveScroll instance; this finds it by its usual names
        if (typeof locoScroll !== "undefined") return locoScroll;
        if (typeof scroll !== "undefined" && scroll && typeof scroll.stop === "function") return scroll;
        return null;
    }

    // Fade timing: keep in sync with --fullscreen-fade in main.css
    var fullscreenFade = 220;

    // Veil: a page-colored layer that fades in over the page before the
    // gallery opens, and fades out after it closes, so the carousel moving
    // out of and back into the page is never seen.
    // State hook: html.is-veil-on
    var $veil = $('<div class="fullscreen-veil" aria-hidden="true"></div>').appendTo("body");

    // The browser sometimes scrolls the page natively (focus, layout changes).
    // With Locomotive in smooth mode that hidden scroll stacks on top of its
    // own and shifts everything up, so it's zeroed at each step of open/close.
    // Smooth mode only: on phones the native scroll is the real one.
    function resetNativeScroll() {
        if (!$("html").hasClass("has-scroll-smooth")) return;
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
    }

    // Runs once every data-flickity carousel is built (after page load).
    // FIX: jQuery's ready runs slightly late, so on a fast or cached load the
    // window "load" event could fire first and this would never run, leaving
    // the fullscreen without its fade, pause and fixes. Now it checks first.
    function initCarouselFullscreen() {
        $(".flickity-enabled").each(function() {
            var carousel = Flickity.data(this);
            if (!carousel) return;

            var $carousel = $(this);
            var $project = $carousel.closest(".project-wrap");
            var $placeholder = null;
            var $holder = null;
            var isFading = false;

            // FIX (the "collapsed carousel" bug): Flickity skips resize() while
            // a slide is still animating. Opening or closing fullscreen mid-slide
            // left the viewport with no height, so the screens vanished and the
            // project details slid up under the title. Stop the slide animation
            // first so the resize always runs; it snaps to the current slide.
            function forceResize() {
                carousel.isAnimating = false;
                carousel.isDragging = false;
                carousel.resize();
            }

            // Expand button sits inline after the pagination dots,
            // so it lines up on every carousel regardless of dot count
            if (carousel.viewFullscreenButton) {
                $carousel.find(".flickity-page-dots").append(carousel.viewFullscreenButton.element);
            }

            // Wrap the plugin's open/close so they fade.
            // The expand/close buttons and the Esc key all call these.
            var openFullscreen = carousel.viewFullscreen;
            var closeFullscreen = carousel.exitFullscreen;

            // Open: veil fades in, then the gallery appears and fades its content in
            carousel.viewFullscreen = function() {
                if (isFading || carousel.isFullscreen) return;
                isFading = true;
                $("html").addClass("is-veil-on");
                setTimeout(function() {
                    // Hold the carousel's spot so the page layout doesn't change
                    $placeholder = $('<div class="carousel-placeholder"></div>')
                        .css("height", $carousel.outerHeight())
                        .insertBefore($carousel);
                    // Move it outside Locomotive's transformed sections
                    $holder = $("<div></div>")
                        .addClass($project.attr("class"))
                        .addClass("is-inview fullscreen-holder")
                        .appendTo("body")
                        .append($carousel);
                    openFullscreen.call(carousel);
                    forceResize();
                    // FIX: the plugin focuses the gallery after opening, which can
                    // scroll the page behind it. Zero it once that's happened.
                    resetNativeScroll();
                    isFading = false;
                }, fullscreenFade);
            };

            // Close: gallery fades out (.is-closing), closes, moves back into
            // its spot in the page, then the veil fades away
            carousel.exitFullscreen = function() {
                if (isFading || !carousel.isFullscreen) return;
                isFading = true;
                $carousel.addClass("is-closing");
                setTimeout(function() {
                    closeFullscreen.call(carousel);
                    $carousel.removeClass("is-closing");
                    // Back where it came from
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
                // FIX: opening fullscreen focuses the carousel, and the browser
                // natively scrolls the page to it. With Locomotive (smooth mode),
                // that hidden native scroll stacks on top of Locomotive's own,
                // so the page came back shifted up after closing.
                // Reset it both ways. Smooth mode only: on phones the native
                // scroll is the real one and must be left alone.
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

    if (document.readyState === "complete") {
        initCarouselFullscreen();
    } else {
        $(window).on("load", initCarouselFullscreen);
    }

    /* ==========================================================================
       LEGACY: none of the elements below exist on index.html
       (.panel, .icon-info shown, .toggle, .about-preview-*, .nav-item, .submenu).
       Kept in case the case study pages use them. If they don't, delete
       this whole block.

       WATCH OUT: the panel handlers bind to .icon-arrow.right / .up,
       and the hero arrow, the Case Study buttons and back-to-top all
       carry those classes. Harmless while no .panel exists, but it
       will fire if you ever add one.
       ========================================================================== */

    // Panels
    $(".button-round .icon-plus").click(function() {
        $(".panel-full").addClass("active");
        $("body").addClass("no-overflow");
    });
    $(".icon-close, .close").click(function() {
        $(".panel").removeClass("active");
        $("body").removeClass("no-overflow");
    });
    $(".icon-arrow.right").click(function() {
        $(".panel-left").addClass("active");
        $("body").addClass("no-overflow");
    });
    $(".icon-arrow.left").click(function() {
        $(".panel-right").addClass("active");
        $("body").addClass("no-overflow");
    });
    $(".icon-arrow.down").click(function() {
        $(".panel-down").addClass("active");
        $("body").addClass("no-overflow");
        // REMOVED: toggled html.is-flickity-fullscreen, which the fullscreen
        // carousels now use; it would have switched off Locomotive's transforms
    });
    $(".icon-arrow.up").click(function() {
        $(".panel-up").addClass("active");
        $("body").addClass("no-overflow");
    });

    // Carousel info icon
    $(".icon-info").hover(function() {
        $(".device-laptop").toggleClass("active");
    });

    // Theme toggle (markup removed from index.html)
    $(".toggle").click(function() {
        $(".toggle").toggleClass("active");
        $("body").toggleClass("theme-dark theme-light");
    });

    // About preview tabs
    // CLEANUP: six near-identical handlers → one. The map pairs each preview class with its content class.
    var aboutTabs = { "about-preview-01": "expertise", "about-preview-02": "process", "about-preview-03": "personal" };
    $(".about-preview-img").hover(function() {
        $(this).addClass("no-delay");
    });
    $(".about-preview-img").click(function() {
        $(".about-preview-img").removeClass("active");
        $(this).addClass("active");
        for (var cls in aboutTabs) {
            if ($(this).hasClass(cls)) {
                $(".about-content").removeClass("expertise process personal").addClass(aboutTabs[cls]);
            }
        }
    });

    // Nav submenu
    $(".nav-item:nth-child(1)").click(function() {
        $(".nav-item:nth-child(1)").addClass("active");
        $(".nav-item:nth-child(2), .nav-item:nth-child(3)").removeClass("active");
        $(".about").addClass("skills-active").removeClass("process-active about-active");
    });
    $(".show-submenu .open-submenu").hover(function() {
        $(".submenu").addClass("active");
        $(".nav-menu a").addClass("active");
    });
    $(".submenu, .show-submenu").on("mouseleave click", function() {
        $(".submenu").removeClass("active");
        $(".nav-menu a").removeClass("active");
    });

});