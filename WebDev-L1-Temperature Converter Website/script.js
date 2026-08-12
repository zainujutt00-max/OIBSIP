// Temperature Converter Application

// Constants
const ABSOLUTE_ZERO_CELSIUS = -273.15;
const ABSOLUTE_ZERO_FAHRENHEIT = -459.67;
const ABSOLUTE_ZERO_KELVIN = 0;

// DOM Elements
const tempInput = document.getElementById('tempInput');
const convertBtn = document.getElementById('convertBtn');
const errorMessage = document.getElementById('errorMessage');
const alert = document.getElementById('alert');
const resultsSection = document.getElementById('resultsSection');
const celsiusResult = document.getElementById('celsiusResult');
const fahrenheitResult = document.getElementById('fahrenheitResult');
const kelvinResult = document.getElementById('kelvinResult');
const inputUnitRadios = document.querySelectorAll('input[name="inputUnit"]');

// Event Listeners
convertBtn.addEventListener('click', handleConvert);
tempInput.addEventListener('input', clearError);
tempInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleConvert();
});
inputUnitRadios.forEach(radio => {
    radio.addEventListener('change', clearResults);
});

/**
 * Clear error message
 */
function clearError() {
    errorMessage.textContent = '';
}

/**
 * Clear previous results
 */
function clearResults() {
    resultsSection.style.display = 'none';
    alert.style.display = 'none';
}

/**
 * Show alert message
 * @param {string} message - Alert message
 * @param {string} type - Alert type ('error', 'warning', 'success')
 */
function showAlert(message, type = 'error') {
    alert.textContent = message;
    alert.className = `alert ${type}`;
    alert.style.display = 'flex';
}

/**
 * Validate input
 * @returns {boolean} - True if input is valid
 */
function validateInput() {
    const value = tempInput.value.trim();
    errorMessage.textContent = '';

    // Check if input is empty
    if (value === '') {
        errorMessage.textContent = 'Please enter a temperature value';
        return false;
    }

    // Check if input is a valid number
    const numValue = parseFloat(value);
    if (isNaN(numValue)) {
        errorMessage.textContent = 'Please enter a valid numeric value';
        return false;
    }

    // Check for absolute zero violations
    const inputUnit = getSelectedInputUnit();
    
    if (inputUnit === 'celsius' && numValue < ABSOLUTE_ZERO_CELSIUS) {
        errorMessage.textContent = `Temperature cannot be below ${ABSOLUTE_ZERO_CELSIUS}°C (Absolute Zero)`;
        return false;
    }
    
    if (inputUnit === 'fahrenheit' && numValue < ABSOLUTE_ZERO_FAHRENHEIT) {
        errorMessage.textContent = `Temperature cannot be below ${ABSOLUTE_ZERO_FAHRENHEIT}°F (Absolute Zero)`;
        return false;
    }
    
    if (inputUnit === 'kelvin' && numValue < ABSOLUTE_ZERO_KELVIN) {
        errorMessage.textContent = `Temperature cannot be below ${ABSOLUTE_ZERO_KELVIN}K (Absolute Zero)`;
        return false;
    }

    return true;
}

/**
 * Get selected input unit
 * @returns {string} - Selected unit ('celsius', 'fahrenheit', or 'kelvin')
 */
function getSelectedInputUnit() {
    return document.querySelector('input[name="inputUnit"]:checked').value;
}

/**
 * Convert temperature from any unit to all units
 * @param {number} value - Temperature value
 * @param {string} fromUnit - Original unit
 * @returns {object} - Object with celsius, fahrenheit, kelvin properties
 */
function convertTemperature(value, fromUnit) {
    let celsius;

    // First, convert to Celsius as base unit
    switch (fromUnit) {
        case 'celsius':
            celsius = value;
            break;
        case 'fahrenheit':
            celsius = (value - 32) * 5 / 9;
            break;
        case 'kelvin':
            celsius = value - 273.15;
            break;
        default:
            celsius = value;
    }

    // Convert from Celsius to all units
    const fahrenheit = (celsius * 9 / 5) + 32;
    const kelvin = celsius + 273.15;

    return {
        celsius: parseFloat(celsius.toFixed(2)),
        fahrenheit: parseFloat(fahrenheit.toFixed(2)),
        kelvin: parseFloat(kelvin.toFixed(2))
    };
}

/**
 * Display results
 * @param {object} results - Object with celsius, fahrenheit, kelvin properties
 */
function displayResults(results) {
    celsiusResult.textContent = results.celsius.toFixed(2);
    fahrenheitResult.textContent = results.fahrenheit.toFixed(2);
    kelvinResult.textContent = results.kelvin.toFixed(2);
    
    resultsSection.style.display = 'block';
    alert.style.display = 'none';

    // Scroll to results on small screens
    if (window.innerWidth <= 600) {
        resultsSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}

/**
 * Handle convert button click
 */
function handleConvert() {
    // Validate input
    if (!validateInput()) {
        resultsSection.style.display = 'none';
        return;
    }

    // Get input value and unit
    const value = parseFloat(tempInput.value);
    const inputUnit = getSelectedInputUnit();

    // Convert temperature
    const results = convertTemperature(value, inputUnit);

    // Display results
    displayResults(results);

    // Show success alert only for absolute zero edge case
    if (value === ABSOLUTE_ZERO_CELSIUS || 
        value === ABSOLUTE_ZERO_FAHRENHEIT || 
        value === ABSOLUTE_ZERO_KELVIN) {
        showAlert('⚠️ Warning: You\'ve reached Absolute Zero!', 'warning');
    }
}

// Initialize - focus on input
window.addEventListener('load', () => {
    tempInput.focus();
});
