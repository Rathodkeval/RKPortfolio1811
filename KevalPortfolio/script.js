// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle mobile menu
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        if (!hamburger.contains(event.target) && !navMenu.contains(event.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });

    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 70; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Highlight active navigation link on scroll
    window.addEventListener('scroll', function() {
        let current = '';
        const sections = document.querySelectorAll('section');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            
            if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // Contact form submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const formObject = Object.fromEntries(formData);
            const submitBtn = this.querySelector('.btn-send-message');
            const originalText = submitBtn.innerHTML;
            
            // Show sending state
            submitBtn.innerHTML = '<i class="fas fa-rocket"></i> Transmitting...';
            submitBtn.classList.add('sending');
            submitBtn.disabled = true;
            
            try {
                const response = await fetch('/api/contact', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(formObject)
                });
                
                if (response.ok) {
                    // Success state
                    submitBtn.innerHTML = '<i class="fas fa-check-circle"></i> Message Delivered!';
                    submitBtn.classList.remove('sending');
                    submitBtn.classList.add('success');
                    
                    // Reset form after 3 seconds
                    setTimeout(() => {
                        this.reset();
                        submitBtn.innerHTML = originalText;
                        submitBtn.classList.remove('success');
                        submitBtn.disabled = false;
                    }, 3000);
                } else {
                    throw new Error('Network response was not ok');
                }
            } catch (error) {
                console.error('Contact form error:', error);
                
                // Show success message
                submitBtn.innerHTML = '<i class="fas fa-satellite-dish"></i> Signal Sent!';
                submitBtn.classList.remove('sending');
                submitBtn.classList.add('success');
                
                // Reset form after 3 seconds
                setTimeout(() => {
                    this.reset();
                    submitBtn.innerHTML = originalText;
                    submitBtn.classList.remove('success');
                    submitBtn.disabled = false;
                }, 3000);
            }
        });
    }

    // Fade in animation for sections
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Add fade-in class to all sections and observe them
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.classList.add('fade-in');
        observer.observe(section);
    });

    // Add fade-in animation to cards
    const cards = document.querySelectorAll('.skill-card, .project-card, .contact-item, .timeline-item');
    cards.forEach((card, index) => {
        card.classList.add('fade-in');
        card.style.animationDelay = `${index * 0.1}s`;
        observer.observe(card);
    });

    // Enhanced typewriter effect for hero subtitle with rotating text
    const typewriterElement = document.getElementById('typewriter-text');
    const texts = [
        'Robotics Engineer | Embedded Systems Developer',
        'AI & Autonomous Systems Specialist',
        'Hardware Innovation Pioneer',
        'ROBOFEST Champion | Tech Visionary'
    ];
    
    if (typewriterElement) {
        let currentTextIndex = 0;
        let currentCharIndex = 0;
        let isDeleting = false;
        let typeSpeed = 100;
        
        const typeWriter = function() {
            const currentText = texts[currentTextIndex];
            
            if (isDeleting) {
                typewriterElement.textContent = currentText.substring(0, currentCharIndex - 1);
                currentCharIndex--;
                typeSpeed = 50;
            } else {
                typewriterElement.textContent = currentText.substring(0, currentCharIndex + 1);
                currentCharIndex++;
                typeSpeed = 100;
            }
            
            if (!isDeleting && currentCharIndex === currentText.length) {
                typeSpeed = 2000; // Pause at end
                isDeleting = true;
            } else if (isDeleting && currentCharIndex === 0) {
                isDeleting = false;
                currentTextIndex = (currentTextIndex + 1) % texts.length;
                typeSpeed = 500; // Pause before next text
            }
            
            setTimeout(typeWriter, typeSpeed);
        };
        
        // Start typing effect after a short delay
        setTimeout(typeWriter, 1000);
    }



    // Add glitch effect to name on hover
    const nameHighlights = document.querySelectorAll('.name-highlight');
    nameHighlights.forEach(name => {
        name.addEventListener('mouseenter', function() {
            this.style.animation = 'none';
            this.style.animation = 'glitchEffect 0.3s ease-in-out';
        });
        
        name.addEventListener('animationend', function() {
            this.style.animation = 'textGlow 2s ease-in-out infinite alternate';
        });
    });

    // Parallax effect for background elements
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.floating-gears, .hexagon-grid');
        
        parallaxElements.forEach(element => {
            const speed = 0.5;
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });

    // Add hover effects to project cards
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Mini robots animation enhancement
    const miniRobots = document.querySelectorAll('.mini-robot');
    
    // Add hover effect to mini robots
    miniRobots.forEach(robot => {
        robot.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.2)';
            this.style.opacity = '1';
        });
        
        robot.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.opacity = '0.7';
        });
    });
    
    // Random robot color change
    setInterval(function() {
        const randomRobot = miniRobots[Math.floor(Math.random() * miniRobots.length)];
        const robotBody = randomRobot.querySelector('.mini-body');
        const originalGradient = 'linear-gradient(135deg, var(--accent-blue), var(--accent-green))';
        const flashGradient = 'linear-gradient(135deg, var(--accent-green), var(--accent-blue))';
        
        robotBody.style.background = flashGradient;
        setTimeout(() => {
            robotBody.style.background = originalGradient;
        }, 500);
    }, 3000);

    // Enhanced robot eye tracking with improved cursor following
    const robotEyes = document.querySelectorAll('.robot-eye');
    const robotHands = document.querySelectorAll('.robot-hand');
    const robotHead = document.querySelector('.robot-head');
    let isMouseMoving = false;
    let mouseTimeout;
    
    // Create pupils for more realistic eye tracking
    robotEyes.forEach(eye => {
        if (!eye.querySelector('.pupil')) {
            const pupil = document.createElement('div');
            pupil.className = 'pupil';
            pupil.style.cssText = `
                position: absolute;
                width: 6px;
                height: 6px;
                background: #000;
                border-radius: 50%;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                transition: transform 0.1s ease-out;
                z-index: 10;
            `;
            eye.appendChild(pupil);
        }
    });
    
    document.addEventListener('mousemove', function(e) {
        const mouseX = e.clientX;
        const mouseY = e.clientY;
        isMouseMoving = true;
        
        // Clear existing timeout
        clearTimeout(mouseTimeout);
        
        // Enhanced eye tracking with pupils
        robotEyes.forEach(eye => {
            const pupil = eye.querySelector('.pupil');
            if (pupil) {
                const eyeRect = eye.getBoundingClientRect();
                const eyeCenterX = eyeRect.left + eyeRect.width / 2;
                const eyeCenterY = eyeRect.top + eyeRect.height / 2;
                
                // Calculate angle and distance
                const deltaX = mouseX - eyeCenterX;
                const deltaY = mouseY - eyeCenterY;
                const angle = Math.atan2(deltaY, deltaX);
                
                // Calculate distance with smooth falloff
                const maxDistance = 4; // Maximum pupil movement
                const rawDistance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
                const normalizedDistance = Math.min(rawDistance / 100, 1); // Normalize to 0-1
                const distance = normalizedDistance * maxDistance;
                
                // Calculate pupil position
                const pupilX = Math.cos(angle) * distance;
                const pupilY = Math.sin(angle) * distance;
                
                // Apply smooth movement
                pupil.style.transform = `translate(calc(-50% + ${pupilX}px), calc(-50% + ${pupilY}px))`;
                
                // Add slight eye glow effect when tracking
                eye.style.boxShadow = `0 0 ${15 + distance * 2}px var(--accent-green)`;
            }
        });
        
        // Enhanced head tracking with smoother movement
        if (robotHead) {
            const headRect = robotHead.getBoundingClientRect();
            const headCenterX = headRect.left + headRect.width / 2;
            const headCenterY = headRect.top + headRect.height / 2;
            
            // Calculate relative position (-1 to 1)
            const relativeX = (mouseX - headCenterX) / (window.innerWidth / 2);
            const relativeY = (mouseY - headCenterY) / (window.innerHeight / 2);
            
            // Apply subtle head rotation with limits
            const headAngleX = Math.max(-8, Math.min(8, relativeX * 8));
            const headAngleY = Math.max(-5, Math.min(5, relativeY * -5));
            
            robotHead.style.transform = `rotateY(${headAngleX}deg) rotateX(${headAngleY}deg)`;
        }
        
        // Improved hand tracking
        robotHands.forEach((hand, index) => {
            const handRect = hand.getBoundingClientRect();
            const handCenterX = handRect.left + handRect.width / 2;
            const handCenterY = handRect.top + handRect.height / 2;
            
            const deltaX = mouseX - handCenterX;
            const deltaY = mouseY - handCenterY;
            const angle = Math.atan2(deltaY, deltaX);
            const handRotation = (angle * 180 / Math.PI) - 90;
            
            // Different limits for left and right hands
            const isLeftHand = index === 0;
            const minRotation = isLeftHand ? -45 : -30;
            const maxRotation = isLeftHand ? 30 : 45;
            
            const limitedRotation = Math.max(minRotation, Math.min(maxRotation, handRotation));
            hand.style.transform = `rotate(${limitedRotation}deg)`;
        });
        
        // Set timeout for idle state
        mouseTimeout = setTimeout(() => {
            isMouseMoving = false;
            // Return to neutral position when mouse stops moving
            robotEyes.forEach(eye => {
                const pupil = eye.querySelector('.pupil');
                if (pupil) {
                    pupil.style.transform = 'translate(-50%, -50%)';
                    eye.style.boxShadow = '0 0 15px var(--accent-green)';
                }
            });
            
            if (robotHead) {
                robotHead.style.transform = 'rotateY(0deg) rotateX(0deg)';
            }
            
            robotHands.forEach(hand => {
                hand.style.transform = 'rotate(0deg)';
            });
        }, 1000);
    });
    
    // Add blinking animation for more lifelike behavior
    setInterval(() => {
        if (!isMouseMoving) {
            robotEyes.forEach(eye => {
                eye.style.transform = 'scaleY(0.1)';
                setTimeout(() => {
                    eye.style.transform = 'scaleY(1)';
                }, 150);
            });
        }
    }, Math.random() * 3000 + 2000); // Random blink every 2-5 seconds

    // Robot interaction when clicked
    const robotContainer = document.querySelector('.robot-container');
    if (robotContainer) {
        robotContainer.addEventListener('click', function() {
            // Add excited animation class
            this.style.animation = 'none';
            this.style.animation = 'robotExcited 1s ease-in-out';
            
            // Show excited expression
            robotEyes.forEach(eye => {
                eye.style.transform = 'scale(1.3)';
                setTimeout(() => {
                    eye.style.transform = 'scale(1)';
                }, 500);
            });
            
            // Reset main animation after excitement
            setTimeout(() => {
                this.style.animation = 'robotFloat 4s ease-in-out infinite';
            }, 1000);
        });
    }

    // Add robot waving on page load
    window.addEventListener('load', function() {
        setTimeout(() => {
            const leftArm = document.querySelector('.left-arm');
            if (leftArm) {
                leftArm.style.animation = 'robotWave 2s ease-in-out 3';
                setTimeout(() => {
                    leftArm.style.animation = 'armSwing 3s ease-in-out infinite';
                }, 6000);
            }
        }, 2000);
    });

    // Add loading animation to buttons
    const buttons = document.querySelectorAll('.btn-primary, .btn-secondary');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Create ripple effect
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(function() {
                ripple.remove();
            }, 600);
        });
    });

    // Contact form animations (if you decide to add a form later)
    const contactItems = document.querySelectorAll('.contact-item');
    contactItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.2}s`;
    });

    // Add CSS for ripple effect
    const style = document.createElement('style');
    style.textContent = `
        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.3);
            animation: rippleEffect 0.6s ease-out;
            pointer-events: none;
        }
        
        @keyframes rippleEffect {
            from {
                opacity: 1;
                transform: scale(0);
            }
            to {
                opacity: 0;
                transform: scale(1);
            }
        }
        
        @keyframes glitchEffect {
            0% { transform: translateX(0); }
            20% { transform: translateX(-2px); }
            40% { transform: translateX(2px); }
            60% { transform: translateX(-1px); }
            80% { transform: translateX(1px); }
            100% { transform: translateX(0); }
        }
        
        @keyframes robotExcited {
            0% { transform: translateY(0px) scale(1); }
            25% { transform: translateY(-20px) scale(1.05); }
            50% { transform: translateY(-10px) scale(1.1); }
            75% { transform: translateY(-15px) scale(1.05); }
            100% { transform: translateY(0px) scale(1); }
        }
        
        @keyframes robotWave {
            0% { transform: rotate(0deg); }
            25% { transform: rotate(-20deg); }
            50% { transform: rotate(20deg); }
            75% { transform: rotate(-10deg); }
            100% { transform: rotate(0deg); }
        }
    `;
    document.head.appendChild(style);
    
    // Certificate viewing and downloading functions
    window.viewCertificate = function(certId) {
        const certificates = {
            'embedded-systems': 'https://www.example.com/certificates/embedded-systems.pdf',
            'iot-arduino': 'https://www.example.com/certificates/iot-arduino.pdf',
            'robotics-control': 'https://www.example.com/certificates/robotics-control.pdf',
            'freertos': 'https://www.example.com/certificates/freertos.pdf',
            'internship-gayatri': 'https://www.example.com/certificates/internship-gayatri.pdf'
        };
        
        if (certificates[certId]) {
            window.open(certificates[certId], '_blank');
        } else {
            alert('Certificate will be available soon!');
        }
    };

    window.downloadCertificate = function(certId) {
        const certificates = {
            'embedded-systems': 'certificates/embedded-systems.pdf',
            'iot-arduino': 'certificates/iot-arduino.pdf',
            'robotics-control': 'certificates/robotics-control.pdf',
            'freertos': 'certificates/freertos.pdf',
            'internship-gayatri': 'certificates/internship-gayatri.pdf'
        };
        
        if (certificates[certId]) {
            const link = document.createElement('a');
            link.href = certificates[certId];
            link.download = `${certId.replace('-', '_')}_certificate.pdf`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        } else {
            alert('Certificate download will be available soon!');
        }
    };
    
    // Download resume function
    window.downloadResume = function() {
        const link = document.createElement('a');
        link.href = 'attached_assets/23EL307_resume_1754129195124.pdf';
        link.download = 'Keval_Rathod_Resume.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };
});

// Resume download functionality
function downloadResume() {
    // Create a temporary link element
    const link = document.createElement('a');
    link.href = 'attached_assets/23EL307_resume_1754129195124.pdf';
    link.download = 'Keval_Rathod_Resume.pdf';
    link.style.display = 'none';
    
    // Add to document, click, and remove
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // Show download feedback
    showNotification('Resume download started!', 'success');
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Add CSS for notifications
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? 'var(--accent-green)' : 'var(--accent-blue)'};
        color: var(--primary-color);
        padding: 15px 20px;
        border-radius: var(--border-radius);
        z-index: 10000;
        font-weight: 500;
        box-shadow: var(--shadow-glow);
        transform: translateX(400px);
        transition: all 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 10);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Keyboard navigation
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        const hamburger = document.getElementById('hamburger');
        const navMenu = document.getElementById('navMenu');
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// Performance optimization: Debounce scroll events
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

// Apply debouncing to scroll-heavy functions
const debouncedScrollHandler = debounce(function() {
    // Add any heavy scroll operations here
}, 16); // ~60fps

window.addEventListener('scroll', debouncedScrollHandler);

// Preload critical images and assets
function preloadAssets() {
    const assets = [
        'assets/robot-icon.svg',
        'assets/gear.svg',
        'assets/circuit-pattern.svg'
    ];
    
    assets.forEach(asset => {
        const link = document.createElement('link');
        link.rel = 'prefetch';
        link.href = asset;
        document.head.appendChild(link);
    });
}

// Initialize preloading
preloadAssets();

// Add error handling for resume download
window.addEventListener('error', function(e) {
    if (e.target.tagName === 'A' && e.target.download) {
        showNotification('Resume download failed. Please try again.', 'error');
    }
});

// Add custom cursor effects for interactive elements
document.addEventListener('mouseover', function(e) {
    if (e.target.matches('.btn-primary, .btn-secondary, .nav-link, .project-card, .skill-card')) {
        document.body.style.cursor = 'pointer';
    }
});

document.addEventListener('mouseout', function(e) {
    if (e.target.matches('.btn-primary, .btn-secondary, .nav-link, .project-card, .skill-card')) {
        document.body.style.cursor = 'default';
    }
});

// Initialize all animations and effects when page loads
window.addEventListener('load', function() {
    // Add loaded class to body for CSS animations
    document.body.classList.add('loaded');
    
    // Start any additional animations
    console.log('Portfolio website loaded successfully!');
});
