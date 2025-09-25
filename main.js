// ===== MENU TOGGLE =====
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('nav ul');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        menuToggle.textContent = navMenu.classList.contains('active') ? '✕' : '☰';
    });
}

// ===== PORTFOLIO FILTERING =====
const filterButtons = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

if (filterButtons.length > 0) {
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            button.classList.add('active');
            
            const filterValue = button.getAttribute('data-filter');
            
            portfolioItems.forEach(item => {
                if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = 1;
                        item.style.transform = 'translateY(0)';
                    }, 100);
                } else {
                    item.style.opacity = 0;
                    item.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// ===== FORM VALIDATION =====
// Login Form Validation
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = document.getElementById('login-email');
        const password = document.getElementById('login-password');
        const emailError = document.getElementById('email-error');
        const passwordError = document.getElementById('password-error');
        
        let isValid = true;
        
        // Reset errors
        emailError.textContent = '';
        passwordError.textContent = '';
        
        // Email validation
        if (!email.value) {
            emailError.textContent = 'البريد الإلكتروني مطلوب';
            isValid = false;
        } else if (!validateEmail(email.value)) {
            emailError.textContent = 'البريد الإلكتروني غير صحيح';
            isValid = false;
        }
        
        // Password validation
        if (!password.value) {
            passwordError.textContent = 'كلمة المرور مطلوبة';
            isValid = false;
        } else if (password.value.length < 6) {
            passwordError.textContent = 'كلمة المرور يجب أن تكون 6 أحرف على الأقل';
            isValid = false;
        }
        
        if (isValid) {
            // Here you would normally submit the form
            alert('تم تسجيل الدخول بنجاح! سيتم توجيهك إلى لوحة التحكم.');
            // loginForm.reset();
            // window.location.href = 'dashboard.html';
        }
    });
}

// Registration Form Validation
const registerForm = document.getElementById('registerForm');
if (registerForm) {
    registerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('register-name');
        const email = document.getElementById('register-email');
        const password = document.getElementById('register-password');
        const confirmPassword = document.getElementById('register-confirm');
        const terms = document.getElementById('terms');
        const emailError = document.getElementById('register-email-error');
        const confirmError = document.getElementById('confirm-error');
        
        let isValid = true;
        
        // Reset errors
        emailError.textContent = '';
        confirmError.textContent = '';
        
        // Name validation
        if (!name.value) {
            showError(name, 'الاسم الكامل مطلوب');
            isValid = false;
        }
        
        // Email validation
        if (!email.value) {
            showError(email, 'البريد الإلكتروني مطلوب');
            isValid = false;
        } else if (!validateEmail(email.value)) {
            showError(email, 'البريد الإلكتروني غير صحيح');
            isValid = false;
        }
        
        // Password validation
        if (!password.value) {
            showError(password, 'كلمة المرور مطلوبة');
            isValid = false;
        } else if (password.value.length < 6) {
            showError(password, 'كلمة المرور يجب أن تكون 6 أحرف على الأقل');
            isValid = false;
        }
        
        // Confirm password validation
        if (!confirmPassword.value) {
            showError(confirmPassword, 'تأكيد كلمة المرور مطلوب');
            isValid = false;
        } else if (password.value !== confirmPassword.value) {
            confirmError.textContent = 'كلمات المرور غير متطابقة';
            isValid = false;
        }
        
        // Terms agreement
        if (!terms.checked) {
            alert('يجب الموافقة على شروط الخدمة وسياسة الخصوصية');
            isValid = false;
        }
        
        if (isValid) {
            // Here you would normally submit the form
            alert('تم إنشاء الحساب بنجاح! يمكنك الآن تسجيل الدخول.');
            // registerForm.reset();
            // window.location.href = 'login.html';
        }
    });
    
    // Password strength indicator
    const passwordInput = document.getElementById('register-password');
    const strengthBars = document.querySelectorAll('.strength-bar');
    const strengthText = document.querySelector('.strength-text');
    
    if (passwordInput) {
        passwordInput.addEventListener('input', function() {
            const password = this.value;
            let strength = 0;
            
            // Check length
            if (password.length >= 8) strength++;
            
            // Check for lowercase letters
            if (/[a-z]/.test(password)) strength++;
            
            // Check for uppercase letters
            if (/[A-Z]/.test(password)) strength++;
            
            // Check for numbers
            if (/[0-9]/.test(password)) strength++;
            
            // Check for special characters
            if (/[^A-Za-z0-9]/.test(password)) strength++;
            
            // Update strength bars
            strengthBars.forEach((bar, index) => {
                if (index < strength) {
                    bar.style.backgroundColor = getStrengthColor(strength);
                } else {
                    bar.style.backgroundColor = '#eee';
                }
            });
            
            // Update strength text
            const strengthMessages = [
                'ضعيفة جداً',
                'ضعيفة',
                'متوسطة',
                'جيدة',
                'قوية',
                'قوية جداً'
            ];
            
            strengthText.textContent = قوة كلمة المرور: ${strengthMessages[strength]};
            strengthText.style.color = getStrengthColor(strength);
        });
    }
}

// Contact Form Validation
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('name');
        const email = document.getElementById('email');
        const message = document.getElementById('message');
        
        let isValid = true;
        
        // Reset errors
        document.querySelectorAll('.error-message').forEach(el => el.textContent = '');
        
        // Name validation
        if (!name.value) {
            showError(name, 'الاسم الكامل مطلوب');
            isValid = false;
        }
        
        // Email validation
        if (!email.value) {
            showError(email, 'البريد الإلكتروني مطلوب');
            isValid = false;
        } else if (!validateEmail(email.value)) {
            showError(email, 'البريد الإلكتروني غير صحيح');
            isValid = false;
        }
        
        // Message validation
        if (!message.value) {
            showError(message, 'الرسالة مطلوبة');
            isValid = false;
        } else if (message.value.length < 10) {
            showError(message, 'الرسالة يجب أن تكون 10 أحرف على الأقل');
            isValid = false;
        }
        
        if (isValid) {
            // Here you would normally submit the form
            alert('تم إرسال رسالتك بنجاح! سأرد عليك في أقرب وقت ممكن.');
            contactForm.reset();
        }
    });
}

// ===== HELPER FUNCTIONS =====
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function showError(input, message) {
    const errorElement = document.createElement('div');
    errorElement.className = 'error-message';
    errorElement.textContent = message;
    errorElement.style.color = '#e74c3c';
    errorElement.style.marginTop = '5px';
    errorElement.style.fontSize = '0.9rem';
    
    input.parentNode.appendChild(errorElement);
}

function getStrengthColor(strength) {
    const colors = [
        '#e74c3c', // Very weak (red)
        '#e74c3c', // Weak (red)
        '#f39c12', // Medium (orange)
        '#3498db', // Good (blue)
        '#2ecc71', // Strong (green)
        '#27ae60'  // Very strong (dark green)
    ];
    
    return colors[strength] || '#e74c3c';
}

// ===== SCROLL ANIMATIONS =====
const animateOnScroll = () => {
    const elements = document.querySelectorAll('section, .project-card, .portfolio-item');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (elementTop < windowHeight - 100) {
            element.style.opacity = 1;
            element.style.transform = 'translateY(0)';
        }
    });
};

// Set initial styles for animated elements
document.querySelectorAll('section, .project-card, .portfolio-item').forEach(el => {
    el.style.opacity = 0;
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
});

// Add scroll event listener
window.addEventListener('scroll', animateOnScroll);

// Trigger once on page load
window.addEventListener('load', () => {
    animateOnScroll();
    
    // Initialize skill bars animation
    document.querySelectorAll('.skill-level').forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0';
        setTimeout(() => {
            bar.style.width = width;
        }, 300);
    });
});

// ===== SCROLL TO TOP BUTTON =====
const scrollToTopBtn = document.createElement('button');
scrollToTopBtn.innerHTML = '&uarr;';
scrollToTopBtn.classList.add('scroll-to-top');
scrollToTopBtn.title = 'العودة إلى الأعلى';

document.body.appendChild(scrollToTopBtn);

scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 500) {
        scrollToTopBtn.style.opacity = '1';
        scrollToTopBtn.style.visibility = 'visible';
    } else {
        scrollToTopBtn.style.opacity = '0';
        scrollToTopBtn.style.visibility = 'hidden';
    }
});

// ===== CURRENT YEAR IN FOOTER =====
const yearSpan = document.getElementById('current-year');
if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}

// ===== VIDEO AUTOPLAY =====
const video = document.querySelector('video');
if (video) {
    // Play video when it's in viewport
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                video.play();
            } else {
                video.pause();
            }
        });
    }, { threshold: 0.5 });
    
    observer.observe(video);
}