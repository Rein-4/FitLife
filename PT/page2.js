// Meal Plans Data - 6 MEAL PLANS
const mealPlans = [
    {
        id: 1,
        name: "💪 Muscle Builder",
        badge: "High Protein",
        shortDesc: "Build lean muscle and strength",
        meals: [
            { time: "Breakfast (7:00 AM)", food: "Protein oats with whey, banana, and almonds" },
            { time: "Morning Snack (10:00 AM)", food: "Greek yogurt with berries and honey" },
            { time: "Lunch (1:00 PM)", food: "Grilled chicken breast, quinoa, broccoli" },
            { time: "Afternoon Snack (4:00 PM)", food: "Protein shake with peanut butter" },
            { time: "Dinner (7:00 PM)", food: "Lean beef, sweet potato, asparagus" }
        ],
        effects: ["35% faster muscle growth", "40% better recovery", "Increased strength gains"]
    },
    {
        id: 2,
        name: "🔥 Fat Burner",
        badge: "Low Carb",
        shortDesc: "Optimize fat loss while preserving muscle",
        meals: [
            { time: "Breakfast (8:00 AM)", food: "Scrambled eggs with spinach and avocado" },
            { time: "Morning Snack (11:00 AM)", food: "Celery sticks with almond butter" },
            { time: "Lunch (2:00 PM)", food: "Grilled salmon, mixed greens, olive oil" },
            { time: "Afternoon Snack (5:00 PM)", food: "Cottage cheese with cucumber" },
            { time: "Dinner (7:30 PM)", food: "Turkey breast, cauliflower rice, zucchini" }
        ],
        effects: ["50% faster fat burning", "Reduced body fat in 2 weeks", "25% increased metabolism"]
    },
    {
        id: 3,
        name: "🌱 Vegan Power",
        badge: "Plant-Based",
        shortDesc: "Complete plant-based nutrition",
        meals: [
            { time: "Breakfast (7:30 AM)", food: "Chia seed pudding with berries and coconut" },
            { time: "Morning Snack (10:30 AM)", food: "Handful of walnuts and orange" },
            { time: "Lunch (1:00 PM)", food: "Lentil soup, quinoa, roasted vegetables" },
            { time: "Afternoon Snack (4:00 PM)", food: "Hummus with carrot sticks" },
            { time: "Dinner (7:00 PM)", food: "Tofu stir-fry with brown rice" }
        ],
        effects: ["45% increased energy", "30% better heart health", "Enhanced mental clarity"]
    },
    {
        id: 4,
        name: "⚡ Endurance Elite",
        badge: "High Energy",
        shortDesc: "For athletes and high-intensity training",
        meals: [
            { time: "Breakfast (6:00 AM)", food: "Whole grain toast with banana and honey" },
            { time: "Morning Snack (9:00 AM)", food: "Energy bar, apple, and almonds" },
            { time: "Lunch (12:00 PM)", food: "Pasta with lean ground turkey and marinara" },
            { time: "Pre-Workout (3:00 PM)", food: "Oatmeal with berries and dates" },
            { time: "Dinner (7:00 PM)", food: "Salmon, sweet potato, green beans" }
        ],
        effects: ["60% boosted stamina", "Increased endurance", "Sustained energy all day"]
    },
    {
        id: 5,
        name: "🌿 Clean & Lean",
        badge: "Balanced",
        shortDesc: "Overall health and weight management",
        meals: [
            { time: "Breakfast (8:00 AM)", food: "Oatmeal with mixed berries and flaxseed" },
            { time: "Morning Snack (10:30 AM)", food: "Apple slices with cinnamon" },
            { time: "Lunch (1:00 PM)", food: "Grilled fish, brown rice, steamed vegetables" },
            { time: "Afternoon Snack (4:00 PM)", food: "Mixed nuts and green tea" },
            { time: "Dinner (7:00 PM)", food: "Chicken breast, roasted vegetables, quinoa" }
        ],
        effects: ["40% improved wellness", "Healthier skin and hair", "35% better sleep quality"]
    },
    {
        id: 6,
        name: "🏋️ Keto Warrior",
        badge: "Ketogenic",
        shortDesc: "High fat, low carb for rapid fat adaptation",
        meals: [
            { time: "Breakfast (8:00 AM)", food: "Bulletproof coffee, bacon, avocado, eggs" },
            { time: "Morning Snack (11:00 AM)", food: "Macadamia nuts, cheese cubes" },
            { time: "Lunch (1:30 PM)", food: "Grilled salmon, asparagus, butter sauce" },
            { time: "Afternoon Snack (4:30 PM)", food: "Celery with cream cheese, olives" },
            { time: "Dinner (7:00 PM)", food: "Ribeye steak, cauliflower mash, spinach" }
        ],
        effects: ["Rapid fat adaptation in 7 days", "Steady energy with no crashes", "Reduced inflammation", "Mental clarity and focus boost"]
    }
];

// Load selected plans from localStorage
let selectedPlans = JSON.parse(localStorage.getItem('selectedMealPlans') || '[]');

function showNotification(message, isError = false) {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    notification.className = 'notification';
    if (isError) notification.classList.add('error');
    notification.style.display = 'block';
    
    setTimeout(() => {
        notification.style.opacity = '0';
        setTimeout(() => {
            notification.style.display = 'none';
            notification.style.opacity = '1';
            notification.classList.remove('error');
        }, 300);
    }, 3000);
}

function addToPlan(planId) {
    const plan = mealPlans.find(p => p.id === planId);
    
    if (selectedPlans.some(p => p.id === planId)) {
        showNotification(`${plan.name} is already in your plan!`, true);
        return;
    }
    
    selectedPlans.push(plan);
    localStorage.setItem('selectedMealPlans', JSON.stringify(selectedPlans));
    
    const button = document.querySelector(`#add-btn-${planId}`);
    if (button) {
        button.textContent = '✓ Added to Plan';
        button.classList.add('added');
        button.disabled = true;
    }
    
    showNotification(`✅ ${plan.name} added to your meal plan!`);
    updateSelectedPlansDisplay();
}

function removeFromPlan(planId) {
    selectedPlans = selectedPlans.filter(p => p.id !== planId);
    localStorage.setItem('selectedMealPlans', JSON.stringify(selectedPlans));
    
    const button = document.querySelector(`#add-btn-${planId}`);
    if (button) {
        button.textContent = '➕ Add to Plan';
        button.classList.remove('added');
        button.disabled = false;
    }
    
    showNotification(`❌ Removed from your meal plan`);
    updateSelectedPlansDisplay();
}

function updateSelectedPlansDisplay() {
    const container = document.getElementById('selectedPlansContainer');
    
    if (selectedPlans.length === 0) {
        container.innerHTML = `
            <div class="empty-plans">
                <p>😊 No meal plans selected yet</p>
                <p>Click "Add to Plan" on any meal plan below to start building your nutrition journey!</p>
            </div>
        `;
    } else {
        container.innerHTML = selectedPlans.map(plan => `
            <div class="selected-meal-card">
                <div class="selected-meal-header">
                    <div class="selected-meal-title">
                        <h3>${plan.name}</h3>
                        <span class="selected-meal-badge">${plan.badge}</span>
                    </div>
                    <button class="remove-full-btn" onclick="removeFromPlan(${plan.id})">🗑 Remove Plan</button>
                </div>
                <div class="selected-meal-desc">
                    ${plan.shortDesc}
                </div>
                
                <h4 style="color: #27ae60; margin: 15px 0 10px 0;">📅 Full Day Menu</h4>
                <div class="meals-grid">
                    ${plan.meals.map(meal => `
                        <div class="meal-time-card">
                            <div class="meal-time">${meal.time}</div>
                            <div class="meal-food">${meal.food}</div>
                        </div>
                    `).join('')}
                </div>
                
                <div class="effects-section">
                    <h4>✨ Positive Effects</h4>
                    <ul class="effects-list">
                        ${plan.effects.map(effect => `<li>✅ ${effect}</li>`).join('')}
                    </ul>
                </div>
            </div>
        `).join('');
    }
}

function generateMealPlansGrid() {
    const grid = document.getElementById('mealPlansGrid');
    
    grid.innerHTML = mealPlans.map(plan => `
        <div class="meal-card">
            <div class="meal-details-hover">
                <div class="hover-content">
                    <h4>📅 ${plan.name} - Full Day Menu</h4>
                    ${plan.meals.map(meal => `
                        <p><strong>${meal.time}:</strong><br>${meal.food}</p>
                    `).join('')}
                    <hr style="margin: 10px 0; border-color: #555;">
                    <p><strong>✨ Positive Effects:</strong></p>
                    <ul>
                        ${plan.effects.map(effect => `<li>✓ ${effect}</li>`).join('')}
                    </ul>
                </div>
            </div>
            <span class="meal-badge">${plan.badge}</span>
            <h3>${plan.name}</h3>
            <div class="meal-description">${plan.shortDesc}</div>
            <button id="add-btn-${plan.id}" class="add-btn" onclick="addToPlan(${plan.id})" ${selectedPlans.some(p => p.id === plan.id) ? 'disabled' : ''}>
                ${selectedPlans.some(p => p.id === plan.id) ? '✓ Added to Plan' : '➕ Add to Plan'}
            </button>
        </div>
    `).join('');
    
    selectedPlans.forEach(plan => {
        const btn = document.querySelector(`#add-btn-${plan.id}`);
        if (btn) {
            btn.textContent = '✓ Added to Plan';
            btn.classList.add('added');
            btn.disabled = true;
        }
    });
}

// Initialize page
generateMealPlansGrid();
updateSelectedPlansDisplay();

window.onload = function() {
    console.log('Nutrition page loaded - Full meal plans show in selected section!');
};