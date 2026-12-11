function locoScroll(){
gsap.registerPlugin(ScrollTrigger);

// Using Locomotive Scroll from Locomotive https://github.com/locomotivemtl/locomotive-scroll

const locoScroll = new LocomotiveScroll({
  el: document.querySelector("#main"),
  smooth: true
});
// expose it so the menu / footer links can scroll to sections
window.locoScroll = locoScroll;
// each time Locomotive Scroll updates, tell ScrollTrigger to update too (sync positioning)
locoScroll.on("scroll", ScrollTrigger.update);

// tell ScrollTrigger to use these proxy methods for the "#main" element since Locomotive Scroll is hijacking things
ScrollTrigger.scrollerProxy("#main", {
  scrollTop(value) {
    return arguments.length ? locoScroll.scrollTo(value, 0, 0) : locoScroll.scroll.instance.scroll.y;
  }, // we don't have to define a scrollLeft because we're only scrolling vertically.
  getBoundingClientRect() {
    return {top: 0, left: 0, width: window.innerWidth, height: window.innerHeight};
  }, 
  // LocomotiveScroll handles things completely differently on mobile devices - it doesn't even transform the container at all! So to get the correct behavior and avoid jitters, we should pin things with position: fixed on mobile. We sense it by checking to see if there's a transform applied to the container (the LocomotiveScroll-controlled element).
  pinType: document.querySelector("#main").style.transform ? "transform" : "fixed"
});



// each time the window updates, we should refresh ScrollTrigger and then update LocomotiveScroll. 
ScrollTrigger.addEventListener("refresh", () => locoScroll.update());

// after everything is set up, refresh() ScrollTrigger and update LocomotiveScroll because padding may have been added for pinning, etc.
ScrollTrigger.refresh();

// images, fonts and videos change the page height after first paint:
// recalculate once everything has loaded so triggers fire in the right place.
window.addEventListener("load", () => ScrollTrigger.refresh());
}
locoScroll();

function scrollToSection(selector){
    const target = document.querySelector(selector);
    if (!target) return;
    if (window.locoScroll) window.locoScroll.scrollTo(target);
    else target.scrollIntoView({ behavior: "smooth" });
}

function initMenu() {
    const menuTrigger = document.querySelector("nav h4");
    const menuOverlay = document.querySelector("#menu-overlay");
    const closeMenu = document.querySelector(".close-menu");
    const menuLinks = document.querySelectorAll(".link-item a");
    
    function openMenu() {
        menuOverlay.classList.add("active");
        gsap.to(menuOverlay, {
            opacity: 1,
            duration: 0.5,
            ease: "power2.inOut"
        });

        // Animate menu links
        gsap.to(".link-item a", {
            y: "0%",
            duration: 1,
            stagger: 0.1,
            ease: "power3.out",
            delay: 0.2
        });
    }

    function closeMenuAnimation() {
        gsap.to(menuOverlay, {
            opacity: 0,
            duration: 0.5,
            ease: "power2.inOut",
            onComplete: () => {
                menuOverlay.classList.remove("active");
            }
        });

        // Reset menu links position
        gsap.to(".link-item a", {
            y: "100%",
            duration: 0.5,
            ease: "power2.in"
        });
    }

    // stop propagation so page1 click handler doesn't open the video when Menu is clicked
    menuTrigger.addEventListener("click", (e) => { e.stopPropagation(); openMenu(); });
    closeMenu.addEventListener("click", closeMenuAnimation);
    // keyboard support for the role="button" headings
    menuTrigger.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openMenu(); } });
    closeMenu.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); closeMenuAnimation(); } });
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && menuOverlay.classList.contains("active")) closeMenuAnimation();
    });

    // Close menu when clicking a link
    menuLinks.forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            const href = link.getAttribute("href");
            closeMenuAnimation();
            
            // Smooth scroll to section after menu closes
            setTimeout(() => scrollToSection(href), 500);
        });
    });

    // footer "Navigate" links
    document.querySelectorAll(".scroll-link").forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            scrollToSection(link.getAttribute("href"));
        });
    });
}
initMenu();

function cursorEffect(){ 
    var page1Content = document.querySelector("#page1-content");
var cursor = document.querySelector("#cursor");

page1Content.addEventListener("mousemove", function(event) {
    gsap.to(cursor,{
        x:event.clientX,
        y:event.clientY
    })
})
page1Content.addEventListener("mouseenter", function(event) {
    gsap.to(cursor,{
        scale:1,
        opacity:1
    })
});

page1Content.addEventListener("mouseleave", function(event) {
    gsap.to(cursor,{
        scale:0,
        opacity:0
    })
});
}
cursorEffect();

function heroLetterAnimation(){
    // animate each span (letter) up slightly, 0.2s per letter
    gsap.fromTo(
        "#page1-content h1 span",
        { y: "0.6em", opacity: 0 },
        {
            y: "0em",
            opacity: 1,
            duration: 2,
            ease: "power3.out",
            stagger: 0.08,
            // small delay so it runs after initial load
            delay: 0.15
        }
    );
}
heroLetterAnimation();

function page2Animation(){
    let tl = gsap.timeline({
        scrollTrigger:{
            trigger: "#page2-content",
            scroller: "#main",
            start: "top 60%",
            end: "bottom 20%",
            // markers: true,
            toggleActions: "restart none none reverse"
        }
    });

    tl.from(".elem h2", {
        y: "100%",
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        stagger: {
            amount: 1,
            from: "start"
        }
    });

    // Optional: Add a subtle hover effect
    document.querySelectorAll(".elem").forEach(elem => {
        elem.addEventListener("mouseenter", () => {
            gsap.to(elem.querySelector("h2"), {
                y: "-5%",
                duration: 0.3,
                ease: "power2.out"
            });
        });
        
        elem.addEventListener("mouseleave", () => {
            gsap.to(elem.querySelector("h2"), {
                y: "0%",
                duration: 0.3,
                ease: "power2.out"
            });
        });
    });
}
page2Animation();

function page4Animation(){
    let tl = gsap.timeline({
        scrollTrigger:{
            trigger: "#page4-content",
            scroller: "#main",
            start: "top 60%",
            end: "bottom 20%",
            // markers: true,
            toggleActions: "restart none none reverse"
        }
    });

    tl.from(".elem1 h2", {
        y: "100%",
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        stagger: {
            amount: 1,
            from: "start"
        }
    });

    // Optional: Add a subtle hover effect
    document.querySelectorAll(".elem1").forEach(elem1 => {
        elem1.addEventListener("mouseenter", () => {
            gsap.to(elem1.querySelector("h2"), {
                y: "-5%",
                duration: 0.3,
                ease: "power2.out"
            });
        });
        
        elem1.addEventListener("mouseleave", () => {
            gsap.to(elem1.querySelector("h2"), {
                y: "0%",
                duration: 0.3,
                ease: "power2.out"
            });
        });
    });
}
page4Animation();

function preparePage4Words(){
    const container = document.querySelector('#page4-content');
    if(!container) return;

    // Avoid double-splitting
    if(container.dataset.split === 'true') return;

    const headings = container.querySelectorAll('h2');
    const allWordSpans = [];

    headings.forEach(h => {
        const text = h.textContent.trim();
        if(!text) return;
        const words = text.split(/(\s+)/); // keep spaces
        const wrapped = words.map(w => {
            // keep spaces as text nodes inside span to preserve spacing
            if(/^\s+$/.test(w)) return w; 
            return `<span class="word">${w}</span>`;
        }).join('');
        h.innerHTML = wrapped;
        // collect the spans
        h.querySelectorAll('.word').forEach(s => allWordSpans.push(s));
    });

    container.dataset.split = 'true';

    // create timeline to reveal all words sequentially on scroll (non-scrubbed)
    // This plays slowly when the section enters the viewport and won't speed up with fast mouse-wheel input.
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: '#page4-content',
            scroller: '#main',
            start: 'top 85%',
            // no scrub so the animation timing is independent of scroll speed
            toggleActions: 'play none none reverse'
        }
    });

    tl.to(allWordSpans, {
        y: '0%',
        opacity: 1,
        duration: 1.5, // even slower animation
        ease: 'power3.out',
        stagger: 0.25 // slightly more delay between words
    });
}
preparePage4Words();

function initPage1VideoOverlay(){
    const page1 = document.querySelector('#page1');
    const overlay = document.getElementById('page1-video-overlay');
    if(!page1 || !overlay) return;

    const videoEl = overlay.querySelector('.vc-video');
    const playBtn = overlay.querySelector('.vc-play');
    const muteBtn = overlay.querySelector('.vc-mute');
    const range = overlay.querySelector('.vc-range');
    const timeEl = overlay.querySelector('.vc-time');
    const closeBtn = overlay.querySelector('.vc-close');

    overlay.classList.remove('active');

    // default loop and unmuted
    videoEl.loop = true;
    videoEl.muted = false;

    function formatTime(s){
        if(isNaN(s)) return '0:00';
        const m = Math.floor(s/60);
        const sec = Math.floor(s%60).toString().padStart(2,'0');
        return `${m}:${sec}`;
    }

    let isOpen = false;

    function updateTime(){
        if (timeEl) timeEl.textContent = `${formatTime(videoEl.currentTime)} / ${formatTime(videoEl.duration)}`;
        range.value = videoEl.currentTime;
    }

    videoEl.addEventListener('loadedmetadata', ()=>{
        range.max = videoEl.duration || 0;
        updateTime();
    });
    videoEl.addEventListener('timeupdate', updateTime);

    // play/pause
    playBtn.addEventListener('click', (e)=>{
        e.stopPropagation();
        if(videoEl.paused){
            videoEl.play();
            playBtn.textContent = '⏸';
        } else {
            videoEl.pause();
            playBtn.textContent = '▶';
        }
    });

    // mute
    muteBtn.addEventListener('click', (e)=>{
        e.stopPropagation();
        videoEl.muted = !videoEl.muted;
        muteBtn.textContent = videoEl.muted ? '🔇' : '🔈';
    });

    // seek
    range.addEventListener('input', (e)=>{
        videoEl.currentTime = e.target.value;
        updateTime();
    });

    function openOverlay(){
        if (isOpen) return;
        isOpen = true;
        overlay.classList.add('active');
        overlay.setAttribute('aria-hidden', 'false');
        if (window.locoScroll) window.locoScroll.stop();
        gsap.fromTo(overlay.querySelector('.video-modal'), { scale: 0.9, rotation: -8, autoAlpha: 0 }, { scale:1, rotation:0, autoAlpha:1, duration:0.7, ease:'power3.out' });
        // play
        videoEl.currentTime = 0;
        videoEl.play().then(()=> playBtn.textContent = '⏸').catch(()=> playBtn.textContent = '▶');
        document.body.style.overflow = 'hidden';
    }

    function closeOverlay(){
        if (!isOpen) return;
        isOpen = false;
        gsap.to(overlay.querySelector('.video-modal'), { scale:1.06, rotation:8, autoAlpha:0, duration:0.45, ease:'power2.in', onComplete: ()=>{
            overlay.classList.remove('active');
            overlay.setAttribute('aria-hidden', 'true');
            videoEl.pause();
            playBtn.textContent = '▶';
            document.body.style.overflow = '';
            if (window.locoScroll) window.locoScroll.start();
        }});
    }

    // clicking video closes overlay per request
    videoEl.addEventListener('click', (e)=> { e.stopPropagation(); closeOverlay(); });
    // clicking the dark backdrop (outside the modal) also closes it
    overlay.addEventListener('click', (e)=> { if (e.target === overlay) closeOverlay(); });
    closeBtn.addEventListener('click', (e)=>{ e.stopPropagation(); closeOverlay(); });

    // clicking on page1 opens overlay. Ignore clicks that originate from the nav/menu so
    // opening the menu doesn't also open the video overlay.
    page1.addEventListener('click', (e)=>{ 
        // if the click started inside the nav or the menu trigger, don't open the video
        if (e.target.closest('nav') || e.target.closest('.menu-trigger') || document.querySelector('#menu-overlay')?.classList.contains('active')) {
            return;
        }
        openOverlay(); 
    });

    // ESC closes
    document.addEventListener('keydown', (e)=>{ if(e.key === 'Escape') closeOverlay(); });
}
initPage1VideoOverlay();

function page5Animation() {
    gsap.timeline({
        scrollTrigger: {
            trigger: "#page5",
            scroller: "#main",
            start: "top 60%",
            end: "bottom 20%",
            toggleActions: "restart none none reverse"
        }
    })
    .from("#page5 .box1", {
        y: 50,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out"
    });
}
page5Animation();

function page6Animation(){
    gsap.timeline({
        scrollTrigger: {
            trigger: "#page6",
            scroller: "#main",
            start: "top 60%",
            end: "bottom 20%",
            toggleActions: "restart none none reverse"
        }
    })
    .from(".page6-top h2", {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    })
    .from(".page6-top h4", {
        y: 30,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    }, "-=0.8")
    .from(".page6-bottom", {
        y: 30,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    }, "-=0.6");
}
page6Animation();

function timeline(){
    let tl = gsap.timeline();
    tl.from("#loder h3",{
        x: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
    })
    tl.to("#loder",{
        opacity: 0,
        x: -100,
        duration: 1,
        stagger:0.1,
    })
    tl.to("#loder",{
        opacity: 0,
    })
    tl.to("#loder",{
        display: "none",
    })
}
timeline();

function initContactForm(){
    const form = document.getElementById("contact-form");
    if (!form) return;
    const status = form.querySelector(".form-status");
    const button = form.querySelector("button[type=submit]");
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function setStatus(text, type){
        status.textContent = text;
        status.className = "form-status" + (type ? " " + type : "");
    }

    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(form).entries());

        if (!data.name?.trim() || !data.message?.trim() || !emailRe.test((data.email || "").trim())) {
            setStatus("Please enter your name, a valid email and a message.", "error");
            return;
        }

        button.disabled = true;
        setStatus("Sending…");
        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data)
            });
            const json = await res.json().catch(() => ({}));
            if (!res.ok) throw new Error(json.error || "Could not send your message. Please try again.");
            form.reset();
            setStatus("Thanks! We'll be in touch soon.", "success");
        } catch (err) {
            setStatus(err.message || "Network error. Please try again.", "error");
        } finally {
            button.disabled = false;
            if (window.locoScroll) window.locoScroll.update();
        }
    });
}
initContactForm();

const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();
