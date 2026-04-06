const ACTIVE_CLASS = 'active';
const OPEN_CLASS = 'open';
const OPEN_SYMBOL = '−';
const CLOSED_SYMBOL = '+';
const CTA_SELECTOR = '#mainCta, #clubBtn, #referralBtn';
const CTA_MESSAGE = '✨ Спасибо! Напишите нам в Telegram @soma_space, чтобы записаться или задать вопросы. Подарки и скидки ждут ✨';
const CAROUSEL_SELECTOR = '#selfCheckCarousel';
const CAROUSEL_TRACK_SELECTOR = '.self-check-track';
const CAROUSEL_CARD_SELECTOR = '.check-card';
const CAROUSEL_PREV_SELECTOR = '.carousel-prev';
const CAROUSEL_NEXT_SELECTOR = '.carousel-next';
const CAROUSEL_DOTS_SELECTOR = '#selfCheckDots';
const CAROUSEL_PROGRESS_SELECTOR = '#selfCheckProgress';
const CAROUSEL_STATUS_SELECTOR = '#selfCheckStatus';
const TESTIMONIALS_CAROUSEL_SELECTOR = '#testimonialsCarousel';
const TESTIMONIALS_TRACK_SELECTOR = '.testimonials-track';
const TESTIMONIALS_CARD_SELECTOR = '.testimonial-card';
const TESTIMONIALS_PREV_SELECTOR = '.testimonials-prev';
const TESTIMONIALS_NEXT_SELECTOR = '.testimonials-next';
const TESTIMONIALS_DOTS_SELECTOR = '#testimonialsDots';
const TESTIMONIALS_STATUS_SELECTOR = '#testimonialsStatus';
const DOT_BUTTON_CLASS = 'self-check-dot';
const TESTIMONIAL_DOT_CLASS = 'testimonial-dot';
const SWIPE_THRESHOLD_PX = 45;
const AUTOPLAY_DELAY_MS = 4800;
const TYPE_GROUP = 'group';
const TYPE_PAIR = 'pair';
const TYPE_INDIVIDUAL = 'individual';
const GROUP_LABEL = 'группы';
const PAIR_LABEL = 'пары';
const INDIVIDUAL_LABEL = 'индивидуального формата';

const pricesData = {
    silence: {
        group: { single: 2500, cycle4: 9000, cycle8: 16000 },
        pair: { single: 3500, cycle4: 12600, cycle8: 22400 },
        individual: { single: 5000, cycle4: 18000, cycle8: 32000 },
    },
    touch: {
        group: { single: 3500, cycle4: 12600, cycle8: 22400 },
        pair: { single: 7500, cycle4: 27000, cycle8: 48000 },
        individual: { single: 5500, cycle4: 19800, cycle8: 35200 },
    },
    ground: {
        group: { single: 3200, cycle4: 11520, cycle8: 20480 },
        pair: { single: 7000, cycle4: 25200, cycle8: 44800 },
        individual: { single: 5000, cycle4: 18000, cycle8: 32000 },
    },
    body: {
        group: { single: 3800, cycle4: 13680, cycle8: 24320 },
        pair: { single: 8500, cycle4: 30600, cycle8: 54400 },
        individual: { single: 7000, cycle4: 25200, cycle8: 44800 },
    },
    heat: {
        group: { single: 5500, cycle4: 19800, cycle8: 35200 },
        pair: { single: 12000, cycle4: 43200, cycle8: 76800 },
        individual: { single: 10000, cycle4: 36000, cycle8: 64000 },
    },
    deep: {
        group: null,
        pair: { single: 9000, cycle4: 32400, cycle8: 57600 },
        individual: { single: 7500, cycle4: 27000, cycle8: 48000 },
    },
};

const faqItems = document.querySelectorAll('.faq-item');
const ctaButtons = document.querySelectorAll(CTA_SELECTOR);
const selfCheckCarousel = document.querySelector(CAROUSEL_SELECTOR);
const testimonialsCarousel = document.querySelector(TESTIMONIALS_CAROUSEL_SELECTOR);
const participantTypeButtons = document.querySelectorAll('#participantTypeToggle .toggle-btn');
const formatCards = document.querySelectorAll('.format-card');
const chooseButtons = document.querySelectorAll('.choose-format');

let currentParticipantType = TYPE_GROUP;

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

function bindTestimonialsCarousel() {
    if (!testimonialsCarousel) {
        return;
    }

    const track = testimonialsCarousel.querySelector(TESTIMONIALS_TRACK_SELECTOR);
    const cards = Array.from(testimonialsCarousel.querySelectorAll(TESTIMONIALS_CARD_SELECTOR));
    const prevButton = testimonialsCarousel.querySelector(TESTIMONIALS_PREV_SELECTOR);
    const nextButton = testimonialsCarousel.querySelector(TESTIMONIALS_NEXT_SELECTOR);
    const dotsContainer = document.querySelector(TESTIMONIALS_DOTS_SELECTOR);
    const status = document.querySelector(TESTIMONIALS_STATUS_SELECTOR);

    if (!track || !cards.length || !prevButton || !nextButton || !dotsContainer || !status) {
        return;
    }

    let currentIndex = 0;
    let autoPlayTimerId = null;
    let touchStartX = 0;
    let touchCurrentX = 0;
    let isPointerDown = false;

    function updateCarousel() {
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
        status.textContent = `${currentIndex + 1} / ${cards.length}`;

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

    function goToNextSlide() {
        const nextIndex = currentIndex === cards.length - 1 ? 0 : currentIndex + 1;
        goToSlide(nextIndex);
    }

    function resetAutoplay() {
        if (autoPlayTimerId) {
            window.clearInterval(autoPlayTimerId);
        }

        autoPlayTimerId = window.setInterval(goToNextSlide, AUTOPLAY_DELAY_MS + 1400);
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
        dotButton.className = TESTIMONIAL_DOT_CLASS;
        dotButton.setAttribute('aria-label', `Перейти к отзыву ${index + 1}`);
        dotButton.addEventListener('click', () => handleManualNavigation(index));
        dotsContainer.appendChild(dotButton);
    });

    prevButton.addEventListener('click', () => handleManualNavigation(currentIndex - 1));
    nextButton.addEventListener('click', () => handleManualNavigation(currentIndex + 1));

    testimonialsCarousel.addEventListener('touchstart', onTouchStart, { passive: true });
    testimonialsCarousel.addEventListener('touchmove', onTouchMove, { passive: true });
    testimonialsCarousel.addEventListener('touchend', onTouchEnd);
    testimonialsCarousel.addEventListener('mouseenter', () => {
        if (autoPlayTimerId) {
            window.clearInterval(autoPlayTimerId);
        }
    });
    testimonialsCarousel.addEventListener('mouseleave', resetAutoplay);

    updateCarousel();
    resetAutoplay();
}

function formatPrice(price) {
    if (price === null || price === undefined) {
        return '—';
    }

    return `${price.toLocaleString()} ₽`;
}

function formatSavings(single, cycle4, cycle8) {
    let savings4 = '';
    let savings8 = '';

    if (single && cycle4) {
        const save4 = single * 4 - cycle4;
        savings4 = `<span class="savings">(- ${save4.toLocaleString()} ₽)</span>`;
    }

    if (single && cycle8) {
        const save8 = single * 8 - cycle8;
        savings8 = `<span class="savings">(- ${save8.toLocaleString()} ₽)</span>`;
    }

    return { savings4, savings8 };
}

function getParticipantLabel(type) {
    if (type === TYPE_GROUP) {
        return GROUP_LABEL;
    }

    if (type === TYPE_PAIR) {
        return PAIR_LABEL;
    }

    return INDIVIDUAL_LABEL;
}

function updateAllPrices() {
    formatCards.forEach((card) => {
        const format = card.getAttribute('data-format');
        const prices = pricesData[format];

        if (!prices) {
            return;
        }

        const typePrices = prices[currentParticipantType];
        const pricingBlock = card.querySelector('.pricing-block');

        if (!pricingBlock) {
            return;
        }

        const isAvailable = card.getAttribute(`data-available-${currentParticipantType}`) === 'true';

        if (!isAvailable || !typePrices) {
            card.classList.add('disabled-card');
            pricingBlock.innerHTML = `<div class="not-available">❌ Недоступно для ${getParticipantLabel(currentParticipantType)}</div>`;
            return;
        }

        card.classList.remove('disabled-card');

        const { single, cycle4, cycle8 } = typePrices;
        const { savings4, savings8 } = formatSavings(single, cycle4, cycle8);

        pricingBlock.innerHTML = `
            <div class="pricing-note">цена указана за человека</div>
            <div class="pricing-row">
                <span class="pricing-label">Разово:</span>
                <span class="pricing-value-wrap">
                    <span class="pricing-value">${formatPrice(single)}</span>
                </span>
            </div>
            <div class="pricing-row">
                <span class="pricing-label">Цикл 4 встречи:</span>
                <span class="pricing-value-wrap">
                    <span class="pricing-value">${formatPrice(cycle4)}</span>
                    ${savings4}
                </span>
            </div>
            <div class="pricing-row">
                <span class="pricing-label">Абонемент 8 встреч:</span>
                <span class="pricing-value-wrap">
                    <span class="pricing-value">${formatPrice(cycle8)}</span>
                    ${savings8}
                </span>
            </div>
        `;
    });
}

function bindParticipantTypeToggle() {
    participantTypeButtons.forEach((button) => {
        button.addEventListener('click', () => {
            participantTypeButtons.forEach((item) => item.classList.remove(ACTIVE_CLASS));
            button.classList.add(ACTIVE_CLASS);
            currentParticipantType = button.getAttribute('data-type') || TYPE_GROUP;
            updateAllPrices();
        });
    });
}

function bindFormatChooseButtons() {
    chooseButtons.forEach((button) => {
        button.addEventListener('click', () => {
            const card = button.closest('.format-card');

            if (!card) {
                return;
            }

            if (card.classList.contains('disabled-card')) {
                alert('Этот формат недоступен для выбранного типа участия. Пожалуйста, выберите другой формат или измените тип.');
                return;
            }

            const formatName = card.querySelector('h3')?.innerText || 'формат';
            const typeText = currentParticipantType === TYPE_GROUP ? 'группу' : currentParticipantType === TYPE_PAIR ? 'пару' : 'индивидуальный сеанс';
            alert(`✨ Спасибо за выбор! Вы выбрали "${formatName}" на ${typeText}. Напишите нам в Telegram @soma_space для записи и уточнения дат. ✨`);
        });
    });
}

bindFaqAccordion();
bindCtaButtons();
bindSelfCheckCarousel();
bindTestimonialsCarousel();
bindParticipantTypeToggle();
bindFormatChooseButtons();
updateAllPrices();
