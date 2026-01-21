document.addEventListener('DOMContentLoaded', function() {

    // --- 1. Header Scroll Effect ---
    const header = document.getElementById('main-header');
    if (header) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }

    // --- 2. Scroll Reveal Animations ---
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    revealElements.forEach(elem => {
        revealObserver.observe(elem);
    });

    // --- 3. Mobile Menu ---
    const menuBtn = document.getElementById('mobile-menu-btn');
    const menuPanel = document.getElementById('mobile-menu-panel');
    const menuBackdrop = document.getElementById('mobile-menu-backdrop');
    
    if (menuBtn && menuPanel && menuBackdrop) {
        // Ensure menu is fully closed on page load to handle bfcache or other state issues.
        menuBtn.classList.remove('open');
        menuPanel.classList.remove('open');
        menuBackdrop.classList.remove('visible');
        document.body.classList.remove('modal-open');
        menuBtn.setAttribute('aria-expanded', 'false');
        
        const menuLinks = menuPanel.querySelectorAll('a');

        const toggleMenu = (isOpen) => {
            const open = typeof isOpen === 'boolean' ? isOpen : !menuPanel.classList.contains('open');
            
            menuBtn.classList.toggle('open', open);
            menuPanel.classList.toggle('open', open);
            menuBackdrop.classList.toggle('visible', open);
            document.body.classList.toggle('modal-open', open);
            menuBtn.setAttribute('aria-expanded', open);
        };

        menuBtn.addEventListener('click', () => toggleMenu());
        menuBackdrop.addEventListener('click', () => toggleMenu(false));
        
        menuLinks.forEach(link => {
            link.addEventListener('click', () => toggleMenu(false));
        });
        
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && menuPanel.classList.contains('open')) {
                toggleMenu(false);
            }
        });
    }


    // --- 4. Property Slider for Mobile/Tablet ---
    const slider = document.getElementById('listings-slider');
    const dotsContainer = document.getElementById('slider-dots');

    function initializeSlider() {
        if (!slider) return;
        
        slider.removeEventListener('scroll', updateActiveDot);

        if (window.innerWidth < 1024) {
            const slides = Array.from(slider.children);
            if (slides.length === 0 || !slides[0].classList.contains('property-card')) {
                if (dotsContainer) dotsContainer.innerHTML = '';
                return;
            }
            if (dotsContainer) dotsContainer.innerHTML = ''; 

            slides.forEach((_, index) => {
                const dot = document.createElement('button');
                dot.classList.add('dot');
                dot.addEventListener('click', () => {
                    const slideWidth = slides[0].offsetWidth;
                    const gap = parseInt(window.getComputedStyle(slider).gap) || 0;
                    slider.scrollTo({
                        left: index * (slideWidth + gap),
                        behavior: 'smooth'
                    });
                });
                dotsContainer.appendChild(dot);
            });
            
            updateActiveDot();
            slider.addEventListener('scroll', updateActiveDot);
        } else if (dotsContainer) {
            dotsContainer.innerHTML = ''; 
        }
    }

    function updateActiveDot() {
        if (!slider || !dotsContainer) return;
        const slides = Array.from(slider.children);
        const dots = Array.from(dotsContainer.children);
        if (slides.length === 0 || dots.length === 0 || !slides[0].classList.contains('property-card')) return;

        const slideWidth = slides[0].offsetWidth;
        const scrollCenter = slider.scrollLeft + slider.offsetWidth / 2;
        let activeIndex = 0;
        let minDistance = Infinity;
        
        slides.forEach((slide, index) => {
            const slideCenter = slide.offsetLeft + slideWidth / 2;
            const distance = Math.abs(scrollCenter - slideCenter);
            if(distance < minDistance){
                minDistance = distance;
                activeIndex = index;
            }
        });

        dots.forEach((dot, index) => {
            if (index === activeIndex) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }
    
    // --- 5. Contact Form Submission ---
    const contactForm = document.getElementById('contact-form');
    const submitButton = document.getElementById('submit-button');

    if (contactForm && submitButton) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const originalText = submitButton.textContent;
            
            submitButton.textContent = 'SENDING...';
            submitButton.disabled = true;

            setTimeout(() => {
                submitButton.textContent = 'MESSAGE SENT!';
                submitButton.style.backgroundColor = '#4CAF50';
                
                setTimeout(() => {
                    submitButton.textContent = originalText;
                    submitButton.disabled = false;
                    submitButton.style.backgroundColor = '';
                    contactForm.reset();
                }, 2500);

            }, 1500);
        });
    }

    // --- 6. Back to Top Button ---
    const backToTopBtn = document.getElementById('back-to-top-btn');
    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        });

        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // --- 7. Property Modal Logic (Refactored for Dynamic Content) ---
    const modalOverlay = document.getElementById('property-modal-overlay');
    if(modalOverlay) {
        const modalContent = document.getElementById('property-modal-content');
        const closeModalBtn = document.getElementById('modal-close-btn');

        const openModal = (card) => {
            const data = card.dataset;
            
            document.getElementById('modal-title').textContent = data.title;
            document.getElementById('modal-location').textContent = data.location;
            document.getElementById('modal-price').textContent = data.price;
            document.getElementById('modal-description').textContent = data.description;
            document.getElementById('modal-map').src = data.mapSrc;

            document.getElementById('modal-beds').innerHTML = `<svg class="w-6 h-6 mb-1 text-brand-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z"></path></svg> ${data.beds} Beds`;
            document.getElementById('modal-baths').innerHTML = `<svg class="w-6 h-6 mb-1 text-brand-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.5a4.5 4.5 0 110 9 4.5 4.5 0 010-9zM4 19.5a8.5 8.5 0 1116 0"></path></svg> ${data.baths} Baths`;
            document.getElementById('modal-sqft').innerHTML = `<svg class="w-6 h-6 mb-1 text-brand-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 8V4h4m12 4V4h-4M4 16v4h4m12-4v4h-4"></path></svg> ${data.sqft} msq`;

            const featuresList = document.getElementById('modal-features');
            featuresList.innerHTML = '';
            data.features.split(',').forEach(feature => {
                const li = document.createElement('li');
                li.textContent = feature.trim();
                featuresList.appendChild(li);
            });

            const mainImage = document.getElementById('modal-main-image');
            const thumbnailsContainer = document.getElementById('modal-thumbnails');
            thumbnailsContainer.innerHTML = '';
            const images = data.images.split(',');
            
            mainImage.src = images[0];

            images.forEach((imgSrc, index) => {
                const thumb = document.createElement('img');
                thumb.src = imgSrc;
                thumb.alt = `${data.title} thumbnail ${index + 1}`;
                thumb.classList.add('thumbnail-image', 'w-full', 'h-24', 'object-cover', 'rounded-md');
                if (index === 0) {
                    thumb.classList.add('active');
                }
                thumb.addEventListener('click', () => {
                    mainImage.src = imgSrc;
                    document.querySelectorAll('.thumbnail-image').forEach(t => t.classList.remove('active'));
                    thumb.classList.add('active');
                });
                thumbnailsContainer.appendChild(thumb);
            });
            
            document.body.classList.add('modal-open');
            modalOverlay.classList.add('visible');
            modalContent.scrollTop = 0;
        };
        
        const closeModal = () => {
            document.body.classList.remove('modal-open');
            modalOverlay.classList.remove('visible');
        };

        if (slider) {
            slider.addEventListener('click', (e) => {
                const card = e.target.closest('.property-card');
                if (card) {
                    openModal(card);
                }
            });
        }

        closeModalBtn.addEventListener('click', closeModal);

        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                closeModal();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modalOverlay.classList.contains('visible')) {
                closeModal();
            }
        });
    }

    // --- 8. FAQ Accordion Logic ---
    const accordionItems = document.querySelectorAll('.accordion-item');
    if (accordionItems.length > 0) {
        accordionItems.forEach(item => {
            const question = item.querySelector('.accordion-question');
            question.addEventListener('click', () => {
                const currentlyActive = document.querySelector('.accordion-item.active');
                if (currentlyActive && currentlyActive !== item) {
                    currentlyActive.classList.remove('active');
                }
                item.classList.toggle('active');
            });
        });
    }

    // --- 9. Property Filtering Logic ---
    const filterForm = document.getElementById('filter-form');
    if (filterForm && slider) {
        const allPropertyCards = Array.from(slider.querySelectorAll('.property-card'));
        
        const parsePrice = (priceStr) => {
            return parseInt(priceStr.replace(/[^0-9]/g, ''), 10);
        };

        const renderProperties = (cardsToRender) => {
            slider.innerHTML = '';
            if (cardsToRender.length === 0) {
                slider.innerHTML = `<p class="text-gray-400 text-center col-span-full lg:col-span-3">No properties match your criteria.</p>`;
            } else {
                cardsToRender.forEach(card => {
                    card.classList.remove('visible');
                    slider.appendChild(card);
                    revealObserver.observe(card);
                });
            }
            initializeSlider();
        };

        filterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(filterForm);
            const location = formData.get('location').toLowerCase().trim();
            const type = formData.get('type').toLowerCase();
            const priceRange = formData.get('price');
            const minBeds = parseInt(formData.get('beds'), 10) || 0;

            const [rawMin, rawMax] = priceRange ? priceRange.split('-') : [null, null];
            const minPrice = rawMin ? parseInt(rawMin, 10) : 0;
            const maxPrice = rawMax === 'Infinity' ? Infinity : (rawMax ? parseInt(rawMax, 10) : Infinity);

            const filteredCards = allPropertyCards.filter(card => {
                const data = card.dataset;
                const cardLocation = data.location.toLowerCase();
                const cardTitle = data.title.toLowerCase();
                const cardPrice = parsePrice(data.price);
                const cardBeds = parseInt(data.beds, 10);

                const locationMatch = !location || cardLocation.includes(location);
                const typeMatch = !type || cardTitle.includes(type);
                const priceMatch = !priceRange || (cardPrice >= minPrice && cardPrice <= maxPrice);
                const bedsMatch = !minBeds || cardBeds >= minBeds;
                
                return locationMatch && typeMatch && priceMatch && bedsMatch;
            });

            renderProperties(filteredCards);
        });

        filterForm.addEventListener('reset', () => {
            setTimeout(() => renderProperties(allPropertyCards), 0);
        });
    }
    
    // --- 10. Contact Form Tab Logic ---
    const investorTab = document.getElementById('investor-tab');
    const brokerTab = document.getElementById('broker-tab');
    const investorForm = document.getElementById('investor-form');
    const brokerForm = document.getElementById('broker-form');

    if (investorTab && brokerTab && investorForm && brokerForm) {
        
        const setActiveTab = (activeTab) => {
            const inactiveTab = activeTab === investorTab ? brokerTab : investorTab;
            const activeForm = activeTab === investorTab ? investorForm : brokerForm;
            const inactiveForm = activeTab === investorTab ? brokerForm : investorForm;

            // Style active tab
            activeTab.classList.remove('bg-transparent', 'border', 'border-gray-700', 'text-gray-400', 'hover:bg-gray-800');
            activeTab.classList.add('bg-brand-gold', 'text-brand-dark');
            activeTab.disabled = true;

            // Style inactive tab
            inactiveTab.classList.remove('bg-brand-gold', 'text-brand-dark');
            inactiveTab.classList.add('bg-transparent', 'border', 'border-gray-700', 'text-gray-400', 'hover:bg-gray-800');
            inactiveTab.disabled = false;

            // Show/hide forms
            activeForm.classList.remove('hidden');
            inactiveForm.classList.add('hidden');
        };
        
        investorTab.addEventListener('click', () => setActiveTab(investorTab));
        brokerTab.addEventListener('click', () => setActiveTab(brokerTab));
        
        // Set initial state
        setActiveTab(investorTab);

        // Also need to handle form submission for the new broker form.
        const brokerRegForm = document.getElementById('broker-registration-form');
        const brokerSubmitButton = document.getElementById('broker-submit-button');

        if (brokerRegForm && brokerSubmitButton) {
            brokerRegForm.addEventListener('submit', function(e) {
                e.preventDefault();
                const originalText = brokerSubmitButton.textContent;
                
                brokerSubmitButton.textContent = 'SUBMITTING...';
                brokerSubmitButton.disabled = true;

                setTimeout(() => {
                    brokerSubmitButton.textContent = 'SUBMITTED!';
                    brokerSubmitButton.style.backgroundColor = '#4CAF50';
                    
                    setTimeout(() => {
                        brokerSubmitButton.textContent = originalText;
                        brokerSubmitButton.disabled = false;
                        brokerSubmitButton.style.backgroundColor = '';
                        brokerRegForm.reset();
                    }, 2500);

                }, 1500);
            });
        }
    }
    
    // Initial calls
    initializeSlider();
    window.addEventListener('resize', initializeSlider);
});