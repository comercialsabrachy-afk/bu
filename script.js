/* ============================================
   BUSCKY HOTEL - JAVASCRIPT
   Modern ES6+ | Vanilla JavaScript
   ============================================ */

'use strict';

// ============================================
// STICKY HEADER ON SCROLL
// ============================================
const initStickyHeader = () => {
    const header = document.getElementById('header');
    const heroSection = document.querySelector('.hero');
    
    if (!header || !heroSection) return;
    
    const heroHeight = heroSection.offsetHeight;
    const headerThreshold = 100; // Pixels from top to trigger
    
    const handleScroll = () => {
        const scrollPosition = window.scrollY;
        
        if (scrollPosition > headerThreshold) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    
    // Initial check
    handleScroll();
    
    // Listen to scroll with throttling for performance
    let ticking = false;
    
    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                handleScroll();
                ticking = false;
            });
            ticking = true;
        }
    });
};

// ============================================
// BOOKING FORM VALIDATION
// ============================================
const initBookingForm = () => {
    const bookingForm = document.getElementById('bookingForm');
    const bookingMessage = document.getElementById('bookingMessage');
    
    if (!bookingForm || !bookingMessage) return;
    
    // Set minimum date to today
    const setMinDates = () => {
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        
        const checkinInput = document.getElementById('checkin');
        const checkoutInput = document.getElementById('checkout');
        
        if (checkinInput && checkoutInput) {
            const todayStr = today.toISOString().split('T')[0];
            const tomorrowStr = tomorrow.toISOString().split('T')[0];
            
            checkinInput.min = todayStr;
            checkoutInput.min = tomorrowStr;
            
            // Update checkout min when checkin changes
            checkinInput.addEventListener('change', (e) => {
                const selectedDate = new Date(e.target.value);
                const nextDay = new Date(selectedDate);
                nextDay.setDate(nextDay.getDate() + 1);
                
                checkoutInput.min = nextDay.toISOString().split('T')[0];
                
                // Clear checkout if it's before new checkin
                if (checkoutInput.value && new Date(checkoutInput.value) <= selectedDate) {
                    checkoutInput.value = '';
                }
            });
        }
    };
    
    // Validate form
    const validateForm = (formData) => {
        const checkin = formData.get('checkin');
        const checkout = formData.get('checkout');
        const guests = formData.get('guests');
        const rooms = formData.get('rooms');
        
        // Check if all fields are filled
        if (!checkin || !checkout) {
            return {
                valid: false,
                message: 'Por favor, preencha as datas de check-in e check-out.'
            };
        }
        
        // Validate dates
        const checkinDate = new Date(checkin);
        const checkoutDate = new Date(checkout);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        if (checkinDate < today) {
            return {
                valid: false,
                message: 'A data de check-in não pode ser anterior a hoje.'
            };
        }
        
        if (checkoutDate <= checkinDate) {
            return {
                valid: false,
                message: 'A data de check-out deve ser posterior ao check-in.'
            };
        }
        
        // Calculate number of nights
        const nights = Math.ceil((checkoutDate - checkinDate) / (1000 * 60 * 60 * 24));
        
        if (nights > 30) {
            return {
                valid: false,
                message: 'O período máximo de reserva é de 30 noites.'
            };
        }
        
        return {
            valid: true,
            message: `Perfeito! Verificando disponibilidade para ${nights} noite(s), ${guests} hóspede(s) em ${rooms} quarto(s)...`,
            data: { checkin, checkout, guests, rooms, nights }
        };
    };
    
    // Show message
    const showMessage = (message, type = 'success') => {
        bookingMessage.textContent = message;
        bookingMessage.className = 'booking-message';
        bookingMessage.classList.add(type);
        
        // Auto-hide success messages after 5 seconds
        if (type === 'success') {
            setTimeout(() => {
                bookingMessage.classList.remove('success');
                bookingMessage.style.display = 'none';
            }, 5000);
        }
    };
    
    // Handle form submission
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Clear previous messages
        bookingMessage.className = 'booking-message';
        
        const formData = new FormData(bookingForm);
        const validation = validateForm(formData);
        
        if (!validation.valid) {
            showMessage(validation.message, 'error');
            return;
        }
        
        // Show success message
        showMessage(validation.message, 'success');
        
        // Simulate booking process (replace with actual API call)
        setTimeout(() => {
            console.log('Booking data:', validation.data);
            showMessage('Redirecionando para disponibilidade...', 'success');
            
            // Here you would typically redirect to a booking page or open a modal
            // window.location.href = `/booking?checkin=${validation.data.checkin}&checkout=${validation.data.checkout}`;
        }, 1500);
    });
    
    // Initialize
    setMinDates();
};

// ============================================
// SMOOTH SCROLL FOR NAVIGATION LINKS
// ============================================
const initSmoothScroll = () => {
    const navLinks = document.querySelectorAll('.nav__link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            
            // Only handle internal links
            if (href && href.startsWith('#')) {
                e.preventDefault();
                
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    const headerHeight = document.getElementById('header')?.offsetHeight || 0;
                    const targetPosition = targetElement.offsetTop - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    // Also handle the header button
    const headerButton = document.querySelector('.header .btn--primary');
    if (headerButton) {
        headerButton.addEventListener('click', (e) => {
            e.preventDefault();
            const bookingBar = document.querySelector('.booking-bar');
            if (bookingBar) {
                bookingBar.scrollIntoView({ behavior: 'smooth', block: 'center' });
                
                // Focus on first input
                setTimeout(() => {
                    const firstInput = document.getElementById('checkin');
                    if (firstInput) firstInput.focus();
                }, 500);
            }
        });
    }
};

// ============================================
// MOBILE MENU TOGGLE (BASIC FUNCTIONALITY)
// ============================================
const initMobileMenu = () => {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const nav = document.querySelector('.nav');
    
    if (!mobileMenuToggle || !nav) return;
    
    mobileMenuToggle.addEventListener('click', () => {
        nav.classList.toggle('nav--open');
        mobileMenuToggle.classList.toggle('active');
    });
    
    // Close menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav__link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('nav--open');
            mobileMenuToggle.classList.remove('active');
        });
    });
};

// ============================================
// INPUT ANIMATIONS & ENHANCEMENTS
// ============================================
const initInputEnhancements = () => {
    const inputs = document.querySelectorAll('.booking-form__input');
    
    inputs.forEach(input => {
        // Add focus/blur animations
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            if (!this.value) {
                this.parentElement.classList.remove('focused');
            }
        });
        
        // Initial check for pre-filled values
        if (input.value) {
            input.parentElement.classList.add('focused');
        }
    });
};

// ============================================
// INITIALIZE ALL FEATURES ON DOM READY
// ============================================
const init = () => {
    console.log('🏨 Buscky Hotel - Initializing...');
    
    // Wait for DOM to be fully loaded
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            initStickyHeader();
            initBookingForm();
            initSmoothScroll();
            initMobileMenu();
            initInputEnhancements();
            
            console.log('✨ Buscky Hotel - Ready!');
        });
    } else {
        // DOM is already ready
        initStickyHeader();
        initBookingForm();
        initSmoothScroll();
        initMobileMenu();
        initInputEnhancements();
        initChatbot();
        
        console.log('✨ Buscky Hotel - Ready!');
    }
};

// ============================================
// BOTCOPY CHATBOT CONTROLLER
// ============================================
const initChatbot = () => {
    // Aguarda carregamento do widget Botcopy
    const checkBotcopy = setInterval(() => {
        const botcopyIframe = document.querySelector('#botcopy-embedder-d7lcfheammjct iframe');
        
        if (botcopyIframe) {
            // Aplica estilos customizados
            botcopyIframe.style.borderRadius = 'var(--radius-lg)';
            botcopyIframe.style.boxShadow = '0 12px 48px rgba(0, 0, 0, 0.15)';
            clearInterval(checkBotcopy);
            console.log('✅ Botcopy Chat carregado com sucesso!');
        }
    }, 500);
    
    // Timeout de segurança (10s)
    setTimeout(() => clearInterval(checkBotcopy), 10000);
};

// Run initialization
init();

// ============================================
// EXPORT FOR TESTING (IF NEEDED)
// ============================================
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initStickyHeader,
        initBookingForm,
        initSmoothScroll,
        initMobileMenu,
        initInputEnhancements,
        initChatbot
    };
}
