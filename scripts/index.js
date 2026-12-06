// ==================================================
// REFERENCES
// ==================================================

// ? ELEMENT REFERENCES
const flowStageBtns = document.querySelectorAll('.flow .phase-container .btn');

// ==================================================
// FUNCTIONS
// ==================================================

// * FUNCTION TO TOGGLE FLOW BTNS
function toggleFlowBtns(event) {
    flowStageBtns.forEach(btn => {
        btn.classList.remove('currentStage');
    });
    event.target.classList.add('currentStage')
}

// ==================================================
// EVENT LISTENERS
// ==================================================

// & EVENT LISTENER FOR FLOW-STAGE-BTN CLICK
flowStageBtns.forEach(btn => {
    btn.addEventListener('click', toggleFlowBtns);
});