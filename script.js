document.addEventListener('DOMContentLoaded', () => {
    // 1. Vertical Image Slideshow Logic
    const slides = document.querySelectorAll('.slide');
    let currentSlide = 0;

    if (slides.length > 0) {
        setInterval(() => {
            // Remove active class from current slide and add exit class (moves it up)
            slides[currentSlide].classList.remove('slide-active');
            slides[currentSlide].classList.add('slide-exit');
            
            // Calculate next slide index
            currentSlide = (currentSlide + 1) % slides.length;
            
            // Prepare next slide (remove exit class so it starts from bottom, then make it active)
            slides[currentSlide].classList.remove('slide-exit');
            
            // Small timeout allows the CSS transform reset to apply before animating in
            setTimeout(() => {
                slides[currentSlide].classList.add('slide-active');
            }, 50);
            
        }, 4000); // Changes the image every 4 seconds
    }
});

// 2. Video Play/Pause Logic
// When a video container is clicked, this function toggles play/pause
function togglePlay(container) {
    const video = container.querySelector('video');
    
    // Pause all other videos first so only one plays at a time
    document.querySelectorAll('video').forEach(v => {
        if (v !== video) {
            v.pause();
            v.parentElement.classList.remove('playing');
        }
    });

    // Toggle the clicked video
    if (video.paused) {
        video.play();
        container.classList.add('playing');
    } else {
        video.pause();
        container.classList.remove('playing');
    }
}