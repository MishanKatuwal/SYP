// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mobileMenuClose = document.querySelector('.mobile-menu-close');
    const mobileMenu = document.querySelector('.mobile-menu');
    
    if (mobileMenuToggle && mobileMenuClose && mobileMenu) {
        mobileMenuToggle.addEventListener('click', function() {
            mobileMenu.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
        
        mobileMenuClose.addEventListener('click', function() {
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    }
    
    // Check if user is logged in
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    
    if (isLoggedIn) {
        updateUIForLoggedInUser();
    }
});

// Update UI for logged in user
function updateUIForLoggedInUser() {
    const authButtons = document.querySelectorAll('.auth-buttons');
    const mobileAuthButtons = document.querySelectorAll('.mobile-auth-buttons');
    
    // Get user data
    const userData = JSON.parse(localStorage.getItem('user')) || {};
    const userName = userData.name || userData.email || 'User';
    const userInitial = userName.charAt(0).toUpperCase();
    
    // Create logged in UI elements
    const loggedInHTML = `
        <div class="user-menu">
            <div class="user-notifications">
                <a href="#" class="notification-icon">
                    <i class="far fa-bell"></i>
                    <span class="notification-badge"></span>
                </a>
                <a href="messages.html" class="notification-icon">
                    <i class="far fa-envelope"></i>
                </a>
            </div>
            <div class="user-dropdown">
                <div class="user-avatar">
                    <span>${userInitial}</span>
                </div>
                <div class="dropdown-content">
                    <a href="dashboard.html"><i class="fas fa-tachometer-alt"></i> Dashboard</a>
                    <a href="profile.html"><i class="fas fa-user"></i> My Profile</a>
                    <a href="my-jobs.html"><i class="fas fa-briefcase"></i> My Jobs</a>
                    <a href="messages.html"><i class="fas fa-envelope"></i> Messages</a>
                    <a href="settings.html"><i class="fas fa-cog"></i> Settings</a>
                    <div class="dropdown-divider"></div>
                    <a href="#" id="logout-btn"><i class="fas fa-sign-out-alt"></i> Logout</a>
                </div>
            </div>
        </div>
    `;
    
    const mobileLoggedInHTML = `
        <a href="dashboard.html" class="btn btn-outline btn-block">Dashboard</a>
        <a href="profile.html" class="btn btn-outline btn-block">My Profile</a>
        <a href="#" id="mobile-logout-btn" class="btn btn-primary btn-block">Logout</a>
    `;
    
    // Update desktop auth buttons
    authButtons.forEach(container => {
        container.innerHTML = loggedInHTML;
        
        // Add event listener to logout button
        const logoutBtn = container.querySelector('#logout-btn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', handleLogout);
        }
        
        // Add event listener to user dropdown
        const userDropdown = container.querySelector('.user-dropdown');
        if (userDropdown) {
            userDropdown.addEventListener('click', function(e) {
                this.classList.toggle('active');
                e.stopPropagation();
            });
        }
    });
    
    // Update mobile auth buttons
    mobileAuthButtons.forEach(container => {
        container.innerHTML = mobileLoggedInHTML;
        
        // Add event listener to mobile logout button
        const mobileLogoutBtn = container.querySelector('#mobile-logout-btn');
        if (mobileLogoutBtn) {
            mobileLogoutBtn.addEventListener('click', handleLogout);
        }
    });
    
    // Close dropdown when clicking outside
    document.addEventListener('click', function() {
        const dropdowns = document.querySelectorAll('.user-dropdown');
        dropdowns.forEach(dropdown => {
            dropdown.classList.remove('active');
        });
    });
}

// Handle logout
function handleLogout(e) {
    e.preventDefault();
    
    // Clear user data from localStorage
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('user');
    
    // Redirect to home page
    window.location.href = 'index.html';
}

// Add CSS for logged in user UI
const style = document.createElement('style');
style.textContent = `
    .user-menu {
        display: flex;
        align-items: center;
    }
    
    .user-notifications {
        display: flex;
        margin-right: 1rem;
    }
    
    .notification-icon {
        position: relative;
        font-size: 1.25rem;
        color: var(--dark-color);
        margin-right: 1rem;
    }
    
    .notification-badge {
        position: absolute;
        top: -5px;
        right: -5px;
        width: 8px;
        height: 8px;
        background-color: var(--danger-color);
        border-radius: 50%;
    }
    
    .user-dropdown {
        position: relative;
        cursor: pointer;
    }
    
    .user-avatar {
        width: 40px;
        height: 40px;
        background-color: var(--primary-color);
        color: white;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 600;
    }
    
    .dropdown-content {
        position: absolute;
        top: 100%;
        right: 0;
        width: 220px;
        background-color: white;
        border-radius: var(--border-radius);
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
        padding: 0.5rem 0;
        margin-top: 0.5rem;
        display: none;
        z-index: 100;
    }
    
    .user-dropdown.active .dropdown-content {
        display: block;
    }
    
    .dropdown-content a {
        display: flex;
        align-items: center;
        padding: 0.75rem 1rem;
        color: var(--dark-color);
        transition: background-color 0.3s;
    }
    
    .dropdown-content a:hover {
        background-color: var(--lighter-gray);
        color: var(--primary-color);
    }
    
    .dropdown-content a i {
        margin-right: 0.75rem;
        width: 16px;
        text-align: center;
    }
    
    .dropdown-divider {
        height: 1px;
        background-color: var(--light-gray);
        margin: 0.5rem 0;
    }
`;

document.head.appendChild(style);