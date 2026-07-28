/* =========================================================
   NextGenLearners — Week 2: script.js
   1) Mobile nav toggle (hamburger)
   2) Apply Now form — per-field validation
   3) localStorage persistence + "My Submissions" render
   ========================================================= */

/* ---------- 1. Mobile nav toggle ---------- */

const hamburgerBtn = document.getElementById('hamburgerBtn');
const navLinks = document.getElementById('navLinks');
const siteNav = document.getElementById('siteNav');

hamburgerBtn.addEventListener('click', function () {
  const isOpen = navLinks.classList.toggle('active');
  siteNav.classList.toggle('open', isOpen);
  hamburgerBtn.classList.toggle('open', isOpen);
  hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
});

navLinks.querySelectorAll('a').forEach(function (link) {
  link.addEventListener('click', function () {
    navLinks.classList.remove('active');
    siteNav.classList.remove('open');
    hamburgerBtn.classList.remove('open');
    hamburgerBtn.setAttribute('aria-expanded', 'false');
  });
});

/* ---------- 2. Form + field references ---------- */

const form = document.getElementById('applicationForm');

const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');
const domainInput = document.getElementById('domain');
const universityInput = document.getElementById('university');
const statementInput = document.getElementById('statement');

const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const phoneError = document.getElementById('phoneError');
const domainError = document.getElementById('domainError');
const universityError = document.getElementById('universityError');
const statementError = document.getElementById('statementError');

/* Small helper so every validateX() doesn't repeat the same 6 lines */
function setFieldState(input, errorEl, isValid, message) {
  if (isValid) {
    input.classList.remove('invalid');
    errorEl.textContent = '';
    errorEl.classList.remove('show');
  } else {
    input.classList.add('invalid');
    errorEl.textContent = message;
    errorEl.classList.add('show');
  }
  return isValid;
}

/* ---------- Per-field validation functions ---------- */

function validateName() {
  const value = nameInput.value.trim();
  return setFieldState(nameInput, nameError, value !== '', 'Name is required.');
}

function validateEmail() {
  const value = emailInput.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (value === '') {
    return setFieldState(emailInput, emailError, false, 'Email is required.');
  }
  return setFieldState(emailInput, emailError, emailPattern.test(value), 'Enter a valid email address.');
}

function validatePhone() {
  const value = phoneInput.value.trim();
  const phonePattern = /^\+?[0-9]{10,13}$/;
  if (value === '') {
    return setFieldState(phoneInput, phoneError, false, 'Phone number is required.');
  }
  return setFieldState(phoneInput, phoneError, phonePattern.test(value), 'Enter a valid phone number (10–13 digits).');
}

function validateDomain() {
  return setFieldState(domainInput, domainError, domainInput.value !== '', 'Please select a domain.');
}

function validateUniversity() {
  const value = universityInput.value.trim();
  return setFieldState(universityInput, universityError, value !== '', 'University is required.');
}

function validateStatement() {
  const value = statementInput.value.trim();
  if (value === '') {
    return setFieldState(statementInput, statementError, false, 'Short statement is required.');
  }
  return setFieldState(statementInput, statementError, value.length >= 10, 'Please write at least 10 characters.');
}

/* Validate on blur for instant feedback */
nameInput.addEventListener('blur', validateName);
emailInput.addEventListener('blur', validateEmail);
phoneInput.addEventListener('blur', validatePhone);
domainInput.addEventListener('blur', validateDomain);
universityInput.addEventListener('blur', validateUniversity);
statementInput.addEventListener('blur', validateStatement);

/* ---------- 3. Submit handling + localStorage ---------- */

const thankYou = document.getElementById('thankYouMessage');
const submissionsList = document.getElementById('submissionsList');

function renderSubmissions() {
  const submissions = JSON.parse(localStorage.getItem('submissions')) || [];
  submissionsList.innerHTML = ''; // clear before re-rendering to avoid duplicates

  submissions.forEach(function (sub) {
    const li = document.createElement('li');
    li.textContent = sub.name + ' — ' + sub.domain + ' (' + sub.university + ')';
    submissionsList.appendChild(li);
  });
}

form.addEventListener('submit', function (e) {
  e.preventDefault(); // stop page reload, we handle everything in JS

  const isNameValid = validateName();
  const isEmailValid = validateEmail();
  const isPhoneValid = validatePhone();
  const isDomainValid = validateDomain();
  const isUniversityValid = validateUniversity();
  const isStatementValid = validateStatement();

  const isFormValid = isNameValid && isEmailValid && isPhoneValid &&
    isDomainValid && isUniversityValid && isStatementValid;

  if (!isFormValid) {
    return;
  }

  const submission = {
    name: nameInput.value.trim(),
    email: emailInput.value.trim(),
    phone: phoneInput.value.trim(),
    domain: domainInput.value,
    university: universityInput.value.trim(),
    statement: statementInput.value.trim(),
  };

  const submissions = JSON.parse(localStorage.getItem('submissions')) || [];
  submissions.push(submission);
  localStorage.setItem('submissions', JSON.stringify(submissions));

  thankYou.textContent = 'Thank you, ' + submission.name + '! Your application for ' +
    submission.domain + ' has been received.';
  thankYou.classList.remove('hidden');

  form.reset();
  renderSubmissions();
});

/* Render past submissions on page load so they persist across refresh */
renderSubmissions();
