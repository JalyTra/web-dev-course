/firstName/
const firstName = document.querySelector('#first-name');

firstName.addEventListener('input', function(event) {
const currentValue = event.target.value;
console.log('Current input:', currentValue);
});

/lastName/
const lastName = document.querySelector('#last-name');

lastName.addEventListener('input', function(event) {
const currentValue = event.target.value;
console.log('Current input:', currentValue);
});

/email/
const email = document.querySelector('#email');

email.addEventListener('input', function(event) {
const currentValue = event.target.value;
console.log('Current input:', currentValue);
});

/form/
const form = document.querySelector('#signup-form');

form.addEventListener('submit', function(event) {
event.preventDefault();

/validity/
const isValid = validateForm();

if (isValid) {
console.log('Validation passed, submitting form');
form.submit();
} else {
console.log('Validation failed, showing errors');
}
});

/required/
const email = document.querySelector('#email').value;

if (email.trim() === '') {
console.log('Email is required');
}

/validityAndErrors/
function isValidEmail(email) {
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
return emailPattern.test(email);
}

function isValidPhone(phone) {
const phonePattern = /^\d{3}-\d{3}-\d{4}$/;
return phonePattern.test(phone);
}

function showError(inputId, message) {
const input = document.querySelector(`#${inputId}`);
const errorSpan = document.querySelector(`#${inputId}-error`);

input.classList.add('input-error');
errorSpan.textContent = message;
}

function clearError(inputId) {
const input = document.querySelector(`#${inputId}`);
const errorSpan = document.querySelector(`#${inputId}-error`);

input.classList.remove('input-error');
errorSpan.textContent = '';
}

function validateForm() {
const email = document.querySelector('#email').value;

if (email.trim() === '') {
return { valid: false, message: 'Email is required' };
}

if (!email.includes('@')) {
return { valid: false, message: 'Please enter a valid email' };
}

document.querySelector('#email').addEventListener('input', function() {
clearError('email');
});

  /class types/
const classes = [
{ id: 1, class: "Gentle", description: slow paced, low-impact },
{ id: 2, class: "Vinyasa", description: breath-synchronized flow },
{ id: 3, class: "Restorative", description: prop supported, deep relaxation }
];

console.log(classes[0].class); // Gentle
console.log(classes[2].description); // prop supported, deep relaxation

classes[1].class
