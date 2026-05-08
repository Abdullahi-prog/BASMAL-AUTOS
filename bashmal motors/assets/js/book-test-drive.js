document.addEventListener('DOMContentLoaded', function() {
    // Mobile Navigation Toggle
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');

    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Form Handling
    const testDriveForm = document.getElementById('testDriveForm');
    const formStatus = document.getElementById('formStatus');

    if (testDriveForm) {
        testDriveForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Show loading state
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.textContent;
            submitBtn.disabled = true;
            submitBtn.textContent = 'Processing...';

            // Simulate API call
            setTimeout(() => {
                // Reset form
                testDriveForm.reset();
                
                // Show success message
                formStatus.textContent = 'Thank you! Your test drive request has been received. Our team will contact you shortly to confirm.';
                formStatus.className = 'form-status success';
                
                // Reset button
                submitBtn.disabled = false;
                submitBtn.textContent = originalBtnText;

                // Scroll to status message
                formStatus.scrollIntoView({ behavior: 'smooth', block: 'center' });

                // Hide message after 8 seconds
                setTimeout(() => {
                    formStatus.style.display = 'none';
                }, 8000);
            }, 1500);
        });
    }

    // Pre-fill car model if passed in URL
    const urlParams = new URLSearchParams(window.location.search);
    const carParam = urlParams.get('car');
    if (carParam && document.getElementById('carModel')) {
        const carSelect = document.getElementById('carModel');
        // Try to find matching option
        for (let i = 0; i < carSelect.options.length; i++) {
            if (carSelect.options[i].value.toLowerCase().includes(carParam.toLowerCase())) {
                carSelect.selectedIndex = i;
                break;
            }
        }
    }

    // Set minimum date to today
    const dateInput = document.getElementById('preferredDate');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
    }
});
