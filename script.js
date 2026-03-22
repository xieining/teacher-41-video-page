const video = document.getElementById('main-video');
const overlay = document.getElementById('subscription-overlay');
const CUTOFF_TIME = 60; // 1 minute in seconds

if (video) {
    video.addEventListener('timeupdate', () => {
        if (video.currentTime >= CUTOFF_TIME) {
            video.pause();
            video.currentTime = CUTOFF_TIME;
            overlay.classList.remove('hidden');
        }
    });
}

function scrollToSubscribe() {
    const section = document.getElementById('subscribe-section');
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// Handle form submission (prevent reload)
const form = document.getElementById('subscribe-form');
if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for subscribing!');
        form.reset();
    });
}
