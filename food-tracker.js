// Food Tracker JavaScript

// Global variables
let selectedFoods = [];
let foodDatabase = {};
let currentMeal = 'breakfast'; // Default meal
let editingFoodId = null; // For editing existing foods
let pendingFood = null; // Stores food data while waiting for meal selection
let currentDate = new Date(); // Current viewing date
let dailyLogs = {}; // Store logs for multiple days

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeFoodDatabase();
    loadFoodDatabase(); // Load custom foods
    setupEventListeners();
    loadDailyLogs(); // Load all daily logs
    loadCurrentDay(); // Load current day's data
    updateDateDisplay();
    updateHistoryDisplay();
    updateWeeklySummary();
});

// Food database with raw ingredients
function initializeFoodDatabase() {
    foodDatabase = {
        // Proteins
        'chicken breast': { calories: 165, protein: 31, carbs: 0, fat: 3.6, serving: '100g' },
        'chicken thigh': { calories: 209, protein: 26, carbs: 0, fat: 11, serving: '100g' },
        'ground beef': { calories: 250, protein: 26, carbs: 0, fat: 15, serving: '100g' },
        'salmon': { calories: 208, protein: 25, carbs: 0, fat: 12, serving: '100g' },
        'tuna': { calories: 132, protein: 30, carbs: 0, fat: 1.3, serving: '100g' },
        'eggs': { calories: 155, protein: 13, carbs: 1.1, fat: 11, serving: '100g' },
        'egg white': { calories: 52, protein: 11, carbs: 0.7, fat: 0.2, serving: '100g' },
        'egg yolk': { calories: 322, protein: 16, carbs: 3.6, fat: 27, serving: '100g' },
        'pork chop': { calories: 231, protein: 27, carbs: 0, fat: 13, serving: '100g' },
        'turkey breast': { calories: 135, protein: 30, carbs: 0, fat: 1.5, serving: '100g' },
        'lamb': { calories: 294, protein: 25, carbs: 0, fat: 21, serving: '100g' },
        'cod': { calories: 82, protein: 18, carbs: 0, fat: 0.7, serving: '100g' },
        'shrimp': { calories: 99, protein: 24, carbs: 0, fat: 0.3, serving: '100g' },
        'crab': { calories: 97, protein: 20, carbs: 0, fat: 1.5, serving: '100g' },
        'lobster': { calories: 89, protein: 19, carbs: 0, fat: 0.9, serving: '100g' },
        
        // Dairy
        'milk': { calories: 42, protein: 3.4, carbs: 5, fat: 1, serving: '100ml' },
        'greek yogurt': { calories: 59, protein: 10, carbs: 3.6, fat: 0.4, serving: '100g' },
        'cottage cheese': { calories: 98, protein: 11, carbs: 3.4, fat: 4.3, serving: '100g' },
        'cheddar cheese': { calories: 403, protein: 25, carbs: 1.3, fat: 33, serving: '100g' },
        'mozzarella': { calories: 280, protein: 22, carbs: 2.2, fat: 22, serving: '100g' },
        'butter': { calories: 717, protein: 0.9, carbs: 0.1, fat: 81, serving: '100g' },
        
        // Grains & Carbs
        'white rice': { calories: 130, protein: 2.7, carbs: 28, fat: 0.3, serving: '100g' },
        'brown rice': { calories: 111, protein: 2.6, carbs: 23, fat: 0.9, serving: '100g' },
        'quinoa': { calories: 120, protein: 4.4, carbs: 22, fat: 1.9, serving: '100g' },
        'oats': { calories: 389, protein: 17, carbs: 66, fat: 7, serving: '100g' },
        'bread': { calories: 265, protein: 9, carbs: 49, fat: 3.2, serving: '100g' },
        'pasta': { calories: 131, protein: 5, carbs: 25, fat: 1.1, serving: '100g' },
        'potato': { calories: 77, protein: 2, carbs: 17, fat: 0.1, serving: '100g' },
        'sweet potato': { calories: 86, protein: 1.6, carbs: 20, fat: 0.1, serving: '100g' },
        'banana': { calories: 89, protein: 1.1, carbs: 23, fat: 0.3, serving: '100g' },
        'apple': { calories: 52, protein: 0.3, carbs: 14, fat: 0.2, serving: '100g' },
        'orange': { calories: 47, protein: 0.9, carbs: 12, fat: 0.1, serving: '100g' },
        
        // Vegetables
        'broccoli': { calories: 34, protein: 2.8, carbs: 7, fat: 0.4, serving: '100g' },
        'spinach': { calories: 23, protein: 2.9, carbs: 3.6, fat: 0.4, serving: '100g' },
        'carrot': { calories: 41, protein: 0.9, carbs: 10, fat: 0.2, serving: '100g' },
        'tomato': { calories: 18, protein: 0.9, carbs: 3.9, fat: 0.2, serving: '100g' },
        'cucumber': { calories: 16, protein: 0.7, carbs: 4, fat: 0.1, serving: '100g' },
        'bell pepper': { calories: 31, protein: 1, carbs: 7.3, fat: 0.3, serving: '100g' },
        'onion': { calories: 40, protein: 1.1, carbs: 9.3, fat: 0.1, serving: '100g' },
        'garlic': { calories: 149, protein: 6.4, carbs: 33, fat: 0.5, serving: '100g' },
        'lettuce': { calories: 15, protein: 1.4, carbs: 2.9, fat: 0.2, serving: '100g' },
        'cabbage': { calories: 25, protein: 1.3, carbs: 6, fat: 0.1, serving: '100g' },
        
        // Nuts & Seeds
        'almonds': { calories: 579, protein: 21, carbs: 22, fat: 50, serving: '100g' },
        'walnuts': { calories: 654, protein: 15, carbs: 14, fat: 65, serving: '100g' },
        'peanuts': { calories: 567, protein: 26, carbs: 16, fat: 49, serving: '100g' },
        'cashews': { calories: 553, protein: 18, carbs: 30, fat: 44, serving: '100g' },
        'chia seeds': { calories: 486, protein: 17, carbs: 42, fat: 31, serving: '100g' },
        'flax seeds': { calories: 534, protein: 18, carbs: 29, fat: 42, serving: '100g' },
        'sunflower seeds': { calories: 584, protein: 21, carbs: 20, fat: 51, serving: '100g' },
        
        // Oils & Fats
        'olive oil': { calories: 884, protein: 0, carbs: 0, fat: 100, serving: '100ml' },
        'coconut oil': { calories: 862, protein: 0, carbs: 0, fat: 100, serving: '100ml' },
        'avocado': { calories: 160, protein: 2, carbs: 9, fat: 15, serving: '100g' },
        'avocado oil': { calories: 884, protein: 0, carbs: 0, fat: 100, serving: '100ml' },
        
        // Legumes
        'black beans': { calories: 132, protein: 8.9, carbs: 24, fat: 0.5, serving: '100g' },
        'chickpeas': { calories: 164, protein: 8.9, carbs: 27, fat: 2.6, serving: '100g' },
        'lentils': { calories: 132, protein: 9, carbs: 20, fat: 0.4, serving: '100g' },
        'kidney beans': { calories: 127, protein: 8.7, carbs: 23, fat: 0.5, serving: '100g' },
        'tofu': { calories: 76, protein: 8, carbs: 1.9, fat: 4.8, serving: '100g' },
        'tempeh': { calories: 192, protein: 20, carbs: 8, fat: 11, serving: '100g' }
    };
}

// Setup event listeners
function setupEventListeners() {
    // Food search functionality
    const foodSearch = document.getElementById('food-search');
    foodSearch.addEventListener('input', function() {
        const query = this.value.toLowerCase().trim();
        if (query.length > 0) {
            searchFoods(query);
        } else {
            clearFoodResults();
        }
    });
}

// Search foods in database
function searchFoods(query) {
    const results = Object.keys(foodDatabase).filter(food => 
        food.toLowerCase().includes(query)
    );
    
    displayFoodResults(results);
}

// Display food search results
function displayFoodResults(results) {
    const container = document.getElementById('food-results');
    
    if (results.length === 0) {
        container.innerHTML = '<div class="text-center text-gray-500 py-4">No foods found</div>';
        return;
    }
    
    container.innerHTML = results.map(food => {
        const nutrition = foodDatabase[food];
        return `
            <div class="food-item p-3 border border-gray-200 rounded-lg" onclick="addFood('${food}')">
                <div class="flex justify-between items-center">
                    <div>
                        <div class="font-medium text-gray-900 capitalize">${food}</div>
                        <div class="text-sm text-gray-600">${nutrition.serving}</div>
                    </div>
                    <div class="text-right text-sm">
                        <div class="font-medium text-gray-900">${nutrition.calories} cal</div>
                        <div class="text-gray-600">P:${nutrition.protein}g C:${nutrition.carbs}g F:${nutrition.fat}g</div>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// Clear food search results
function clearFoodResults() {
    document.getElementById('food-results').innerHTML = '<div class="text-center text-gray-500 py-4">Search for foods to add to your daily intake</div>';
}

// Clear food search (alias for consistency)
function clearFoodSearch() {
    clearFoodResults();
}

// Add food to selected foods
function addFood(foodName, amount = null) {
    const nutrition = foodDatabase[foodName];
    
    if (!amount) {
        amount = prompt(`Enter amount in grams for ${foodName}:`, '100');
    }
    
    if (amount && !isNaN(amount) && amount > 0) {
        const multiplier = parseFloat(amount) / 100;
        const foodEntry = {
            id: Date.now() + Math.random(),
            name: foodName,
            amount: parseFloat(amount),
            meal: '', // Will be set after meal selection
            calories: Math.round(nutrition.calories * multiplier),
            protein: Math.round(nutrition.protein * multiplier * 10) / 10,
            carbs: Math.round(nutrition.carbs * multiplier * 10) / 10,
            fat: Math.round(nutrition.fat * multiplier * 10) / 10
        };
        
        // Store the food data and show meal selection modal
        pendingFood = foodEntry;
        showMealModal();
        
        clearFoodResults();
        document.getElementById('food-search').value = '';
    }
}

// Quick add food with predefined amount
function quickAddFood(foodName, amount) {
    addFood(foodName, amount);
}

// Update food display for all meals
function updateFoodDisplay() {
    const meals = ['breakfast', 'lunch', 'dinner', 'snacks'];
    
    meals.forEach(meal => {
        const container = document.getElementById(meal + '-foods');
        const mealFoods = selectedFoods.filter(food => food.meal === meal);
        
        if (mealFoods.length === 0) {
            container.innerHTML = '<div class="text-center text-gray-500 py-4">No foods added yet</div>';
        } else {
            container.innerHTML = mealFoods.map(food => `
                <div class="flex justify-between items-center p-3 bg-white rounded-lg border border-gray-200">
                    <div>
                        <div class="font-medium text-gray-900 capitalize">${food.name}</div>
                        <div class="text-sm text-gray-600">${food.amount}g</div>
                    </div>
                    <div class="text-right">
                        <div class="font-medium text-gray-900">${food.calories} cal</div>
                        <div class="text-sm text-gray-600">P:${food.protein}g C:${food.carbs}g F:${food.fat}g</div>
                    </div>
                    <button onclick="removeFood('${food.id}')" class="ml-4 text-red-500 hover:text-red-700">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                        </svg>
                    </button>
                </div>
            `).join('');
        }
    });
}

// Remove food from selected foods
function removeFood(foodId) {
    selectedFoods = selectedFoods.filter(food => food.id !== foodId);
    updateFoodDisplay();
    updateSummary();
    saveFoods();
}

// Update daily summary
function updateSummary() {
    const totals = selectedFoods.reduce((acc, food) => {
        acc.calories += food.calories;
        acc.protein += food.protein;
        acc.carbs += food.carbs;
        acc.fat += food.fat;
        return acc;
    }, { calories: 0, protein: 0, carbs: 0, fat: 0 });
    
    // Update summary display
    document.getElementById('total-calories').textContent = totals.calories;
    document.getElementById('total-protein').textContent = Math.round(totals.protein * 10) / 10 + 'g';
    document.getElementById('total-carbs').textContent = Math.round(totals.carbs * 10) / 10 + 'g';
    document.getElementById('total-fat').textContent = Math.round(totals.fat * 10) / 10 + 'g';
    
    // Update macro breakdown
    document.getElementById('protein-breakdown').textContent = Math.round(totals.protein * 10) / 10 + 'g';
    document.getElementById('carbs-breakdown').textContent = Math.round(totals.carbs * 10) / 10 + 'g';
    document.getElementById('fat-breakdown').textContent = Math.round(totals.fat * 10) / 10 + 'g';
    
    // Update progress bars (assuming 2000 calorie goal for visualization)
    const maxCalories = 2000;
    const proteinPercent = Math.min(100, (totals.protein / 150) * 100); // Assuming 150g protein goal
    const carbsPercent = Math.min(100, (totals.carbs / 250) * 100); // Assuming 250g carbs goal
    const fatPercent = Math.min(100, (totals.fat / 67) * 100); // Assuming 67g fat goal
    
    document.getElementById('protein-breakdown-bar').style.width = proteinPercent + '%';
    document.getElementById('carbs-breakdown-bar').style.width = carbsPercent + '%';
    document.getElementById('fat-breakdown-bar').style.width = fatPercent + '%';
}

// Clear all foods
function clearAllFoods() {
    if (confirm('Are you sure you want to clear all foods?')) {
        selectedFoods = [];
        updateFoodDisplay();
        updateSummary();
        saveFoods();
    }
}

// Export food log
function exportFoodLog() {
    if (selectedFoods.length === 0) {
        alert('No foods to export');
        return;
    }
    
    const totals = selectedFoods.reduce((acc, food) => {
        acc.calories += food.calories;
        acc.protein += food.protein;
        acc.carbs += food.carbs;
        acc.fat += food.fat;
        return acc;
    }, { calories: 0, protein: 0, carbs: 0, fat: 0 });
    
    let log = 'Food Log - ' + new Date().toLocaleDateString() + '\n\n';
    log += 'SUMMARY:\n';
    log += `Total Calories: ${totals.calories}\n`;
    log += `Total Protein: ${Math.round(totals.protein * 10) / 10}g\n`;
    log += `Total Carbs: ${Math.round(totals.carbs * 10) / 10}g\n`;
    log += `Total Fat: ${Math.round(totals.fat * 10) / 10}g\n\n`;
    
    const meals = ['breakfast', 'lunch', 'dinner', 'snacks'];
    meals.forEach(meal => {
        const mealFoods = selectedFoods.filter(food => food.meal === meal);
        if (mealFoods.length > 0) {
            log += `${meal.toUpperCase()}:\n`;
            mealFoods.forEach(food => {
                log += `- ${food.name}: ${food.amount}g (${food.calories} cal, P:${food.protein}g, C:${food.carbs}g, F:${food.fat}g)\n`;
            });
            log += '\n';
        }
    });
    
    // Create and download file
    const blob = new Blob([log], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'food-log-' + new Date().toISOString().split('T')[0] + '.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
}

// Save foods to localStorage
function saveFoods() {
    const dateKey = formatDateKey(currentDate);
    dailyLogs[dateKey] = [...selectedFoods];
    localStorage.setItem('dailyLogs', JSON.stringify(dailyLogs));
}

// Load saved foods from localStorage
function loadSavedFoods() {
    const saved = localStorage.getItem('selectedFoods');
    if (saved) {
        selectedFoods = JSON.parse(saved);
        updateFoodDisplay();
        updateSummary();
    }
}

// Load all daily logs
function loadDailyLogs() {
    const saved = localStorage.getItem('dailyLogs');
    if (saved) {
        dailyLogs = JSON.parse(saved);
    }
}

// Load current day's data
function loadCurrentDay() {
    const dateKey = formatDateKey(currentDate);
    selectedFoods = dailyLogs[dateKey] || [];
    updateFoodDisplay();
    updateSummary();
}

// Format date as key (YYYY-MM-DD)
function formatDateKey(date) {
    return date.toISOString().split('T')[0];
}

// Format date for display
function formatDateDisplay(date) {
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    
    if (formatDateKey(date) === formatDateKey(today)) {
        return 'Today';
    } else if (formatDateKey(date) === formatDateKey(yesterday)) {
        return 'Yesterday';
    } else {
        return date.toLocaleDateString('en-US', { 
            weekday: 'short', 
            month: 'short', 
            day: 'numeric' 
        });
    }
}

// ===== FOOD MANAGEMENT FUNCTIONS =====

// Toggle food form visibility
function toggleFoodForm() {
    const form = document.getElementById('food-form');
    const isHidden = form.classList.contains('hidden');
    
    if (isHidden) {
        form.classList.remove('hidden');
        clearFoodForm();
    } else {
        form.classList.add('hidden');
        cancelFoodEdit();
    }
}

// Clear food form
function clearFoodForm() {
    document.getElementById('food-name').value = '';
    document.getElementById('food-serving').value = '';
    document.getElementById('food-calories').value = '';
    document.getElementById('food-protein').value = '';
    document.getElementById('food-carbs').value = '';
    document.getElementById('food-fat').value = '';
    editingFoodId = null;
}

// Save food (add or edit)
function saveFood() {
    const name = document.getElementById('food-name').value.trim();
    const serving = document.getElementById('food-serving').value.trim();
    const calories = parseFloat(document.getElementById('food-calories').value);
    const protein = parseFloat(document.getElementById('food-protein').value);
    const carbs = parseFloat(document.getElementById('food-carbs').value);
    const fat = parseFloat(document.getElementById('food-fat').value);
    
    // Validate inputs
    if (!name || !serving || isNaN(calories) || isNaN(protein) || isNaN(carbs) || isNaN(fat)) {
        alert('Please fill in all fields with valid numbers');
        return;
    }
    
    if (calories < 0 || protein < 0 || carbs < 0 || fat < 0) {
        alert('Nutrition values cannot be negative');
        return;
    }
    
    const foodData = {
        calories: calories,
        protein: protein,
        carbs: carbs,
        fat: fat,
        serving: serving
    };
    
    if (editingFoodId) {
        // Edit existing food
        foodDatabase[editingFoodId] = foodData;
        alert('Food updated successfully!');
    } else {
        // Add new food
        const foodKey = name.toLowerCase();
        if (foodDatabase[foodKey]) {
            if (!confirm('A food with this name already exists. Do you want to replace it?')) {
                return;
            }
        }
        foodDatabase[foodKey] = foodData;
        alert('Food added successfully!');
    }
    
    // Update displays
    updateFoodList();
    clearFoodSearch();
    toggleFoodForm();
    saveFoodDatabase();
}

// Cancel food edit
function cancelFoodEdit() {
    clearFoodForm();
    document.getElementById('food-form').classList.add('hidden');
}

// Edit existing food
function editFood(foodName) {
    const food = foodDatabase[foodName];
    if (!food) return;
    
    editingFoodId = foodName;
    
    // Populate form
    document.getElementById('food-name').value = foodName;
    document.getElementById('food-serving').value = food.serving;
    document.getElementById('food-calories').value = food.calories;
    document.getElementById('food-protein').value = food.protein;
    document.getElementById('food-carbs').value = food.carbs;
    document.getElementById('food-fat').value = food.fat;
    
    // Show form
    document.getElementById('food-form').classList.remove('hidden');
    
    // Scroll to form
    document.getElementById('food-form').scrollIntoView({ behavior: 'smooth' });
}

// Delete food
function deleteFood(foodName) {
    if (!confirm(`Are you sure you want to delete "${foodName}"?`)) {
        return;
    }
    
    delete foodDatabase[foodName];
    updateFoodList();
    clearFoodSearch();
    saveFoodDatabase();
    alert('Food deleted successfully!');
}

// Update food list display
function updateFoodList() {
    const container = document.getElementById('food-list');
    const foods = Object.keys(foodDatabase);
    
    if (foods.length === 0) {
        container.innerHTML = '<div class="text-center text-gray-500 py-4 text-sm">No custom foods added yet</div>';
        return;
    }
    
    container.innerHTML = foods.map(foodName => {
        const food = foodDatabase[foodName];
        return `
            <div class="p-3 border border-gray-200 rounded-lg bg-gray-50">
                <div class="flex justify-between items-start mb-2">
                    <div class="flex-1">
                        <div class="font-medium text-gray-900 capitalize text-sm">${foodName}</div>
                        <div class="text-xs text-gray-600">${food.serving}</div>
                    </div>
                    <div class="flex space-x-1">
                        <button onclick="editFood('${foodName}')" class="text-blue-500 hover:text-blue-700" title="Edit">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                            </svg>
                        </button>
                        <button onclick="deleteFood('${foodName}')" class="text-red-500 hover:text-red-700" title="Delete">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                            </svg>
                        </button>
                    </div>
                </div>
                <div class="text-xs text-gray-600">
                    ${food.calories} cal • P:${food.protein}g • C:${food.carbs}g • F:${food.fat}g
                </div>
            </div>
        `;
    }).join('');
}

// Save food database to localStorage
function saveFoodDatabase() {
    localStorage.setItem('foodDatabase', JSON.stringify(foodDatabase));
}

// Load food database from localStorage
function loadFoodDatabase() {
    const saved = localStorage.getItem('foodDatabase');
    if (saved) {
        const customFoods = JSON.parse(saved);
        // Merge with default database
        foodDatabase = { ...foodDatabase, ...customFoods };
    }
}

// ===== MEAL SELECTION FUNCTIONS =====

// Show meal selection modal
function showMealModal() {
    const modal = document.getElementById('meal-modal');
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
    
    // Add click-outside-to-close functionality
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            cancelMealSelection();
        }
    });
}

// Hide meal selection modal
function hideMealModal() {
    document.getElementById('meal-modal').classList.add('hidden');
    document.body.style.overflow = 'auto'; // Restore scrolling
    pendingFood = null;
}

// Select meal and add food
function selectMeal(meal) {
    if (pendingFood) {
        pendingFood.meal = meal;
        selectedFoods.push(pendingFood);
        updateFoodDisplay();
        updateSummary();
        saveFoods();
        
        // Show success message
        const mealNames = {
            'breakfast': 'Breakfast',
            'lunch': 'Lunch', 
            'dinner': 'Dinner',
            'snacks': 'Snacks'
        };
        
        alert(`${pendingFood.name} (${pendingFood.amount}g) added to ${mealNames[meal]}!`);
    }
    
    hideMealModal();
}

// Cancel meal selection
function cancelMealSelection() {
    hideMealModal();
}

// ===== DATE NAVIGATION FUNCTIONS =====

// Update date display
function updateDateDisplay() {
    document.getElementById('current-date').textContent = formatDateDisplay(currentDate);
    document.getElementById('date-display').textContent = currentDate.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
}

// Navigate to previous day
function previousDay() {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() - 1);
    currentDate = newDate;
    loadCurrentDay();
    updateDateDisplay();
    updateHistoryDisplay();
    updateWeeklySummary();
}

// Navigate to next day
function nextDay() {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() + 1);
    currentDate = newDate;
    loadCurrentDay();
    updateDateDisplay();
    updateHistoryDisplay();
    updateWeeklySummary();
}

// Go to today
function goToToday() {
    currentDate = new Date();
    loadCurrentDay();
    updateDateDisplay();
    updateHistoryDisplay();
    updateWeeklySummary();
}

// ===== HISTORY FUNCTIONS =====

// Update history display
function updateHistoryDisplay() {
    const container = document.getElementById('history-list');
    const today = new Date();
    const history = [];
    
    // Get last 7 days
    for (let i = 6; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        const dateKey = formatDateKey(date);
        const dayLogs = dailyLogs[dateKey] || [];
        
        const totals = dayLogs.reduce((acc, food) => {
            acc.calories += food.calories;
            acc.protein += food.protein;
            acc.carbs += food.carbs;
            acc.fat += food.fat;
            return acc;
        }, { calories: 0, protein: 0, carbs: 0, fat: 0 });
        
        history.push({
            date: date,
            dateKey: dateKey,
            totals: totals,
            isToday: formatDateKey(date) === formatDateKey(today),
            isCurrent: formatDateKey(date) === formatDateKey(currentDate)
        });
    }
    
    container.innerHTML = history.map(day => {
        const isActive = day.isCurrent ? 'bg-blue-50 border-blue-200' : 'bg-gray-50 border-gray-200';
        const isToday = day.isToday ? 'font-semibold' : 'font-normal';
        
        return `
            <div class="p-3 border rounded-lg cursor-pointer transition-colors ${isActive}" onclick="goToDate('${day.dateKey}')">
                <div class="flex justify-between items-center mb-1">
                    <div class="${isToday} text-gray-900">${formatDateDisplay(day.date)}</div>
                    <div class="text-sm font-medium text-gray-900">${day.totals.calories} cal</div>
                </div>
                <div class="text-xs text-gray-600">
                    P:${Math.round(day.totals.protein * 10) / 10}g • C:${Math.round(day.totals.carbs * 10) / 10}g • F:${Math.round(day.totals.fat * 10) / 10}g
                </div>
            </div>
        `;
    }).join('');
}

// Go to specific date
function goToDate(dateKey) {
    const date = new Date(dateKey);
    currentDate = date;
    loadCurrentDay();
    updateDateDisplay();
    updateHistoryDisplay();
    updateWeeklySummary();
}

// Update weekly summary
function updateWeeklySummary() {
    const today = new Date();
    let totalCalories = 0;
    let totalProtein = 0;
    let totalCarbs = 0;
    let totalFat = 0;
    let dayCount = 0;
    
    // Calculate averages for last 7 days
    for (let i = 6; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        const dateKey = formatDateKey(date);
        const dayLogs = dailyLogs[dateKey] || [];
        
        if (dayLogs.length > 0) {
            const totals = dayLogs.reduce((acc, food) => {
                acc.calories += food.calories;
                acc.protein += food.protein;
                acc.carbs += food.carbs;
                acc.fat += food.fat;
                return acc;
            }, { calories: 0, protein: 0, carbs: 0, fat: 0 });
            
            totalCalories += totals.calories;
            totalProtein += totals.protein;
            totalCarbs += totals.carbs;
            totalFat += totals.fat;
            dayCount++;
        }
    }
    
    const avgCalories = dayCount > 0 ? Math.round(totalCalories / dayCount) : 0;
    const avgProtein = dayCount > 0 ? Math.round(totalProtein / dayCount * 10) / 10 : 0;
    const avgCarbs = dayCount > 0 ? Math.round(totalCarbs / dayCount * 10) / 10 : 0;
    const avgFat = dayCount > 0 ? Math.round(totalFat / dayCount * 10) / 10 : 0;
    
    document.getElementById('avg-calories').textContent = avgCalories;
    document.getElementById('avg-protein').textContent = avgProtein + 'g';
    document.getElementById('avg-carbs').textContent = avgCarbs + 'g';
    document.getElementById('avg-fat').textContent = avgFat + 'g';
}

// Export week history
function exportWeekHistory() {
    const today = new Date();
    let log = 'Weekly Food Log - ' + today.toLocaleDateString() + '\n\n';
    
    for (let i = 6; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        const dateKey = formatDateKey(date);
        const dayLogs = dailyLogs[dateKey] || [];
        
        log += `${formatDateDisplay(date)} (${date.toLocaleDateString()}):\n`;
        
        if (dayLogs.length === 0) {
            log += 'No foods logged\n\n';
            continue;
        }
        
        const totals = dayLogs.reduce((acc, food) => {
            acc.calories += food.calories;
            acc.protein += food.protein;
            acc.carbs += food.carbs;
            acc.fat += food.fat;
            return acc;
        }, { calories: 0, protein: 0, carbs: 0, fat: 0 });
        
        const meals = ['breakfast', 'lunch', 'dinner', 'snacks'];
        meals.forEach(meal => {
            const mealFoods = dayLogs.filter(food => food.meal === meal);
            if (mealFoods.length > 0) {
                log += `  ${meal.toUpperCase()}:\n`;
                mealFoods.forEach(food => {
                    log += `    - ${food.name}: ${food.amount}g (${food.calories} cal, P:${food.protein}g, C:${food.carbs}g, F:${food.fat}g)\n`;
                });
            }
        });
        
        log += `  TOTAL: ${totals.calories} cal, P:${Math.round(totals.protein * 10) / 10}g, C:${Math.round(totals.carbs * 10) / 10}g, F:${Math.round(totals.fat * 10) / 10}g\n\n`;
    }
    
    // Create and download file
    const blob = new Blob([log], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'weekly-food-log-' + today.toISOString().split('T')[0] + '.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
}
