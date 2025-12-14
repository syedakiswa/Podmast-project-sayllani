// Auth System Logic

document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const loginBtn = document.getElementById('login-btn');
    const signupBtn = document.getElementById('signup-btn');
    const logoutBtn = document.getElementById('logout-btn');
    const modal = document.getElementById('auth-modal');
    const closeModal = document.querySelector('.close-modal');
    const loginFormContainer = document.getElementById('login-form-container');
    const signupFormContainer = document.getElementById('signup-form-container');
    const switchToSignup = document.getElementById('switch-to-signup');
    const switchToLogin = document.getElementById('switch-to-login');
    const authLinks = document.getElementById('auth-links');
    const userControls = document.getElementById('user-controls');
    const welcomeMsg = document.getElementById('welcome-msg');
    
    // Forms
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');

    // Check Authentication Status on Load
    checkAuthStatus();

    // --- Modal Logic ---

    // Open Modal
    function openModal(mode = 'login') {
        modal.style.display = 'flex';
        if (mode === 'login') {
            showLoginForm();
        } else {
            showSignupForm();
        }
    }

    // Close Modal
    function closeModalFunc() {
        modal.style.display = 'none';
    }

    // Event Listeners for Modal
    loginBtn.addEventListener('click', (e) => {
        e.preventDefault();
        openModal('login');
    });

    signupBtn.addEventListener('click', (e) => {
        e.preventDefault();
        openModal('signup');
    });

    closeModal.addEventListener('click', closeModalFunc);

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModalFunc();
        }
    });

    // Switch Forms
    function showLoginForm() {
        loginFormContainer.style.display = 'block';
        signupFormContainer.style.display = 'none';
    }

    function showSignupForm() {
        loginFormContainer.style.display = 'none';
        signupFormContainer.style.display = 'block';
    }

    switchToSignup.addEventListener('click', (e) => {
        e.preventDefault();
        showSignupForm();
    });

    switchToLogin.addEventListener('click', (e) => {
        e.preventDefault();
        showLoginForm();
    });

    // --- Auth Logic ---

    // Signup Handle
    signupForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('signup-name').value;
        const email = document.getElementById('signup-email').value;
        const password = document.getElementById('signup-password').value;

        // Simple validation
        if (password.length < 6) {
            alert("Password must be at least 6 characters");
            return;
        }

        // Simulate creating user
        const newUser = {
            name: name,
            email: email,
            password: password 
        };

        // Get existing users
        const users = JSON.parse(localStorage.getItem('prodmast_users') || '[]');
        
        // Check if email exists
        if (users.find(u => u.email === email)) {
            alert("User already exists!");
            return;
        }

        // Save user
        users.push(newUser);
        localStorage.setItem('prodmast_users', JSON.stringify(users));

        // Auto Login
        loginUser(newUser);
        alert("Account created successfully!");
        closeModalFunc();
        signupForm.reset();
    });

    // Login Handle
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;

        // Verify credentials
        const users = JSON.parse(localStorage.getItem('prodmast_users') || '[]');
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            loginUser(user);
            alert("Login Successful!");
            closeModalFunc();
            loginForm.reset();
        } else {
            alert("Invalid email or password");
        }
    });

    // Logout Handle
    logoutBtn.addEventListener('click', (e) => {
        e.preventDefault();
        logoutUser();
    });

    // Helper Functions
    function loginUser(user) {
        // Save current user session
        localStorage.setItem('prodmast_current_user', JSON.stringify(user));
        updateUI(user);
    }

    function logoutUser() {
        localStorage.removeItem('prodmast_current_user');
        updateUI(null);
    }

    function checkAuthStatus() {
        const currentUser = JSON.parse(localStorage.getItem('prodmast_current_user'));
        updateUI(currentUser);
    }

    function updateUI(user) {
        if (user) {
            // Logged In
            authLinks.style.display = 'none';
            userControls.style.display = 'flex';
            welcomeMsg.textContent = `Welcome, ${user.name.split(' ')[0]}`;
        } else {
            // Logged Out
            authLinks.style.display = 'flex';
            userControls.style.display = 'none';
        }
    }
});
