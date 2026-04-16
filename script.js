gsap.registerPlugin(ScrollTrigger);

/* --- 1. MODAL TOGGLE --- */
window.toggleModal = function() {
    const modal = document.getElementById("contactModal");
    if (modal) {
        modal.classList.toggle("hidden");
    }
};

/* --- 2. BACKGROUND CANVAS SEQUENCE --- */
const canvas = document.getElementById("hero-canvas");
const context = canvas.getContext("2d");
const frameCount = 192; 

const currentFrame = index => {
    const paddedIndex = index.toString().padStart(3, '0');
    // Ensure this matches your filename pattern exactly
    return `sequence/frame_${paddedIndex}_delay-0.041s.png`; 
};

const images = [];
const sequence = { frame: 0 };

for (let i = 0; i < frameCount; i++) {
    const img = new Image();
    img.src = currentFrame(i);
    images.push(img);
}

images[0].onload = render;

function render() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const img = images[sequence.frame];
    if(!img || !img.complete) return;

    const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
    const x = (canvas.width / 2) - (img.width / 2) * scale;
    const y = (canvas.height / 2) - (img.height / 2) * scale;
    
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.drawImage(img, x, y, img.width * scale, img.height * scale);
}

gsap.to(sequence, {
    frame: frameCount - 1,
    snap: "frame",
    ease: "none",
    scrollTrigger: {
        trigger: "body",
        start: "top top",
        end: "bottom bottom",
        scrub: 0.5
    },
    onUpdate: render
});

/* --- 3. INDEPENDENT TEXT REVEALS --- */

// 1. Intro Reveal
gsap.from(".bio-intro", {
    y: 80,
    opacity: 0,
    duration: 1.2,
    scrollTrigger: {
        trigger: ".bio-intro",
        start: "top 85%",
        toggleActions: "play none none reverse"
    }
});

// 2. Mission Reveal (Triggers independently as you scroll further)
gsap.from(".bio-mission", {
    y: 80,
    opacity: 0,
    duration: 1.2,
    scrollTrigger: {
        trigger: ".bio-mission",
        start: "top 85%",
        toggleActions: "play none none reverse"
    }
});

// 3. Vision Reveal (Triggers independently last)
gsap.from(".bio-vision", {
    y: 80,
    opacity: 0,
    duration: 1.2,
    scrollTrigger: {
        trigger: ".bio-vision",
        start: "top 85%",
        toggleActions: "play none none reverse"
    }
});

/* --- 4. FLOATING ASSETS (Ice Cream & Hair Oil) --- */
let floatTl = gsap.timeline({
    scrollTrigger: {
        trigger: "#trigger-products",
        start: "top bottom",
        end: "bottom top",
        scrub: 2
    }
});

floatTl.fromTo("#float-icecream", 
    { x: "-40vw", y: "30vh", opacity: 0, rotation: -15 }, 
    { x: "10vw", y: "-5vh", opacity: 1, rotation: 5, duration: 1.5 }
).to("#float-icecream", { x: "40vw", y: "-40vh", opacity: 0, rotation: 15, duration: 1.5 });

floatTl.fromTo("#float-hairoil", 
    { x: "40vw", y: "40vh", opacity: 0, rotation: 15 }, 
    { x: "-10vw", y: "0vh", opacity: 1, rotation: -5, duration: 1.5 }, 
    "<0.3" 
).to("#float-hairoil", { x: "-40vw", y: "-35vh", opacity: 0, rotation: -15, duration: 1.5 });

/* --- 5. GENERAL REVEAL ANIMATIONS (Services/Footer) --- */
gsap.utils.toArray(".gsap-fade-up").forEach(el => {
    gsap.from(el, {
        y: 40, opacity: 0, duration: 1,
        scrollTrigger: { trigger: el, start: "top 90%", toggleActions: "play none none reverse" }
    });
});

window.addEventListener("resize", render);