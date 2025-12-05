document.addEventListener('DOMContentLoaded', function() {
    // Tab switching
    const authTabs = document.querySelectorAll('.auth-tab');
    
    authTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const tabType = this.getAttribute('data-tab');
            
            // Update active tab
            authTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // Redirect to the appropriate page
            if (tabType === 'login' && window.location.pathname.includes('register.html')) {
                window.location.href = 'login.html';
            } else if (tabType === 'register' && window.location.pathname.includes('login.html')) {
                window.location.href = 'register.html';
            }
        });
    });
    
    // Toggle password visibility
    const togglePasswordBtns = document.querySelectorAll('.toggle-password');
    
    togglePasswordBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const passwordInput = this.previousElementSibling;
            
            if (passwordInput.type === 'password') {
                passwordInput.type = 'text';
                this.classList.remove('fa-eye-slash');
                this.classList.add('fa-eye');
            } else {
                passwordInput.type = 'password';
                this.classList.remove('fa-eye');
                this.classList.add('fa-eye-slash');
            }
        });
    });
    
    // Account type selection
    const accountTypes = document.querySelectorAll('.account-type');
    
    accountTypes.forEach(type => {
        type.addEventListener('click', function() {
            accountTypes.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Password strength meter
    const passwordInput = document.getElementById('password');
    const strengthMeter = document.querySelector('.strength-meter');
    const strengthText = document.querySelector('.strength-text');
    
    if (passwordInput && strengthMeter && strengthText) {
        passwordInput.addEventListener('input', updatePasswordStrength);
    }
    
    function updatePasswordStrength() {
        const password = passwordInput.value;
        const meterSections = document.querySelectorAll('.meter-section');
        
        // Reset meter
        meterSections.forEach(section => {
            section.className = 'meter-section';
        });
        
        // Calculate strength
        let strength = 0;
        
        if (password.length >= 8) strength++;
        if (password.match(/[a-z]/) && password.match(/[A-Z]/)) strength++;
        if (password.match(/\d/)) strength++;
        if (password.match(/[^a-zA-Z\d]/)) strength++;
        
        // Update meter
        for (let i = 0; i < strength; i++) {
            if (meterSections[i]) {
                if (strength === 1) {
                    meterSections[i].classList.add('weak');
                } else if (strength === 2 || strength === 3) {
                    meterSections[i].classList.add('medium');
                } else {
                    meterSections[i].classList.add('strong');
                }
            }
        }
        
        // Update text
        if (password.length === 0) {
            strengthText.textContent = 'Password strength';
        } else if (strength === 1) {
            strengthText.textContent = 'Weak';
        } else if (strength === 2) {
            strengthText.textContent = 'Fair';
        } else if (strength === 3) {
            strengthText.textContent = 'Good';
        } else {
            strengthText.textContent = 'Strong';
        }
    }
    
    // Form submission
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }
    
    function handleLogin(e) {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const remember = document.getElementById('remember')?.checked;
        
        // Validate form
        if (!email || !password) {
            showNotification('Please fill in all fields', 'error');
            return;
        }
        
        // Simulate API call
        setTimeout(() => {
            // For demo purposes, we'll just store the user in localStorage
            const user = {
                email: email,
                name: email.split('@')[0]
            };
            
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('user', JSON.stringify(user));
            
            // Redirect to dashboard
            window.location.href = 'dashboard.html';
        }, 1000);
    }
    
    function handleRegister(e) {
        e.preventDefault();
        
        const firstName = document.getElementById('first-name').value;
        const lastName = document.getElementById('last-name').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirm-password').value;
        const terms = document.getElementById('terms')?.checked;
        const accountType = document.querySelector('.account-type.active')?.getAttribute('data-type');
        
        // Validate form
        if (!firstName || !lastName || !email || !password || !confirmPassword) {
            showNotification('Please fill in all fields', 'error');
            return;
        }
        
        if (password !== confirmPassword) {
            showNotification('Passwords do not match', 'error');
            return;
        }
        
        if (!terms) {
            showNotification('Please agree to the terms and conditions', 'error');
            return;
        }
        
        // Simulate API call
        setTimeout(() => {
            // For demo purposes, we'll just store the user in localStorage
            const user = {
                firstName: firstName,
                lastName: lastName,
                email: email,
                name: `${firstName} ${lastName}`,
                accountType: accountType || 'freelancer'
            };
            
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('user', JSON.stringify(user));
            
            // Redirect to dashboard
            window.location.href = 'dashboard.html';
        }, 1000);
    }
    
    // Notification function
    function showNotification(message, type = 'success') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
                <span>${message}</span>
            </div>
            <button class="notification-close">
                <i class="fas fa-times"></i>
            </button>
        `;
        
        // Add to DOM
        document.body.appendChild(notification);
        
        // Add CSS
        const style = document.createElement('style');
        style.textContent = `
            .notification {
                position: fixed;
                top: 20px;
                right: 20px;
                padding: 1rem;
                border-radius: var(--border-radius);
                background-color: white;
                box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
                display: flex;
                align-items: center;
                justify-content: space-between;
                z-index: 1000;
                min-width: 300px;
                transform: translateX(100%);
                animation: slideIn 0.3s forwards;
            }
            
            .notification.success {
                border-left: 4px solid var(--success-color);
            }
            
            .notification.error {
                border-left: 4px solid var(--danger-color);
            }
            
            .notification-content {
                display: flex;
                align-items: center;
            }
            
            .notification-content i {
                margin-right: 0.75rem;
                font-size: 1.25rem;
            }
            
            .notification.success i {
                color: var(--success-color);
            }
            
            .notification.error i {
                color: var(--danger-color);
            }
            
            .notification-close {
                background: none;
                border: none;
                cursor: pointer;
                color: var(--gray-color);
            }
            
            @keyframes slideIn {
                to {
                    transform: translateX(0);
                }
            }
            
            @keyframes slideOut {
                to {
                    transform: translateX(100%);
                }
            }
        `;
        
        document.head.appendChild(style);
        
        // Add close button event
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            notification.style.animation = 'slideOut 0.3s forwards';
            setTimeout(() => {
                notification.remove();
            }, 300);
        });
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.animation = 'slideOut 0.3s forwards';
                setTimeout(() => {
                    notification.remove();
                }, 300);
            }
        }, 5000);
    }
    
    // Check URL parameters for account type
    const urlParams = new URLSearchParams(window.location.search);
    const accountTypeParam = urlParams.get('type');
    
    if (accountTypeParam && document.querySelector(`.account-type[data-type="${accountTypeParam}"]`)) {
        document.querySelectorAll('.account-type').forEach(type => {
            type.classList.remove('active');
        });
        document.querySelector(`.account-type[data-type="${accountTypeParam}"]`).classList.add('active');
    }
});