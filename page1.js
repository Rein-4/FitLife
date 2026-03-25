// ========================================
// WORKOUTS PAGE SCRIPT (page1.html)
// ========================================

// Function to select a workout and save to localStorage
function selectWorkout(workoutNum) {
    let selected = JSON.parse(localStorage.getItem('selectedWorkouts') || '[]');
    if (!selected.includes(workoutNum)) {
        selected.push(workoutNum);
        localStorage.setItem('selectedWorkouts', JSON.stringify(selected));
    }
    window.location.href = `workout${workoutNum}.html`;
}

// Individual functions for each workout (for backward compatibility)
function setValue() {
    selectWorkout(1);
}

function setValue2() {
    selectWorkout(2);
}

function setValue3() {
    selectWorkout(3);
}

function setValue4() {
    selectWorkout(4);
}

function setValue5() {
    selectWorkout(5);
}

function setValue6() {
    selectWorkout(6);
}