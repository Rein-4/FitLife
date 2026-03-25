
function selectWorkout(workoutNum) {
    let selected = JSON.parse(localStorage.getItem('selectedWorkouts') || '[]');
    if (!selected.includes(workoutNum)) {
        selected.push(workoutNum);
        localStorage.setItem('selectedWorkouts', JSON.stringify(selected));
    }
    window.location.href = 'page3.html';
}

// Function to go back to workouts page
function goBack() {
    window.location.href = 'page1.html';
}

// Function to get the current workout number from the page URL or body class
function getCurrentWorkoutNumber() {
    // Try to get from body class
    const bodyClass = document.body.className;
    if (bodyClass.includes('workout1')) return 1;
    if (bodyClass.includes('workout2')) return 2;
    if (bodyClass.includes('workout3')) return 3;
    if (bodyClass.includes('workout4')) return 4;
    if (bodyClass.includes('workout5')) return 5;
    if (bodyClass.includes('workout6')) return 6;
    
    // Fallback: try to get from URL
    const path = window.location.pathname;
    if (path.includes('workout1')) return 1;
    if (path.includes('workout2')) return 2;
    if (path.includes('workout3')) return 3;
    if (path.includes('workout4')) return 4;
    if (path.includes('workout5')) return 5;
    if (path.includes('workout6')) return 6;
    
    return 1; // default
}

// Initialize page when loaded
document.addEventListener('DOMContentLoaded', function() {
    const workoutNum = getCurrentWorkoutNumber();
    
    // Update page title and content based on workout number
    updatePageContent(workoutNum);
    
    // Add workout-specific class to body for background styling
    document.body.classList.add(`workout${workoutNum}`);
});

function updatePageContent(workoutNum) {
    const mainContent = document.querySelector('.main-content');
    if (!mainContent) return;
    
    let title = '';
    let subtitle = '';
    let exercises = [];
    let restTime = '';
    let warningText = '⚠️ Remember to warm up before starting and cool down after finishing the workout!';
    let customWarning = '';
    
    switch(workoutNum) {
        case 1:
            title = 'Workout 1: Stamina 🏃‍♂️🌿';
            subtitle = 'To gain stamina you need to perform aerobic exercises that increase your heart rate and improve your cardiovascular endurance.';
            exercises = [
                { name: 'Jumping Jacks', details: '3 sets of 30 seconds' },
                { name: 'High Knees', details: '3 sets of 30 seconds' },
                { name: 'Mountain Climbers', details: '3 sets of 30 seconds' }
            ];
            restTime = 'Rest for 30 seconds between sets.';
            break;
            
        case 2:
            title = 'Workout 2: Strength 💪🌿';
            subtitle = 'To gain strength you need to perform resistance exercises that target specific muscle groups.';
            exercises = [
                { name: 'Push-ups', details: '3 sets of 10-15 reps' },
                { name: 'Squats', details: '3 sets of 15-20 reps' },
                { name: 'Plank', details: 'Hold for 30-60 seconds, repeat 3 times' }
            ];
            restTime = 'Rest for 60 seconds between sets.';
            break;
            
        case 3:
            title = 'Workout 3: Endurance ⚡🌿';
            subtitle = 'To gain endurance you need to perform cardiovascular exercises that improve your heart and lung function.';
            exercises = [
                { name: 'Jogging in Place', details: '20-30 minutes at a moderate pace' },
                { name: 'Burpees', details: '3 sets of 10-15 reps' },
                { name: 'Shadow Boxing', details: '3 sets of 30-60 seconds' }
            ];
            restTime = 'Rest for 60 seconds between sets.';
            break;
            
        case 4:
            title = 'Workout 4: Flexibility 🧘🌿';
            subtitle = 'Improve your range of motion and reduce injury risk with these stretching exercises.';
            exercises = [
                { name: 'Forward Fold', details: 'Hold for 45 seconds' },
                { name: 'Cat-Cow Stretch', details: '10-15 repetitions' },
                { name: 'Downward Dog', details: 'Hold for 45 seconds' },
                { name: 'Seated Twist', details: '30 seconds each side' },
                { name: 'Butterfly Stretch', details: 'Hold for 45 seconds' }
            ];
            restTime = 'Rest for 20 seconds between stretches.';
            warningText = '⚠️ Never push beyond your comfort zone. Breathe deeply and relax into each stretch.';
            break;
            
        case 5:
            title = 'Workout 5: HIIT 🔥🌿';
            subtitle = 'High-Intensity Interval Training for maximum calorie burn and cardiovascular conditioning.';
            exercises = [
                { name: 'Burpees', details: '40 seconds work / 20 seconds rest' },
                { name: 'Mountain Climbers', details: '40 seconds work / 20 seconds rest' },
                { name: 'Squat Jumps', details: '40 seconds work / 20 seconds rest' },
                { name: 'High Knees', details: '40 seconds work / 20 seconds rest' },
                { name: 'Jumping Lunges', details: '40 seconds work / 20 seconds rest' }
            ];
            restTime = 'Repeat the circuit 2 times for a complete 20-minute workout.';
            warningText = '⚠️ HIIT is intense! Listen to your body, take breaks when needed, and stay hydrated!';
            break;
            
        case 6:
            title = 'Workout 6: Yoga 🧘‍♀️🌿';
            subtitle = 'Find balance, peace, and strength through mindful movement and breathwork.';
            exercises = [
                { name: 'Mountain Pose (Tadasana)', details: 'Ground and center yourself' },
                { name: 'Forward Fold (Uttanasana)', details: 'Release tension in the back' },
                { name: 'Downward Dog (Adho Mukha Svanasana)', details: 'Full body stretch' },
                { name: 'Warrior I (Virabhadrasana I)', details: 'Build strength and stability' },
                { name: 'Warrior II (Virabhadrasana II)', details: 'Open hips and chest' },
                { name: 'Savasana (Corpse Pose)', details: 'Final relaxation' }
            ];
            restTime = 'Flow through the sequence once, holding each pose for 5 deep breaths.';
            warningText = '⚠️ Listen to your body, breathe deeply, and modify poses as needed. Never force a stretch!';
            break;
            
        default:
            title = 'Workout';
            subtitle = 'Select a workout to begin your fitness journey.';
    }
    
    // Update the page content
    const h1 = mainContent.querySelector('h1');
    const h2 = mainContent.querySelector('h2');
    const exerciseList = mainContent.querySelector('.exercise-list');
    const restText = mainContent.querySelector('.rest-text');
    const warningSpan = mainContent.querySelector('.warning-text');
    
    if (h1) h1.textContent = title;
    if (h2) h2.textContent = subtitle;
    
    if (exerciseList) {
        let ol = exerciseList.querySelector('ol');
        if (!ol) {
            ol = document.createElement('ol');
            exerciseList.appendChild(ol);
        }
        ol.innerHTML = exercises.map(ex => `<li><strong>${ex.name}</strong> - ${ex.details}</li>`).join('');
    }
    
    if (restText) restText.textContent = restTime;
    if (warningSpan) warningSpan.innerHTML = warningText;
}