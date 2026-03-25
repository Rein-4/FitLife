
       //page 2//
       function changeContent(page) {
            try {
                var mainFrame = document.getElementsByName('main')[0];
                if (mainFrame) {
                    mainFrame.src = page;
                    console.log('Successfully loaded:', page);
                } else {
                    console.error('Main iframe not found');
                }
            } catch(e) {
                console.error('Error:', e);
            }
            return false;
        }
   
        //page 3//

                function displaySelectedWorkouts() {
            let selected = JSON.parse(localStorage.getItem('selectedWorkouts') || '[]');
            let container = document.getElementById('selectedWorkouts');
            let statsSection = document.getElementById('statsSection');
            
            container.innerHTML = '';
            
            if (selected.length === 0) {
                container.innerHTML = `
                    <div class="empty-state">
                        <p>😊 No workouts selected yet!</p>
                        <p>Go to the workouts page and choose some exercises to get started.</p>
                        <button onclick="window.location.href='page1.html'">Browse Workouts →</button>
                    </div>
                `;
                statsSection.style.display = 'none';
            } else {
                statsSection.style.display = 'block';
                selected.forEach(num => {
                    let workoutName = getWorkoutName(num);
                    let workoutIcon = getWorkoutIcon(num);
                    let workoutDiv = document.createElement('div');
                    workoutDiv.className = 'workout-card';
                    workoutDiv.innerHTML = `
                        <h3>${workoutIcon} Workout ${num}: ${workoutName}</h3>
                        <button onclick="startWorkout(${num})">▶ Start Workout</button>
                        <button onclick="removeWorkout(${num})">🗑 Remove</button>
                    `;
                    container.appendChild(workoutDiv);
                });
            }
        }

        function getWorkoutName(num) {
            const workouts = {
                1: "Stamina",
                2: "Strength",
                3: "Endurance"
            };
            return workouts[num] || "Unknown";
        }

        function getWorkoutIcon(num) {
            const icons = {
                1: "🏃‍♂️",
                2: "💪",
                3: "⚡"
            };
            return icons[num] || "🏋️‍♂️";
        }

        function removeWorkout(num) {
            let selected = JSON.parse(localStorage.getItem('selectedWorkouts') || '[]');
            selected = selected.filter(w => w != num);
            localStorage.setItem('selectedWorkouts', JSON.stringify(selected));
            displaySelectedWorkouts();
            
            // Show notification (optional)
            showNotification(`Workout ${num} removed from your plan`);
        }

        function startWorkout(num) {
            let workoutName = getWorkoutName(num);
            document.getElementById('workoutIframe').src = `start_workout.html?workout=${num}`;
            document.getElementById('workoutIframeContainer').style.display = 'block';
        }

        function closeIframe() {
            document.getElementById('workoutIframeContainer').style.display = 'none';
            document.getElementById('workoutIframe').src = '';
        }

        function showNotification(message) {
            // Simple alert for now, can be enhanced with a toast notification
            alert(message);
        }

        displaySelectedWorkouts();