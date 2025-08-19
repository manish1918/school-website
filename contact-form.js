// Contact Form Handler
document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');
    
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(contactForm);
            const data = {
                name: formData.get('name'),
                email: formData.get('email'),
                phone: formData.get('phone'),
                subject: formData.get('subject'),
                message: formData.get('message')
            };
            
            // Show loading state
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;
            
            try {
                const response = await fetch('http://localhost:5000/api/contact', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(data)
                });
                
                const result = await response.json();
                
                if (result.success) {
                    formMessage.innerHTML = `
                        <div class="alert alert-success">
                            <i class="fas fa-check-circle"></i>
                            ${result.message}
                        </div>
                    `;
                    contactForm.reset();
                } else {
                    formMessage.innerHTML = `
                        <div class="alert alert-error">
                            <i class="fas fa-exclamation-circle"></i>
                            ${result.message || 'Something went wrong. Please try again.'}
                        </div>
                    `;
                }
            } catch (error) {
                console.error('Error:', error);
                formMessage.innerHTML = `
                    <div class="alert alert-error">
                        <i class="fas fa-exclamation-circle"></i>
                        Unable to send message. Please check your connection and try again.
                    </div>
                `;
            } finally {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                
                // Hide message after 5 seconds
                setTimeout(() => {
                    formMessage.innerHTML = '';
                }, 5000);
            }
        });
    }
    
    // Form validation helper
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    function validatePhone(phone) {
        const re = /^[0-9+\-\s()]+$/;
        return re.test(phone);
    }

    // Real-time form validation
    const inputs = document.querySelectorAll('#contactForm input, #contactForm textarea');
    
    inputs.forEach(input => {
        input.addEventListener('blur', () => {
            validateField(input);
        });
        
        input.addEventListener('input', () => {
            clearFieldError(input);
        });
    });

    function validateField(field) {
        const value = field.value.trim();
        const fieldName = field.name;
        let error = '';
        
        switch (fieldName) {
            case 'name':
                if (!value) error = 'Name is required';
                else if (value.length > 100) error = 'Name cannot exceed 100 characters';
                break;
                
            case 'email':
                if (!value) error = 'Email is required';
                else if (!validateEmail(value)) error = 'Please enter a valid email address';
                break;
                
            case 'phone':
                if (value && !validatePhone(value)) error = 'Please enter a valid phone number';
                break;
                
            case 'subject':
                if (!value) error = 'Subject is required';
                else if (value.length > 200) error = 'Subject cannot exceed 200 characters';
                break;
                
            case 'message':
                if (!value) error = 'Message is required';
                else if (value.length > 1000) error = 'Message cannot exceed 1000 characters';
                break;
        }
        
        if (error) {
            showFieldError(field, error);
        }
    }

    function showFieldError(field, error) {
        const formGroup = field.closest('.form-group');
        const errorElement = formGroup.querySelector('.error-message');
        
        if (errorElement) {
            errorElement.textContent = error;
            errorElement.style.display = 'block';
        }
        
        field.classList.add('error');
    }

    function clearFieldError(field) {
        const formGroup = field.closest('.form-group');
        const errorElement = formGroup.querySelector('.error-message');
        
        if (errorElement) {
            errorElement.style.display = 'none';
        }
        
        field.classList.remove('error');
    }
});
