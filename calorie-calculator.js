// Daily Calorie Calculator JavaScript

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    // Check if there are saved results
    const savedResults = localStorage.getItem('calorieResults');
    if (savedResults) {
        const results = JSON.parse(savedResults);
        displayResults(results);
    }
});

// Calculate daily calories and macros
function calculateCalories() {
    const age = parseInt(document.getElementById('age').value);
    const gender = document.getElementById('gender').value;
    const height = parseInt(document.getElementById('height').value);
    const weight = parseInt(document.getElementById('weight').value);
    const activity = parseFloat(document.getElementById('activity').value);
    const goal = document.getElementById('goal').value;
    
    // Validate inputs
    if (!age || !gender || !height || !weight || !activity || !goal) {
        alert('Please fill in all fields');
        return;
    }
    
    // Calculate BMR using Mifflin-St Jeor Equation
    let bmr;
    if (gender === 'male') {
        bmr = (10 * weight) + (6.25 * height) - (5 * age) + 5;
    } else {
        bmr = (10 * weight) + (6.25 * height) - (5 * age) - 161;
    }
    
    // Calculate TDEE
    let tdee = bmr * activity;
    
    // Adjust for goal
    let goalDescription = '';
    if (goal === 'lose') {
        tdee -= 500; // 500 calorie deficit for weight loss
        goalDescription = 'Weight Loss (500 calorie deficit)';
    } else if (goal === 'gain') {
        tdee += 500; // 500 calorie surplus for weight gain
        goalDescription = 'Weight Gain (500 calorie surplus)';
    } else {
        goalDescription = 'Weight Maintenance';
    }
    
    // Calculate macro distribution (40% carbs, 30% protein, 30% fat)
    const proteinCalories = tdee * 0.30;
    const carbCalories = tdee * 0.40;
    const fatCalories = tdee * 0.30;
    
    // Convert calories to grams (protein: 4 cal/g, carbs: 4 cal/g, fat: 9 cal/g)
    const results = {
        calories: Math.round(tdee),
        protein: Math.round(proteinCalories / 4),
        carbs: Math.round(carbCalories / 4),
        fat: Math.round(fatCalories / 9),
        bmr: Math.round(bmr),
        tdee: Math.round(tdee),
        goalDescription: goalDescription,
        proteinCalories: Math.round(proteinCalories),
        carbCalories: Math.round(carbCalories),
        fatCalories: Math.round(fatCalories)
    };
    
    // Save results to localStorage
    localStorage.setItem('calorieResults', JSON.stringify(results));
    
    // Display results
    displayResults(results);
}

// Display calculation results
function displayResults(results) {
    // Update main calorie display
    document.getElementById('daily-calories').textContent = results.calories;
    document.getElementById('goal-description').textContent = results.goalDescription;
    
    // Update macro displays
    document.getElementById('protein-grams').textContent = results.protein + 'g';
    document.getElementById('carbs-grams').textContent = results.carbs + 'g';
    document.getElementById('fat-grams').textContent = results.fat + 'g';
    
    // Update macro calories
    document.getElementById('protein-calories').textContent = results.proteinCalories + ' calories';
    document.getElementById('carbs-calories').textContent = results.carbCalories + ' calories';
    document.getElementById('fat-calories').textContent = results.fatCalories + ' calories';
    
    // Update calculation details
    document.getElementById('bmr-value').textContent = results.bmr;
    document.getElementById('tdee-value').textContent = results.tdee;
    
    // Show results section
    document.getElementById('results-section').classList.remove('hidden');
    
    // Scroll to results
    document.getElementById('results-section').scrollIntoView({ 
        behavior: 'smooth' 
    });
}

// Reset calculator
function resetCalculator() {
    // Clear form
    document.getElementById('age').value = '';
    document.getElementById('gender').value = '';
    document.getElementById('height').value = '';
    document.getElementById('weight').value = '';
    document.getElementById('activity').value = '';
    document.getElementById('goal').value = '';
    
    // Hide results
    document.getElementById('results-section').classList.add('hidden');
    
    // Clear saved results
    localStorage.removeItem('calorieResults');
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}
