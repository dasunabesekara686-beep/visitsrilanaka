document.addEventListener('DOMContentLoaded', () => {

    // ================================
    // Mobile Menu Toggle
    // ================================
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.header-nav-links'); // Fixed bug: matching HTML class

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking a link
    document.querySelectorAll('.header-nav-links li a').forEach(n => n.addEventListener('click', () => {
        if (hamburger && navLinks) {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        }
    }));

    // ================================
    // Navbar Scroll Effect
    // ================================
    const navbar = document.querySelector('.site-header');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // ================================
    // Scroll Progress Bar
    // ================================
    const scrollProgress = document.getElementById('scrollProgress');
    if (scrollProgress) {
        window.addEventListener('scroll', () => {
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrollPercent = (scrollTop / docHeight) * 100;
            scrollProgress.style.width = scrollPercent + '%';
        });
    }

    // ================================
    // Scroll Reveal Animations
    // ================================
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');

    if (revealElements.length > 0) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    // Stagger the reveal animations slightly
                    setTimeout(() => {
                        entry.target.classList.add('revealed');
                    }, index * 80);
                    revealObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        revealElements.forEach(el => revealObserver.observe(el));
    }

    // ================================
    // Animated Counter
    // ================================
    const counters = document.querySelectorAll('.stat-number[data-target]');

    if (counters.length > 0) {
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counter = entry.target;
                    const target = parseInt(counter.getAttribute('data-target'));
                    const duration = 2000; // ms
                    const startTime = performance.now();

                    function updateCounter(currentTime) {
                        const elapsed = currentTime - startTime;
                        const progress = Math.min(elapsed / duration, 1);

                        // Ease-out cubic
                        const eased = 1 - Math.pow(1 - progress, 3);
                        const current = Math.floor(eased * target);

                        counter.textContent = current + '+';

                        if (progress < 1) {
                            requestAnimationFrame(updateCounter);
                        } else {
                            counter.textContent = target + '+';
                        }
                    }

                    requestAnimationFrame(updateCounter);
                    counterObserver.unobserve(counter);
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(c => counterObserver.observe(c));
    }

    // ================================
    // Smooth scroll for anchor links
    // ================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetEl = document.querySelector(targetId);
            if (targetEl) {
                e.preventDefault();
                targetEl.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ================================
    // Parallax Effect for CTA Banners
    // ================================
    const ctaBgs = document.querySelectorAll('.cta-bg');
    if (ctaBgs.length > 0) {
        window.addEventListener('scroll', () => {
            ctaBgs.forEach(bg => {
                const rect = bg.parentElement.getBoundingClientRect();
                const scrollOffset = rect.top * 0.3;
                bg.style.transform = `translateY(${scrollOffset}px)`;
            });
        });
    }

    // ================================
    // Tour icon cards — link to tours page
    // ================================
    document.querySelectorAll('.tour-icon-card').forEach(card => {
        card.addEventListener('click', () => {
            window.location.href = 'tours.html';
        });
    });

    // ================================
    // Testimonials Carousel
    // ================================
    const testimonialsGrid = document.getElementById('testimonialsGrid');
    const prevTestimonialBtn = document.getElementById('prevTestimonial');
    const nextTestimonialBtn = document.getElementById('nextTestimonial');
    const testimonialIndicatorsContainer = document.getElementById('testimonialIndicators');

    if (testimonialsGrid && prevTestimonialBtn && nextTestimonialBtn) {
        let currentIndex = 0;
        let testimonials = Array.from(testimonialsGrid.children);
        let numTestimonials = testimonials.length;
        let cardsPerView = window.innerWidth <= 600 ? 1 : window.innerWidth <= 900 ? 2 : 3;

        // Update cards per view on resize
        window.addEventListener('resize', () => {
            const newCardsPerView = window.innerWidth <= 600 ? 1 : window.innerWidth <= 900 ? 2 : 3;
            if (newCardsPerView !== cardsPerView) {
                cardsPerView = newCardsPerView;
                updateIndicators();
                goToSlide(0);
            }
        });

        // Initialize indicators
        function updateIndicators() {
            if (!testimonialIndicatorsContainer) return;
            testimonialIndicatorsContainer.innerHTML = '';

            // Number of possible slides is total - cardsPerView + 1
            const numSlides = Math.max(1, numTestimonials - cardsPerView + 1);

            for (let i = 0; i < numSlides; i++) {
                const dot = document.createElement('div');
                dot.classList.add('indicator');
                if (i === currentIndex) dot.classList.add('active');
                dot.addEventListener('click', () => {
                    goToSlide(i);
                    resetAutoSlide();
                });
                testimonialIndicatorsContainer.appendChild(dot);
            }
        }

        function updateCarousel() {
            // Update offset
            const cardWidth = testimonials[0].offsetWidth;
            const style = window.getComputedStyle(testimonials[0]);
            const marginRight = parseFloat(style.marginRight) || 0;
            const moveAmount = currentIndex * (cardWidth + marginRight);

            testimonialsGrid.style.transform = `translateX(-${moveAmount}px)`;

            // Update active indicator
            if (testimonialIndicatorsContainer) {
                const indicators = testimonialIndicatorsContainer.querySelectorAll('.indicator');
                indicators.forEach((ind, i) => {
                    if (i === currentIndex) {
                        ind.classList.add('active');
                    } else {
                        ind.classList.remove('active');
                    }
                });
            }

            // Disable buttons at edges
            const maxIndex = Math.max(0, numTestimonials - cardsPerView);
            if (currentIndex === 0) {
                prevTestimonialBtn.style.opacity = '0.5';
                prevTestimonialBtn.style.pointerEvents = 'none';
            } else {
                prevTestimonialBtn.style.opacity = '1';
                prevTestimonialBtn.style.pointerEvents = 'auto';
            }

            if (currentIndex >= maxIndex) {
                nextTestimonialBtn.style.opacity = '0.5';
                nextTestimonialBtn.style.pointerEvents = 'none';
            } else {
                nextTestimonialBtn.style.opacity = '1';
                nextTestimonialBtn.style.pointerEvents = 'auto';
            }
        }

        function goToSlide(index) {
            const maxIndex = Math.max(0, numTestimonials - cardsPerView);
            currentIndex = Math.max(0, Math.min(index, maxIndex));
            updateCarousel();
        }

        prevTestimonialBtn.addEventListener('click', () => {
            goToSlide(currentIndex - 1);
            resetAutoSlide();
        });

        nextTestimonialBtn.addEventListener('click', () => {
            const maxIndex = Math.max(0, numTestimonials - cardsPerView);
            if (currentIndex >= maxIndex) {
                goToSlide(0); // Optional loop back to start
            } else {
                goToSlide(currentIndex + 1);
            }
            resetAutoSlide();
        });

        // Auto sliding
        let autoSlideInterval;
        function startAutoSlide() {
            autoSlideInterval = setInterval(() => {
                const maxIndex = Math.max(0, numTestimonials - cardsPerView);
                if (currentIndex >= maxIndex) {
                    goToSlide(0);
                } else {
                    goToSlide(currentIndex + 1);
                }
            }, 5000);
        }

        function resetAutoSlide() {
            clearInterval(autoSlideInterval);
            startAutoSlide();
        }

        // Init
        updateIndicators();
        updateCarousel();
        startAutoSlide();

        // Expose add function to global scope for the modal logic
        window.addNewTestimonial = function (cardHtml) {
            testimonialsGrid.insertAdjacentHTML('afterbegin', cardHtml);
            testimonials = Array.from(testimonialsGrid.children);
            numTestimonials = testimonials.length;
            updateIndicators();
            goToSlide(0);
        };
    }

    // ================================
    // Review Modal Logic
    // ================================
    const openReviewBtn = document.getElementById('openReviewBtn');
    const closeReviewModal = document.getElementById('closeReviewModal');
    const reviewModal = document.getElementById('reviewModal');
    const starRatingInput = document.getElementById('starRatingInput');
    const reviewRatingInput = document.getElementById('reviewRating');
    const reviewForm = document.getElementById('reviewForm');
    const reviewSuccessMsg = document.getElementById('reviewSuccessMsg');

    // Handle Mock Login
    const mockLoginBtn = document.getElementById('mockLoginBtn');
    const loginStep = document.getElementById('loginStep');
    const reviewStep = document.getElementById('reviewStep');
    const userProfilePic = document.getElementById('userProfilePic');
    const userProfileName = document.getElementById('userProfileName');

    // Hidden inputs
    const hiddenGoogleName = document.getElementById('hiddenGoogleName');
    const hiddenGooglePic = document.getElementById('hiddenGooglePic');

    if (mockLoginBtn) {
        mockLoginBtn.addEventListener('click', () => {
            // Mock data simulating Google login
            const mockName = "Jane Doe (Mock User)";
            const mockPic = "https://randomuser.me/api/portraits/women/40.jpg";

            showReviewForm(mockName, mockPic);
        });
    }

    // Function to handle showing the review form step
    function showReviewForm(name, picUrl) {
        if (loginStep) loginStep.style.display = 'none';
        if (reviewStep) reviewStep.style.display = 'block';

        if (userProfileName) userProfileName.textContent = name;
        if (userProfilePic) userProfilePic.src = picUrl;

        if (hiddenGoogleName) hiddenGoogleName.value = name;
        if (hiddenGooglePic) hiddenGooglePic.value = picUrl;
    }

    // Handle Google Login Callback
    window.handleGoogleLogin = function (response) {
        // Decode JWT token
        const responsePayload = decodeJwtResponse(response.credential);

        console.log("Google Payload:", responsePayload); // For debugging

        const googleName = responsePayload.name;
        const googlePicture = responsePayload.picture;

        showReviewForm(googleName, googlePicture);
    };

    // Helper to decode JWT
    function decodeJwtResponse(token) {
        const base64Url = token.split('.')[1];
        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        const jsonPayload = decodeURIComponent(atob(base64).split('').map(function (c) {
            return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
        }).join(''));

        return JSON.parse(jsonPayload);
    }

    // Modal reset logic on open
    if (openReviewBtn && reviewModal) {
        openReviewBtn.addEventListener('click', () => {
            reviewModal.classList.add('active');

            // Reset to login step by default
            if (loginStep) loginStep.style.display = 'block';
            if (reviewStep) reviewStep.style.display = 'none';

            if (reviewForm) {
                reviewForm.style.display = 'block';
                reviewForm.reset();
            }
            if (reviewSuccessMsg) reviewSuccessMsg.style.display = 'none';

            // Reset stars
            if (starRatingInput) {
                const stars = starRatingInput.querySelectorAll('i');
                stars.forEach(s => s.classList.add('active'));
                if (reviewRatingInput) reviewRatingInput.value = '5';
            }

            // Clear hidden inputs
            if (hiddenGoogleName) hiddenGoogleName.value = "";
            if (hiddenGooglePic) hiddenGooglePic.value = "";
        });
    }

    // Handle form submission
    if (reviewForm) {
        reviewForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Use Google name/pic if available, fallback otherwise
            let name = hiddenGoogleName && hiddenGoogleName.value ? hiddenGoogleName.value : "Anonymous user";
            let avatarUrl = hiddenGooglePic && hiddenGooglePic.value ? hiddenGooglePic.value : "https://randomuser.me/api/portraits/lego/1.jpg";

            const country = document.getElementById('reviewCountry').value;
            const text = document.getElementById('reviewText').value;
            const rating = parseInt(reviewRatingInput ? reviewRatingInput.value : 5);

            // Generate star HTML
            let starsHtml = '';
            for (let i = 0; i < 5; i++) {
                if (i < rating) {
                    starsHtml += '<i class="fas fa-star"></i>';
                } else {
                    starsHtml += '<i class="far fa-star"></i>'; /* Empty star icon */
                }
            }

            const cardHtml = `
                <div class="testimonial-card">
                    <div class="testimonial-stars">
                        ${starsHtml}
                    </div>
                    <p class="testimonial-text">"${text}"</p>
                    <div class="testimonial-author">
                        <img src="${avatarUrl}" alt="${name}" class="testimonial-avatar">
                        <div class="testimonial-info">
                            <strong>${name}</strong>
                            <span>${country}</span>
                        </div>
                    </div>
                </div>
            `;

            if (typeof window.addNewTestimonial === 'function') {
                window.addNewTestimonial(cardHtml);
            }

            reviewForm.style.display = 'none';
            if (reviewSuccessMsg) reviewSuccessMsg.style.display = 'block';

            // Auto close after 3 seconds
            setTimeout(() => {
                if (reviewModal) reviewModal.classList.remove('active');
            }, 3000);
        });
    }
});
