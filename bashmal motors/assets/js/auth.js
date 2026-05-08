document.addEventListener('DOMContentLoaded', () => {
    // Check if already logged in
    if (localStorage.getItem('isLoggedIn') === 'true') {
        window.location.href = 'index.html';
        return;
    }

    // Mobile Navigation Toggle
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');

    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = navToggle.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.replace('fa-bars', 'fa-times');
            } else {
                icon.classList.replace('fa-times', 'fa-bars');
            }
        });
    }

    // Tab Switching Logic
    const tabBtns = document.querySelectorAll('.tab-btn');
    const formWrappers = document.querySelectorAll('.auth-form-wrapper');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.getAttribute('data-target');

            // Update buttons
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Update forms
            formWrappers.forEach(wrapper => {
                wrapper.classList.remove('active');
                if (wrapper.id === target) {
                    wrapper.classList.add('active');
                }
            });
        });
    });

    // Form Validation Logic
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            if (validateForm(loginForm)) {
                // Set login state
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('userEmail', document.getElementById('loginEmail').value);
                
                alert('Login successful! Welcome back to Bashmal Autos.');
                window.location.href = 'index.html';
            }
        });
    }

    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            if (validateForm(signupForm)) {
                const password = document.getElementById('signupPassword').value;
                const confirmPassword = document.getElementById('signupConfirmPassword').value;

                if (password !== confirmPassword) {
                    showError(document.getElementById('signupConfirmPassword'), 'Passwords do not match');
                    return;
                }

                // Set login state
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('userName', document.getElementById('signupName').value);
                localStorage.setItem('userEmail', document.getElementById('signupEmail').value);

                alert('Account created successfully! Welcome to the Bashmal Autos family.');
                window.location.href = 'index.html';
            }
        });
    }

    function validateForm(form) {
        let isValid = true;
        const inputs = form.querySelectorAll('input[required]');

        inputs.forEach(input => {
            if (!input.value.trim()) {
                showError(input);
                isValid = false;
            } else if (input.type === 'email' && !validateEmail(input.value)) {
                showError(input, 'Please enter a valid email address');
                isValid = false;
            } else if (input.id === 'signupPassword' && input.value.length < 8) {
                showError(input, 'Password must be at least 8 characters');
                isValid = false;
            } else {
                removeError(input);
            }
        });

        return isValid;
    }

    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    function showError(input, message) {
        input.classList.add('invalid');
        const errorMsg = input.nextElementSibling;
        if (errorMsg && errorMsg.classList.contains('error-msg')) {
            if (message) errorMsg.textContent = message;
            errorMsg.style.display = 'block';
        }
    }

    function removeError(input) {
        input.classList.remove('invalid');
        const errorMsg = input.nextElementSibling;
        if (errorMsg && errorMsg.classList.contains('error-msg')) {
            errorMsg.style.display = 'none';
        }
    }

    // Social Login Placeholders
    const socialBtns = document.querySelectorAll('.social-btn');
    socialBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const provider = btn.textContent.trim();
            // Set login state for demo purposes
            localStorage.setItem('isLoggedIn', 'true');
            alert(`Redirecting to ${provider} login...`);
            window.location.href = 'index.html';
        });
    });

    // Clear error on input
    const allInputs = document.querySelectorAll('.auth-form input');
    allInputs.forEach(input => {
        input.addEventListener('input', () => {
            removeError(input);
        });
    });
});
