// Main application file for SalesTracker Pro demo

// Global variables
let isInitialized = false;

// Application initialization
function initializeApp() {
    if (isInitialized) return;
    
    console.log('Initializing SalesTracker Pro Demo...');
    
    // Set up event listeners
    setupEventListeners();
    
    // Initialize components
    initializeComponents();
    
    // Mark as initialized
    isInitialized = true;
    
    console.log('SalesTracker Pro Demo initialized successfully!');
}

// Event listeners setup
function setupEventListeners() {
    // Modal close on outside click
    document.addEventListener('click', function(event) {
        const modal = document.getElementById('success-modal');
        if (event.target === modal) {
            closeModal();
        }
    });
    
    // Escape key to close modal
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            const modal = document.getElementById('success-modal');
            if (modal.classList.contains('active')) {
                closeModal();
            }
        }
    });
    
    // Form validation
    setupFormValidation();
    
    // Switch toggles
    setupSwitchToggles();
}

// Form validation setup
function setupFormValidation() {
    // CNPJ formatting
    const cnpjInput = document.getElementById('company-cnpj');
    if (cnpjInput) {
        cnpjInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            value = value.replace(/^(\d{2})(\d)/, '$1.$2');
            value = value.replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3');
            value = value.replace(/\.(\d{3})(\d)/, '.$1/$2');
            value = value.replace(/(\d{4})(\d)/, '$1-$2');
            e.target.value = value;
        });
    }
    
    // CPF formatting
    const cpfInputs = document.querySelectorAll('input[id*="cpf"]');
    cpfInputs.forEach(input => {
        input.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            value = value.replace(/(\d{3})(\d)/, '$1.$2');
            value = value.replace(/(\d{3})(\d)/, '$1.$2');
            value = value.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
            e.target.value = value;
        });
    });
    
    // Phone formatting
    const phoneInputs = document.querySelectorAll('input[type="tel"]');
    phoneInputs.forEach(input => {
        input.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            value = value.replace(/^(\d{2})(\d)/, '($1) $2');
            value = value.replace(/(\d{5})(\d)/, '$1-$2');
            e.target.value = value;
        });
    });
}

// Switch toggles setup
function setupSwitchToggles() {
    const switches = document.querySelectorAll('.switch input[type="checkbox"]');
    switches.forEach(switchElement => {
        switchElement.addEventListener('change', function() {
            const vendedorCard = this.closest('.vendedor-card');
            if (vendedorCard) {
                const statusIndicator = vendedorCard.querySelector('.status-indicator');
                const statusText = vendedorCard.querySelector('.info-item:last-child span:last-child');
                
                if (this.checked) {
                    statusIndicator.classList.remove('offline');
                    statusIndicator.classList.add('online');
                    statusText.textContent = 'Ativo';
                } else {
                    statusIndicator.classList.remove('online');
                    statusIndicator.classList.add('offline');
                    statusText.textContent = 'Inativo';
                }
            }
        });
    });
}

// Component initialization
function initializeComponents() {
    // Initialize tooltips
    initializeTooltips();
    
    // Initialize animations
    initializeAnimations();
    
    // Initialize responsive handlers
    initializeResponsiveHandlers();
}

// Tooltips initialization
function initializeTooltips() {
    const tooltipElements = document.querySelectorAll('[data-tooltip]');
    tooltipElements.forEach(element => {
        element.addEventListener('mouseenter', showTooltip);
        element.addEventListener('mouseleave', hideTooltip);
    });
}

function showTooltip(event) {
    const text = event.target.getAttribute('data-tooltip');
    const tooltip = document.createElement('div');
    tooltip.className = 'tooltip';
    tooltip.textContent = text;
    document.body.appendChild(tooltip);
    
    const rect = event.target.getBoundingClientRect();
    tooltip.style.left = rect.left + (rect.width / 2) - (tooltip.offsetWidth / 2) + 'px';
    tooltip.style.top = rect.top - tooltip.offsetHeight - 10 + 'px';
}

function hideTooltip() {
    const tooltip = document.querySelector('.tooltip');
    if (tooltip) {
        tooltip.remove();
    }
}

// Animations initialization
function initializeAnimations() {
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe elements that should animate on scroll
    const animateElements = document.querySelectorAll('.stat-card, .vendedor-card, .profile-card');
    animateElements.forEach(element => {
        observer.observe(element);
    });
}

// Responsive handlers
function initializeResponsiveHandlers() {
    let resizeTimer;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function() {
            handleResize();
        }, 250);
    });
}

function handleResize() {
    // Resize maps if they exist
    if (adminMap) {
        adminMap.invalidateSize();
    }
    if (vendedorMap) {
        vendedorMap.invalidateSize();
    }
    
    // Adjust mobile navigation
    adjustMobileNavigation();
}

function adjustMobileNavigation() {
    const isMobile = window.innerWidth <= 768;
    const headers = document.querySelectorAll('.header, .dashboard-header, .vendedor-header');
    
    headers.forEach(header => {
        if (isMobile) {
            header.classList.add('mobile');
        } else {
            header.classList.remove('mobile');
        }
    });
}

// Utility functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Local storage helpers
function saveToLocalStorage(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
        return true;
    } catch (error) {
        console.error('Error saving to localStorage:', error);
        return false;
    }
}

function loadFromLocalStorage(key) {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    } catch (error) {
        console.error('Error loading from localStorage:', error);
        return null;
    }
}

// Performance monitoring
function measurePerformance(name, fn) {
    const start = performance.now();
    const result = fn();
    const end = performance.now();
    console.log(`${name} took ${end - start} milliseconds`);
    return result;
}

// Error handling
function handleError(error, context = '') {
    console.error(`Error in ${context}:`, error);
    
    // Show user-friendly error message
    showErrorMessage('Ops! Algo deu errado. Tente novamente.');
}

function showErrorMessage(message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.innerHTML = `
        <div class="error-content">
            <i class="fas fa-exclamation-triangle"></i>
            <span>${message}</span>
            <button onclick="this.parentElement.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    document.body.appendChild(errorDiv);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (errorDiv.parentElement) {
            errorDiv.remove();
        }
    }, 5000);
}

// Loading states
function showLoading(element) {
    if (element) {
        element.classList.add('loading');
        element.disabled = true;
    }
}

function hideLoading(element) {
    if (element) {
        element.classList.remove('loading');
        element.disabled = false;
    }
}

// Data validation
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validateCNPJ(cnpj) {
    const cleanCNPJ = cnpj.replace(/\D/g, '');
    return cleanCNPJ.length === 14;
}

function validateCPF(cpf) {
    const cleanCPF = cpf.replace(/\D/g, '');
    return cleanCPF.length === 11;
}

function validatePhone(phone) {
    const cleanPhone = phone.replace(/\D/g, '');
    return cleanPhone.length >= 10;
}

// Export functions for global access
window.initializeApp = initializeApp;
window.handleError = handleError;
window.showErrorMessage = showErrorMessage;
window.validateEmail = validateEmail;
window.validateCNPJ = validateCNPJ;
window.validateCPF = validateCPF;
window.validatePhone = validatePhone;

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', initializeApp);

// Handle page visibility changes
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        // Page is hidden, pause animations/timers if needed
        console.log('Page hidden');
    } else {
        // Page is visible, resume animations/timers if needed
        console.log('Page visible');
    }
});

// Handle online/offline status
window.addEventListener('online', function() {
    console.log('Connection restored');
    showErrorMessage('Conexão restaurada!');
});

window.addEventListener('offline', function() {
    console.log('Connection lost');
    showErrorMessage('Conexão perdida. Algumas funcionalidades podem não funcionar.');
});

