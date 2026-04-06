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
const DOT_BUTTON_CLASS = 'self-check-dot';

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

    if (!track || !cards.length || !prevButton || !nextButton || !dotsContainer) {
        return;
    }

    let currentIndex = 0;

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
    }

    function goToSlide(index) {
        currentIndex = Math.max(0, Math.min(index, cards.length - 1));
        updateCarousel();
    }

    cards.forEach((_, index) => {
        const dotButton = document.createElement('button');
        dotButton.type = 'button';
        dotButton.className = DOT_BUTTON_CLASS;
        dotButton.setAttribute('aria-label', `Перейти к слайду ${index + 1}`);
        dotButton.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dotButton);
    });

    prevButton.addEventListener('click', () => goToSlide(currentIndex - 1));
    nextButton.addEventListener('click', () => goToSlide(currentIndex + 1));

    updateCarousel();
}

bindPricingToggle();
bindFaqAccordion();
bindCtaButtons();
bindSelfCheckCarousel();
