// --- Toast Notification System ---
function showToast(message, type = 'success') {
    const container = document.getElementById('toastContainer');
    if (!container) {
        alert(message);
        return;
    }
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const icon = type === 'success' ? '<i class="fa-solid fa-circle-check"></i>' : '<i class="fa-solid fa-circle-exclamation"></i>';
    toast.innerHTML = `${icon} <span>${message}</span>`;
    
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideOutRight 0.3s forwards';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

document.addEventListener('DOMContentLoaded', () => {
    const signupForm = document.getElementById('signupForm');
    const signinForm = document.getElementById('signinForm');
    const donationForm = document.getElementById('donationForm');

    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showToast('Sign up successful!');
            setTimeout(() => window.location.href = 'signin.html', 1000);
        });
    }

    if (signinForm) {
        signinForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const role = document.getElementById('role').value;
            showToast('Sign in successful!');

            setTimeout(() => {
                switch (role) {
                    case 'donor':
                        window.location.href = 'donor_dashboard.html';
                        break;
                    case 'ngo':
                        window.location.href = 'ngo_dashboard.html';
                        break;
                    case 'admin':
                        window.location.href = 'admin_dashboard.html';
                        break;
                    default:
                        window.location.href = 'home.html';
                }
            }, 1000);
        });
    }

    if (donationForm) {
        donationForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showToast('Thank you for your donation! Your pickup has been scheduled.', 'success');
            donationForm.reset();
        });
    }

    // NGO Dashboard: Claim Donation Buttons
    const claimButtons = document.querySelectorAll('.claim-btn');
    claimButtons.forEach(button => {
        button.addEventListener('click', function() {
            const card = this.parentElement;
            const donationType = card.querySelector('h3').textContent;
            
            if (confirm(`Do you want to claim this donation: ${donationType}?`)) {
                showToast(`Donation "${donationType}" successfully claimed!`, 'success');
                this.textContent = 'Claimed';
                this.disabled = true;
                this.style.backgroundColor = '#6c757d';
                this.style.cursor = 'default';
            }
        });
    });

    // --- Profile Edit Logic (Local Storage) ---
    const profileModal = document.getElementById('profileModal');
    const editProfileBtn = document.getElementById('editProfileBtn');
    const closeProfileModal = document.getElementById('closeProfileModal');
    const profileEditForm = document.getElementById('profileEditForm');
    
    const userNameDisplay = document.getElementById('userNameDisplay');
    const avatarInitials = document.getElementById('avatarInitials');
    
    function loadProfile() {
        const storedName = localStorage.getItem('profileName') || 'Admin';
        const storedEmail = localStorage.getItem('profileEmail') || 'admin@foodconnect.com';
        
        if (userNameDisplay) userNameDisplay.textContent = `Welcome, ${storedName}!`;
        if (avatarInitials) avatarInitials.textContent = storedName.charAt(0).toUpperCase();
        
        const nameInput = document.getElementById('profileName');
        const emailInput = document.getElementById('profileEmail');
        
        if (nameInput) nameInput.value = storedName;
        if (emailInput) emailInput.value = storedEmail;
    }
    
    loadProfile();
    
    if (editProfileBtn && profileModal) {
        editProfileBtn.addEventListener('click', () => {
            profileModal.classList.add('active');
        });
    }
    
    if (closeProfileModal && profileModal) {
        closeProfileModal.addEventListener('click', () => {
            profileModal.classList.remove('active');
        });
        
        profileModal.addEventListener('click', (e) => {
            if (e.target === profileModal) {
                profileModal.classList.remove('active');
            }
        });
    }
    
    if (profileEditForm) {
        profileEditForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const newName = document.getElementById('profileName').value;
            const newEmail = document.getElementById('profileEmail').value;
            
            localStorage.setItem('profileName', newName);
            localStorage.setItem('profileEmail', newEmail);
            
            loadProfile();
            profileModal.classList.remove('active');
            
            showToast('Profile updated successfully!', 'success');
        });
    }

    // --- Home Page Quick Donation Modal Logic ---
    const openQuickDonateModal = document.getElementById('openQuickDonateModal');
    const quickDonateModal = document.getElementById('quickDonateModal');
    const closeQuickDonateModal = document.getElementById('closeQuickDonateModal');
    const quickDonationHomeForm = document.getElementById('quickDonationHomeForm');
    const customAmountHome = document.getElementById('customAmountHome');

    if (openQuickDonateModal && quickDonateModal) {
        openQuickDonateModal.addEventListener('click', () => {
            quickDonateModal.classList.add('active');
            
            // Auto-fill present date and time
            const qdTimeInput = document.getElementById('qdTime');
            if (qdTimeInput) {
                const now = new Date();
                now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
                qdTimeInput.value = now.toISOString().slice(0, 16);
            }
        });
    }

    if (closeQuickDonateModal && quickDonateModal) {
        closeQuickDonateModal.addEventListener('click', () => {
            quickDonateModal.classList.remove('active');
        });
        
        quickDonateModal.addEventListener('click', (e) => {
            if (e.target === quickDonateModal) {
                quickDonateModal.classList.remove('active');
            }
        });
    }

    if (quickDonationHomeForm) {
        quickDonationHomeForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('qdName').value;
            showToast(`Thank you ${name}! Your quick food pickup has been scheduled.`, 'success');
            quickDonationHomeForm.reset();
            setTimeout(() => {
                quickDonateModal.classList.remove('active');
            }, 1000);
        });
    }
});

