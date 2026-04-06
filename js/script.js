const PLAN_GROUP = 'group';
const PLAN_PAIR = 'pair';
const PLAN_INDIVIDUAL = 'individual';
const DISPLAY_FLEX = 'flex';
const DISPLAY_NONE = 'none';
const ACTIVE_CLASS = 'active';
const OPEN_CLASS = 'open';
const OPEN_SYMBOL = '−';
const CLOSED_SYMBOL = '+';
const CTA_SELECTOR = '#mainCta, .pricing-cta, #clubBtn, #referralBtn';
const CTA_MESSAGE = '✨ Спасибо! Напишите нам в Telegram @soma_space, чтобы записаться или задать вопросы. Подарки и скидки ждут ✨';
const CAROUSEL_SELECTOR = '#selfCheckCarousel';
const CAROUSEL_TRACK_SELECTOR = '.self-check-track';
const CAROUSEL_CARD_SELECTOR = '.check-card';
const CAROUSEL_PREV_SELECTOR = '.carousel-prev';
const CAROUSEL_NEXT_SELECTOR = '.carousel-next';
const CAROUSEL_DOTS_SELECTOR = '#selfCheckDots';
const CAROUSEL_PROGRESS_SELECTOR = '#selfCheckProgress';
const CAROUSEL_STATUS_SELECTOR = '#selfCheckStatus';
const DOT_BUTTON_CLASS = 'self-check-dot';
const SWIPE_THRESHOLD_PX = 45;
const AUTOPLAY_DELAY_MS = 4800;

const toggleButtons = document.querySelectorAll('.toggle-btn');
const groupPlans = document.getElementById('groupPlans');
const pairPlans = document.getElementById('pairPlans');
const individualPlans = document.getElementById('individualPlans');
const faqItems = document.querySelectorAll('.faq-item');
const ctaButtons = document.querySelectorAll(CTA_SELECTOR);
const selfCheckCarousel = document.querySelector(CAROUSEL_SELECTOR);

function hideAllPlans() {
    groupPlans.style.display = DISPLAY_NONE;
    pairPlans.style.display = DISPLAY_NONE;
    individualPlans.style.display = DISPLAY_NONE;
}

function showPricing(plan) {
    hideAllPlans();

    if (plan === PLAN_GROUP) {
        groupPlans.style.display = DISPLAY_FLEX;
    }

    if (plan === PLAN_PAIR) {
        pairPlans.style.display = DISPLAY_FLEX;
    }

    if (plan === PLAN_INDIVIDUAL) {
        individualPlans.style.display = DISPLAY_FLEX;
    }
}

function bindPricingToggle() {
    toggleButtons.forEach((button) => {
        button.addEventListener('click', () => {
            toggleButtons.forEach((item) => item.classList.remove(ACTIVE_CLASS));
            button.classList.add(ACTIVE_CLASS);
            showPricing(button.getAttribute('data-plan'));
        });
    });
}

function closeOtherFaqItems(currentItem) {
    faqItems.forEach((item) => {
        if (item !== currentItem && item.classList.contains(OPEN_CLASS)) {
            item.classList.remove(OPEN_CLASS);

            const symbol = item.querySelector('.faq-question span');
            if (symbol) {
                symbol.textContent = CLOSED_SYMBOL;
            }
        }
    });
}

function bindFaqAccordion() {
    faqItems.forEach((item) => {
        const question = item.querySelector('.faq-question');
        const symbol = question?.querySelector('span');

        question?.addEventListener('click', () => {
            const isOpen = item.classList.contains(OPEN_CLASS);
            closeOtherFaqItems(item);

            if (isOpen) {
                item.classList.remove(OPEN_CLASS);
                if (symbol) {
                    symbol.textContent = CLOSED_SYMBOL;
                }
                return;
            }

            item.classList.add(OPEN_CLASS);
            if (symbol) {
                symbol.textContent = OPEN_SYMBOL;
            }
        });
    });
}

function bindCtaButtons() {
    ctaButtons.forEach((button) => {
        button.addEventListener('click', (event) => {
            event.preventDefault();
            alert(CTA_MESSAGE);
        });
    });
}

function bindSelfCheckCarousel() {
    if (!selfCheckCarousel) {
        return;
    }

    const track = selfCheckCarousel.querySelector(CAROUSEL_TRACK_SELECTOR);
    const cards = Array.from(selfCheckCarousel.querySelectorAll(CAROUSEL_CARD_SELECTOR));
    const prevButton = selfCheckCarousel.querySelector(CAROUSEL_PREV_SELECTOR);
    const nextButton = selfCheckCarousel.querySelector(CAROUSEL_NEXT_SELECTOR);
    const dotsContainer = document.querySelector(CAROUSEL_DOTS_SELECTOR);
    const progressBar = document.querySelector(CAROUSEL_PROGRESS_SELECTOR);
    const status = document.querySelector(CAROUSEL_STATUS_SELECTOR);

    if (!track || !cards.length || !prevButton || !nextButton || !dotsContainer || !progressBar || !status) {
        return;
    }

    let currentIndex = 0;
    let autoPlayTimerId = null;
    let touchStartX = 0;
    let touchCurrentX = 0;
    let isPointerDown = false;

    function updateProgress() {
        const progressValue = ((currentIndex + 1) / cards.length) * 100;
        progressBar.style.setProperty('--carousel-progress', `${progressValue}%`);
        status.textContent = `${currentIndex + 1} / ${cards.length}`;
    }

    function updateCarousel() {
        track.style.transform = `translateX(-${currentIndex * 100}%)`;

        cards.forEach((card, index) => {
            card.classList.toggle(ACTIVE_CLASS, index === currentIndex);
        });

        Array.from(dotsContainer.children).forEach((dot, index) => {
            dot.classList.toggle(ACTIVE_CLASS, index === currentIndex);
        });

        prevButton.disabled = currentIndex === 0;
        nextButton.disabled = currentIndex === cards.length - 1;
        updateProgress();
    }

    function goToSlide(index) {
        const boundedIndex = Math.max(0, Math.min(index, cards.length - 1));
        currentIndex = boundedIndex;
        updateCarousel();
    }

    function goToNextSlide() {
        const nextIndex = currentIndex === cards.length - 1 ? 0 : currentIndex + 1;
        goToSlide(nextIndex);
    }

    function resetAutoplay() {
        if (autoPlayTimerId) {
            window.clearInterval(autoPlayTimerId);
        }

        autoPlayTimerId = window.setInterval(goToNextSlide, AUTOPLAY_DELAY_MS);
    }

    function handleManualNavigation(targetIndex) {
        goToSlide(targetIndex);
        resetAutoplay();
    }

    function onTouchStart(event) {
        if (!event.touches.length) {
            return;
        }

        isPointerDown = true;
        touchStartX = event.touches[0].clientX;
        touchCurrentX = touchStartX;
    }

    function onTouchMove(event) {
        if (!isPointerDown || !event.touches.length) {
            return;
        }

        touchCurrentX = event.touches[0].clientX;
    }

    function onTouchEnd() {
        if (!isPointerDown) {
            return;
        }

        const deltaX = touchCurrentX - touchStartX;
        isPointerDown = false;

        if (Math.abs(deltaX) < SWIPE_THRESHOLD_PX) {
            return;
        }

        if (deltaX < 0) {
            handleManualNavigation(currentIndex + 1);
            return;
        }

        handleManualNavigation(currentIndex - 1);
    }

    cards.forEach((_, index) => {
        const dotButton = document.createElement('button');
        dotButton.type = 'button';
        dotButton.className = DOT_BUTTON_CLASS;
        dotButton.setAttribute('aria-label', `Перейти к слайду ${index + 1}`);
        dotButton.addEventListener('click', () => handleManualNavigation(index));
        dotsContainer.appendChild(dotButton);
    });

    prevButton.addEventListener('click', () => handleManualNavigation(currentIndex - 1));
    nextButton.addEventListener('click', () => handleManualNavigation(currentIndex + 1));

    selfCheckCarousel.addEventListener('touchstart', onTouchStart, { passive: true });
    selfCheckCarousel.addEventListener('touchmove', onTouchMove, { passive: true });
    selfCheckCarousel.addEventListener('touchend', onTouchEnd);
    selfCheckCarousel.addEventListener('mouseenter', () => {
        if (autoPlayTimerId) {
            window.clearInterval(autoPlayTimerId);
        }
    });
    selfCheckCarousel.addEventListener('mouseleave', resetAutoplay);

    updateCarousel();
    resetAutoplay();
}

bindPricingToggle();
bindFaqAccordion();
bindCtaButtons();
bindSelfCheckCarousel();
