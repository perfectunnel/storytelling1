// DOM elements
const stickyCTA = document.getElementById('sticky-cta');
const registrationForm = document.getElementById('registrationForm');
const spotsElements = {
    hero: document.getElementById('hero-spots'),
    value: document.getElementById('value-spots'),
    form: document.getElementById('form-spots'),
    sticky: document.getElementById('sticky-spots')
};
let countdownInterval;

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
    initializeStickyCTA();
    initializeCountdown();
    initializeFormHandling();
    initializeAnimations();
    initializeFAQ();
    initializeCTAButtons();
    updateSpotsDisplay();
    initializeLightbox();
});

// Initialize sticky CTA functionality
function initializeStickyCTA() {
    window.addEventListener('scroll', function() {
        const scrollPosition = window.scrollY;
        const windowHeight = window.innerHeight;
        
        // Show sticky CTA after scrolling 50% of viewport height
        if (scrollPosition > windowHeight * 0.5) {
            stickyCTA.classList.add('visible');
        } else {
            stickyCTA.classList.remove('visible');
        }
    });
}

// Smooth scroll to registration section
function scrollToRegistration() {
    const registrationSection = document.getElementById('registration');
    if (registrationSection) {
        registrationSection.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
        
        // Add focus to first form field for better UX
        setTimeout(() => {
            const firstInput = registrationSection.querySelector('input');
            if (firstInput) {
                firstInput.focus();
            }
        }, 500);
    }
}

// Initialize FAQ functionality - Fixed version
function initializeFAQ() {
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(question => {
        // Remove any existing event listeners
        question.removeEventListener('click', handleFAQClick);
        // Add the click event listener
        question.addEventListener('click', handleFAQClick);
    });
}

// FAQ click handler - Fixed version
function handleFAQClick(e) {
    e.preventDefault();
    e.stopPropagation();
    const button = e.currentTarget;
    toggleFAQ(button);
}

// FAQ toggle functionality - Fixed and improved version
function toggleFAQ(button) {
    const faqItem = button.closest('.faq-item');
    const answer = faqItem.querySelector('.faq-answer');
    const toggle = button.querySelector('.faq-toggle');
    
    if (!answer || !toggle) {
        console.error('FAQ elements not found');
        return;
    }
    
    // Close all other FAQ items first
    const allFAQItems = document.querySelectorAll('.faq-item');
    allFAQItems.forEach(item => {
        if (item !== faqItem) {
            const otherAnswer = item.querySelector('.faq-answer');
            const otherToggle = item.querySelector('.faq-toggle');
            if (otherAnswer && otherToggle) {
                otherAnswer.classList.remove('active');
                otherAnswer.style.maxHeight = '0';
                otherToggle.textContent = '+';
                otherToggle.style.transform = 'rotate(0deg)';
            }
        }
    });
    
    // Toggle current FAQ item
    const isActive = answer.classList.contains('active');
    
    if (isActive) {
        // Close current item
        answer.classList.remove('active');
        answer.style.maxHeight = '0';
        toggle.textContent = '+';
        toggle.style.transform = 'rotate(0deg)';
    } else {
        // Open current item
        answer.classList.add('active');
        answer.style.maxHeight = answer.scrollHeight + 'px';
        toggle.textContent = '−';
        toggle.style.transform = 'rotate(180deg)';
    }
}

// Initialize countdown timer
function initializeCountdown() {
    // Target date: September 2, 2025 at 8:00 PM HKT
    const targetDate = new Date('2025-09-02T20:00:00+08:00');
    
    function updateCountdown() {
        const currentTime = new Date().getTime();
        const timeLeft = targetDate.getTime() - currentTime;
        
        if (timeLeft > 0) {
            const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
            const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
            
            // Update countdown display
            const daysElement = document.getElementById('days');
            const hoursElement = document.getElementById('hours');
            const minutesElement = document.getElementById('minutes');
            
            if (daysElement) daysElement.textContent = days;
            if (hoursElement) hoursElement.textContent = hours;
            if (minutesElement) minutesElement.textContent = minutes;
        } else {
            // Countdown ended
            clearInterval(countdownInterval);
            const countdownElement = document.getElementById('countdown');
            if (countdownElement) {
                countdownElement.innerHTML = '<p style="color: #FF6B6B; font-size: var(--font-size-xl); font-weight: var(--font-weight-bold);">研討會進行中！</p>';
            }
        }
    }
    
    // Update countdown immediately and then every minute
    updateCountdown();
    countdownInterval = setInterval(updateCountdown, 60000);
}

// Initialize form handling - Fixed version
function initializeFormHandling() {
    if (!registrationForm) {
        console.error('Registration form not found');
        return;
    }
    
    // Remove any existing event listeners
    registrationForm.removeEventListener('submit', handleFormSubmit);
    // Add the submit event listener
    registrationForm.addEventListener('submit', handleFormSubmit);
}

// Form submit handler - Fixed version  
function handleFormSubmit(e) {
    e.preventDefault();
    e.stopPropagation();
    
    console.log('Form submission started');
    
    // Get form data
    const formData = {
        name: document.getElementById('name')?.value.trim() || '',
        email: document.getElementById('email')?.value.trim() || '',
        phone: document.getElementById('phone')?.value.trim() || '',
        instagram: document.getElementById('instagram')?.value.trim() || ''
    };
    
    console.log('Form data:', formData);
    
    // Validate required fields
    if (!formData.name || !formData.email) {
        showToast('請填寫姓名和電子郵件', 'error');
        return;
    }
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
        showToast('請輸入有效的電子郵件地址', 'error');
        return;
    }
    
    // Show loading state
    const submitButton = registrationForm.querySelector('button[type="submit"]');
    if (!submitButton) {
        console.error('Submit button not found');
        return;
    }
    
    const originalText = submitButton.textContent;
    
    submitButton.textContent = '提交中...';
    submitButton.disabled = true;
    submitButton.style.opacity = '0.7';
    
    console.log('Starting form processing...');
    
    // Simulate API call with shorter delay for better UX
    setTimeout(() => {
        console.log('Processing complete, showing success modal');
        
        // Reset button
        submitButton.textContent = originalText;
        submitButton.disabled = false;
        submitButton.style.opacity = '1';
        
        // Show success modal
        showSuccessModal(formData);
        
        // Update spots counter
        updateSpotsCounter();
        
        // Reset form
        registrationForm.reset();
        
        // Show success toast
        showToast('報名成功！請查收確認郵件', 'success');
        
        // Track conversion
        console.log('Webinar registration successful:', formData);
    }, 1500); // Reduced from 2000ms to 1500ms for better UX
}

// Show success modal - Improved version
function showSuccessModal(formData) {
    console.log('Showing success modal for:', formData);
    
    // Remove any existing modals
    const existingModal = document.querySelector('.modal-overlay');
    if (existingModal) {
        existingModal.remove();
    }
    
    // Create modal overlay
    const modalOverlay = document.createElement('div');
    modalOverlay.className = 'modal-overlay';
    modalOverlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 2000;
        animation: fadeIn 0.3s ease-out;
        backdrop-filter: blur(4px);
    `;
    
    // Create modal content
    const modalContent = document.createElement('div');
    modalContent.className = 'modal-content';
    modalContent.style.cssText = `
        background: var(--color-surface);
        padding: var(--space-32);
        border-radius: var(--radius-lg);
        max-width: 500px;
        width: 90%;
        margin: var(--space-16);
        text-align: center;
        animation: slideInUp 0.3s ease-out;
        border: 3px solid #4ECDC4;
        box-shadow: 0 10px 30px rgba(78, 205, 196, 0.3);
        position: relative;
        max-height: 90vh;
        overflow-y: auto;
    `;
    
    modalContent.innerHTML = `
        <div style="font-size: 60px; margin-bottom: var(--space-20);">🎉</div>
        <h2 style="color: #4ECDC4; margin-bottom: var(--space-16); font-size: var(--font-size-2xl);">報名成功！</h2>
        <p style="margin-bottom: var(--space-20); color: var(--color-text); font-size: var(--font-size-lg);">恭喜 <strong style="color: #FF6B6B;">${formData.name}</strong>，你已成功鎖定免費席位！</p>
        
        <div style="background: rgba(78, 205, 196, 0.1); padding: var(--space-20); border-radius: var(--radius-base); margin-bottom: var(--space-20); border-left: 4px solid #4ECDC4;">
            <p style="margin: 0; font-weight: var(--font-weight-medium); color: var(--color-text); margin-bottom: var(--space-8);">確認郵件已發送至：</p>
            <p style="margin: 0; color: #FF6B6B; font-weight: var(--font-weight-bold); word-break: break-word; font-size: var(--font-size-base);">${formData.email}</p>
        </div>
        
        <div style="background: rgba(255, 107, 107, 0.1); padding: var(--space-16); border-radius: var(--radius-base); margin-bottom: var(--space-20); border-left: 4px solid #FF6B6B;">
            <h4 style="margin: 0 0 var(--space-12) 0; color: var(--color-text); font-size: var(--font-size-base);">研討會詳情：</h4>
            <div style="text-align: left; font-size: var(--font-size-sm);">
                <p style="margin: var(--space-4) 0; color: var(--color-text);"><strong>📅 日期：</strong>2025年9月2日</p>
                <p style="margin: var(--space-4) 0; color: var(--color-text);"><strong>⏰ 時間：</strong>晚上8:00-9:30 (香港時間)</p>
                <p style="margin: var(--space-4) 0; color: var(--color-text);"><strong>💻 平台：</strong>Zoom (連結將透過電郵發送)</p>
                <p style="margin: var(--space-4) 0; color: var(--color-text);"><strong>⚠️ 重要：</strong>不設回放，請準時參加</p>
            </div>
        </div>
        
        <div style="background: rgba(255, 217, 61, 0.1); padding: var(--space-16); border-radius: var(--radius-base); margin-bottom: var(--space-24); border-left: 4px solid #FFD93D;">
            <h4 style="margin: 0 0 var(--space-12) 0; color: var(--color-text); font-size: var(--font-size-base);">接下來你會收到：</h4>
            <ul style="text-align: left; margin: 0; padding-left: var(--space-20); color: var(--color-text-secondary); font-size: var(--font-size-sm);">
                <li>Zoom會議連結和密碼</li>
                <li>研討會前準備資料</li>
                <li>獨家故事模板工具包</li>
                <li>IG演算法密技清單</li>
            </ul>
        </div>
        
        <p style="font-size: var(--font-size-sm); color: var(--color-text-secondary); margin-bottom: var(--space-24); line-height: 1.5;">
            請檢查你的電子郵件（包括垃圾郵件資料夾）。如果沒有收到郵件，請聯絡我們。
        </p>
        
        <button class="btn btn--primary modal-close-btn" style="font-size: var(--font-size-base); padding: var(--space-12) var(--space-24); background: #FF6B6B; border: none; cursor: pointer;">開始我的故事變現之旅！</button>
    `;
    
    modalOverlay.appendChild(modalContent);
    document.body.appendChild(modalOverlay);
    
    // Prevent body scroll
    document.body.style.overflow = 'hidden';
    
    console.log('Modal added to DOM');
    
    // Add click handlers
    const closeBtn = modalContent.querySelector('.modal-close-btn');
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            console.log('Close button clicked');
            closeModal(modalOverlay);
        });
    }
    
    // Close modal when clicking overlay
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            console.log('Overlay clicked, closing modal');
            closeModal(modalOverlay);
        }
    });
    
    // Close modal with Escape key
    const handleEscape = (e) => {
        if (e.key === 'Escape') {
            console.log('Escape key pressed, closing modal');
            closeModal(modalOverlay);
            document.removeEventListener('keydown', handleEscape);
        }
    };
    document.addEventListener('keydown', handleEscape);
    
    // Store reference for cleanup
    modalOverlay.escapeHandler = handleEscape;
}

// Close modal - Improved version
function closeModal(modalOverlay) {
    console.log('Closing modal');
    
    if (modalOverlay && document.body.contains(modalOverlay)) {
        modalOverlay.style.animation = 'fadeOut 0.3s ease-out';
        const modalContent = modalOverlay.querySelector('.modal-content');
        if (modalContent) {
            modalContent.style.animation = 'slideOutDown 0.3s ease-out';
        }
        
        setTimeout(() => {
            if (document.body.contains(modalOverlay)) {
                document.body.removeChild(modalOverlay);
                document.body.style.overflow = '';
                
                // Clean up escape handler
                if (modalOverlay.escapeHandler) {
                    document.removeEventListener('keydown', modalOverlay.escapeHandler);
                }
                
                console.log('Modal removed from DOM');
            }
        }, 300);
    }
}

// Update spots counter
function updateSpotsCounter() {
    Object.values(spotsElements).forEach(element => {
        if (element) {
            let currentSpots = parseInt(element.textContent);
            if (currentSpots > 1) {
                const newSpots = currentSpots - 1;
                element.textContent = newSpots;
                
                // Add animation effect
                element.style.animation = 'pulse 0.6s ease-out';
                setTimeout(() => {
                    element.style.animation = '';
                }, 600);
                
                // Show urgency message when spots are low
                if (newSpots <= 10) {
                    showToast(`僅剩${newSpots}個名額！立即報名`, 'warning');
                }
            }
        }
    });
}

// Update spots display on load
function updateSpotsDisplay() {
    // Start with 23 spots remaining
    const currentSpots = 23;
    
    Object.values(spotsElements).forEach(element => {
        if (element) {
            element.textContent = currentSpots;
        }
    });
}

// Show toast messages
function showToast(message, type = 'info') {
    // Remove existing toasts
    const existingToasts = document.querySelectorAll('.toast-message');
    existingToasts.forEach(toast => {
        toast.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => {
            if (toast.parentElement) {
                toast.remove();
            }
        }, 300);
    });
    
    // Create toast element
    const toast = document.createElement('div');
    toast.className = `toast-message toast-${type}`;
    toast.style.cssText = `
        position: fixed;
        top: var(--space-20);
        right: var(--space-20);
        padding: var(--space-12) var(--space-16);
        border-radius: var(--radius-base);
        font-weight: var(--font-weight-medium);
        z-index: 1500;
        animation: slideInRight 0.3s ease-out;
        max-width: 350px;
        word-wrap: break-word;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        display: flex;
        align-items: center;
        gap: var(--space-8);
        font-size: var(--font-size-sm);
    `;
    
    // Set colors and icons based on type
    let icon = '';
    let bgColor = '';
    let textColor = '';
    let borderColor = '';
    
    if (type === 'error') {
        icon = '❌';
        bgColor = 'rgba(255, 107, 107, 0.15)';
        textColor = '#FF6B6B';
        borderColor = '#FF6B6B';
    } else if (type === 'success') {
        icon = '✅';
        bgColor = 'rgba(78, 205, 196, 0.15)';
        textColor = '#4ECDC4';
        borderColor = '#4ECDC4';
    } else if (type === 'warning') {
        icon = '⚠️';
        bgColor = 'rgba(255, 217, 61, 0.15)';
        textColor = '#FFD93D';
        borderColor = '#FFD93D';
    } else {
        icon = 'ℹ️';
        bgColor = 'rgba(78, 205, 196, 0.15)';
        textColor = '#4ECDC4';
        borderColor = '#4ECDC4';
    }
    
    toast.style.background = bgColor;
    toast.style.color = textColor;
    toast.style.border = `1px solid ${borderColor}`;
    
    toast.innerHTML = `<span>${icon}</span><span>${message}</span>`;
    document.body.appendChild(toast);
    
    // Auto remove after 4 seconds
    setTimeout(() => {
        if (toast.parentElement) {
            toast.style.animation = 'slideOutRight 0.3s ease-out';
            setTimeout(() => {
                if (toast.parentElement) {
                    toast.remove();
                }
            }, 300);
        }
    }, 4000);
}

// Initialize animations on scroll
function initializeAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll(
        '.module-card, .value-item, .testimonial-card, .logistics-item, .proof-card, .img-card, .avatar-frame'
    );
    
    animateElements.forEach(element => {
        observer.observe(element);
    });
}

// Initialize CTA buttons
function initializeCTAButtons() {
    const ctaButtons = document.querySelectorAll('.hero__cta, .sticky-btn');
    ctaButtons.forEach(button => {
        button.addEventListener('click', scrollToRegistration);
    });
}

// Social proof simulation
function initializeSocialProof() {
    // Simulate new registrations every few minutes
    setInterval(() => {
        const registrationMessages = [
            '剛剛有人報名參加研討會！',
            '又有一位學員加入我們！',
            '名額越來越少了！',
            '有人剛剛鎖定了席位！'
        ];
        
        const randomMessage = registrationMessages[Math.floor(Math.random() * registrationMessages.length)];
        
        // Only show if user hasn't registered yet
        if (!document.querySelector('.modal-overlay')) {
            showToast(randomMessage, 'info');
        }
    }, 180000); // Every 3 minutes
}

// Initialize social proof after page load
setTimeout(initializeSocialProof, 30000); // Start after 30 seconds

// Utility functions
function isMobile() {
    return window.innerWidth <= 768;
}

// Handle window resize
window.addEventListener('resize', function() {
    // Adjust sticky CTA on mobile
    if (isMobile()) {
        if (stickyCTA) {
            stickyCTA.style.left = 'var(--space-12)';
            stickyCTA.style.right = 'var(--space-12)';
        }
    } else {
        if (stickyCTA) {
            stickyCTA.style.left = 'auto';
        }
    }
});

// Add smooth scrolling for all internal links
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
    
    @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
    }
    
    @keyframes slideInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes slideOutDown {
        from {
            opacity: 1;
            transform: translateY(0);
        }
        to {
            opacity: 0;
            transform: translateY(30px);
        }
    }
    
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(100px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes slideOutRight {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }
    
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); }
        100% { transform: scale(1); }
    }
    
    @keyframes bounce {
        0%, 20%, 53%, 80%, 100% {
            transform: translateY(0);
        }
        40%, 43% {
            transform: translateY(-8px);
        }
        70% {
            transform: translateY(-4px);
        }
        90% {
            transform: translateY(-2px);
        }
    }
    
    .animate-in {
        animation: slideInUp 0.8s ease-out;
    }
    
    /* Button hover effects */
    .btn:hover {
        transform: translateY(-2px);
        transition: all var(--duration-fast) var(--ease-standard);
    }
    
    .btn:active {
        transform: translateY(0);
    }
    
    /* Loading state styles */
    .btn:disabled {
        opacity: 0.7 !important;
        cursor: not-allowed !important;
        transform: none !important;
    }
    
    /* Smooth transitions */
    .module-card, .testimonial-card, .value-item, .logistics-item {
        transition: all var(--duration-normal) var(--ease-standard);
    }
    
    /* Additional hover effects for cards */
    .module-card:hover, .testimonial-card:hover, .value-item:hover {
        transform: translateY(-4px);
    }
    
    /* Focus styles for accessibility */
    .btn:focus-visible,
    .form-control:focus-visible,
    .faq-question:focus-visible {
        outline: 2px solid #FF6B6B;
        outline-offset: 2px;
    }
    
    /* FAQ specific styles for proper animation */
    .faq-answer {
        transition: max-height 0.3s ease-out;
        overflow: hidden;
    }
    
    .faq-toggle {
        transition: transform 0.3s ease-out;
    }
`;

// Append styles to head
if (document.head) {
    document.head.appendChild(style);
}

// Prevent form resubmission on page refresh
if (window.history.replaceState) {
    window.history.replaceState(null, null, window.location.href);
}

// Add page visibility handling for countdown
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        if (countdownInterval) {
            clearInterval(countdownInterval);
        }
    } else {
        // Reinitialize countdown when page becomes visible
        setTimeout(initializeCountdown, 100);
    }
});

// Performance optimization: Debounce scroll events
let scrollTimeout;
window.addEventListener('scroll', function() {
    if (scrollTimeout) {
        clearTimeout(scrollTimeout);
    }
    scrollTimeout = setTimeout(function() {
        // Additional scroll-based functionality can be added here
    }, 10);
});

// Add urgency reminders
function addUrgencyReminders() {
    const urgencyMessages = [
        '⚡ 名額有限，立即報名！',
        '🔥 研討會即將額滿！',
        '⏰ 不設回放，錯過不再！',
        '💎 免費機會，把握當下！'
    ];
    
    // Show urgency message every 5 minutes for non-registered users
    setInterval(() => {
        if (!document.querySelector('.modal-overlay')) {
            const randomMessage = urgencyMessages[Math.floor(Math.random() * urgencyMessages.length)];
            showToast(randomMessage, 'warning');
        }
    }, 300000); // Every 5 minutes
}

// Initialize urgency reminders after initial delay
setTimeout(addUrgencyReminders, 120000); // Start after 2 minutes

// Console welcome message
console.log('%c🎉 歡迎參加Instagram故事變現研討會！', 'color: #4ECDC4; font-size: 16px; font-weight: bold;');
console.log('%c📱 準備學習如何用故事吸引追隨者和投資者！', 'color: #FF6B6B; font-size: 14px;');
console.log('%c⏰ 9月2日晚上8時，不見不散！', 'color: #FFD93D; font-size: 14px;');

// Track user engagement
let engagementScore = 0;
let startTime = Date.now();

// Track scroll depth
window.addEventListener('scroll', function() {
    const scrollDepth = (window.scrollY + window.innerHeight) / document.body.scrollHeight;
    if (scrollDepth > 0.8 && engagementScore < 1) {
        engagementScore = 1;
        console.log('High engagement detected - user scrolled 80%+');
    }
});

// Track time on page
setInterval(() => {
    const timeSpent = (Date.now() - startTime) / 1000;
    if (timeSpent > 120 && engagementScore < 2) { // 2 minutes
        engagementScore = 2;
        console.log('High engagement detected - user spent 2+ minutes on page');
    }
}, 30000);

// Track FAQ interactions
document.addEventListener('click', function(e) {
    if (e.target.closest('.faq-question')) {
        engagementScore += 0.5;
        console.log('User interacted with FAQ');
    }
});

// Export functions for potential external use
window.webinarFunnel = {
    scrollToRegistration,
    showToast,
    updateSpotsCounter,
    toggleFAQ
};

(function () {
  const form = document.getElementById('registrationForm');
  if (!form) return;

    const ENDPOINT = 'https://script.google.com/macros/s/AKfycbxXHbsMJuPxOUgzrlwnZT2C81UjpAZiWSOQUuwszFiljbm_mFDg49jG4ctjwsUhyf3u/exec';

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = form.querySelector('.registration-submit');
      const original = btn.textContent;
      btn.disabled = true; btn.textContent = '提交中…';

      const payload = {
        name: form.name.value.trim(),
        email: form.email.value.trim(),
        phone: form.phone.value.trim(),
        instagram: form.instagram.value.trim(),
        source: 'landing_modal'
      };

      try {
        const res = await fetch(ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
          body: new URLSearchParams(payload).toString(),
        });
        const data = await res.json();
        if (data.ok) {
          btn.textContent = '已收到！請查收電郵';
          form.reset();
          // 關閉 modal 需要的話可自行呼叫 close
        } else {
          throw new Error(data.error || '提交失敗');
        }
      } catch (err) {
        alert('提交失敗，請稍後再試：' + err.message);
        btn.disabled = false; btn.textContent = original;
      }
    });
  const modal = document.getElementById('registrationModal');
  const focusableSelectors = [
    'a[href]',
    'area[href]',
    'input:not([disabled])',
    'select:not([disabled])',
    'textarea:not([disabled])',
    'button:not([disabled])',
    'iframe',
    '[tabindex]:not([tabindex="-1"])',
    '[contenteditable="true"]'
  ];
  let lastFocused = null;

  function openModal() {
    if (!modal) return;
    lastFocused = document.activeElement;

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');

    // focus first field for better UX
    const firstField = modal.querySelector('#name') || modal.querySelector(focusableSelectors.join(','));
    if (firstField) firstField.focus();

    // Sync “spots” numbers if you show them in multiple places
    const spots = document.getElementById('form-spots')?.textContent || '23';
    const sticky = document.getElementById('sticky-spots');
    const hero = document.getElementById('hero-spots');
    const value = document.getElementById('value-spots');
    [sticky, hero, value].forEach(x => { if (x) x.textContent = spots; });
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
  }

  // Focus trap
  function trapFocus(e) {
    if (!modal.classList.contains('is-open')) return;
    if (e.key !== 'Tab') return;

    const focusables = modal.querySelectorAll(focusableSelectors.join(','));
    const focusArray = Array.prototype.slice.call(focusables).filter(el => el.offsetParent !== null);
    if (focusArray.length === 0) return;

    const first = focusArray[0];
    const last = focusArray[focusArray.length - 1];

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  // Wire openers
  document.querySelectorAll('[data-open="registration-modal"]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal();
    });
  });

  // Wire closers (X button + backdrop)
  document.querySelectorAll('[data-close="registration-modal"]').forEach(el => {
    el.addEventListener('click', closeModal);
  });

  // Close on Esc
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) {
      closeModal();
    }
    trapFocus(e);
  });

  // OPTIONAL: if you had a scrollToRegistration() function used elsewhere, safely replace it:
  window.scrollToRegistration = openModal;
})();

function initializeLightbox() {
  // Collect all lightbox items (grouped by data-gallery; fallback to same container)
  const allItems = Array.from(document.querySelectorAll('[data-lightbox]'));
  if (!allItems.length) return;

  // Build overlay once
  const overlay = document.createElement('div');
  overlay.className = 'lb-overlay';
  overlay.innerHTML = `
    <div class="lb-backdrop" data-lb-close="1"></div>
    <div class="lb-dialog" role="dialog" aria-modal="true" aria-label="Image preview">
      <figure class="lb-figure">
        <img class="lb-image" alt="" />
      </figure>
      <button class="lb-close" aria-label="關閉">×</button>
      <button class="lb-arrow lb-prev" aria-label="上一張">&#10094;</button>
      <button class="lb-arrow lb-next" aria-label="下一張">&#10095;</button>
      <div class="lb-counter" aria-live="polite"></div>
    </div>
  `;
  document.body.appendChild(overlay);

  const imgEl     = overlay.querySelector('.lb-image');
  const closeEl   = overlay.querySelector('.lb-close');
  const backEl    = overlay.querySelector('.lb-backdrop');
  const prevEl    = overlay.querySelector('.lb-prev');
  const nextEl    = overlay.querySelector('.lb-next');
  const counterEl = overlay.querySelector('.lb-counter');

  let items = [];            // active group
  let index = 0;             // current index
  let lastFocused = null;    // focus return
  let pointer = { down:false, id:null, x:0, y:0 };

  // Helpers
  const getSrc = (el) => el?.dataset.full || el?.querySelector('img')?.src || '';

  function setItemsFor(el) {
    const group = el.getAttribute('data-gallery');
    if (group) {
      items = allItems.filter(n => n.getAttribute('data-gallery') === group);
    } else {
      // fallback: siblings inside same .ig-row (or same parent)
      const parent = el.closest('.ig-row') || el.parentElement;
      items = Array.from(parent.querySelectorAll('[data-lightbox]'));
    }
  }

  function updateCounter(i) {
    counterEl.textContent = `${i + 1} / ${items.length}`;
  }

  function preload(i) {
    const len = items.length;
    const next = (i + 1) % len;
    const prev = (i - 1 + len) % len;
    [i, next, prev].forEach(idx => {
      const url = getSrc(items[idx]);
      if (url) { const im = new Image(); im.src = url; }
    });
  }

  function show(i) {
    if (!items.length) return;
    index = (i + items.length) % items.length;
    const url = getSrc(items[index]);
    if (!url) return;
    imgEl.src = url;
    updateCounter(index);
    preload(index);
  }

  function open(el) {
    setItemsFor(el);
    const i = items.indexOf(el);
    if (i === -1) return;
    lastFocused = document.activeElement;
    document.body.classList.add('lb-open');
    overlay.classList.add('is-open');
    show(i);
    // move focus
    closeEl.focus();
  }

  function close() {
    overlay.classList.remove('is-open');
    document.body.classList.remove('lb-open');
    // restore focus
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  }

  const next = () => show(index + 1);
  const prev = () => show(index - 1);

  // Wire up triggers
  allItems.forEach((el) => {
    el.addEventListener('click', (e) => { e.preventDefault(); open(el); });
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(el); }
    });
  });

  // Overlay controls
  backEl.addEventListener('click', close);
  closeEl.addEventListener('click', close);
  nextEl.addEventListener('click', next);
  prevEl.addEventListener('click', prev);

  // Keyboard nav
  document.addEventListener('keydown', (e) => {
    if (!overlay.classList.contains('is-open')) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowRight') next();
    else if (e.key === 'ArrowLeft') prev();
  });

  // Swipe support (Pointer Events)
  function onPointerDown(e) {
    if (!overlay.classList.contains('is-open')) return;
    pointer.down = true;
    pointer.id = e.pointerId;
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    imgEl.setPointerCapture(pointer.id);
  }
  function onPointerUp(e) {
    if (!pointer.down) return;
    const dx = e.clientX - pointer.x;
    const dy = e.clientY - pointer.y;
    pointer.down = false;

    const absX = Math.abs(dx), absY = Math.abs(dy);
    const THRESH = 40; // px
    imgEl.closest('.lb-dialog').classList.remove('lb-swipe-left','lb-swipe-right');

    if (absX > absY && absX > THRESH) {
      if (dx < 0) next(); else prev();
    }
  }
  function onPointerMove(e) {
    if (!pointer.down) return;
    const dx = e.clientX - pointer.x;
    // give a tiny visual hint while dragging horizontally
    const dialog = imgEl.closest('.lb-dialog');
    dialog.classList.toggle('lb-swipe-left',  dx < -8);
    dialog.classList.toggle('lb-swipe-right', dx >  8);
  }

  imgEl.addEventListener('pointerdown', onPointerDown);
  imgEl.addEventListener('pointermove', onPointerMove);
  imgEl.addEventListener('pointerup',   onPointerUp);
  imgEl.addEventListener('pointercancel', () => { pointer.down = false; });

  // Optional: horizontal wheel nav on trackpads
  overlay.addEventListener('wheel', (e) => {
    if (!overlay.classList.contains('is-open')) return;
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 10) {
      e.preventDefault();
      e.deltaX > 0 ? next() : prev();
    }
  }, { passive: false });
}
