const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// keeping submissions here for this demo
let submissions = [];

// small validation helpers
function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function validatePhone(phone) {
  const phoneRegex = /^[0-9]{10}$/;
  return phoneRegex.test(phone.replace(/\D/g, ''));
}

function validateAge(age) {
  const ageNum = parseInt(age, 10);
  return !isNaN(ageNum) && ageNum >= 18 && ageNum <= 120;
}

function validateForm(data) {
  const errors = [];

  if (!data.fullName || data.fullName.trim().length === 0) {
    errors.push('Full Name is required');
  }

  if (!data.email || !validateEmail(data.email)) {
    errors.push('Valid email address is required');
  }

  if (!data.phone || !validatePhone(data.phone)) {
    errors.push('Valid 10-digit phone number is required');
  }

  if (!data.age || !validateAge(data.age)) {
    errors.push('Age must be between 18 and 120');
  }

  if (!data.country || data.country.trim().length === 0) {
    errors.push('Country selection is required');
  }

  if (!data.message || data.message.trim().length < 10) {
    errors.push('Message must be at least 10 characters long');
  }

  if (!data.terms) {
    errors.push('You must agree to the terms and conditions');
  }

  return errors;
}

// home page
app.get('/', (req, res) => {
  res.render('index', { 
    title: 'Registration Form',
    submissionCount: submissions.length 
  });
});

// submit form after validation
app.post('/submit', (req, res) => {
  const { fullName = '', email = '', phone = '', age = '', country = '', message = '', terms = '' } = req.body;

  const formData = {
    fullName: fullName.trim(),
    email: email.trim(),
    phone: phone.trim(),
    age: age.trim(),
    country: country.trim(),
    message: message.trim(),
    terms: terms === 'on'
  };

  // check the form before saving
  const errors = validateForm(formData);

  if (errors.length > 0) {
    return res.render('index', {
      title: 'Registration Form',
      errors,
      previousData: formData,
      submissionCount: submissions.length
    });
  }

  // Store validated data with timestamp
  const submission = {
    ...formData,
    submittedAt: new Date(),
    id: Date.now()
  };

  submissions.push(submission);

  res.render('result', {
    title: 'Submission Successful',
    data: submission
  });
});

// GET /submissions - view all stored submissions
app.get('/submissions', (req, res) => {
  res.render('submissions', {
    title: 'All Submissions',
    submissions
  });
});

// POST /clear - clear all submissions
app.post('/clear', (req, res) => {
  submissions = [];
  res.redirect('/submissions');
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
  console.log(`Visit http://localhost:${PORT} to start`);
});
