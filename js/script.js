/**
 * script.js
 * Handles scroll reveal animations, dynamic background elements, 
 * and multimedia interactions.
 */

document.addEventListener('DOMContentLoaded', () => {

    /* ----------------------------------------------------------------------
       1. Floating Hearts Background Animation
       ---------------------------------------------------------------------- */
    const heartContainer = document.getElementById('heart-container');
    const hearts = ['❤️', '💖', '💗', '🌸', '✨']; // Mix of emojis for premium feel

    function createFloatingElement() {
        if (!heartContainer) return;
        
        const el = document.createElement('div');
        el.classList.add('floating-heart');
        
        // Randomly pick an emoji
        el.innerText = hearts[Math.floor(Math.random() * hearts.length)];
        
        // Random horizontal position
        el.style.left = Math.random() * 100 + 'vw';
        
        // Random animation duration (between 8s and 15s)
        const duration = Math.random() * 7 + 8;
        el.style.animationDuration = duration + 's';
        
        // Random size
        el.style.fontSize = Math.random() * 1.5 + 1 + 'rem';
        
        // Random slight delay
        el.style.animationDelay = Math.random() * 2 + 's';

        heartContainer.appendChild(el);

        // Clean up DOM after animation completes
        setTimeout(() => {
            el.remove();
        }, (duration + 2) * 1000);
    }

    // Generate elements over time
    setInterval(createFloatingElement, 1200);

    // Create a few immediately to populate the screen on first load
    for(let i=0; i<5; i++) {
        setTimeout(createFloatingElement, i * 400); 
    }

    /* ----------------------------------------------------------------------
       2. Scroll Reveal Animations (Intersection Observer)
       ---------------------------------------------------------------------- */
    const revealElements = document.querySelectorAll('.reveal');

    const revealOptions = {
        threshold: 0.15,      // Trigger when 15% of element is visible
        rootMargin: "0px 0px -50px 0px" // Trigger slightly before coming fully into view
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                // Add active class to trigger CSS transition
                entry.target.classList.add('active');
                // Unobserve if we only want to animate once
                observer.unobserve(entry.target); 
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });

    /* ----------------------------------------------------------------------
       3. Parallax Effect for Hero Image (Optional premium feel)
       ---------------------------------------------------------------------- */
    const heroImgFrame = document.querySelector('.image-frame');
    
    if (heroImgFrame) {
        document.addEventListener('mousemove', (e) => {
            // Only apply on non-mobile devices
            if (window.innerWidth > 900) {
                const x = (window.innerWidth / 2 - e.pageX) / 40;
                const y = (window.innerHeight / 2 - e.pageY) / 40;
                
                // Enhance the base 3d rotation with mouse position
                heroImgFrame.style.transform = `rotate3d(0, 1, 0, ${-10 + x/2}deg) rotate3d(1, 0, 0, ${y}deg)`;
            }
        });
        
        // Reset on mouse leave
        document.addEventListener('mouseleave', () => {
            if (window.innerWidth > 900) {
                heroImgFrame.style.transform = `rotate3d(0, 1, 0, -10deg)`;
            }
        });
    }

    /* ----------------------------------------------------------------------
       4. Custom Video Interactivity (Optional)
       ---------------------------------------------------------------------- */
    const video = document.querySelector('.styled-video');
    
    // Add any specific logic for video playback, like pausing background animations
    // when video is playing to save resources.
    if (video) {
        video.addEventListener('play', () => {
            // example: lower background opacity or pause heart creations slightly
        });
    }
});
