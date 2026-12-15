// ==================================================
// REFERENCES
// ==================================================

// ? ELEMENT REFERENCES
const observables = document.querySelectorAll('.observable:not(.unobserved)');

// & API OPTIONS
const options = {
    root: null,
    rootMargin: '0px',
    threshold: 0.2
};

// ==================================================
// OBSERVER LOGIC
// ==================================================

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        }
    });
}, options);

// ==================================================
// EVENT LISTENERS
// ==================================================

// & INITIAL DISPLAY SETTINGS
document.addEventListener('DOMContentLoaded', () => {
    observables.forEach(section => { observer.observe(section); });
});