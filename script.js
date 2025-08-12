// DOM elements
const form = document.getElementById('userForm');
const nameInput = document.getElementById('name');
const ageInput = document.getElementById('age');
const greeting = document.getElementById('greeting');
const adultContent = document.getElementById('adultContent');
const ageInMonthsDisplay = document.getElementById('ageInMonths');
const quotesContainer = document.getElementById('quotes');
const outputSection = document.getElementById('output');

// Function to calculate age in months
function calculateAgeInMonths(age) {
  return age * 12;
}

// Function to display motivational quotes
function displayQuotes() {
  quotesContainer.innerHTML = '';
  const quote = "Believe in yourself and all that you are.";
  for (let i = 0; i < 5; i++) {
    const p = document.createElement('p');
    p.textContent = `${i + 1}. ${quote}`;
    quotesContainer.appendChild(p);
  }
}

// Function to load stored data
function loadUserData() {
  const storedName = localStorage.getItem('name');
  const storedAge = localStorage.getItem('age');

  if (storedName && storedAge) {
    greeting.textContent = `Hello, ${storedName}! 👋`;
    const ageNum = parseInt(storedAge);
    if (ageNum >= 18) {
      adultContent.textContent = "✅ You can access adult content.";
    } else {
      adultContent.textContent = "❌ You are too young for adult content.";
    }
    ageInMonthsDisplay.textContent = `You are approximately ${calculateAgeInMonths(ageNum)} months old.`;
    displayQuotes();
    outputSection.classList.remove('hidden');
  }
}

// Event listener for form submission
form.addEventListener('submit', function(e) {
  e.preventDefault();
  const nameValue = nameInput.value.trim();
  const ageValue = parseInt(ageInput.value);

  // Save to localStorage
  localStorage.setItem('name', nameValue);
  localStorage.setItem('age', ageValue);

  // Reload displayed data
  loadUserData();
});

// Load data when page loads
window.addEventListener('DOMContentLoaded', loadUserData);
