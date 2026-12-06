// ==================================================
// REFERENCES
// ==================================================

// ? ELEMENT REFERENCES
const clickable = document.querySelectorAll('.btn:not(.no-click), .link:not(.no-click)');

// ==================================================
// FUNCTIONS
// ==================================================

// * FUNCTION TO ADD/REMOVE CLICKED CSS
function triggerClick(event) {
    event.target.closest('.btn, .link').classList.add('anim-clicked');
    setTimeout(() => {
        event.target.closest('.btn, .link').classList.remove('anim-clicked');
    }, 500);
}

// ==================================================
// EVENT LISTENERS
// ==================================================

// & INITIAL DISPLAY SETTINGS
clickable.forEach(btn => {
    btn.addEventListener('click', triggerClick);
});