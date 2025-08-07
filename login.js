// Dummy user data (simulate database)
const dummyUser = {
  email: "dhruvraj0602@gmail.com",
  password: "123456789"
};

// Sign In form handling
const signInForm = document.getElementById('signInForm');

if (signInForm) {
  signInForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const email = this.querySelector('input[type="email"]').value.trim();
    const password = this.querySelector('input[type="password"]').value;

    if (!email || !password) {
      alert('Please fill in both email and password.');
      return;
    }

    if (email === dummyUser.email && password === dummyUser.password) {
      alert('Sign In successful! Redirecting...');
      window.location.href = 'dashboard.html'; // redirect on success
    } else {
      alert('Incorrect email or password.');
    }
  });
}

// Sign Up form handling (basic validation and alert)
const signUpForm = document.getElementById('signUpForm');

if (signUpForm) {
  signUpForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const name = this.querySelector('input[type="text"]').value.trim();
    const email = this.querySelector('input[type="email"]').value.trim();
    const password = this.querySelector('input[type="password"]').value;

    if (!name || !email || !password) {
      alert('Please fill in all the fields.');
      return;
    }

    // Here you could add more validation, like email format or password strength

    alert(`Thank you for signing up, ${name}! You can now sign in.`);
    // Optionally reset the form
    this.reset();

    // Switch to sign-in panel after sign-up
    container.classList.remove('right-panel-active');
  });
}

// Toggle between Sign In and Sign Up panels
const container = document.getElementById('container');
const signUpButton = document.getElementById('signUp');
const signInButton = document.getElementById('signIn');

signUpButton.addEventListener('click', () => {
  container.classList.add('right-panel-active');
});

signInButton.addEventListener('click', () => {
  container.classList.remove('right-panel-active');
});
