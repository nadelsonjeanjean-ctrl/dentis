(function() {
    'use strict';

    // Preloader
    window.addEventListener('load', function() {
        setTimeout(function() {
            document.getElementById('preloader').classList.add('hidden');
        }, 1200);
    });

    // Navbar scroll effect
    var navbar = document.getElementById('navbar');
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 80) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu
    var hamburger = document.getElementById('hamburger');
    var mobileMenu = document.getElementById('mobileMenu');
    hamburger.addEventListener('click', function() {
        this.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });
    document.querySelectorAll('.mobile-link').forEach(function(link) {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            var target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
            }
        });
    });

    // Intersection Observer
    var observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(function(el) {
        observer.observe(el);
    });

    // Testimonial Slider
    var sliderTrack = document.getElementById('testimonialTrack');
    var slides = document.querySelectorAll('.testimonial-slide');
    var dotsContainer = document.getElementById('sliderDots');
    var currentSlide = 0;
    var autoplayInterval;

    slides.forEach(function(_, index) {
        var dot = document.createElement('button');
        dot.className = 'slider-dot' + (index === 0 ? ' active' : '');
        dot.setAttribute('aria-label', 'Testimonio ' + (index + 1));
        dot.addEventListener('click', function() {
            goToSlide(index);
            resetAutoplay();
        });
        dotsContainer.appendChild(dot);
    });

    function goToSlide(index) {
        currentSlide = index;
        sliderTrack.style.transform = 'translateX(-' + (index * 100) + '%)';
        document.querySelectorAll('.slider-dot').forEach(function(dot, i) {
            dot.classList.toggle('active', i === index);
        });
    }

    document.getElementById('sliderNext').addEventListener('click', function() {
        goToSlide((currentSlide + 1) % slides.length);
        resetAutoplay();
    });
    document.getElementById('sliderPrev').addEventListener('click', function() {
        goToSlide((currentSlide - 1 + slides.length) % slides.length);
        resetAutoplay();
    });

    var touchStartX = 0;
    sliderTrack.addEventListener('touchstart', function(e) { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
    sliderTrack.addEventListener('touchend', function(e) {
        var diff = touchStartX - e.changedTouches[0].screenX;
        if (Math.abs(diff) > 50) {
            diff > 0 ? goToSlide((currentSlide + 1) % slides.length) : goToSlide((currentSlide - 1 + slides.length) % slides.length);
            resetAutoplay();
        }
    }, { passive: true });

    function startAutoplay() { autoplayInterval = setInterval(function() { goToSlide((currentSlide + 1) % slides.length); }, 6000); }
    function resetAutoplay() { clearInterval(autoplayInterval); startAutoplay(); }
    startAutoplay();

    // FAQ Accordion
    document.querySelectorAll('.faq-item').forEach(function(item) {
        item.querySelector('.faq-question').addEventListener('click', function() {
            var isActive = item.classList.contains('active');
            document.querySelectorAll('.faq-item').forEach(function(other) {
                other.classList.remove('active');
                other.querySelector('.faq-answer').style.maxHeight = '0';
                other.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
            });
            if (!isActive) {
                item.classList.add('active');
                var answer = item.querySelector('.faq-answer');
                answer.style.maxHeight = answer.scrollHeight + 40 + 'px';
                this.setAttribute('aria-expanded', 'true');
            }
        });
    });

    // Form validation
    function validateEmail(email) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email); }

    var contactName = document.getElementById('contactName');
    var contactEmail = document.getElementById('contactEmail');
    var contactPhone = document.getElementById('contactPhone');

    contactName.addEventListener('input', function() {
        if (this.value.trim().length > 0) {
            this.classList.remove('error');
            document.getElementById('contactNameError').classList.remove('visible');
        }
    });
    contactEmail.addEventListener('input', function() {
        if (validateEmail(this.value)) {
            this.classList.remove('error');
            document.getElementById('contactEmailError').classList.remove('visible');
        }
    });
    contactPhone.addEventListener('input', function() {
        if (this.value.replace(/\s/g, '').length >= 7) {
            this.classList.remove('error');
            document.getElementById('contactPhoneError').classList.remove('visible');
        }
    });

    document.getElementById('contactForm').addEventListener('submit', function(e) {
        e.preventDefault();
        var isValid = true;

        if (contactName.value.trim().length === 0) {
            contactName.classList.add('error');
            document.getElementById('contactNameError').classList.add('visible');
            isValid = false;
        }
        if (!validateEmail(contactEmail.value)) {
            contactEmail.classList.add('error');
            document.getElementById('contactEmailError').classList.add('visible');
            isValid = false;
        }
        if (contactPhone.value.replace(/\s/g, '').length < 7) {
            contactPhone.classList.add('error');
            document.getElementById('contactPhoneError').classList.add('visible');
            isValid = false;
        }
        if (!document.getElementById('contactPrivacy').checked) {
            document.getElementById('contactPrivacyError').classList.add('visible');
            isValid = false;
        }

        if (isValid) {
            this.style.display = 'none';
            document.getElementById('contactFormSuccess').classList.add('visible');
            showToast('¡Mensaje enviado!', 'Te contactaremos en menos de 24 horas.');
            setTimeout(function() {
                var form = document.getElementById('contactForm');
                form.style.display = '';
                form.reset();
                document.getElementById('contactFormSuccess').classList.remove('visible');
            }, 5000);
        }
    });

    // Hero form
    document.getElementById('heroForm').addEventListener('submit', function(e) {
        e.preventDefault();
        var name = document.getElementById('heroName').value.trim();
        var phone = document.getElementById('heroPhone').value.trim();
        if (name.length > 0 && phone.length >= 7) {
            showToast('¡Cita solicitada!', 'Te confirmaremos por teléfono en breve.');
            this.reset();
        }
    });

    // Newsletter
    var newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            var emailInput = this.querySelector('input[type="email"]');
            if (validateEmail(emailInput.value)) {
                showToast('¡Suscrito!', 'Recibirás nuestros consejos semanales.');
                emailInput.value = '';
            }
        });
    }

    // Toast
    function showToast(title, message) {
        var toast = document.getElementById('toast');
        document.getElementById('toastTitle').textContent = title;
        document.getElementById('toastMessage').textContent = message;
        toast.classList.add('show');
        setTimeout(function() { toast.classList.remove('show'); }, 4000);
    }

    // Back to top
    var backToTop = document.getElementById('backToTop');
    window.addEventListener('scroll', function() {
        backToTop.classList.toggle('visible', window.pageYOffset > 600);
    });
    backToTop.addEventListener('click', function() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Set minimum date
    var today = new Date().toISOString().split('T')[0];
    document.querySelectorAll('input[type="date"]').forEach(function(input) {
        input.setAttribute('min', today);
    });

    // Active nav highlight
    var sections = document.querySelectorAll('section[id]');
    var navLinks = document.querySelectorAll('.nav-link');
    window.addEventListener('scroll', function() {
        var scrollPos = window.pageYOffset + 120;
        sections.forEach(function(section) {
            var sectionTop = section.offsetTop;
            var sectionHeight = section.offsetHeight;
            var sectionId = section.getAttribute('id');
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(function(link) {
                    link.style.color = '';
                    if (link.getAttribute('href') === '#' + sectionId) {
                        link.style.color = navbar.classList.contains('scrolled') ? 'var(--primary)' : 'var(--accent)';
                    }
                });
            }
        });
    });

})();
