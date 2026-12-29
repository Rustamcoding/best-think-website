/* =========================================================
   BEST THINK — ÜMUMİ SAYT SİSTEMİ
   ========================================================= */


/* =========================================================
   1. MƏRKƏZİ HEADER-İ BÜTÜN SƏHİFƏLƏRƏ YÜKLƏ
   ========================================================= */

async function loadHeader() {

    const headerContainer = document.getElementById('site-header');

    if (!headerContainer) {
        console.log('site-header tapılmadı.');
        return;
    }

    try {

        const isBlogArticle = window.location.pathname.includes('/Bloglar/');

const headerPath = isBlogArticle
    ? '../header.html?v=20261224-logo'
    : './header.html?v=20261224-logo';

const response = await fetch(headerPath);

        if (!response.ok) {
            throw new Error(
                `header.html yüklənmədi: ${response.status}`
            );
        }

        const headerHTML = await response.text();

        headerContainer.innerHTML = headerHTML;

        const siteSearch = headerContainer.querySelector('.site-search');
        const siteSearchInput = headerContainer.querySelector('#header-site-search-input');

        siteSearch?.addEventListener('toggle', () => {
            if (siteSearch.open) {
                siteSearchInput?.focus();
            }
        });

        siteSearch?.addEventListener('keydown', event => {
            if (event.key === 'Escape' && siteSearch.open) {
                siteSearch.open = false;
                siteSearch.querySelector('summary')?.focus();
            }
        });

        const collapseToggle = headerContainer.querySelector('.header-collapse-toggle');
        const mainHeader = headerContainer.querySelector('.header');

        const updateHeaderScrollState = () => {
            const isPastOriginalHeader =
                window.scrollY > 0 &&
                headerContainer.getBoundingClientRect().bottom <= 0;
            const isCompact = headerContainer.classList.contains('is-compact');

            if (isPastOriginalHeader && !isCompact) {
                headerContainer.style.height = `${headerContainer.getBoundingClientRect().height}px`;
                headerContainer.classList.add('is-compact');
                headerContainer.inert = false;
                headerContainer.setAttribute('aria-hidden', 'false');
            } else if (!isPastOriginalHeader && isCompact) {
                headerContainer.classList.remove('is-compact', 'is-dismissed');
                headerContainer.style.height = '';
                headerContainer.inert = false;
                headerContainer.setAttribute('aria-hidden', 'false');
            } else if (!isPastOriginalHeader) {
                headerContainer.classList.remove('is-dismissed');
                headerContainer.inert = false;
                headerContainer.setAttribute('aria-hidden', 'false');
            }
        };

        updateHeaderScrollState();
        window.addEventListener('scroll', updateHeaderScrollState, { passive: true });
        window.addEventListener('resize', updateHeaderScrollState, { passive: true });

        collapseToggle?.addEventListener('click', () => {
            headerContainer.classList.add('is-dismissed');
            headerContainer.inert = true;
            headerContainer.setAttribute('aria-hidden', 'true');
        });


        /* =========================================
           AKTİV MENYU
           ========================================= */

        const currentPage =
            window.location.pathname
                .split('/')
                .pop()
                .toLowerCase();

        const navLinks =
            document.querySelectorAll('.nav nav a');

        navLinks.forEach(link => {

            const href = link.getAttribute('href');

            if (!href) {
                return;
            }

            const linkPage =
                href.split('/')
                    .pop()
                    .split('#')[0]
                    .toLowerCase();

            link.classList.remove('active');

            if (
                linkPage === currentPage ||
                (
                    currentPage === '' &&
                    linkPage === 'index.html'
                )
            ) {
                link.classList.add('active');
            }

        });

        const servicePages = ['vergi-ucotu.html', 'muhasibat-ucotu.html', 'kadr-karguzarligi.html', 'huquq-xidmetleri.html', 'meslehet-xidmetleri.html', 'diger-xidmetler.html'];
        if (servicePages.includes(currentPage)) {
            document.querySelector('.nav .nav-services-link')?.classList.add('active');
        }


        /* =========================================
           MOBİL MENYU
           ========================================= */

        const menuBtn =
            document.querySelector('.menu-btn');

        const nav =
            document.querySelector('.nav nav');

        if (menuBtn && nav) {

            menuBtn.addEventListener('click', () => {

                nav.classList.toggle('open');

            });

        }


        console.log('Header uğurla yükləndi.');

    }

    catch (error) {

        console.error(
            'Header xətası:',
            error
        );

    }

}


/* =========================================
   HEADER-İ YÜKLƏ
   ========================================= */

loadHeader();

/* =========================================================
   VAHİD FOOTER-İ BÜTÜN SƏHİFƏLƏRƏ YÜKLƏ
   ========================================================= */

async function loadFooter() {

    const footer = document.querySelector('footer.footer');

    if (!footer) {
        return;
    }

    try {
        const response = await fetch('/footer.html?v=20261224-logo');

        if (!response.ok) {
            throw new Error(`footer.html yüklənmədi: ${response.status}`);
        }

        footer.outerHTML = await response.text();
        // Footerdəki tennis şəkli yalnız ana səhifədə yüklənir (digər səhifələrdə gizli olduğu üçün boşuna yüklənməsin)
        if (document.body.classList.contains('home-v2')) {
            const footerPhoto = document.querySelector('.footer-v2 .fv-photo img[data-src]');
            if (footerPhoto) footerPhoto.src = footerPhoto.dataset.src;
        }
        initializeFooterContactForm();
        initializeFooterQuoteForm();
    }

    catch (error) {
        console.error('Footer xətası:', error);
    }
}

loadFooter();

function openLinkedServiceCard() {
    const servicePage = document.querySelector('.services-detail-page');
    if (!servicePage || !window.location.hash) return;

    let targetId = '';
    try {
        targetId = decodeURIComponent(window.location.hash.slice(1));
    } catch {
        return;
    }

    const targetCard = document.getElementById(targetId);
    if (!targetCard || !targetCard.matches('.service-story-list > .service-story-row')) return;

    window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
            targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
    });
}

window.addEventListener('hashchange', openLinkedServiceCard);
if (document.readyState === 'complete') {
    window.setTimeout(openLinkedServiceCard, 120);
} else {
    window.addEventListener('load', () => window.setTimeout(openLinkedServiceCard, 120), { once: true });
}

/* =========================================================
   STATİSTİKA: uğurlu müraciəti Google Tag Manager-ə bildir
   (GTM-də "generate_lead" adlı hadisə kimi tutulur)
   ========================================================= */
function trackLead(formName, purpose) {
    try {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
            event: 'generate_lead',
            form_name: formName,
            lead_purpose: purpose || ''
        });
    } catch (e) { /* statistika xətası formanı pozmasın */ }
}

/* =========================================================
   FOOTER ƏLAQƏ FORMASI
   ========================================================= */

function initializeFooterContactForm() {
    const modal = document.querySelector('#footer-contact-modal');
    const dialog = modal?.querySelector('.footer-contact-dialog');
    const trigger = document.querySelector('.footer-contact-trigger');
    const closeButton = modal?.querySelector('.footer-contact-close');
    const form = modal?.querySelector('#footer-contact-form');
    const purpose = modal?.querySelector('#footer-contact-purpose');
    const consultationTermsToggle = modal?.querySelector('#footer-consultation-terms-toggle');
    const consultationTerms = modal?.querySelector('#footer-consultation-terms');
    const details = modal?.querySelector('#footer-contact-details');
    const nameInput = form?.querySelector('[name="reporterName"]');
    const emailInput = form?.querySelector('[name="reporterEmail"]');
    const message = form?.querySelector('[name="problem"]');
    const attachmentInput = modal?.querySelector('#footer-contact-attachment');
    const status = modal?.querySelector('#footer-contact-status');
    const frame = modal?.querySelector('iframe[name="footer-contact-frame"]');
    const maxFileSize = 1024 * 1024;
    const acceptedTypes = new Set(['image/jpeg', 'image/png', 'image/gif']);
    const acceptedName = /\.(?:jpe?g|png|gif)$/i;
    let activeTrigger = trigger;

    if (!modal || !dialog || !trigger || !closeButton || !form || !purpose || !details || !message || !attachmentInput || !status || !frame || form.dataset.initialized === 'true') {
        return;
    }
    form.dataset.initialized = 'true';
    function updateConsultationTermsAccess() {
        const isConsultation = purpose.value === 'Pulsuz konsultasiya';
        if (consultationTermsToggle) consultationTermsToggle.hidden = !isConsultation;
        if (!isConsultation && consultationTerms && consultationTermsToggle) {
            consultationTerms.hidden = true;
            consultationTermsToggle.setAttribute('aria-expanded', 'false');
        }
    }

    function updateComposerAccess() {
        const ready = Boolean(
            nameInput?.value.trim() &&
            emailInput?.value.trim() &&
            emailInput.validity.valid &&
            purpose.value
        );

        message.disabled = !ready;
        attachmentInput.disabled = !ready;
        message.required = ready;
        message.placeholder = '';
        updateConsultationTermsAccess();
    }

    updateComposerAccess();

    consultationTermsToggle?.addEventListener('click', () => {
        const isExpanded = consultationTermsToggle.getAttribute('aria-expanded') === 'true';
        consultationTermsToggle.setAttribute('aria-expanded', String(!isExpanded));
        consultationTerms.hidden = isExpanded;
    });

    const closeModal = () => {
        modal.hidden = true;
        closeButton.classList.remove('is-highlighted');
        document.body.classList.remove('footer-contact-open');
        activeTrigger?.focus();
    };

    const openModal = (sourceTrigger = trigger, initialPurpose = '') => {
        activeTrigger = sourceTrigger;
        purpose.value = initialPurpose;
        modal.hidden = false;
        document.body.classList.add('footer-contact-open');
        status.textContent = '';
        status.classList.remove('is-error');
        closeButton.classList.remove('is-highlighted');
        updateComposerAccess();
        nameInput?.focus();
    };

    trigger.addEventListener('click', () => openModal(trigger));
    // Delegated so triggers added later (e.g. the header button) also work.
    document.addEventListener('click', (event) => {
        const contactTrigger = event.target.closest?.('[data-contact-purpose]');
        if (!contactTrigger) return;
        event.preventDefault();
        openModal(contactTrigger, contactTrigger.dataset.contactPurpose || '');
    });

    closeButton.addEventListener('click', closeModal);
    modal.addEventListener('click', (event) => {
        if (event.target === modal) closeButton.classList.add('is-highlighted');
    });

    form.addEventListener('input', (event) => {
        event.target.setCustomValidity?.('');
        updateComposerAccess();
    }, true);
    form.addEventListener('change', (event) => {
        event.target.setCustomValidity?.('');
        updateComposerAccess();
    }, true);

    form.addEventListener('invalid', (event) => {
        const field = event.target;
        if (field.validity.valueMissing) {
            const messages = {
                reporterName: 'Adınızı və soyadınızı daxil edin.',
                reporterEmail: 'E-poçt ünvanınızı daxil edin.',
                purpose: 'Müraciətin məqsədini seçin.',
                problem: 'Mesajınızı yazın.'
            };
            field.setCustomValidity(messages[field.name] || 'Bu sahəni doldurun.');
        } else if (field.name === 'reporterEmail' && field.validity.typeMismatch) {
            field.setCustomValidity('E-poçtu düzgün yazın, məsələn: ad@gmail.com');
        }
    }, true);

    function validateAttachment(file) {
        if (!acceptedName.test(file.name) || (file.type && !acceptedTypes.has(file.type))) {
            return 'JPG, JPEG, PNG və ya GIF formatında şəkil seçin.';
        }
        if (file.size > maxFileSize) {
            return 'Şəklin ölçüsü 1 MB-dan çox olmamalıdır.';
        }
        return '';
    }

    attachmentInput.addEventListener('change', () => {
        const file = attachmentInput.files?.[0];
        if (!file) return;
        const error = validateAttachment(file);
        if (error) {
            attachmentInput.value = '';
            status.textContent = error;
        } else {
            status.textContent = '';
        }
        status.classList.toggle('is-error', Boolean(error));
    });

    let activeRequestId = '';
    let responseTimer = 0;

    window.addEventListener('message', (event) => {
        const isGoogleAppsScriptOrigin = event.origin === 'https://script.google.com' || event.origin.endsWith('.googleusercontent.com');
        if (!isGoogleAppsScriptOrigin || !event.data || event.data.type !== 'best-think-contact-result' || event.data.requestId !== activeRequestId) return;
        window.clearTimeout(responseTimer);
        status.textContent = event.data.message || (event.data.ok ? 'Müraciətiniz qəbul edildi.' : 'Müraciət göndərilmədi. Yenidən cəhd edin.');
        status.classList.toggle('is-error', !event.data.ok);
        if (event.data.ok) {
            trackLead('contact', purpose.value);
            form.reset();
            updateComposerAccess();
            window.setTimeout(closeModal, 1700);
        }
        activeRequestId = '';
    });

    form.addEventListener('submit', async (event) => {
        event.preventDefault();
        status.classList.remove('is-error');

        if (['localhost', '127.0.0.1', '::1'].includes(window.location.hostname)) {
            status.textContent = 'Bu yerli preview-dir. E-poçt göndərişi server yenilənib saytda yayımlandıqdan sonra aktiv olacaq.';
            status.classList.add('is-error');
            return;
        }

        const file = attachmentInput.files?.[0];
        const fileError = file ? validateAttachment(file) : '';
        if (fileError) {
            status.textContent = fileError;
            status.classList.add('is-error');
            return;
        }

        status.textContent = 'Müraciət göndərilir…';
        form.querySelector('[name="userAgent"]').value = navigator.userAgent;

        try {
            if (file) {
                const dataUrl = await readContactFile(file);
                form.querySelector('[name="fileData"]').value = dataUrl;
                form.querySelector('[name="fileName"]').value = file.name;
                form.querySelector('[name="fileType"]').value = file.type || 'image/jpeg';
            } else {
                form.querySelector('[name="fileData"]').value = '';
                form.querySelector('[name="fileName"]').value = '';
                form.querySelector('[name="fileType"]').value = '';
            }

            activeRequestId = (window.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`).replace(/[^a-zA-Z0-9-]/g, '');
            form.querySelector('[name="requestId"]').value = activeRequestId;
            HTMLFormElement.prototype.submit.call(form);

            responseTimer = window.setTimeout(() => {
                if (activeRequestId) {
                    status.textContent = 'Göndərişin cavabı alınmadı. Bir az sonra yenidən cəhd edin və ya info@besthink.az ünvanına yazın.';
                    status.classList.add('is-error');
                    activeRequestId = '';
                }
            }, 25000);
        } catch (error) {
            console.error('Əlaqə müraciəti hazırlanarkən problem:', error);
            status.textContent = 'Şəkil oxunmadı. Başqa fayl seçib yenidən yoxlayın.';
            status.classList.add('is-error');
        }
    });

    function readContactFile(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(String(reader.result || ''));
            reader.onerror = reject;
            reader.readAsDataURL(file);
        });
    }

    if (new URLSearchParams(window.location.search).get('preview') === 'consultation-terms') {
        openModal(trigger, 'Pulsuz konsultasiya');
    }
}

function initializeFooterQuoteForm() {
    const modal = document.querySelector('#footer-quote-modal');
    const dialog = modal?.querySelector('.footer-quote-dialog');
    const quoteTitle = modal?.querySelector('#footer-quote-title');
    const quoteDescription = modal?.querySelector('#footer-quote-description');
    const triggers = [...document.querySelectorAll('.footer-quote-trigger')];
    let activeTrigger = triggers[0] || null;
    const closeButton = modal?.querySelector('.footer-contact-close');
    const form = modal?.querySelector('#footer-quote-form');
    const status = modal?.querySelector('#footer-quote-status');
    const contactModeToggle = modal?.querySelector('#footer-quote-contact-mode');
    const detailedFields = form?.querySelector('#footer-quote-detailed-fields');
    const quickFields = form?.querySelector('#footer-quote-quick-fields');
    const quickInputs = [...(quickFields?.querySelectorAll('input') || [])];
    const quickReporterEmail = form?.querySelector('#footer-quote-quick-reporter-email');
    const submitLabel = form?.querySelector('#footer-quote-submit-label');
    const taxError = modal?.querySelector('#footer-quote-tax-error');
    const taxOptions = [...(form?.querySelectorAll('[name="taxes"]') || [])];
    const activityOptions = [...(form?.querySelectorAll('[name="activityOption"]') || [])];
    const activitySummaryInput = form?.querySelector('[name="activity"]');
    const activityError = modal?.querySelector('#footer-quote-activity-error');
    const frame = modal?.querySelector('iframe[name="footer-quote-frame"]');
    const turnoverAmountInput = form?.querySelector('[name="turnoverInput"]');
    const turnoverRange = modal?.querySelector('#footer-quote-turnover-range');
    const turnoverThumb = modal?.querySelector('#footer-quote-turnover-thumb');
    const turnoverOutput = modal?.querySelector('#footer-quote-turnover-output');
    const turnoverTooltip = modal?.querySelector('#footer-quote-turnover-tooltip');
    const turnoverError = modal?.querySelector('#footer-quote-turnover-error');
    const turnoverMarkers = [...(modal?.querySelectorAll('[data-turnover-marker]') || [])];
    const turnoverEditButton = modal?.querySelector('#footer-quote-turnover-edit');
    const turnoverCustomEditor = modal?.querySelector('#footer-quote-turnover-custom');
    const turnoverCustomInput = modal?.querySelector('#footer-quote-turnover-custom-input');
    const turnoverCustomApply = modal?.querySelector('#footer-quote-turnover-custom-apply');
    const turnoverCustomCancel = modal?.querySelector('#footer-quote-turnover-custom-cancel');
    const turnoverCustomError = modal?.querySelector('#footer-quote-turnover-custom-error');
    const turnoverSummaryInput = form?.querySelector('[name="turnover"]');
    const employeeRange = modal?.querySelector('#footer-quote-employee-range');
    const employeeOutput = modal?.querySelector('#footer-quote-employee-output');
    const employeeThumb = modal?.querySelector('#footer-quote-employee-thumb');
    const employeeTooltip = modal?.querySelector('#footer-quote-employee-tooltip');
    const employeeEditButton = modal?.querySelector('#footer-quote-employee-edit');
    const employeeCustomEditor = modal?.querySelector('#footer-quote-employee-custom');
    const employeeCustomInput = modal?.querySelector('#footer-quote-employee-custom-input');
    const employeeCustomApply = modal?.querySelector('#footer-quote-employee-custom-apply');
    const employeeCustomCancel = modal?.querySelector('#footer-quote-employee-custom-cancel');
    const employeeCustomError = modal?.querySelector('#footer-quote-employee-custom-error');
    const employeeSummaryInput = form?.querySelector('[name="employeeCount"]');
    const employeeError = modal?.querySelector('#footer-quote-employee-error');
    const employeeMarkers = [...(modal?.querySelectorAll('.footer-quote-employee-markers [data-category-marker]') || [])];
    const businessObjectRange = modal?.querySelector('#footer-quote-business-object-range');
    const businessObjectOutput = modal?.querySelector('#footer-quote-business-object-output');
    const businessObjectThumb = modal?.querySelector('#footer-quote-business-object-thumb');
    const businessObjectTooltip = modal?.querySelector('#footer-quote-business-object-tooltip');
    const businessObjectEditButton = modal?.querySelector('#footer-quote-business-object-edit');
    const businessObjectCustomEditor = modal?.querySelector('#footer-quote-business-object-custom');
    const businessObjectCustomInput = modal?.querySelector('#footer-quote-business-object-custom-input');
    const businessObjectCustomApply = modal?.querySelector('#footer-quote-business-object-custom-apply');
    const businessObjectCustomCancel = modal?.querySelector('#footer-quote-business-object-custom-cancel');
    const businessObjectCustomError = modal?.querySelector('#footer-quote-business-object-custom-error');
    const businessObjectSummaryInput = form?.querySelector('[name="businessObjectCount"]');
    const businessObjectMarkers = [...(modal?.querySelectorAll('.footer-quote-business-object-markers [data-business-object-marker]') || [])];
    const importRange = modal?.querySelector('#footer-quote-import-range');
    const importOutput = modal?.querySelector('#footer-quote-import-output');
    const importThumb = modal?.querySelector('#footer-quote-import-thumb');
    const importTooltip = modal?.querySelector('#footer-quote-import-tooltip');
    const importSummaryInput = form?.querySelector('[name="importVolume"]');
    const importError = modal?.querySelector('#footer-quote-import-error');
    const importMarkers = [...(modal?.querySelectorAll('.footer-quote-import-markers [data-category-marker]') || [])];
    const importEditButton = modal?.querySelector('#footer-quote-import-edit');
    const importCustomEditor = modal?.querySelector('#footer-quote-import-custom');
    const importCustomInput = modal?.querySelector('#footer-quote-import-custom-input');
    const importCustomApply = modal?.querySelector('#footer-quote-import-custom-apply');
    const importCustomCancel = modal?.querySelector('#footer-quote-import-custom-cancel');
    const importCustomError = modal?.querySelector('#footer-quote-import-custom-error');
    const quoteSummaryValues = {
        activity: modal?.querySelector('#footer-quote-summary-activity'),
        turnover: modal?.querySelector('#footer-quote-summary-turnover'),
        importVolume: modal?.querySelector('#footer-quote-summary-import'),
        businessObjects: modal?.querySelector('#footer-quote-summary-objects'),
        employees: modal?.querySelector('#footer-quote-summary-employees'),
        taxes: modal?.querySelector('#footer-quote-summary-taxes')
    };
    const turnoverMin = 5000;
    const turnoverMax = 35000000;
    const turnoverStops = [];
    const addTurnoverStops = (start, end, step) => {
        for (let amount = start; amount <= end; amount += step) {
            if (turnoverStops.at(-1) !== amount) turnoverStops.push(amount);
        }
        if (turnoverStops.at(-1) !== end) turnoverStops.push(end);
    };
    addTurnoverStops(5000, 100000, 5000);
    addTurnoverStops(100000, 200000, 10000);
    addTurnoverStops(200000, 500000, 20000);
    addTurnoverStops(500000, 1000000, 50000);
    addTurnoverStops(1000000, 10000000, 1000000);
    addTurnoverStops(10000000, 30000000, 3000000);
    addTurnoverStops(30000000, turnoverMax, 5000000);
    const standardTurnoverStops = [...turnoverStops];
    let customTurnoverStop = null;
    let sliderMax = turnoverStops.length - 1;
    const formatTurnoverNumber = (value) => String(value).replace(/\D/g, '').replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    const turnoverSliderPosition = (amount) => {
        const boundedAmount = Math.max(turnoverMin, Math.min(turnoverMax, amount));
        const nextStopIndex = turnoverStops.findIndex((stop) => stop >= boundedAmount);
        if (nextStopIndex <= 0) return 0;
        const previousStop = turnoverStops[nextStopIndex - 1];
        const nextStop = turnoverStops[nextStopIndex];
        const fraction = (boundedAmount - previousStop) / (nextStop - previousStop);
        return (nextStopIndex - 1 + fraction) / sliderMax;
    };
    const standardEmployeeCounts = [...Array.from({ length: 10 }, (_, index) => index + 1), 12, 14, 16, 18, 20, 25, 30, 35, 40, 45, 50];
    let employeeCounts = [...standardEmployeeCounts];
    let customEmployeeCount = null;
    let employeeOptions = employeeCounts.map((count) => `${count} nəfər`);
    let employeeDisplayOptions = employeeCounts.map((count) => `${count} nəfər`);
    const importMinimum = 10000;
    const importMaximum = 1000000;
    const importAmounts = [
        ...Array.from({ length: 10 }, (_, index) => (index + 1) * 10000),
        ...Array.from({ length: 8 }, (_, index) => 150000 + index * 50000),
        ...Array.from({ length: 5 }, (_, index) => 600000 + index * 100000)
    ];
    const standardImportAmounts = [...importAmounts];
    const sharedMarkerTurnoverAmounts = [200000, 500000, 1000000];
    let customImportAmount = null;
    let importOptions = importAmounts.map((amount) => `${formatTurnoverNumber(amount)} ABŞ dolları`);
    let importThumbOptions = importAmounts.map((amount) => amount >= 1000000 ? '$1M' : `$${amount / 1000}K`);

    if (!modal || !dialog || !quoteTitle || !quoteDescription || !triggers.length || !closeButton || !form || !status || !contactModeToggle || !detailedFields || !quickFields || !quickInputs.length || !submitLabel || !taxError || !taxOptions.length || !activityOptions.length || !activitySummaryInput || !activityError || !frame || !turnoverAmountInput || !turnoverRange || !turnoverThumb || !turnoverOutput || !turnoverTooltip || !turnoverError || !turnoverSummaryInput || !turnoverEditButton || !turnoverCustomEditor || !turnoverCustomInput || !turnoverCustomApply || !turnoverCustomCancel || !turnoverCustomError || !employeeRange || !employeeOutput || !employeeThumb || !employeeTooltip || !employeeEditButton || !employeeCustomEditor || !employeeCustomInput || !employeeCustomApply || !employeeCustomCancel || !employeeCustomError || !employeeSummaryInput || !employeeError || !employeeMarkers.length || !businessObjectRange || !businessObjectOutput || !businessObjectThumb || !businessObjectTooltip || !businessObjectEditButton || !businessObjectCustomEditor || !businessObjectCustomInput || !businessObjectCustomApply || !businessObjectCustomCancel || !businessObjectCustomError || !businessObjectSummaryInput || !businessObjectMarkers.length || !importRange || !importOutput || !importThumb || !importTooltip || !importSummaryInput || !importError || !importMarkers.length || !importEditButton || !importCustomEditor || !importCustomInput || !importCustomApply || !importCustomCancel || !importCustomError || Object.values(quoteSummaryValues).some((element) => !element) || form.dataset.initialized === 'true') return;
    form.dataset.initialized = 'true';

    const updateQuoteSummary = () => {
        const selectedActivities = activityOptions.filter((option) => option.checked).map((option) => option.value);
        const selectedTaxes = taxOptions.filter((option) => option.checked).map((option) => option.value);
        const turnover = turnoverAmountInput.value ? `${turnoverAmountInput.value} manat` : 'Seçilməyib';
        const businessObjects = `${businessObjectSummaryInput.value || '0'} obyekt`;
        const employees = employeeSummaryInput.value || 'Seçilməyib';

        quoteSummaryValues.activity.textContent = selectedActivities.join(', ') || 'Seçilməyib';
        quoteSummaryValues.turnover.textContent = turnover;
        quoteSummaryValues.importVolume.textContent = importSummaryInput.value || 'Seçilməyib';
        quoteSummaryValues.businessObjects.textContent = businessObjects;
        quoteSummaryValues.employees.textContent = employees;
        quoteSummaryValues.taxes.textContent = selectedTaxes.join(', ') || 'Seçilməyib';
    };

    const updateContactMode = (focusQuick = false, clearStatus = true) => {
        const isQuickMode = contactModeToggle.checked;
        detailedFields.disabled = isQuickMode;
        detailedFields.hidden = isQuickMode;
        quickFields.hidden = !isQuickMode;
        quickReporterEmail.disabled = !isQuickMode;
        quickInputs.forEach((input) => { input.disabled = !isQuickMode; });
        quoteTitle.textContent = isQuickMode ? 'Mənimlə əlaqə saxlanılsın' : 'Təklif əldə et';
        quoteDescription.textContent = isQuickMode
            ? 'Müraciətinizin mövzusunu və əlaqə məlumatlarınızı yazın, sizinlə əlaqə saxlayaq.'
            : 'Sizə daha yaxşı xidmət göstərməyimiz üçün zəhmət olmasa məlumatlarınızı daxil edin.';
        submitLabel.textContent = isQuickMode ? 'Əlaqə üçün müraciət et' : 'Təklif sorğusunu göndər';
        if (clearStatus) {
            status.textContent = '';
            status.classList.remove('is-error', 'is-success');
        }
        if (focusQuick && isQuickMode) quickFields.querySelector('[name="quickName"]')?.focus();
    };
    contactModeToggle.addEventListener('change', () => updateContactMode(true));

    let activeRequestId = '';
    let responseTimer = 0;
    let quickContactSubmitted = false;
    let turnoverPointerX = null;
    const positionSliderTooltip = (stage, tooltip, thumbCenter, rangeWidth, value) => {
        tooltip.textContent = value;
        const tooltipHalfWidth = tooltip.offsetWidth / 2;
        const tooltipCenter = Math.max(tooltipHalfWidth + 6, Math.min(rangeWidth - tooltipHalfWidth - 6, thumbCenter + 16 + rangeWidth * 0.01));
        stage.style.setProperty('--quote-tooltip-position', `${tooltipCenter}px`);
        stage.style.setProperty('--quote-tooltip-arrow-offset', `${thumbCenter - tooltipCenter}px`);
    };

    const updateTurnoverSlider = () => {
        const selectedIndex = Number(turnoverRange.value) - 1;
        const selectedAmount = selectedIndex >= 0 ? turnoverStops[selectedIndex] : 0;
        const position = selectedIndex < 0 ? 0 : selectedIndex / sliderMax;
        const stage = turnoverRange.parentElement;
        const progress = position * 100;
        const rangeWidth = turnoverRange.clientWidth;
        const travel = Math.max(0, rangeWidth - 28);
        const halfThumb = turnoverThumb.offsetWidth / 2;
        const maxCenter = Math.max(halfThumb, rangeWidth - halfThumb);
        const thumbCenter = Math.max(halfThumb, Math.min(maxCenter, 14 + travel * position));
        stage.style.setProperty('--quote-range-progress', `${progress}%`);
        stage.style.setProperty('--quote-thumb-position', `${thumbCenter}px`);
        stage.style.setProperty('--quote-thumb-half-width', `${halfThumb}px`);
        stage.classList.toggle('is-at-start', position <= 0.001);
        stage.classList.toggle('is-at-end', position >= 0.999);
        positionSliderTooltip(stage, turnoverTooltip, thumbCenter, rangeWidth, selectedAmount ? `${formatTurnoverNumber(selectedAmount)} ₼` : '');
        turnoverMarkers.forEach((marker) => {
            const markerPosition = turnoverSliderPosition(Number(marker.dataset.turnoverMarker));
            marker.style.left = `${travel * markerPosition}px`;
        });
    };
    const updateTurnoverSelection = (committed = false) => {
        const selectedIndex = Number(turnoverRange.value) - 1;
        const amount = selectedIndex >= 0 ? turnoverStops[selectedIndex] : 0;
        const formattedAmount = amount ? formatTurnoverNumber(amount) : '';
        turnoverAmountInput.value = formattedAmount;
        turnoverThumb.textContent = '₼';
        turnoverOutput.textContent = amount ? `${committed ? '✓ ' : ''}${formattedAmount} manat` : '';
        turnoverOutput.classList.toggle('has-value', Boolean(amount));
        turnoverOutput.classList.toggle('is-committed', Boolean(amount && committed));
        turnoverThumb.classList.toggle('is-committed', Boolean(amount && committed));
        turnoverError.textContent = '';
        turnoverMarkers.forEach((marker) => {
            const isActive = amount === Number(marker.dataset.turnoverMarker);
            marker.classList.toggle('is-active', isActive);
            marker.setAttribute('aria-pressed', String(isActive));
        });
        turnoverRange.setAttribute('aria-valuetext', amount ? `${formattedAmount} manat` : 'Məbləğ seçilməyib');
        updateTurnoverSlider();
        updateQuoteSummary();
    };
    const openTurnoverEditor = () => {
        if (!turnoverCustomEditor.hidden) {
            applyCustomTurnoverAmount();
            return;
        }
        closeOtherInlineEditors('turnover');
        const selectedIndex = Number(turnoverRange.value) - 1;
        const amount = selectedIndex >= 0 ? turnoverStops[selectedIndex] : 0;
        turnoverCustomInput.value = amount ? formatTurnoverNumber(amount) : '';
        turnoverCustomError.textContent = '';
        turnoverCustomError.hidden = true;
        turnoverCustomInput.removeAttribute('aria-invalid');
        turnoverCustomEditor.hidden = false;
        turnoverRange.parentElement.classList.add('is-editing');
        turnoverThumb.hidden = true;
        turnoverCustomInput.focus();
        turnoverCustomInput.select();
    };
    const closeTurnoverEditor = (restoreFocus = true) => {
        turnoverCustomEditor.hidden = true;
        turnoverCustomError.textContent = '';
        turnoverCustomError.hidden = true;
        turnoverCustomInput.removeAttribute('aria-invalid');
        turnoverThumb.hidden = false;
        turnoverRange.parentElement.classList.remove('is-editing', 'is-moving');
        if (restoreFocus) turnoverThumb.focus();
    };
    const applyCustomTurnoverAmount = () => {
        const compactAmount = turnoverCustomInput.value.trim().replace(/[\s\u00a0]/g, '');
        const numericAmount = /^\d+$/.test(compactAmount)
            ? compactAmount
            : /^\d{1,3}(?:[.,]\d{3})+$/.test(compactAmount)
                ? compactAmount.replace(/[.,]/g, '')
                : '';
        const amount = numericAmount ? Number(numericAmount) : NaN;
        if (!Number.isSafeInteger(amount) || amount < turnoverMin || amount > turnoverMax) {
            turnoverCustomError.textContent = '5 000–35 000 000 ₼ aralığında tam məbləğ daxil edin.';
            turnoverCustomError.hidden = false;
            turnoverCustomInput.setAttribute('aria-invalid', 'true');
            turnoverCustomInput.focus();
            return false;
        }
        if (customTurnoverStop !== null) {
            const previousCustomIndex = turnoverStops.indexOf(customTurnoverStop);
            if (previousCustomIndex >= 0) turnoverStops.splice(previousCustomIndex, 1);
            customTurnoverStop = null;
        }
        if (!turnoverStops.includes(amount)) {
            turnoverStops.push(amount);
            turnoverStops.sort((left, right) => left - right);
            if (!standardTurnoverStops.includes(amount)) customTurnoverStop = amount;
        }
        sliderMax = turnoverStops.length - 1;
        turnoverRange.max = String(sliderMax + 1);
        turnoverRange.value = String(turnoverStops.indexOf(amount) + 1);
        turnoverCustomInput.value = formatTurnoverNumber(amount);
        turnoverCustomEditor.hidden = true;
        turnoverCustomError.textContent = '';
        turnoverCustomError.hidden = true;
        turnoverCustomInput.removeAttribute('aria-invalid');
        turnoverThumb.hidden = false;
        turnoverRange.parentElement.classList.remove('is-editing', 'is-moving');
        updateTurnoverSelection(true);
        updateEmployeeSlider();
        updateImportSlider();
        return true;
        turnoverThumb.focus();
    };
    const updateCategorySlider = (range, output, summaryInput, options, thumb, committed = thumb.classList.contains('is-committed'), markers = [], markerStops = [], displayOptions = options, sharedTurnoverStops = [], tooltip = null, tooltipText = (selected, displayed) => displayed) => {
        const selectedIndex = Number(range.value) - 1;
        const selected = selectedIndex >= 0 ? options[selectedIndex] : '';
        const displayed = selectedIndex >= 0 ? displayOptions[selectedIndex] : '';
        const selectedMarkerValue = selectedIndex >= 0 ? Number(markerStops[selectedIndex]) : NaN;
        const selectedMarkerIndex = markers.findIndex((marker) => Number(marker.dataset.categoryMarker) === selectedMarkerValue);
        const position = selectedMarkerIndex >= 0 && sharedTurnoverStops[selectedMarkerIndex] !== undefined
            ? turnoverSliderPosition(sharedTurnoverStops[selectedMarkerIndex])
            : Number(range.value) / options.length;
        const stage = range.parentElement;
        const rangeWidth = range.clientWidth;
        const travel = Math.max(0, rangeWidth - 28);
        const halfThumb = thumb.offsetWidth / 2;
        const maxCenter = Math.max(halfThumb, rangeWidth - halfThumb);
        const thumbCenter = Math.max(halfThumb, Math.min(maxCenter, 14 + travel * position));
        if (tooltip) positionSliderTooltip(stage, tooltip, thumbCenter, rangeWidth, tooltipText(selected, displayed));
        stage.style.setProperty('--quote-range-progress', `${position * 100}%`);
        stage.style.setProperty('--quote-thumb-position', `${thumbCenter}px`);
        stage.style.setProperty('--quote-thumb-half-width', `${halfThumb}px`);
        stage.classList.toggle('is-at-start', position <= 0.001);
        stage.classList.toggle('is-at-end', position >= 0.999);
        markers.forEach((marker) => {
            const markerValue = Number(marker.dataset.categoryMarker);
            const markerIndex = markerStops.indexOf(markerValue);
            if (markerIndex < 0) return;
            const markerPosition = sharedTurnoverStops[markers.indexOf(marker)] !== undefined
                ? turnoverSliderPosition(sharedTurnoverStops[markers.indexOf(marker)])
                : (markerIndex + 1) / options.length;
            marker.style.left = `${travel * markerPosition}px`;
            const isActive = selectedIndex === markerIndex;
            marker.classList.toggle('is-active', isActive);
            marker.setAttribute('aria-pressed', String(isActive));
        });
        if (output) {
            output.textContent = displayed ? `${committed ? '✓ ' : ''}${displayed}` : '';
            output.classList.toggle('has-value', Boolean(selected));
            output.classList.toggle('is-committed', Boolean(selected && committed));
        }
        summaryInput.value = selected;
        thumb.classList.toggle('is-committed', Boolean(selected && committed));
        range.setAttribute('aria-valuetext', displayed || 'Hələ seçim edilməyib');
    };
    const updateEmployeeSlider = (committed = employeeThumb.classList.contains('is-committed')) => {
        updateCategorySlider(employeeRange, employeeOutput, employeeSummaryInput, employeeOptions, employeeThumb, committed, employeeMarkers, employeeCounts, employeeDisplayOptions, sharedMarkerTurnoverAmounts, employeeTooltip);
        updateQuoteSummary();
    };
    const updateImportSlider = (committed = importThumb.classList.contains('is-committed')) => {
        updateCategorySlider(importRange, importOutput, importSummaryInput, importOptions, importThumb, committed, importMarkers, importAmounts, importOptions, sharedMarkerTurnoverAmounts, importTooltip, (selected) => selected ? selected.replace(' ABŞ dolları', ' $') : '0 $');
        if (Number(importRange.value) === 0) {
            const zeroAmountLabel = '0 ABŞ dolları';
            importOutput.textContent = `${committed ? '✓ ' : ''}${zeroAmountLabel}`;
            importOutput.classList.add('has-value');
            importOutput.classList.toggle('is-committed', committed);
            importSummaryInput.value = zeroAmountLabel;
            importThumb.classList.toggle('is-committed', committed);
            importRange.setAttribute('aria-valuetext', zeroAmountLabel);
        }
        updateQuoteSummary();
    };
    const updateBusinessObjectSlider = (committed = businessObjectThumb.classList.contains('is-committed')) => {
        const rawCount = Number(businessObjectRange.value);
        const count = Number.isFinite(rawCount) ? Math.max(0, Math.min(10, Math.round(rawCount))) : 0;
        const position = count / 10;
        const stage = businessObjectRange.parentElement;
        const rangeWidth = businessObjectRange.clientWidth;
        const travel = Math.max(0, rangeWidth - 28);
        const halfThumb = businessObjectThumb.offsetWidth / 2;
        const maxCenter = Math.max(halfThumb, rangeWidth - halfThumb);
        const thumbCenter = Math.max(halfThumb, Math.min(maxCenter, 14 + travel * position));

        businessObjectRange.value = String(count);
        businessObjectSummaryInput.value = String(count);
        businessObjectRange.setAttribute('aria-valuetext', `${count} obyekt`);
        businessObjectOutput.textContent = `${committed ? '✓ ' : ''}${count} obyekt`;
        businessObjectOutput.classList.add('has-value');
        businessObjectOutput.classList.toggle('is-committed', committed);
        businessObjectThumb.classList.toggle('is-committed', committed);
        positionSliderTooltip(stage, businessObjectTooltip, thumbCenter, rangeWidth, `${count} obyekt`);
        stage.style.setProperty('--quote-range-progress', `${position * 100}%`);
        stage.style.setProperty('--quote-thumb-position', `${thumbCenter}px`);
        stage.style.setProperty('--quote-thumb-half-width', `${halfThumb}px`);
        stage.classList.toggle('is-at-start', count === 0);
        stage.classList.toggle('is-at-end', count === 10);
        businessObjectMarkers.forEach((marker) => {
            const markerValue = Number(marker.dataset.businessObjectMarker);
            marker.style.left = `${travel * markerValue / 10}px`;
            const isActive = count === markerValue;
            marker.classList.toggle('is-active', isActive);
            marker.setAttribute('aria-pressed', String(isActive));
        });
        updateQuoteSummary();
    };
    const openBusinessObjectEditor = () => {
        if (!businessObjectCustomEditor.hidden) {
            applyCustomBusinessObjectCount();
            return;
        }
        closeOtherInlineEditors('business-object');
        businessObjectCustomInput.value = businessObjectRange.value;
        businessObjectCustomError.textContent = '';
        businessObjectCustomError.hidden = true;
        businessObjectCustomInput.removeAttribute('aria-invalid');
        businessObjectCustomEditor.hidden = false;
        businessObjectRange.parentElement.classList.add('is-editing');
        businessObjectThumb.hidden = true;
        businessObjectCustomInput.focus();
        businessObjectCustomInput.select();
    };
    const closeBusinessObjectEditor = () => {
        businessObjectCustomEditor.hidden = true;
        businessObjectCustomError.textContent = '';
        businessObjectCustomError.hidden = true;
        businessObjectCustomInput.removeAttribute('aria-invalid');
        businessObjectThumb.hidden = false;
        businessObjectRange.parentElement.classList.remove('is-editing', 'is-moving');
    };
    const applyCustomBusinessObjectCount = () => {
        const rawCount = businessObjectCustomInput.value.trim();
        const count = /^\d+$/.test(rawCount) ? Number(rawCount) : NaN;
        if (!Number.isInteger(count) || count < 0 || count > 10) {
            businessObjectCustomError.textContent = '0–10 aralığında tam obyekt sayı daxil edin.';
            businessObjectCustomError.hidden = false;
            businessObjectCustomInput.setAttribute('aria-invalid', 'true');
            businessObjectCustomInput.focus();
            return false;
        }
        businessObjectRange.value = String(count);
        closeBusinessObjectEditor();
        updateBusinessObjectSlider(true);
        return true;
    };
    const openEmployeeEditor = () => {
        if (!employeeCustomEditor.hidden) {
            applyCustomEmployeeCount();
            return;
        }
        closeOtherInlineEditors('employee');
        const selectedIndex = Number(employeeRange.value) - 1;
        employeeCustomInput.value = selectedIndex >= 0 ? String(employeeCounts[selectedIndex]) : '';
        employeeCustomError.textContent = '';
        employeeCustomError.hidden = true;
        employeeCustomInput.removeAttribute('aria-invalid');
        employeeCustomEditor.hidden = false;
        employeeRange.parentElement.classList.add('is-editing');
        employeeThumb.hidden = true;
        employeeCustomInput.focus();
        employeeCustomInput.select();
    };
    const closeEmployeeEditor = () => {
        employeeCustomEditor.hidden = true;
        employeeCustomError.textContent = '';
        employeeCustomError.hidden = true;
        employeeCustomInput.removeAttribute('aria-invalid');
        employeeThumb.hidden = false;
        employeeRange.parentElement.classList.remove('is-editing', 'is-moving');
    };
    const applyCustomEmployeeCount = () => {
        const compactCount = employeeCustomInput.value.trim();
        const count = /^\d+$/.test(compactCount) ? Number(compactCount) : NaN;
        if (!Number.isInteger(count) || count < 1 || count > 50) {
            employeeCustomError.textContent = '1–50 aralığında tam işçi sayı daxil edin.';
            employeeCustomError.hidden = false;
            employeeCustomInput.setAttribute('aria-invalid', 'true');
            employeeCustomInput.focus();
            return false;
        }
        if (customEmployeeCount !== null) {
            const previousCustomIndex = employeeCounts.indexOf(customEmployeeCount);
            if (previousCustomIndex >= 0) employeeCounts.splice(previousCustomIndex, 1);
            customEmployeeCount = null;
        }
        if (!employeeCounts.includes(count)) {
            employeeCounts.push(count);
            employeeCounts.sort((left, right) => left - right);
            if (!standardEmployeeCounts.includes(count)) customEmployeeCount = count;
        }
        employeeOptions = employeeCounts.map((value) => `${value} nəfər`);
        employeeDisplayOptions = employeeCounts.map((value) => `${value} nəfər`);
        employeeRange.max = String(employeeOptions.length);
        employeeRange.value = String(employeeCounts.indexOf(count) + 1);
        closeEmployeeEditor();
        updateEmployeeSlider(true);
        return true;
    };
    const openImportEditor = () => {
        if (!importCustomEditor.hidden) {
            applyCustomImportAmount();
            return;
        }
        closeOtherInlineEditors('import');
        const selectedIndex = Number(importRange.value) - 1;
        importCustomInput.value = selectedIndex >= 0 ? formatTurnoverNumber(importAmounts[selectedIndex]) : '0';
        importCustomError.textContent = '';
        importCustomError.hidden = true;
        importCustomInput.removeAttribute('aria-invalid');
        importCustomEditor.hidden = false;
        importRange.parentElement.classList.add('is-editing');
        importThumb.hidden = true;
        importCustomInput.focus();
        importCustomInput.select();
    };
    const closeImportEditor = () => {
        importCustomEditor.hidden = true;
        importCustomError.textContent = '';
        importCustomError.hidden = true;
        importCustomInput.removeAttribute('aria-invalid');
        importThumb.hidden = false;
        importRange.parentElement.classList.remove('is-editing', 'is-moving');
    };
    const closeOtherInlineEditors = (except) => {
        if (except !== 'turnover' && !turnoverCustomEditor.hidden) closeTurnoverEditor(false);
        if (except !== 'employee' && !employeeCustomEditor.hidden) closeEmployeeEditor();
        if (except !== 'business-object' && !businessObjectCustomEditor.hidden) closeBusinessObjectEditor();
        if (except !== 'import' && !importCustomEditor.hidden) closeImportEditor();
    };
    const applyCustomImportAmount = () => {
        const compactAmount = importCustomInput.value.trim().replace(/[\s\u00a0]/g, '');
        const numericAmount = /^\d+$/.test(compactAmount)
            ? compactAmount
            : /^\d{1,3}(?:[.,]\d{3})+$/.test(compactAmount)
                ? compactAmount.replace(/[.,]/g, '')
                : '';
        const amount = numericAmount !== '' ? Number(numericAmount) : NaN;
        if (!Number.isSafeInteger(amount) || (amount !== 0 && amount < importMinimum) || amount > importMaximum) {
            importCustomError.textContent = '0 və ya 10 000–1 000 000 ABŞ dolları aralığında tam məbləğ daxil edin.';
            importCustomError.hidden = false;
            importCustomInput.setAttribute('aria-invalid', 'true');
            importCustomInput.focus();
            return false;
        }
        if (customImportAmount !== null) {
            const previousCustomIndex = importAmounts.indexOf(customImportAmount);
            if (previousCustomIndex >= 0) importAmounts.splice(previousCustomIndex, 1);
            customImportAmount = null;
        }
        if (amount === 0) {
            importOptions = importAmounts.map((value) => `${formatTurnoverNumber(value)} ABŞ dolları`);
            importThumbOptions = importAmounts.map((value) => value >= 1000000
                ? '$1M'
                : value % 1000 === 0
                    ? `$${value / 1000}K`
                    : `$${formatTurnoverNumber(value)}`);
            importRange.max = String(importOptions.length);
            importRange.value = '0';
            closeImportEditor();
            updateImportSlider(true);
            return true;
        }
        if (!importAmounts.includes(amount)) {
            importAmounts.push(amount);
            importAmounts.sort((left, right) => left - right);
            if (!standardImportAmounts.includes(amount)) customImportAmount = amount;
        }
        importOptions = importAmounts.map((value) => `${formatTurnoverNumber(value)} ABŞ dolları`);
        importThumbOptions = importAmounts.map((value) => value >= 1000000
            ? '$1M'
            : value % 1000 === 0
                ? `$${value / 1000}K`
                : `$${formatTurnoverNumber(value)}`);
        importRange.max = String(importOptions.length);
        importRange.value = String(importAmounts.indexOf(amount) + 1);
        closeImportEditor();
        updateImportSlider(true);
        return true;
    };
    const bindCategorySlider = (range, update, markers, markerStops) => {
        const stage = range.parentElement;
        let pointerX = null;
        let pointerId = null;
        const snapToMarker = () => {
            if (pointerX === null) return;
            const closest = markers.reduce((best, marker) => {
                const amount = Number(marker.dataset.categoryMarker);
                const markerIndex = markerStops.indexOf(amount);
                const markerX = marker.getBoundingClientRect().left + marker.getBoundingClientRect().width / 2;
                const distance = Math.abs(pointerX - markerX);
                return distance < best.distance ? { amount, distance } : best;
            }, { amount: 0, distance: Infinity });
            if (closest.distance > 14) return;
            const stopIndex = markerStops.indexOf(closest.amount);
            if (stopIndex >= 0) range.value = String(stopIndex + 1);
        };
        range.addEventListener('pointerdown', (event) => {
            pointerId = event.pointerId;
            pointerX = event.clientX;
            stage.classList.add('is-moving');
        });
        range.addEventListener('pointermove', (event) => {
            if (pointerId === event.pointerId && (event.buttons || event.pointerType !== 'mouse')) pointerX = event.clientX;
        });
        range.addEventListener('input', () => {
            stage.classList.add('is-moving');
            snapToMarker();
            update(false);
        });
        range.addEventListener('change', () => {
            update(true);
            stage.classList.remove('is-moving');
            pointerX = null;
            pointerId = null;
        });
        window.addEventListener('pointerup', (event) => {
            if (pointerId !== event.pointerId) return;
            stage.classList.remove('is-moving');
            pointerX = null;
            pointerId = null;
            update(true);
        });
        window.addEventListener('pointercancel', (event) => {
            if (pointerId !== event.pointerId) return;
            stage.classList.remove('is-moving');
            pointerX = null;
            pointerId = null;
        });
        markers.forEach((marker) => marker.addEventListener('click', () => {
            const stopIndex = markerStops.indexOf(Number(marker.dataset.categoryMarker));
            if (stopIndex < 0) return;
            range.value = String(stopIndex + 1);
            update(true);
        }));
    };
    const bindRangeDoubleClickEditor = (range, thumb, update, openEditor) => {
        let firstPressAt = 0;
        let startingValue = range.value;
        let startingCommit = thumb.classList.contains('is-committed');
        range.addEventListener('pointerdown', () => {
            const now = Date.now();
            if (!firstPressAt || now - firstPressAt > 600) {
                startingValue = range.value;
                startingCommit = thumb.classList.contains('is-committed');
            }
            firstPressAt = now;
        });
        range.addEventListener('dblclick', (event) => {
            event.preventDefault();
            if (firstPressAt && Date.now() - firstPressAt <= 700) {
                range.value = startingValue;
                update(startingCommit);
            }
            firstPressAt = 0;
            openEditor();
        });
    };

    const playQuoteOpenSound = () => {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return;
        try {
            const audio = new AudioContextClass();
            const tone = audio.createOscillator();
            const volume = audio.createGain();
            const now = audio.currentTime;
            tone.type = 'sine';
            tone.frequency.setValueAtTime(680, now);
            tone.frequency.exponentialRampToValueAtTime(430, now + 0.1);
            volume.gain.setValueAtTime(0.0001, now);
            volume.gain.exponentialRampToValueAtTime(0.016, now + 0.012);
            volume.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
            tone.connect(volume);
            volume.connect(audio.destination);
            tone.start(now);
            tone.stop(now + 0.13);
            tone.onended = () => audio.close().catch(() => {});
        } catch (error) {
            // Səs dəstəklənməyən brauzerdə pəncərənin açılması bloklanmır.
        }
    };

    turnoverRange.max = String(sliderMax + 1);
    turnoverRange.value = '1';
    updateTurnoverSelection(false);
    employeeRange.max = String(employeeOptions.length);
    employeeRange.value = '1';
    updateEmployeeSlider(false);
    businessObjectRange.max = '10';
    updateBusinessObjectSlider(false);
    importRange.max = String(importOptions.length);
    importRange.value = '0';
    updateImportSlider(false);
    window.addEventListener('resize', () => {
        updateTurnoverSlider();
        updateEmployeeSlider();
        updateBusinessObjectSlider();
        updateImportSlider();
    });
    const snapTurnoverToNearbyMarker = () => {
        if (turnoverPointerX === null) return;
        const rangeRect = turnoverRange.getBoundingClientRect();
        const travel = Math.max(0, turnoverRange.clientWidth - 28);
        const closestMarker = turnoverMarkers.reduce((closest, marker) => {
            const amount = Number(marker.dataset.turnoverMarker);
            const markerX = rangeRect.left + 14 + travel * turnoverSliderPosition(amount);
            const distance = Math.abs(turnoverPointerX - markerX);
            return distance < closest.distance ? { amount, distance } : closest;
        }, { amount: 0, distance: Infinity });
        if (closestMarker.distance > 14) return;
        const stopIndex = turnoverStops.indexOf(closestMarker.amount);
        if (stopIndex >= 0) turnoverRange.value = String(stopIndex + 1);
    };
    turnoverRange.addEventListener('pointerdown', (event) => {
        turnoverRange.parentElement.classList.add('is-moving');
        turnoverPointerX = event.clientX;
    });
    turnoverRange.addEventListener('pointermove', (event) => {
        if (event.buttons || event.pointerType !== 'mouse') turnoverPointerX = event.clientX;
    });
    window.addEventListener('pointerup', () => {
        turnoverPointerX = null;
        turnoverRange.parentElement.classList.remove('is-moving');
    });
    window.addEventListener('pointercancel', () => {
        turnoverPointerX = null;
        turnoverRange.parentElement.classList.remove('is-moving');
    });
    turnoverRange.addEventListener('input', () => {
        turnoverRange.parentElement.classList.add('is-moving');
        snapTurnoverToNearbyMarker();
        updateTurnoverSelection(false);
    });
    turnoverRange.addEventListener('change', () => {
        updateTurnoverSelection(true);
        turnoverRange.parentElement.classList.remove('is-moving');
    });
    turnoverEditButton.addEventListener('click', openTurnoverEditor);
    const inlineEditorCommitters = [
        { editor: turnoverCustomEditor, trigger: turnoverEditButton, apply: applyCustomTurnoverAmount },
        { editor: employeeCustomEditor, trigger: employeeEditButton, apply: applyCustomEmployeeCount },
        { editor: businessObjectCustomEditor, trigger: businessObjectEditButton, apply: applyCustomBusinessObjectCount },
        { editor: importCustomEditor, trigger: importEditButton, apply: applyCustomImportAmount }
    ];
    document.addEventListener('click', (event) => {
        const activeEditor = inlineEditorCommitters.find(({ editor }) => !editor.hidden);
        if (!activeEditor || activeEditor.editor.contains(event.target) || activeEditor.trigger.contains(event.target)) return;
        if (!activeEditor.apply()) {
            event.preventDefault();
            event.stopPropagation();
        }
    }, true);
    turnoverThumb.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            openTurnoverEditor();
        }
    });
    bindRangeDoubleClickEditor(turnoverRange, turnoverThumb, updateTurnoverSelection, openTurnoverEditor);
    turnoverMarkers.forEach((marker) => marker.addEventListener('dblclick', (event) => {
        event.preventDefault();
        openTurnoverEditor();
    }));
    turnoverCustomApply.addEventListener('click', applyCustomTurnoverAmount);
    turnoverCustomCancel.addEventListener('click', closeTurnoverEditor);
    turnoverCustomInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            event.preventDefault();
            event.stopPropagation();
            applyCustomTurnoverAmount();
        } else if (event.key === 'Escape') {
            event.preventDefault();
            event.stopPropagation();
            closeTurnoverEditor();
        }
    });
    turnoverCustomInput.addEventListener('input', () => {
        turnoverCustomError.textContent = '';
        turnoverCustomError.hidden = true;
        turnoverCustomInput.removeAttribute('aria-invalid');
    });
    turnoverMarkers.forEach((marker) => marker.addEventListener('click', () => {
        const targetAmount = Number(marker.dataset.turnoverMarker);
        const targetIndex = turnoverStops.indexOf(targetAmount);
        if (targetIndex < 0) return;
        turnoverRange.value = String(targetIndex + 1);
        updateTurnoverSelection(true);
    }));
    activityOptions.forEach((option) => option.addEventListener('change', () => {
        activitySummaryInput.value = activityOptions.filter((item) => item.checked).map((item) => item.value).join(', ');
        activityError.textContent = '';
        updateQuoteSummary();
    }));
    bindCategorySlider(employeeRange, updateEmployeeSlider, employeeMarkers, employeeCounts);
    bindRangeDoubleClickEditor(employeeRange, employeeThumb, updateEmployeeSlider, openEmployeeEditor);
    employeeEditButton.addEventListener('click', openEmployeeEditor);
    employeeCustomApply.addEventListener('click', applyCustomEmployeeCount);
    employeeCustomCancel.addEventListener('click', closeEmployeeEditor);
    employeeCustomInput.addEventListener('input', () => {
        employeeCustomError.textContent = '';
        employeeCustomError.hidden = true;
        employeeCustomInput.removeAttribute('aria-invalid');
    });
    employeeCustomInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            event.preventDefault();
            event.stopPropagation();
            applyCustomEmployeeCount();
        } else if (event.key === 'Escape') {
            event.preventDefault();
            event.stopPropagation();
            closeEmployeeEditor();
        }
    });
    employeeRange.addEventListener('input', () => {
        if (employeeSummaryInput.value) employeeError.textContent = '';
    });
    const businessObjectStage = businessObjectRange.parentElement;
    businessObjectRange.addEventListener('pointerdown', () => businessObjectStage.classList.add('is-moving'));
    window.addEventListener('pointerup', () => businessObjectStage.classList.remove('is-moving'));
    window.addEventListener('pointercancel', () => businessObjectStage.classList.remove('is-moving'));
    businessObjectRange.addEventListener('keydown', () => businessObjectStage.classList.add('is-moving'));
    businessObjectRange.addEventListener('keyup', () => businessObjectStage.classList.remove('is-moving'));
    businessObjectRange.addEventListener('blur', () => businessObjectStage.classList.remove('is-moving'));
    businessObjectRange.addEventListener('input', () => {
        businessObjectStage.classList.add('is-moving');
        updateBusinessObjectSlider(false);
    });
    businessObjectRange.addEventListener('change', () => {
        updateBusinessObjectSlider(true);
        businessObjectStage.classList.remove('is-moving');
    });
    bindRangeDoubleClickEditor(businessObjectRange, businessObjectThumb, updateBusinessObjectSlider, openBusinessObjectEditor);
    businessObjectEditButton.addEventListener('click', openBusinessObjectEditor);
    businessObjectCustomApply.addEventListener('click', applyCustomBusinessObjectCount);
    businessObjectCustomCancel.addEventListener('click', closeBusinessObjectEditor);
    businessObjectCustomInput.addEventListener('input', () => {
        businessObjectCustomError.textContent = '';
        businessObjectCustomError.hidden = true;
        businessObjectCustomInput.removeAttribute('aria-invalid');
    });
    businessObjectCustomInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            event.preventDefault();
            event.stopPropagation();
            applyCustomBusinessObjectCount();
        } else if (event.key === 'Escape') {
            event.preventDefault();
            event.stopPropagation();
            closeBusinessObjectEditor();
        }
    });
    businessObjectMarkers.forEach((marker) => marker.addEventListener('click', () => {
        businessObjectRange.value = marker.dataset.businessObjectMarker;
        updateBusinessObjectSlider(true);
    }));
    bindCategorySlider(importRange, updateImportSlider, importMarkers, importAmounts);
    bindRangeDoubleClickEditor(importRange, importThumb, updateImportSlider, openImportEditor);
    importRange.addEventListener('input', () => {
        if (importSummaryInput.value) importError.textContent = '';
    });
    importEditButton.addEventListener('click', openImportEditor);
    importCustomApply.addEventListener('click', applyCustomImportAmount);
    importCustomCancel.addEventListener('click', closeImportEditor);
    importCustomInput.addEventListener('input', () => {
        importCustomError.textContent = '';
        importCustomError.hidden = true;
        importCustomInput.removeAttribute('aria-invalid');
    });
    importCustomInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            event.preventDefault();
            event.stopPropagation();
            applyCustomImportAmount();
        } else if (event.key === 'Escape') {
            event.preventDefault();
            event.stopPropagation();
            closeImportEditor();
        }
    });

    const closeModal = () => {
        modal.hidden = true;
        closeButton.classList.remove('is-highlighted');
        document.body.classList.remove('footer-contact-open');
        activeTrigger?.focus();
    };

    triggers.forEach((trigger) => trigger.addEventListener('click', (event) => {
        activeTrigger = event.currentTarget;
        if (quickContactSubmitted) {
            form.reset();
            quickContactSubmitted = false;
            form.querySelector('.footer-contact-submit').disabled = false;
        }
        contactModeToggle.checked = false;
        form.querySelector('[name="reporterName"]').value = 'Təklif sorğusu';
        form.querySelector('[name="purpose"]').value = 'Təklif əldə et';
        updateContactMode();
        modal.hidden = false;
        playQuoteOpenSound();
        document.body.classList.add('footer-contact-open');
        status.textContent = '';
        status.classList.remove('is-error');
        taxError.textContent = '';
        activityError.textContent = '';
        turnoverError.textContent = '';
        employeeError.textContent = '';
        importError.textContent = '';
        closeButton.classList.remove('is-highlighted');
        updateTurnoverSelection(turnoverThumb.classList.contains('is-committed'));
        updateEmployeeSlider();
        updateBusinessObjectSlider();
        updateImportSlider();
        form.querySelector('[name="activity"]')?.focus();
    }));

    closeButton.addEventListener('click', closeModal);
    modal.addEventListener('click', (event) => {
        if (event.target === modal) {
            if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                dialog.scrollTop = 0;
            } else {
                dialog.scrollTo({ top: 0, behavior: 'smooth' });
            }
        }
    });
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && !modal.hidden) closeModal();
    });

    form.addEventListener('change', (event) => {
        if (event.target.matches('[name="taxes"]')) {
            const unknownTaxOption = taxOptions.find((option) => option.dataset.taxUnknown !== undefined);
            if (event.target === unknownTaxOption && unknownTaxOption.checked) {
                taxOptions.filter((option) => option !== unknownTaxOption).forEach((option) => { option.checked = false; });
            } else if (event.target.checked && unknownTaxOption) {
                unknownTaxOption.checked = false;
            }
        }
        if (taxOptions.some((option) => option.checked)) taxError.textContent = '';
        updateQuoteSummary();
    });

    form.addEventListener('invalid', (event) => {
        const field = event.target;
        const messages = {
            activity: 'Şirkətin fəaliyyət sahəsini seçin.',
            employeeCount: 'Şirkətin orta işçi sayı aralığını seçin.',
            importVolume: 'İdxal olunan malların illik həcmini seçin.',
            reporterPhone: 'Mobil nömrənizi daxil edin.',
            reporterEmail: 'E-poçt ünvanınızı daxil edin.',
            quickName: 'Adınızı daxil edin.',
            quickSubject: 'Müraciətinizin mövzusunu yazın.',
            quickPhone: 'Əlaqə nömrənizi daxil edin.',
            quickEmail: 'E-poçt ünvanınızı daxil edin.'
        };
        if (field.validity.valueMissing) field.setCustomValidity(messages[field.name] || 'Bu sahəni doldurun.');
        else if (['reporterEmail', 'quickEmail'].includes(field.name) && field.validity.typeMismatch) field.setCustomValidity('E-poçtu düzgün yazın, məsələn: ad@gmail.com');
        else if (['reporterPhone', 'quickPhone'].includes(field.name) && field.validity.patternMismatch) field.setCustomValidity('Nömrəni 050 123 45 67 formatında daxil edin.');
    }, true);
    form.addEventListener('input', (event) => event.target.setCustomValidity?.(''), true);
    form.addEventListener('change', (event) => event.target.setCustomValidity?.(''), true);

    window.addEventListener('message', (event) => {
        const isGoogleAppsScriptOrigin = event.origin === 'https://script.google.com' || event.origin.endsWith('.googleusercontent.com');
        if (!isGoogleAppsScriptOrigin || !event.data || event.data.type !== 'best-think-contact-result' || event.data.requestId !== activeRequestId) return;
        window.clearTimeout(responseTimer);
        status.textContent = event.data.message || (event.data.ok ? 'Təklif sorğunuz qəbul edildi.' : 'Sorğu göndərilmədi. Yenidən cəhd edin.');
        status.classList.toggle('is-error', !event.data.ok);
        status.classList.remove('is-success');
        if (event.data.ok) {
            trackLead('quote', contactModeToggle.checked ? 'Mənimlə əlaqə saxlanılsın' : 'Ətraflı təklif sorğusu');
            if (contactModeToggle.checked) {
                quickContactSubmitted = true;
                status.classList.add('is-success');
                form.querySelector('.footer-contact-submit').disabled = true;
                submitLabel.textContent = 'Müraciət göndərildi';
                activeRequestId = '';
                return;
            }
            form.reset();
            contactModeToggle.checked = false;
            updateContactMode(false, false);
            taxError.textContent = '';
            activityError.textContent = '';
            turnoverError.textContent = '';
            employeeError.textContent = '';
            importError.textContent = '';
            if (customTurnoverStop !== null) {
                const customIndex = turnoverStops.indexOf(customTurnoverStop);
                if (customIndex >= 0) turnoverStops.splice(customIndex, 1);
                customTurnoverStop = null;
                sliderMax = turnoverStops.length - 1;
                turnoverRange.max = String(sliderMax + 1);
            }
            turnoverCustomEditor.hidden = true;
            turnoverCustomInput.value = '';
            turnoverCustomError.textContent = '';
            turnoverCustomError.hidden = true;
            turnoverThumb.hidden = false;
            turnoverRange.value = '1';
            updateTurnoverSelection(false);
            if (customEmployeeCount !== null) {
                const customIndex = employeeCounts.indexOf(customEmployeeCount);
                if (customIndex >= 0) employeeCounts.splice(customIndex, 1);
                customEmployeeCount = null;
                employeeOptions = employeeCounts.map((value) => `${value} nəfər`);
                employeeDisplayOptions = employeeCounts.map((value) => `${value} nəfər`);
                employeeRange.max = String(employeeOptions.length);
            }
            closeEmployeeEditor();
            employeeRange.value = '1';
            updateEmployeeSlider(false);
            businessObjectRange.value = '0';
            updateBusinessObjectSlider(false);
            if (customImportAmount !== null) {
                const customIndex = importAmounts.indexOf(customImportAmount);
                if (customIndex >= 0) importAmounts.splice(customIndex, 1);
                customImportAmount = null;
                importOptions = importAmounts.map((value) => `${formatTurnoverNumber(value)} ABŞ dolları`);
                importThumbOptions = importAmounts.map((value) => value >= 1000000 ? '$1M' : `$${value / 1000}K`);
                importRange.max = String(importOptions.length);
            }
            closeImportEditor();
            importRange.value = '0';
            updateImportSlider(false);
            window.setTimeout(closeModal, 1700);
        }
        activeRequestId = '';
    });

    form.addEventListener('submit', (event) => {
        event.preventDefault();
        status.classList.remove('is-error');

        if (contactModeToggle.checked) {
            const name = form.querySelector('[name="quickName"]').value.trim();
            const subject = form.querySelector('[name="quickSubject"]').value.trim();
            const phone = form.querySelector('[name="quickPhone"]').value.trim();
            const email = form.querySelector('[name="quickEmail"]').value.trim();
            const summary = [
                'MƏNİMLƏ ƏLAQƏ SAXLANILSIN SORĞUSU',
                `Ad: ${name}`,
                `Mövzu: ${subject}`,
                `Əlaqə nömrəsi: ${phone}`,
                `E-poçt: ${email}`
            ].join('\n');

            form.querySelector('[name="reporterName"]').value = name;
            quickReporterEmail.value = email;
            form.querySelector('[name="purpose"]').value = 'Digər';
            form.querySelector('[name="problem"]').value = summary;
            form.querySelector('[name="userAgent"]').value = navigator.userAgent;

            if (['localhost', '127.0.0.1', '::1'].includes(window.location.hostname)) {
                status.textContent = 'Bu yerli preview-dir. Müraciətin göndərilməsi real saytda aktiv olacaq.';
                status.classList.add('is-error');
                return;
            }

            status.textContent = 'Sorğu göndərilir…';
            activeRequestId = (window.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`).replace(/[^a-zA-Z0-9-]/g, '');
            form.querySelector('[name="requestId"]').value = activeRequestId;
            HTMLFormElement.prototype.submit.call(form);
            responseTimer = window.setTimeout(() => {
                if (activeRequestId) {
                    status.textContent = 'Göndərişin cavabı alınmadı. Bir az sonra yenidən cəhd edin və ya info@besthink.az ünvanına yazın.';
                    status.classList.add('is-error');
                    activeRequestId = '';
                }
            }, 25000);
            return;
        }

        const selectedTaxes = taxOptions.filter((option) => option.checked).map((option) => option.value);
        if (!selectedTaxes.length) {
            taxError.textContent = 'Ən azı bir vergi öhdəliyi seçin.';
            taxOptions[0].focus();
            return;
        }

        const selectedActivities = activityOptions.filter((option) => option.checked).map((option) => option.value);
        if (!selectedActivities.length) {
            activityError.textContent = 'Ən azı bir fəaliyyət sahəsi seçin.';
            activityOptions[0].focus();
            return;
        }
        if (Number(turnoverRange.value) <= 0) {
            turnoverError.textContent = 'Gözlənilən illik dövriyyəni sürüşdürərək seçin.';
            turnoverRange.focus();
            return;
        }
        if (Number(employeeRange.value) <= 0) {
            employeeError.textContent = 'Şirkətin orta işçi sayını sürüşdürərək seçin.';
            employeeRange.focus();
            return;
        }
        if (!importSummaryInput.value) {
            importError.textContent = 'İdxal dövriyyəsinin illik həcmini sürüşdürərək seçin.';
            importRange.focus();
            return;
        }

        const activity = selectedActivities.join(', ');
        const turnoverDigits = String(turnoverStops[Number(turnoverRange.value) - 1] || '');
        turnoverAmountInput.value = formatTurnoverNumber(turnoverDigits);
        const turnover = `${formatTurnoverNumber(turnoverDigits)} AZN`;
        const employeeCount = employeeOptions[Number(employeeRange.value) - 1];
        const businessObjectCount = String(businessObjectRange.value);
        const importVolume = Number(importRange.value) === 0
            ? '0 ABŞ dolları'
            : importOptions[Number(importRange.value) - 1];
        activitySummaryInput.value = activity;
        employeeSummaryInput.value = employeeCount;
        businessObjectSummaryInput.value = businessObjectCount;
        importSummaryInput.value = importVolume;

        if (['localhost', '127.0.0.1', '::1'].includes(window.location.hostname)) {
            status.textContent = 'Bu yerli preview-dir. Sorğunun e-poçta göndərilməsi real saytda aktiv olacaq.';
            status.classList.add('is-error');
            return;
        }

        const phone = form.querySelector('[name="reporterPhone"]').value.trim();
        const email = form.querySelector('[name="reporterEmail"]').value.trim();
        const message = form.querySelector('[name="quoteMessage"]').value.trim();
        const summary = [
            'TƏKLİF ƏLDƏ ET SORĞUSU',
            `Fəaliyyət sahəsi: ${activity}`,
            `Gözlənilən illik dövriyyə: ${turnover}`,
            `Şirkətin orta işçi sayı: ${employeeCount}`,
            `Müəssisənin təsərrüfat obyektlərinin sayı: ${businessObjectCount}`,
            `İdxal olunan malların illik həcmi: ${importVolume}`,
            `Vergi öhdəlikləri: ${selectedTaxes.join(', ')}`,
            `Mobil nömrə: ${phone}`,
            `E-poçt: ${email}`,
            `Əlavə məlumat: ${message || 'Qeyd edilməyib'}`
        ].join('\n');

        status.textContent = 'Sorğu göndərilir…';
        turnoverSummaryInput.value = turnover;
        form.querySelector('[name="problem"]').value = summary;
        form.querySelector('[name="userAgent"]').value = navigator.userAgent;
        activeRequestId = (window.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`).replace(/[^a-zA-Z0-9-]/g, '');
        form.querySelector('[name="requestId"]').value = activeRequestId;
        HTMLFormElement.prototype.submit.call(form);

        responseTimer = window.setTimeout(() => {
            if (activeRequestId) {
                status.textContent = 'Göndərişin cavabı alınmadı. Bir az sonra yenidən cəhd edin və ya info@besthink.az ünvanına yazın.';
                status.classList.add('is-error');
                activeRequestId = '';
            }
        }, 25000);
    });
}

/* =========================================================
   2. MƏZƏNNƏ FƏRQİ KALKULYATORU
   ========================================================= */

const currency =
    document.getElementById('currency');

const paymentDate =
    document.getElementById('payment-date');

const importDate =
    document.getElementById('import-date');

const amount =
    document.getElementById('amount');


const paymentRate =
    document.getElementById('payment-rate');

const importRate =
    document.getElementById('import-rate');

const paymentRateEditor =
    document.getElementById('payment-rate-editor');

const importRateEditor =
    document.getElementById('import-rate-editor');

const rateEditControls = {
    payment: {
        label: 'Ödəniş',
        display: paymentRate,
        editor: paymentRateEditor,
        editButton: document.getElementById('payment-rate-edit'),
        resetButton: document.getElementById('payment-rate-reset'),
        status: document.getElementById('payment-rate-status'),
        error: document.getElementById('payment-rate-error'),
        getRate: () => paymentRateValue,
        setRate: (value) => { paymentRateValue = value; },
        reload: () => loadPaymentRate()
    },
    import: {
        label: 'İdxal',
        display: importRate,
        editor: importRateEditor,
        editButton: document.getElementById('import-rate-edit'),
        resetButton: document.getElementById('import-rate-reset'),
        status: document.getElementById('import-rate-status'),
        error: document.getElementById('import-rate-error'),
        getRate: () => importRateValue,
        setRate: (value) => { importRateValue = value; },
        reload: () => loadImportRate()
    }
};


const currencyLabel =
    document.getElementById('currency-label');


const paymentCalculation =
    document.getElementById(
        'payment-calculation'
    );


const importCalculation =
    document.getElementById(
        'import-calculation'
    );


const calculationDifference =
    document.getElementById(
        'calculation-difference'
    );


const resultBox =
    document.getElementById(
        'calculator-result'
    );

const resultIcon =
    document.getElementById(
        'result-icon'
    );

const resultTitle =
    document.getElementById(
        'result-title'
    );

const resultValue =
    document.getElementById(
        'result-value'
    );


/* =========================================================
   3. BEST THINK API
   ========================================================= */

const API_BASE =
    'https://besthink-api.rustemqacayli.workers.dev';


let paymentRateValue = null;

let importRateValue = null;

const manualRateOverrides = {
    payment: false,
    import: false
};

let paymentRateRequestId = 0;

let importRateRequestId = 0;

const rateRequestCache = new Map();
const connectedCbarRateRequests = new Map();


/* =========================================================
   4. API-DƏN MƏZƏNNƏNİ AL
   ========================================================= */

async function getWorkerRate(
    date,
    selectedCurrency
) {

    if (
        !date ||
        !selectedCurrency
    ) {

        return null;

    }


    const currencyCode = String(selectedCurrency).trim().toUpperCase();
    const cacheKey = `${currencyCode}:${date}`;
    if (rateRequestCache.has(cacheKey)) {
        return rateRequestCache.get(cacheKey);
    }

    const url =
        `${API_BASE}/rates?date=${encodeURIComponent(date)}&currency=${encodeURIComponent(currencyCode)}`;

    const request = (async () => {
        const data = await fetchCbarRateUrl(
            url,
            {},
            async (response) => {
                if (!response.ok) {
                    throw new Error(`API xətası: ${response.status}`);
                }
                return response.json();
            }
        );
        const ratePerUnit = Number(data.ratePerUnit);

        if (!data.success || !Number.isFinite(ratePerUnit) || ratePerUnit <= 0) {
            throw new Error('Məzənnə məlumatı düzgün əldə olunmadı.');
        }

        return { ...data, ratePerUnit };
    })();

    const cachedRequest = request.catch((error) => {
        if (rateRequestCache.get(cacheKey) === cachedRequest) {
            rateRequestCache.delete(cacheKey);
        }
        throw error;
    });

    rateRequestCache.set(cacheKey, cachedRequest);

    // Keep this page-session cache bounded if the user checks many dates.
    if (rateRequestCache.size > 60) {
        rateRequestCache.delete(rateRequestCache.keys().next().value);
    }

    return cachedRequest;

}

function setRateEditButtonState(kind, isEditing) {
    const control = rateEditControls[kind];
    const editLabel = `${control.label} məzənnəsini`;

    control.editButton.dataset.editing = isEditing ? 'true' : 'false';
    control.editButton.title = isEditing
        ? `${editLabel} yadda saxla`
        : `${editLabel} əl ilə dəyiş`;
    control.editButton.setAttribute(
        'aria-label',
        isEditing
            ? `${editLabel} yadda saxla`
            : `${editLabel} əl ilə dəyiş`
    );
    control.editButton.innerHTML = isEditing
        ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4L19 6"></path></svg>'
        : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20h9"></path><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L8 18l-4 1 1-4Z"></path></svg>';
}

function closeRateEditor(kind) {
    const control = rateEditControls[kind];
    control.editor.hidden = true;
    control.display.hidden = false;
    control.error.hidden = true;
    setRateEditButtonState(kind, false);
}

function beginRateEdit(kind) {
    const control = rateEditControls[kind];
    if (control.editButton.disabled) {
        return;
    }

    const currentRate = control.getRate();
    control.editor.value =
        Number.isFinite(currentRate) && currentRate > 0
            ? currentRate.toFixed(4)
            : '';
    control.display.hidden = true;
    control.editor.hidden = false;
    control.error.hidden = true;
    setRateEditButtonState(kind, true);
    control.editor.focus();
}

function saveRateEdit(kind) {
    const control = rateEditControls[kind];
    const enteredRate = control.editor.valueAsNumber;
    if (!Number.isFinite(enteredRate) || enteredRate < 0.0001) {
        control.error.hidden = false;
        control.editor.focus();
        return;
    }

    const roundedRate = Number(enteredRate.toFixed(4));
    control.setRate(roundedRate);
    manualRateOverrides[kind] = true;
    control.display.textContent = roundedRate.toFixed(4);
    control.display.title = 'Bu məzənnə istifadəçi tərəfindən əl ilə daxil edilib.';
    control.status.hidden = false;
    control.resetButton.hidden = false;
    closeRateEditor(kind);
    calculateResult();
}

function clearManualRateOverride(kind) {
    const control = rateEditControls[kind];
    manualRateOverrides[kind] = false;
    control.status.hidden = true;
    control.resetButton.hidden = true;
    control.display.removeAttribute('title');
    closeRateEditor(kind);
}

function initializeRateEditControls() {
    Object.entries(rateEditControls).forEach(([kind, control]) => {
        if (
            !control.display ||
            !control.editor ||
            !control.editButton ||
            !control.resetButton ||
            !control.status ||
            !control.error
        ) {
            return;
        }

        control.editButton.disabled = true;
        control.editor.hidden = true;
        control.status.hidden = true;
        control.error.hidden = true;
        control.resetButton.hidden = true;
        setRateEditButtonState(kind, false);

        control.editButton.addEventListener('click', () => {
            if (control.editButton.dataset.editing === 'true') {
                saveRateEdit(kind);
            } else {
                beginRateEdit(kind);
            }
        });

        control.editor.addEventListener('input', () => {
            control.error.hidden = true;
        });

        control.editor.addEventListener('keydown', (event) => {
            if (event.key === 'Enter') {
                event.preventDefault();
                saveRateEdit(kind);
            } else if (event.key === 'Escape') {
                closeRateEditor(kind);
            }
        });

        control.resetButton.addEventListener('click', () => {
            clearManualRateOverride(kind);
            control.reload();
        });
    });
}

initializeRateEditControls();


/* =========================================================
   5. ÖDƏNİŞ MƏZƏNNƏSİNİ YÜKLƏ
   ========================================================= */

async function loadPaymentRate() {

    if (manualRateOverrides.payment) {
        return;
    }

    const rateControl = rateEditControls.payment;
    const requestId = ++paymentRateRequestId;
    const requestedDate = paymentDate.value;
    const requestedCurrency = currency.value;

    rateControl.editButton.disabled = true;
    paymentRateValue = null;
    paymentRate.removeAttribute('title');
    calculateResult();


    if (!paymentDate.value) {

        paymentRate.textContent =
            '—';
        rateControl.editButton.disabled = true;

        calculateResult();

        return;

    }

    paymentRate.innerHTML =
        '<span class="rate-loading">Yüklənir...</span>';


    try {

        const data =
            await getConnectedCbarRate(
                requestedDate,
                requestedCurrency
            );

        if (
            requestId !== paymentRateRequestId ||
            requestedDate !== paymentDate.value ||
            requestedCurrency !== currency.value
        ) {
            return;
        }


        paymentRateValue =
            data.ratePerUnit;

        paymentRate.title =
            getConnectedRateDateHint(data.rateDate, requestedDate);

        rateControl.editButton.disabled = false;

        paymentRate.textContent =
            paymentRateValue.toFixed(4);


        calculateResult();

    }

    catch (error) {

        if (
            requestId !== paymentRateRequestId ||
            requestedDate !== paymentDate.value ||
            requestedCurrency !== currency.value
        ) {
            return;
        }

        console.error(
            'Ödəniş məzənnəsi xətası:',
            error
        );


        paymentRateValue = null;


        paymentRate.innerHTML =
            '<span class="rate-error">Alınmadı</span>';
        paymentRate.removeAttribute('title');
        rateControl.editButton.disabled = false;


        calculateResult();

    }

}


/* =========================================================
   6. İDXAL MƏZƏNNƏSİNİ YÜKLƏ
   ========================================================= */

async function loadImportRate() {

    if (manualRateOverrides.import) {
        return;
    }

    const rateControl = rateEditControls.import;
    const requestId = ++importRateRequestId;
    const requestedDate = importDate.value;
    const requestedCurrency = currency.value;

    rateControl.editButton.disabled = true;
    importRateValue = null;
    importRate.removeAttribute('title');
    calculateResult();


    if (!importDate.value) {

        importRate.textContent =
            '—';
        rateControl.editButton.disabled = true;

        calculateResult();

        return;

    }

    importRate.innerHTML =
        '<span class="rate-loading">Yüklənir...</span>';


    try {

        const data =
            await getConnectedCbarRate(
                requestedDate,
                requestedCurrency
            );

        if (
            requestId !== importRateRequestId ||
            requestedDate !== importDate.value ||
            requestedCurrency !== currency.value
        ) {
            return;
        }


        importRateValue =
            data.ratePerUnit;

        importRate.title =
            getConnectedRateDateHint(data.rateDate, requestedDate);

        rateControl.editButton.disabled = false;

        importRate.textContent =
            importRateValue.toFixed(4);


        calculateResult();

    }

    catch (error) {

        if (
            requestId !== importRateRequestId ||
            requestedDate !== importDate.value ||
            requestedCurrency !== currency.value
        ) {
            return;
        }

        console.error(
            'İdxal məzənnəsi xətası:',
            error
        );


        importRateValue = null;


        importRate.innerHTML =
            '<span class="rate-error">Alınmadı</span>';
        importRate.removeAttribute('title');
        rateControl.editButton.disabled = false;


        calculateResult();

    }

}


/* =========================================================
   7. NƏTİCƏNİ HESABLA
   ========================================================= */

function calculateResult() {

    if (
        !currency ||
        !amount ||
        !paymentDate ||
        !importDate
    ) {

        return;

    }


    const operationAmount =
        parseFloat(amount.value) || 0;


    const selectedCurrency =
        currency.value;


    if (currencyLabel) {

        currencyLabel.textContent =
            selectedCurrency;

    }


    /*
       Hər iki məzənnə və məbləğ
       hazır deyilsə nəticə göstərilmir.
    */

    if (
        paymentRateValue === null ||
        importRateValue === null ||
        operationAmount <= 0
    ) {

        if (paymentCalculation) {

            paymentCalculation.textContent =
                '—';

        }


        if (importCalculation) {

            importCalculation.textContent =
                '—';

        }


        if (calculationDifference) {

            calculationDifference.textContent =
                '—';

        }


        if (resultTitle) {

            resultTitle.textContent =
                'Nəticə';

        }


        if (resultValue) {

            resultValue.textContent =
                '—';

        }


        if (resultBox) {

            resultBox.classList.remove(
                'negative'
            );

        }


        if (resultIcon) {

            resultIcon.textContent =
                '↗';

        }


        return;

    }


    /* -----------------------------------------
       ÖDƏNİŞ ZAMANI
       ----------------------------------------- */

    const paymentAmount =
        operationAmount *
        paymentRateValue;


    /* -----------------------------------------
       MALIN İDXALI ZAMANI
       ----------------------------------------- */

    const importAmount =
        operationAmount *
        importRateValue;


    /* -----------------------------------------
       MƏZƏNNƏ FƏRQİ
       ----------------------------------------- */

    const difference =
        importAmount -
        paymentAmount;


    /* -----------------------------------------
       HESABLAMA SƏTRLƏRİ
       ----------------------------------------- */

    if (paymentCalculation) {

        paymentCalculation.textContent =
            `${operationAmount.toFixed(2)} ${selectedCurrency} × ${paymentRateValue.toFixed(4)} = ${paymentAmount.toFixed(2)} AZN`;

    }


    if (importCalculation) {

        importCalculation.textContent =
            `${operationAmount.toFixed(2)} ${selectedCurrency} × ${importRateValue.toFixed(4)} = ${importAmount.toFixed(2)} AZN`;

    }


    /* =====================================================
       MÜSBƏT MƏZƏNNƏ FƏRQİ
       ===================================================== */

    if (difference > 0) {

        if (calculationDifference) {

            calculationDifference.textContent =
                `+${difference.toFixed(2)} AZN`;

            calculationDifference.style.color =
                '#11823e';

        }


        if (resultBox) {

            resultBox.classList.remove(
                'negative'
            );

        }


        if (resultIcon) {

            resultIcon.textContent =
                '↗';

        }


        if (resultTitle) {

            resultTitle.textContent =
                'Xarici valyutaların manata nisbətən müsbət məzənnə fərqi';

        }


        if (resultValue) {

            resultValue.textContent =
                `+${difference.toFixed(2)} AZN`;

        }

    }


    /* =====================================================
       MƏNFI MƏZƏNNƏ FƏRQİ
       ===================================================== */

    else if (difference < 0) {

        if (calculationDifference) {

            calculationDifference.textContent =
                `${difference.toFixed(2)} AZN`;

            calculationDifference.style.color =
                '#c92121';

        }


        if (resultBox) {

            resultBox.classList.add(
                'negative'
            );

        }


        if (resultIcon) {

            resultIcon.textContent =
                '↘';

        }


        if (resultTitle) {

            resultTitle.textContent =
                'Xarici valyutaların manata nisbətən mənfi məzənnə fərqi';

        }


        if (resultValue) {

            resultValue.textContent =
                `${difference.toFixed(2)} AZN`;

        }

    }


    /* =====================================================
       MƏZƏNNƏ FƏRQİ YOXDUR
       ===================================================== */

    else {

        if (calculationDifference) {

            calculationDifference.textContent =
                '0.00 AZN';

            calculationDifference.style.color =
                '#13233e';

        }


        if (resultBox) {

            resultBox.classList.remove(
                'negative'
            );

        }


        if (resultIcon) {

            resultIcon.textContent =
                '→';

        }


        if (resultTitle) {

            resultTitle.textContent =
                'Xarici valyutaların manata nisbətən məzənnə fərqi yoxdur';

        }


        if (resultValue) {

            resultValue.textContent =
                '0.00 AZN';

        }

    }

}


/* =========================================================
   8. VALYUTA DƏYİŞDİKDƏ
   ========================================================= */

if (currency) {

    currency.addEventListener(
        'change',
        async () => {

            currencyLabel.textContent =
                currency.value;

            clearManualRateOverride('payment');
            clearManualRateOverride('import');

            paymentRateValue = null;

            importRateValue = null;


            paymentRate.textContent =
                '—';

            importRate.textContent =
                '—';

            paymentRate.removeAttribute('title');
            importRate.removeAttribute('title');


            calculateResult();


            await Promise.all([
                loadPaymentRate(),
                loadImportRate()
            ]);

        }
    );

}


/* =========================================================
   9. ÖDƏNİŞ TARİXİ
   ========================================================= */

if (paymentDate) {

    paymentDate.addEventListener(
        'change',
        () => {
            clearManualRateOverride('payment');
            loadPaymentRate();
        }
    );

}


/* =========================================================
   10. İDXAL TARİXİ
   ========================================================= */

if (importDate) {

    importDate.addEventListener(
        'change',
        () => {
            clearManualRateOverride('import');
            loadImportRate();
        }
    );

}


/* =========================================================
   11. MƏBLƏĞ
   ========================================================= */

if (amount) {

    amount.addEventListener(
        'input',
        calculateResult
    );

}


/* =========================================================
   12. SƏHİFƏ AÇILANDA HEADER-İ YÜKLƏ
   ========================================================= */
/* =========================================================
   13. SƏHİFƏ AÇILANDA MƏZƏNNƏLƏRİ YÜKLƏ
   ========================================================= */

if (currency) {
    currencyLabel.textContent = currency.value;
}

if (paymentDate && paymentDate.value) {
    loadPaymentRate();
}

if (importDate && importDate.value) {
    loadImportRate();
}

/* =========================================================
   14. ƏMƏK HAQQI KALKULYATORU
   2026-cı il üzrə ilkin gross → net hesablaması.
   ========================================================= */

const salaryGross =
    document.getElementById('salary-gross');

const salarySector =
    document.getElementById('salary-sector');

const salaryHeroExemption =
    document.getElementById('legacy-salary-hero-exemption');

const salaryGrossResult =
    document.getElementById('salary-gross-result');

const salaryBasicExemptionResult =
    document.getElementById('salary-basic-exemption-result');

const salaryHeroExemptionResult =
    document.getElementById('salary-hero-exemption-result');

const salaryTaxableResult =
    document.getElementById('salary-taxable-result');

const salaryTaxResult =
    document.getElementById('salary-tax-result');

const salarySocialResult =
    document.getElementById('salary-social-result');

const salaryMedicalResult =
    document.getElementById('salary-medical-result');

const salaryUnemploymentResult =
    document.getElementById('salary-unemployment-result');

const salaryTotalResult =
    document.getElementById('salary-total-result');

const salaryNetResult =
    document.getElementById('salary-net-result');


function formatAZN(value) {

    return new Intl.NumberFormat(
        'az-AZ',
        {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }
    ).format(Math.max(0, value)) + ' AZN';

}

function formatImportCustomsAZN(value) {
    return formatAZN(value).replace(/ AZN$/, ' ₼');
}

function formatImportCustomsAmount(value) {
    return formatAZN(value).replace(/ AZN$/, '');
}


function calculateSalary() {

    if (
        !salaryGross ||
        !salarySector ||
        !salaryHeroExemption
    ) {

        return;

    }


    const gross =
        Math.max(0, parseFloat(salaryGross.value) || 0);

    const sector =
        salarySector.value;

    const heroExemption =
        salaryHeroExemption.checked ? 400 : 0;

    /* Əsas iş yerində 2500 AZN-dək gəlirin 200 AZN hissəsi azaddır. */
    const basicExemption =
        gross > 0 && gross <= 2500 ? Math.min(gross, 200) : 0;

    const taxableIncome =
        Math.max(
            0,
            gross - basicExemption - heroExemption
        );

    let incomeTax = 0;

    if (sector === 'private') {

        if (taxableIncome <= 2500) {
            incomeTax = taxableIncome * 0.03;
        }

        else if (taxableIncome <= 8000) {
            incomeTax = 75 + (taxableIncome - 2500) * 0.10;
        }

        else {
            incomeTax = 625 + (taxableIncome - 8000) * 0.14;
        }

    }

    else {

        if (taxableIncome <= 2500) {
            incomeTax = taxableIncome * 0.14;
        }

        else {
            incomeTax = 350 + (taxableIncome - 2500) * 0.25;
        }

    }


    let socialInsurance = 0;

    if (sector === 'private') {

        if (gross <= 200) {
            socialInsurance = gross * 0.03;
        }

        else if (gross <= 8000) {
            socialInsurance = 6 + (gross - 200) * 0.10;
        }

        else {
            socialInsurance = 786 + (gross - 8000) * 0.10;
        }

    }

    else {
        socialInsurance = gross * 0.03;
    }


    let medicalInsurance = 0;

    if (sector === 'private') {

        if (gross <= 2500) {
            medicalInsurance = gross * 0.02;
        }

        else {
            medicalInsurance = 50 + (gross - 2500) * 0.005;
        }

    }

    else {

        if (gross <= 8000) {
            medicalInsurance = gross * 0.02;
        }

        else {
            medicalInsurance = 160 + (gross - 8000) * 0.005;
        }

    }


    const unemploymentInsurance =
        gross * 0.005;

    const totalDeductions =
        incomeTax +
        socialInsurance +
        medicalInsurance +
        unemploymentInsurance;

    const netSalary =
        Math.max(0, gross - totalDeductions);


    if (salaryGrossResult) {
        salaryGrossResult.textContent = formatAZN(gross);
    }

    if (salaryBasicExemptionResult) {
        salaryBasicExemptionResult.textContent = formatAZN(basicExemption);
    }

    if (salaryHeroExemptionResult) {
        salaryHeroExemptionResult.textContent = formatAZN(heroExemption);
    }

    if (salaryTaxableResult) {
        salaryTaxableResult.textContent = formatAZN(taxableIncome);
    }

    if (salaryTaxResult) {
        salaryTaxResult.textContent = formatAZN(incomeTax);
    }

    if (salarySocialResult) {
        salarySocialResult.textContent = formatAZN(socialInsurance);
    }

    if (salaryMedicalResult) {
        salaryMedicalResult.textContent = formatAZN(medicalInsurance);
    }

    if (salaryUnemploymentResult) {
        salaryUnemploymentResult.textContent = formatAZN(unemploymentInsurance);
    }

    if (salaryTotalResult) {
        salaryTotalResult.textContent = formatAZN(totalDeductions);
    }

    if (salaryNetResult) {
        salaryNetResult.textContent = formatAZN(netSalary);
    }

}


if (salaryGross) {
    salaryGross.addEventListener('input', calculateSalary);
}

if (salarySector) {
    salarySector.addEventListener('change', calculateSalary);
}

if (salaryHeroExemption) {
    salaryHeroExemption.addEventListener('change', calculateSalary);
}

calculateSalary();

/* =========================================================
   15. ƏMƏK HAQQI KALKULYATORU — İLKİN MƏRHƏLƏ
   Yalnız gəlir vergisi və istifadəçinin qeyd etdiyi
   əlavə əmək haqqı tutulması hesablanır.
   ========================================================= */

const salaryTaxGross =
    document.getElementById('salary-gross');

const salaryCalculationMode =
    document.getElementById('salary-calculation-mode');

const salaryTaxSector =
    document.getElementById('salary-sector');

const salaryYear =
    document.getElementById('salary-year');

/* Hesablama ili ziyarətçinin tarixinə görə seçilir (2026–2028). */
function defaultTaxYear() {
    return Math.min(2028, Math.max(2026, new Date().getFullYear()));
}

if (salaryYear) {
    salaryYear.value = String(defaultTaxYear());
}

/* "… ilin qanunvericiliyi" nişanı da cari ili göstərir. */
(function updateCalculatorLawBadge() {
    const badge = document.querySelector('.calculator-trust-indicator-law');

    if (!badge) {
        return;
    }

    const year = defaultTaxYear();
    const text = `${year}-${year === 2026 ? 'cı' : 'ci'} ilin qanunvericiliyinə uyğun`;
    const number = badge.querySelector('strong');

    badge.setAttribute('aria-label', text);
    badge.setAttribute('title', text);

    if (number) {
        number.textContent = String(year);
    }
})();

const salaryMainWorkplace =
    document.getElementById('salary-main-workplace');

const salaryWorkplaceStatus =
    document.getElementById('salary-workplace-status');

const salaryTaxExemptionOptions =
    document.querySelectorAll('input[name="salary-tax-exemption"]');

salaryTaxExemptionOptions.forEach((option) => {
    option.type = 'checkbox';
});

const salaryExemptionOptionLabels =
    document.querySelectorAll('.salary-exemption-option');

const salaryTaxExemptionsDetails =
    document.getElementById('salary-tax-exemptions');

const salarySelectedExemptionsBreakdown =
    document.getElementById('salary-selected-exemptions-breakdown');

const salaryExemptionBreakdown =
    document.querySelector('.salary-exemption-breakdown');

const salaryExemptionSearchInput =
    document.getElementById('salary-exemption-search-input');

const salaryExemptionSelectAll =
    document.getElementById('salary-exemption-select-all');

const salaryExemptionClose =
    document.getElementById('salary-exemption-close');

const salaryDeductionType =
    document.getElementById('salary-deduction-type');

const salaryOtherDeduction =
    document.getElementById('salary-other-deduction');

const salaryOtherDeductionSuffix =
    document.getElementById('salary-other-deduction-suffix');

function updateSalaryWorkplaceStatus() {
    if (!salaryMainWorkplace || !salaryWorkplaceStatus) {
        return;
    }

    const isMainWorkplace = salaryMainWorkplace.checked;
    salaryWorkplaceStatus.textContent = isMainWorkplace
        ? 'Əsas iş yeri'
        : 'Əlavə iş yeri';

    const workplaceOption =
        salaryMainWorkplace.closest('.salary-main-workplace-option');

    if (workplaceOption) {
        workplaceOption.classList.toggle(
            'is-additional-workplace',
            !isMainWorkplace
        );
    }

    const exemptionsDisabled = !isMainWorkplace;

    salaryTaxExemptionOptions.forEach((option) => {
        option.disabled = exemptionsDisabled;
    });

    if (salaryExemptionSelectAll) {
        salaryExemptionSelectAll.disabled = exemptionsDisabled;
    }

    if (salaryTaxExemptionsDetails) {
        salaryTaxExemptionsDetails.classList.toggle(
            'is-disabled',
            exemptionsDisabled
        );

        if (exemptionsDisabled) {
            salaryTaxExemptionsDetails.open = false;
        }
    }

    if (salaryExemptionBreakdown) {
        salaryExemptionBreakdown.classList.toggle(
            'is-not-applicable',
            exemptionsDisabled
        );
    }
}

function normalizeSalarySearchText(value) {
    return String(value || '')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[ə]/g, 'e')
        .replace(/[ı]/g, 'i')
        .replace(/[ş]/g, 's')
        .replace(/[ç]/g, 'c')
        .replace(/[ğ]/g, 'g')
        .replace(/[ö]/g, 'o')
        .replace(/[ü]/g, 'u');
}

function getSelectedSalaryTaxExemptions() {
    const selected = Array.from(salaryTaxExemptionOptions)
        .filter((option) => option.checked)
        .map((option) => ({
            code: option.dataset.code || '',
            value: Math.max(0, parseFloat(option.value) || 0),
            text: option.closest('.salary-exemption-option')?.textContent
                .replace(/\s+/g, ' ')
                .trim() || ''
        }));

    const largestOnlyGroup = selected.filter((item) =>
        item.code === 'VM 102.1-1' ||
        item.code.startsWith('VM 102.2.') ||
        item.code === 'VM 102.3' ||
        item.code.startsWith('VM 102.4.')
    );

    const otherGroup = selected.filter((item) => !largestOnlyGroup.includes(item));
    const largestOnly = largestOnlyGroup.length
        ? [largestOnlyGroup.reduce((largest, item) =>
            item.value > largest.value ? item : largest
        )]
        : [];

    const applicable = [...largestOnly, ...otherGroup];

    return {
        selected,
        applicable,
        total: applicable.reduce((sum, item) => sum + item.value, 0)
    };
}

function updateSelectedSalaryExemptionsBreakdown(items) {
    if (!salarySelectedExemptionsBreakdown) {
        return;
    }

    salarySelectedExemptionsBreakdown.innerHTML = items.length
        ? items.map((item) => `
            <div class="salary-tax-breakdown-row">
                <span>${item.code}</span>
                <strong>${formatSalaryAZN(item.value)}</strong>
            </div>
        `).join('')
        : '<div class="salary-tax-breakdown-row"><span>Güzəşt seçilməyib</span><strong>—</strong></div>';
}

function filterSalaryExemptionOptions() {
    const query = normalizeSalarySearchText(
        salaryExemptionSearchInput?.value
    ).trim();
    let visibleOptions = 0;

    salaryExemptionOptionLabels.forEach((optionLabel) => {
        const optionText = normalizeSalarySearchText(
            optionLabel.textContent
        );
        const queryParts = query.split(/\s+/).filter(Boolean);
        const matches = !query || queryParts.every((part) => optionText.includes(part));

        optionLabel.hidden = !matches;

        if (matches) {
            visibleOptions += 1;
        }
    });

    updateSalaryExemptionSelectAllState();
}

function updateSalaryExemptionSelectAllState() {
    if (!salaryExemptionSelectAll) {
        return;
    }

    const options = Array.from(salaryTaxExemptionOptions);
    const selectedCount = options.filter((option) => option.checked).length;

    salaryExemptionSelectAll.checked =
        options.length > 0 && selectedCount === options.length;
    salaryExemptionSelectAll.indeterminate =
        selectedCount > 0 && selectedCount < options.length;
}

const salaryTaxGrossResult =
    document.getElementById('salary-gross-result');

const salaryStageBasicExemptionResult =
    document.getElementById('salary-basic-exemption-result');

const salaryBasicExemptionRow =
    document.getElementById('salary-basic-exemption-row');

const salaryHeroTaxExemptionResult =
    document.getElementById('salary-hero-tax-exemption-result');

const salaryExemptionSelection =
    document.getElementById('salary-exemption-selection');

const salaryStageTaxableResult =
    document.getElementById('salary-taxable-result');

const salaryStageTaxResult =
    document.getElementById('salary-tax-result');

const salaryOtherDeductionResult =
    document.getElementById('salary-other-deduction-result');

const salarySocialInsuranceResult =
    document.getElementById('salary-social-result');

const salaryUnemploymentInsuranceResult =
    document.getElementById('salary-unemployment-result');

const salaryMedicalInsuranceResult =
    document.getElementById('salary-medical-result');

const salaryTotalTaxResult =
    document.getElementById('salary-total-result');

const salaryNetTaxResult =
    document.getElementById('salary-net-result');

const salaryResultTitle =
    document.getElementById('salary-result-title');

const salaryTaxBreakdownBaseRow =
    document.getElementById('salary-tax-breakdown-base-row');

const salaryTaxBreakdownExtraRow =
    document.getElementById('salary-tax-breakdown-extra-row');

const salaryTaxBreakdownUpperRow =
    document.getElementById('salary-tax-breakdown-upper-row');

const salaryTaxBreakdownBaseAmount =
    document.getElementById('salary-tax-breakdown-base-amount');

const salaryTaxBreakdownBaseRate =
    document.getElementById('salary-tax-breakdown-base-rate');

const salaryTaxBreakdownBaseResult =
    document.getElementById('salary-tax-breakdown-base-result');

const salaryTaxBreakdownExtraAmount =
    document.getElementById('salary-tax-breakdown-extra-amount');

const salaryTaxBreakdownExtraRate =
    document.getElementById('salary-tax-breakdown-extra-rate');

const salaryTaxBreakdownExtraResult =
    document.getElementById('salary-tax-breakdown-extra-result');

const salaryTaxBreakdownUpperAmount =
    document.getElementById('salary-tax-breakdown-upper-amount');

const salaryTaxBreakdownUpperRate =
    document.getElementById('salary-tax-breakdown-upper-rate');

const salaryTaxBreakdownUpperResult =
    document.getElementById('salary-tax-breakdown-upper-result');

const salaryTaxBreakdownTotal =
    document.getElementById('salary-tax-breakdown-total');

const salarySocialBreakdownLabel =
    document.getElementById('salary-social-breakdown-label');

const salarySocialBreakdownResult =
    document.getElementById('salary-social-breakdown-result');

const salaryUnemploymentBreakdownLabel =
    document.getElementById('salary-unemployment-breakdown-label');

const salaryUnemploymentBreakdownResult =
    document.getElementById('salary-unemployment-breakdown-result');

const salaryMedicalBreakdownLabel =
    document.getElementById('salary-medical-breakdown-label');

const salaryMedicalBreakdownResult =
    document.getElementById('salary-medical-breakdown-result');


function formatSalaryAZN(value) {

    return new Intl.NumberFormat(
        'az-AZ',
        {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }
    ).format(Math.max(0, value)) + ' AZN';

}

function updateSalaryTaxBreakdown(sector, taxableIncome, incomeTax, year) {
    const hide = (row, value) => {
        if (row) {
            row.hidden = value;
        }
    };

    hide(salaryTaxBreakdownBaseRow, false);
    hide(salaryTaxBreakdownExtraRow, true);
    hide(salaryTaxBreakdownUpperRow, true);

    if (sector === 'private') {
        const lowerRate = lifeSavingsYearTaxRate(year);
        const lowerRateLabel = `${Math.round(lowerRate * 100)}%`;

        if (taxableIncome <= 2500) {
            salaryTaxBreakdownBaseAmount.textContent = formatSalaryAZN(taxableIncome);
            salaryTaxBreakdownBaseRate.textContent = lowerRateLabel;
            salaryTaxBreakdownBaseResult.textContent = formatSalaryAZN(incomeTax);
        } else {
            salaryTaxBreakdownBaseAmount.textContent = formatSalaryAZN(2500);
            salaryTaxBreakdownBaseRate.textContent = lowerRateLabel;
            salaryTaxBreakdownBaseResult.textContent = formatSalaryAZN(2500 * lowerRate);

            const middleAmount = Math.min(taxableIncome, 8000) - 2500;
            salaryTaxBreakdownExtraAmount.textContent = formatSalaryAZN(middleAmount);
            salaryTaxBreakdownExtraRate.textContent = '10%';
            salaryTaxBreakdownExtraResult.textContent = formatSalaryAZN(middleAmount * 0.10);
            hide(salaryTaxBreakdownExtraRow, false);

            if (taxableIncome > 8000) {
                const upperAmount = taxableIncome - 8000;
                salaryTaxBreakdownUpperAmount.textContent = formatSalaryAZN(upperAmount);
                salaryTaxBreakdownUpperRate.textContent = '14%';
                salaryTaxBreakdownUpperResult.textContent = formatSalaryAZN(upperAmount * 0.14);
                hide(salaryTaxBreakdownUpperRow, false);
            }
        }
    } else if (taxableIncome <= 2500) {
        salaryTaxBreakdownBaseAmount.textContent = formatSalaryAZN(taxableIncome);
        salaryTaxBreakdownBaseRate.textContent = '14%';
        salaryTaxBreakdownBaseResult.textContent = formatSalaryAZN(incomeTax);
    } else {
        salaryTaxBreakdownBaseAmount.textContent = formatSalaryAZN(2500);
        salaryTaxBreakdownBaseRate.textContent = '14%';
        salaryTaxBreakdownBaseResult.textContent = formatSalaryAZN(350);

        salaryTaxBreakdownExtraAmount.textContent = formatSalaryAZN(taxableIncome - 2500);
        salaryTaxBreakdownExtraRate.textContent = '25%';
        salaryTaxBreakdownExtraResult.textContent = formatSalaryAZN((taxableIncome - 2500) * 0.25);
        hide(salaryTaxBreakdownExtraRow, false);
    }

    if (salaryTaxBreakdownTotal) {
        salaryTaxBreakdownTotal.textContent = formatSalaryAZN(incomeTax);
    }
}


function updateSalaryInsuranceBreakdowns(
    sector,
    gross,
    socialInsurance,
    unemploymentInsurance,
    medicalInsurance
) {
    if (salarySocialBreakdownLabel) {
        if (sector === 'private') {
            if (gross <= 200) {
                salarySocialBreakdownLabel.textContent =
                    `${formatSalaryAZN(gross)} × 3%`;
            } else if (gross <= 8000) {
                salarySocialBreakdownLabel.textContent =
                    `${formatSalaryAZN(200)} × 3% + ${formatSalaryAZN(gross - 200)} × 10%`;
            } else {
                salarySocialBreakdownLabel.textContent =
                    `786,00 AZN + ${formatSalaryAZN(gross - 8000)} × 10%`;
            }
        } else {
            salarySocialBreakdownLabel.textContent =
                `${formatSalaryAZN(gross)} × 3%`;
        }
    }

    if (salarySocialBreakdownResult) {
        salarySocialBreakdownResult.textContent =
            formatSalaryAZN(socialInsurance);
    }

    if (salaryUnemploymentBreakdownLabel) {
        salaryUnemploymentBreakdownLabel.textContent =
            `${formatSalaryAZN(gross)} × 0,5%`;
    }

    if (salaryUnemploymentBreakdownResult) {
        salaryUnemploymentBreakdownResult.textContent =
            formatSalaryAZN(unemploymentInsurance);
    }

    if (salaryMedicalBreakdownLabel) {
        const medicalLimit = sector === 'private' ? 2500 : 8000;

        salaryMedicalBreakdownLabel.textContent = gross <= medicalLimit
            ? `${formatSalaryAZN(gross)} × 2%`
            : `${formatSalaryAZN(medicalLimit)} × 2% + ${formatSalaryAZN(gross - medicalLimit)} × 0,5%`;
    }

    if (salaryMedicalBreakdownResult) {
        salaryMedicalBreakdownResult.textContent =
            formatSalaryAZN(medicalInsurance);
    }
}


function updateSalaryDeductionSuffix() {

    if (!salaryDeductionType || !salaryOtherDeductionSuffix) {
        return;
    }

    salaryOtherDeductionSuffix.textContent =
        salaryDeductionType.value === 'percent' ? '%' : 'AZN';

}


function getSalaryCalculation(
    gross,
    sector,
    mainWorkplace,
    taxExemption,
    deductionType,
    enteredDeduction,
    year
) {

    const basicExemption =
        mainWorkplace && gross > 0 && gross <= 2500
            ? Math.min(gross, 200)
            : 0;

    const taxableIncome =
        Math.max(
            0,
            gross - basicExemption - taxExemption
        );

    let incomeTax = 0;

    if (sector === 'private') {

        /* 2500 AZN-dək dərəcə: 2026 – 3%, 2027 – 5%, 2028 – 7%. */
        const lowerRate = lifeSavingsYearTaxRate(year);

        if (taxableIncome <= 2500) {
            incomeTax = taxableIncome * lowerRate;
        }

        else if (taxableIncome <= 8000) {
            incomeTax = 2500 * lowerRate + (taxableIncome - 2500) * 0.10;
        }

        else {
            incomeTax = 2500 * lowerRate + 550 + (taxableIncome - 8000) * 0.14;
        }

    }

    else if (taxableIncome <= 2500) {
        incomeTax = taxableIncome * 0.14;
    }

    else {
        incomeTax = 350 + (taxableIncome - 2500) * 0.25;
    }

    const otherDeduction =
        deductionType === 'percent'
            ? gross * enteredDeduction / 100
            : enteredDeduction;

    const limitedOtherDeduction =
        Math.min(gross, otherDeduction);

    const socialInsurance = sector === 'private'
        ? Math.min(gross, 200) * 0.03 + Math.max(0, gross - 200) * 0.10
        : gross * 0.03;

    const unemploymentInsurance = gross * 0.005;

    const medicalInsurance = sector === 'private'
        ? Math.min(gross, 2500) * 0.02 + Math.max(0, gross - 2500) * 0.005
        : Math.min(gross, 8000) * 0.02 + Math.max(0, gross - 8000) * 0.005;

    const totalDeductions =
        Math.min(
            gross,
            incomeTax +
            socialInsurance +
            unemploymentInsurance +
            medicalInsurance +
            limitedOtherDeduction
        );

    return {
        gross,
        basicExemption,
        taxableIncome,
        incomeTax,
        socialInsurance,
        unemploymentInsurance,
        medicalInsurance,
        limitedOtherDeduction,
        totalDeductions,
        netSalary: Math.max(0, gross - totalDeductions)
    };

}


function findGrossFromNet(targetNet, calculationOptions) {

    if (targetNet <= 0) {
        return 0;
    }

    const calculateNet = (gross) =>
        getSalaryCalculation(
            gross,
            calculationOptions.sector,
            calculationOptions.mainWorkplace,
            calculationOptions.taxExemption,
            calculationOptions.deductionType,
            calculationOptions.enteredDeduction,
            calculationOptions.year
        ).netSalary;

    const findInRange = (minimumGross, maximumGross) => {

        if (calculateNet(maximumGross) < targetNet) {
            return null;
        }

        let low = minimumGross;
        let high = maximumGross;

        for (let step = 0; step < 80; step += 1) {

            const middle = (low + high) / 2;

            if (calculateNet(middle) >= targetNet) {
                high = middle;
            }

            else {
                low = middle;
            }

        }

        return high;

    };

    const possibleGrossValues = [];
    const grossBelowExemptionLimit = findInRange(0, 2500);

    if (grossBelowExemptionLimit !== null) {
        possibleGrossValues.push(grossBelowExemptionLimit);
    }

    let maximumGross = Math.max(5000, targetNet * 2 + 1000);

    while (calculateNet(maximumGross) < targetNet && maximumGross < 1000000000) {
        maximumGross *= 2;
    }

    const grossAboveExemptionLimit =
        findInRange(2500.000001, maximumGross);

    if (grossAboveExemptionLimit !== null) {
        possibleGrossValues.push(grossAboveExemptionLimit);
    }

    return possibleGrossValues.length
        ? Math.min(...possibleGrossValues)
        : null;

}


function calculateSalaryTaxOnly() {

    if (
        !salaryTaxGross ||
        !salaryCalculationMode ||
        !salaryTaxSector ||
        !salaryMainWorkplace ||
        !salaryTaxExemptionOptions.length ||
        !salaryDeductionType ||
        !salaryOtherDeduction
    ) {

        return;

    }


    const enteredIncome =
        Math.max(0, parseFloat(salaryTaxGross.value) || 0);

    const sector =
        salaryTaxSector.value;

    const selectedSalaryExemptions =
        getSelectedSalaryTaxExemptions();

    const taxExemption = salaryMainWorkplace.checked
        ? selectedSalaryExemptions.total
        : 0;

    const enteredDeduction =
        Math.max(0, parseFloat(salaryOtherDeduction.value) || 0);

    const calculationOptions = {
        sector,
        mainWorkplace: salaryMainWorkplace.checked,
        taxExemption,
        deductionType: salaryDeductionType.value,
        enteredDeduction,
        year: Number(salaryYear?.value) || defaultTaxYear()
    };

    const gross = salaryCalculationMode.value === 'net'
        ? findGrossFromNet(enteredIncome, calculationOptions)
        : enteredIncome;

    if (gross === null) {

        [
            salaryTaxGrossResult,
            salaryStageBasicExemptionResult,
            salaryHeroTaxExemptionResult,
            salaryStageTaxableResult,
            salaryStageTaxResult,
            salarySocialInsuranceResult,
            salaryUnemploymentInsuranceResult,
            salaryMedicalInsuranceResult,
            salaryOtherDeductionResult,
            salaryTotalTaxResult,
            salaryNetTaxResult
        ].forEach((element) => {
            if (element) {
                element.textContent = '—';
            }
        });

        if (salaryResultTitle) {
            salaryResultTitle.textContent = 'Bu net məbləğ hesablana bilmir';
        }

        return;

    }

    const {
        basicExemption,
        taxableIncome,
        incomeTax,
        socialInsurance,
        unemploymentInsurance,
        medicalInsurance,
        limitedOtherDeduction,
        totalDeductions,
        netSalary
    } = getSalaryCalculation(
        gross,
        calculationOptions.sector,
        calculationOptions.mainWorkplace,
        calculationOptions.taxExemption,
        calculationOptions.deductionType,
        calculationOptions.enteredDeduction,
        calculationOptions.year
    );


    if (salaryTaxGrossResult) {
        salaryTaxGrossResult.textContent = formatSalaryAZN(gross);
    }

    if (salaryStageBasicExemptionResult) {
        salaryStageBasicExemptionResult.textContent = formatSalaryAZN(basicExemption);
    }

    if (salaryBasicExemptionRow) {
        salaryBasicExemptionRow.classList.toggle(
            'is-not-applicable',
            gross > 2500 || !calculationOptions.mainWorkplace
        );
    }

    if (salaryHeroTaxExemptionResult) {
        salaryHeroTaxExemptionResult.textContent = formatSalaryAZN(taxExemption);
    }

    updateSelectedSalaryExemptionsBreakdown(
        salaryMainWorkplace.checked
            ? selectedSalaryExemptions.applicable
            : []
    );

    if (salaryExemptionSelection) {
        salaryExemptionSelection.textContent = taxExemption
            ? `${selectedSalaryExemptions.applicable.length} seçim (${formatSalaryAZN(taxExemption)})`
            : 'Seçilməyib';
    }

    if (salaryStageTaxableResult) {
        salaryStageTaxableResult.textContent = formatSalaryAZN(taxableIncome);
    }

    if (salaryStageTaxResult) {
        salaryStageTaxResult.textContent = formatSalaryAZN(incomeTax);
    }

    updateSalaryTaxBreakdown(
        calculationOptions.sector,
        taxableIncome,
        incomeTax,
        calculationOptions.year
    );

    if (salaryOtherDeductionResult) {
        salaryOtherDeductionResult.textContent = formatSalaryAZN(limitedOtherDeduction);
    }

    if (salarySocialInsuranceResult) {
        salarySocialInsuranceResult.textContent = formatSalaryAZN(socialInsurance);
    }

    if (salaryUnemploymentInsuranceResult) {
        salaryUnemploymentInsuranceResult.textContent = formatSalaryAZN(unemploymentInsurance);
    }

    if (salaryMedicalInsuranceResult) {
        salaryMedicalInsuranceResult.textContent = formatSalaryAZN(medicalInsurance);
    }

    updateSalaryInsuranceBreakdowns(
        calculationOptions.sector,
        gross,
        socialInsurance,
        unemploymentInsurance,
        medicalInsurance
    );

    if (salaryTotalTaxResult) {
        salaryTotalTaxResult.textContent = formatSalaryAZN(totalDeductions);
    }

    if (salaryNetTaxResult) {
        salaryNetTaxResult.textContent = formatSalaryAZN(
            salaryCalculationMode.value === 'net'
                ? gross
                : netSalary
        );
    }

    if (salaryResultTitle) {
        salaryResultTitle.textContent =
            salaryCalculationMode.value === 'net'
                ? 'Hesablanmış gross əmək haqqı'
                : 'İşçinin alacağı net əmək haqqı';
    }

}


if (salaryTaxGross) {
    salaryTaxGross.addEventListener('input', calculateSalaryTaxOnly);
}

if (salaryCalculationMode) {
    salaryCalculationMode.addEventListener('change', calculateSalaryTaxOnly);
}

if (salaryTaxSector) {
    salaryTaxSector.addEventListener('change', calculateSalaryTaxOnly);
}

if (salaryYear) {
    salaryYear.addEventListener('change', calculateSalaryTaxOnly);
}

if (salaryMainWorkplace) {
    salaryMainWorkplace.addEventListener('change', () => {
        updateSalaryWorkplaceStatus();
        calculateSalaryTaxOnly();
    });
}

salaryTaxExemptionOptions.forEach((option) => {
    option.addEventListener('change', () => {
        updateSalaryExemptionSelectAllState();
        calculateSalaryTaxOnly();
    });
});

if (salaryExemptionSelectAll) {
    salaryExemptionSelectAll.addEventListener('change', () => {
        salaryTaxExemptionOptions.forEach((option) => {
            option.checked = salaryExemptionSelectAll.checked;
        });

        updateSalaryExemptionSelectAllState();
        calculateSalaryTaxOnly();
    });
}

if (salaryExemptionClose && salaryTaxExemptionsDetails) {
    salaryExemptionClose.addEventListener('click', () => {
        salaryTaxExemptionsDetails.open = false;
    });
}

if (salaryDeductionType) {
    salaryDeductionType.addEventListener('change', () => {
        updateSalaryDeductionSuffix();
        calculateSalaryTaxOnly();
    });
}

if (salaryOtherDeduction) {
    salaryOtherDeduction.addEventListener('input', calculateSalaryTaxOnly);
}

updateSalaryDeductionSuffix();
updateSalaryWorkplaceStatus();
filterSalaryExemptionOptions();
calculateSalaryTaxOnly();

const salaryBreakdownSummaries =
    document.querySelectorAll('.salary-tax-breakdown-inline summary');

salaryBreakdownSummaries.forEach((summary) => {
    const breakdown = summary.closest('details');

    if (!breakdown) {
        return;
    }

    summary.addEventListener('click', (event) => {
        event.preventDefault();

        const currentScrollTop = window.scrollY;
        breakdown.open = !breakdown.open;

        requestAnimationFrame(() => {
            const previousScrollBehavior =
                document.documentElement.style.scrollBehavior;

            document.documentElement.style.scrollBehavior = 'auto';
            window.scrollTo(0, currentScrollTop);
            document.documentElement.style.scrollBehavior =
                previousScrollBehavior;
        });
    });
});

const calculatorCards =
    document.querySelectorAll('.calculator-grid .calculator-card');
const calculatorGrid = document.querySelector('.calculator-grid');

const calculatorPageIntro =
    document.querySelector('.calculator-page .section-head');

function renderCalculatorQuickNav(activeCard) {
    if (!calculatorGrid) {
        return;
    }

    calculatorGrid.querySelector('.calculator-quick-nav')?.remove();

    if (!activeCard) {
        return;
    }

    const quickNav = document.createElement('nav');
    quickNav.className = 'calculator-quick-nav';
    quickNav.setAttribute('aria-label', 'Digər kalkulyatorlar');

    const quickNavLabel = document.createElement('span');
    quickNavLabel.className = 'calculator-quick-nav-label';
    quickNavLabel.textContent = 'Digər kalkulyatorlar';

    const quickNavList = document.createElement('div');
    quickNavList.className = 'calculator-quick-nav-list';

    const priorityCalculatorIds = [
        'salary-calculator-panel',
        'import-customs-calculator-panel',
        'life-savings-calculator-panel'
    ];
    const priorityCards = priorityCalculatorIds
        .map((id) => document.getElementById(id))
        .filter((card) => card && calculatorGrid.contains(card));

    priorityCards.forEach((otherCard) => {
        if (otherCard === activeCard) {
            return;
        }

        const otherTitle = otherCard.querySelector('.calculator-main-title');
        const otherIcon = otherCard.querySelector('.calculator-icon');
        const otherExpandButton = otherCard.querySelector('.calculator-expand');

        if (!otherTitle || !otherIcon || !otherExpandButton) {
            return;
        }

        const otherName = otherTitle.textContent.trim().replace(/\s+/g, ' ');
        const quickNavButton = document.createElement('button');
        quickNavButton.className = 'calculator-quick-nav-item';
        quickNavButton.type = 'button';
        quickNavButton.setAttribute('aria-label', `${otherName} kalkulyatorunu aç`);

        const quickNavIcon = document.createElement('span');
        quickNavIcon.className = 'calculator-quick-nav-icon';
        quickNavIcon.setAttribute('aria-hidden', 'true');
        quickNavIcon.textContent = otherIcon.textContent.trim();

        const quickNavName = document.createElement('span');
        quickNavName.textContent = otherName;

        quickNavButton.append(quickNavIcon, quickNavName);
        quickNavButton.addEventListener('click', () => {
            otherExpandButton.click();
        });
        quickNavList.appendChild(quickNavButton);
    });

    quickNav.append(quickNavLabel, quickNavList);
    calculatorGrid.prepend(quickNav);
}

function updateCalculatorPageIntro() {
    if (!calculatorPageIntro) {
        return;
    }

    const isCalculatorOpen = Array.from(calculatorCards)
        .some((card) => card.classList.contains('is-open'));

    calculatorGrid?.classList.toggle('has-open-card', isCalculatorOpen);
    renderCalculatorQuickNav(
        Array.from(calculatorCards).find((card) =>
            card.classList.contains('is-open')
        )
    );

    calculatorPageIntro.classList.toggle(
        'is-hidden',
        isCalculatorOpen
    );
}

calculatorCards.forEach((card) => {
    const expandButton = card.querySelector('.calculator-expand');
    const calculatorTitleArea =
        card.querySelector('.calculator-title > div:nth-child(2)');
    const calculatorIcon = card.querySelector('.calculator-icon');
    const calculatorAction = card.querySelector('.calculator-card-action');

    if (!expandButton) {
        return;
    }

    const toggleCalculatorCard = () => {
        if (card.classList.contains('is-open')) {
            return;
        }

        const shouldOpen = true;
        const calculatorTitle =
            card.querySelector('.calculator-main-title');

        if (shouldOpen) {
            calculatorCards.forEach((otherCard) => {
                if (otherCard === card || !otherCard.classList.contains('is-open')) {
                    return;
                }

                otherCard.classList.remove('is-open');

                const otherExpandButton =
                    otherCard.querySelector('.calculator-expand');
                otherExpandButton?.setAttribute('aria-expanded', 'false');

                const otherTitle =
                    otherCard.querySelector('.calculator-main-title');
                const otherAction =
                    otherCard.querySelector('.calculator-card-action');
                const otherActionLabel =
                    otherAction?.querySelector('.calculator-card-action-label');
                const otherActionArrow =
                    otherAction?.querySelector('span[aria-hidden="true"]');

                if (otherExpandButton && otherTitle) {
                    otherExpandButton.setAttribute(
                        'aria-label',
                        `${otherTitle.textContent.trim()} kalkulyatorunu aç`
                    );
                }

                if (otherActionLabel) {
                    otherActionLabel.textContent = 'Dərhal sına ';
                }
                if (otherActionArrow) {
                    otherActionArrow.textContent = '→';
                }
                if (otherAction && otherTitle) {
                    otherAction.setAttribute(
                        'aria-label',
                        `${otherTitle.textContent.trim()} sına`
                    );
                }
            });
        }

        card.classList.toggle('is-open', shouldOpen);
        expandButton.setAttribute(
            'aria-expanded',
            String(shouldOpen)
        );

        updateCalculatorPageIntro();

        if (calculatorTitle) {
            const calculatorName = calculatorTitle.textContent.trim();

            expandButton.setAttribute(
                'aria-label',
                shouldOpen
                    ? `${calculatorName} kalkulyatorunu yığ`
                    : `${calculatorName} kalkulyatorunu aç`
            );
        }

        if (calculatorAction) {
            const actionLabel = calculatorAction.querySelector(
                '.calculator-card-action-label'
            );
            const actionArrow = calculatorAction.querySelector(
                'span[aria-hidden="true"]'
            );

            if (actionLabel) {
                actionLabel.textContent = 'Dərhal sına ';
            }
            if (actionArrow) {
                actionArrow.textContent = '→';
            }
            calculatorAction.setAttribute(
                'aria-label',
                `${calculatorTitle?.textContent.trim() || 'Kalkulyatoru'} sına`
            );
        }

        if (shouldOpen) {
            calculatorGrid?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    expandButton.addEventListener('click', toggleCalculatorCard);

    if (calculatorTitleArea) {
        calculatorTitleArea.addEventListener('click', toggleCalculatorCard);
    }

    if (calculatorIcon) {
        calculatorIcon.addEventListener('click', toggleCalculatorCard);
    }

    if (calculatorAction) {
        calculatorAction.addEventListener('click', toggleCalculatorCard);
    }
});

updateCalculatorPageIntro();

const calculatorInfoDetails = document.querySelectorAll(
    '.calculator-page .salary-sector-info'
);

calculatorInfoDetails.forEach((detail) => {
    detail.addEventListener('toggle', () => {
        if (!detail.open) {
            return;
        }

        calculatorInfoDetails.forEach((otherDetail) => {
            if (otherDetail !== detail) {
                otherDetail.open = false;
            }
        });
    });
});

if (salaryExemptionSearchInput) {
    ['input', 'search', 'keyup'].forEach((eventName) => {
        salaryExemptionSearchInput.addEventListener(
            eventName,
            filterSalaryExemptionOptions
        );
    });
}

/* =========================================================
   XİDMƏTLƏRİMİZ - ACCORDION DAVRANIŞI
   Eyni anda yalnız bir xidmətin məlumatı açıq qalsın.
   ========================================================= */

const accordionDetails = document.querySelectorAll(
    '.service-grid details, .industry-grid details'
);

if (accordionDetails.length) {
    accordionDetails.forEach((detail) => {
        detail.addEventListener('toggle', () => {
            if (!detail.open) {
                return;
            }

            accordionDetails.forEach((otherDetail) => {
                if (otherDetail !== detail && otherDetail.open) {
                    otherDetail.open = false;
                }
            });
        });
    });

    const accordionSections = Array.from(
        new Set(
            [
                ...Array.from(
                    document.querySelectorAll(
                        '.service-grid, .industry-grid'
                    )
                ).map((grid) => grid.closest('section')),
                document.querySelector('.outcomes-section')
            ].filter(Boolean)
        )
    );

    let activeAccordionSection = null;

    const closeOpenAccordionDetails = () => {
        accordionDetails.forEach((detail) => {
            detail.open = false;
        });
    };

    const syncAccordionSection = () => {
        if (window.scrollY <= 80) {
            closeOpenAccordionDetails();
            activeAccordionSection = null;
            return;
        }

        const triggerLine = window.innerHeight * 0.45;
        let nextSection = null;

        accordionSections.forEach((section) => {
            const rect = section.getBoundingClientRect();

            if (rect.top <= triggerLine && rect.bottom > triggerLine) {
                nextSection = section;
            }
        });

        if (
            nextSection &&
            activeAccordionSection &&
            nextSection !== activeAccordionSection
        ) {
            closeOpenAccordionDetails();
        }

        if (nextSection) {
            activeAccordionSection = nextSection;
        }
    };

    window.addEventListener('scroll', syncAccordionSection, {
        passive: true
    });

    window.addEventListener('resize', syncAccordionSection);

    syncAccordionSection();
}

/* =========================================================
   YIĞIM HƏYAT SIĞORTASI KALKULYATORU
   Excel-dəki 2026–2028 qaydalarının veb tətbiqi.
   ========================================================= */

const lifeSavingsMode =
    document.getElementById('life-savings-mode');
const lifeSavingsYear =
    document.getElementById('life-savings-year');

if (lifeSavingsYear) {
    lifeSavingsYear.value = String(defaultTaxYear());
}
const lifeSavingsSector =
    document.getElementById('life-savings-sector');
const lifeSavingsWorkplace =
    document.getElementById('life-savings-workplace');
const lifeSavingsUnion =
    document.getElementById('life-savings-union');
const lifeSavingsOtherDeductionType =
    document.getElementById('life-savings-other-deduction-type');
const lifeSavingsOtherDeduction =
    document.getElementById('life-savings-other-deduction');
const lifeSavingsOtherDeductionSuffix =
    document.getElementById('life-savings-other-deduction-suffix');
const lifeSavingsGrossSalary =
    document.getElementById('life-savings-gross-salary');
const lifeSavingsGrossSalaryField =
    lifeSavingsGrossSalary?.closest('.life-savings-field');
const lifeSavingsAmount =
    document.getElementById('life-savings-amount');
const lifeSavingsInsuranceAmount =
    document.getElementById('life-savings-insurance-amount');
const lifeSavingsInsuranceField =
    lifeSavingsInsuranceAmount?.closest('.life-savings-insurance-field');
const lifeSavingsAmountLabel =
    document.getElementById('life-savings-amount-label');
const lifeSavingsInsuranceAmountLabel =
    document.getElementById('life-savings-insurance-amount-label');
const lifeSavingsPrimaryLabel =
    document.getElementById('life-savings-primary-label');
const lifeSavingsPrimaryResult =
    document.getElementById('life-savings-primary-result');
const lifeSavingsInsuranceLabel =
    document.getElementById('life-savings-insurance-label');
const lifeSavingsInsuranceResult =
    document.getElementById('life-savings-insurance-result');
const lifeSavingsEmployerLabel =
    document.getElementById('life-savings-employer-label');
const lifeSavingsEmployerResult =
    document.getElementById('life-savings-employer-result');
const lifeSavingsSupergrossLabel =
    document.getElementById('life-savings-supergross-label');
const lifeSavingsSupergrossResult =
    document.getElementById('life-savings-supergross-result');
const lifeSavingsIncomeTaxResult =
    document.getElementById('life-savings-income-tax-result');
const lifeSavingsSocialResult =
    document.getElementById('life-savings-social-result');
const lifeSavingsUnemploymentResult =
    document.getElementById('life-savings-unemployment-result');
const lifeSavingsMedicalResult =
    document.getElementById('life-savings-medical-result');
const lifeSavingsInsuranceUnemploymentResult =
    document.getElementById('life-savings-insurance-unemployment-result');
const lifeSavingsInsuranceMedicalResult =
    document.getElementById('life-savings-insurance-medical-result');
const lifeSavingsUnionResult =
    document.getElementById('life-savings-union-result');
const lifeSavingsOtherDeductionResult =
    document.getElementById('life-savings-other-deduction-result');
const lifeSavingsInsuranceDeductionsResult =
    document.getElementById('life-savings-insurance-deductions-result');
const lifeSavingsDeductionsResult =
    document.getElementById('life-savings-deductions-result');
const lifeSavingsResultTitle =
    document.getElementById('life-savings-result-title');
const lifeSavingsNetResult =
    document.getElementById('life-savings-net-result');
const lifeSavingsNote =
    document.querySelector('.life-savings-note');

let lifeSavingsNetInsuranceManuallyChanged = false;

const lifeSavingsRound = (value) =>
    Math.round((Number(value) + 1e-9) * 100) / 100;

function lifeSavingsYearTaxRate(year) {
    return {
        2026: 0.03,
        2027: 0.05,
        2028: 0.07
    }[year] ?? 0.03;
}

function lifeSavingsSalaryTax(
    grossSalary,
    sector,
    year,
    totalMonthlyIncome = grossSalary,
    workplace = 'main'
) {
    const gross = Math.max(0, grossSalary);
    const monthlyIncome = Math.max(0, totalMonthlyIncome);
    const basicExemption =
        workplace === 'main' && monthlyIncome > 0 && monthlyIncome <= 2500
            ? Math.min(gross, 200)
            : 0;
    const taxableIncome = Math.max(0, gross - basicExemption);

    if (sector === 'private') {
        const lowerBandRate = lifeSavingsYearTaxRate(year);

        if (taxableIncome <= 2500) {
            return taxableIncome * lowerBandRate;
        }

        if (taxableIncome <= 8000) {
            return 2500 * lowerBandRate + (taxableIncome - 2500) * 0.10;
        }

        return 2500 * lowerBandRate + 5500 * 0.10 + (taxableIncome - 8000) * 0.14;
    }

    if (taxableIncome <= 2500) {
        return taxableIncome * 0.14;
    }

    return 2500 * 0.14 + (taxableIncome - 2500) * 0.25;
}

function lifeSavingsEmployeeSocial(grossSalary, sector) {
    const gross = Math.max(0, grossSalary);

    return sector === 'private'
        ? Math.min(gross, 200) * 0.03 + Math.max(0, gross - 200) * 0.10
        : gross * 0.03;
}

function lifeSavingsUnemployment(grossSalary) {
    return Math.max(0, grossSalary) * 0.005;
}

function lifeSavingsMedical(grossSalary, sector) {
    const gross = Math.max(0, grossSalary);
    const limit = sector === 'private' ? 2500 : 8000;

    return Math.min(gross, limit) * 0.02 + Math.max(0, gross - limit) * 0.005;
}

function lifeSavingsSalaryBreakdown(
    grossSalary,
    sector,
    year,
    unionRate,
    workplace = 'main'
) {
    const gross = Math.max(0, grossSalary);
    const incomeTax = lifeSavingsSalaryTax(
        gross,
        sector,
        year,
        gross,
        workplace
    );
    const social = lifeSavingsEmployeeSocial(gross, sector);
    const unemployment = lifeSavingsUnemployment(gross);
    const medical = lifeSavingsMedical(gross, sector);
    const union = gross * unionRate;
    const total = incomeTax + social + unemployment + medical + union;

    return {
        gross,
        incomeTax,
        social,
        unemployment,
        medical,
        union,
        total,
        net: Math.max(0, gross - total)
    };
}

function lifeSavingsBudgetAfterInsurance(
    grossSalary,
    grossInsurance,
    sector,
    year,
    unionRate,
    workplace = 'main',
    otherDeductionAmount = 0
) {
    const gross = Math.max(0, grossSalary);
    const insurance = Math.min(Math.max(0, grossInsurance), gross);
    const salaryPart = Math.max(0, gross - insurance);
    const otherDeduction = Math.min(
        gross,
        Math.max(0, Number(otherDeductionAmount) || 0)
    );
    // Vergi və DSMF sığortadan sonra qalan əmək haqqı hissəsinə,
    // işsizlik və tibbi sığorta isə bütün gross əmək haqqına tətbiq olunur.
    // 200 AZN əsas iş yeri güzəşti ümumi aylıq gəlir üzrə yoxlanılır.
    // Məsələn, 3 000 AZN gross və 500 AZN sığortada ümumi gəlir 2 500-dən
    // çox olduğu üçün 200 AZN güzəşt tətbiq edilmir: 2 500 × 3% = 75 AZN.
    const incomeTax = lifeSavingsSalaryTax(
        salaryPart,
        sector,
        year,
        gross,
        workplace
    );
    const social = lifeSavingsEmployeeSocial(salaryPart, sector);
    const salaryUnemployment = lifeSavingsUnemployment(gross);
    const salaryMedical = lifeSavingsMedical(gross, sector);
    const insuranceUnemployment = 0;
    const insuranceMedical = 0;
    // Həmkarlar ittifaqı tutulması ümumi gross əmək haqqından hesablanır.
    const union = gross * unionRate;
    const total =
        incomeTax +
        social +
        salaryUnemployment +
        salaryMedical +
        insuranceUnemployment +
        insuranceMedical +
        union +
        otherDeduction;

    return {
        incomeTax,
        social,
        salaryUnemployment,
        salaryMedical,
        insuranceUnemployment,
        insuranceMedical,
        union,
        otherDeduction,
        total,
        netCash: Math.max(
            0,
            gross -
                insurance -
                incomeTax -
                social -
                salaryUnemployment -
                salaryMedical -
                union -
                otherDeduction
        )
    };
}

function lifeSavingsSalaryGrossFromNet(
    targetNet,
    sector,
    year,
    unionRate
) {
    const target = Math.max(0, targetNet);

    if (target === 0) {
        return 0;
    }

    let low = 0;
    let high = Math.max(1000, target * 2 + 1000);

    while (
        lifeSavingsSalaryBreakdown(high, sector, year, unionRate).net < target &&
        high < 1000000000
    ) {
        high *= 2;
    }

    for (let step = 0; step < 90; step += 1) {
        const middle = (low + high) / 2;
        const net = lifeSavingsSalaryBreakdown(
            middle,
            sector,
            year,
            unionRate
        ).net;

        if (net >= target) {
            high = middle;
        } else {
            low = middle;
        }
    }

    return high;
}

function lifeSavingsBands(sector, year) {
    const lowerBandRate = lifeSavingsYearTaxRate(year);

    return sector === 'private'
        ? [
            { low: 0, high: 200, tax: 0, social: 0.03, employer: 0.22 },
            { low: 200, high: 2500, tax: lowerBandRate, social: 0.10, employer: 0.15 },
            { low: 2500, high: 8000, tax: 0.10, social: 0.10, employer: 0.15 },
            { low: 8000, high: Infinity, tax: 0.14, social: 0.10, employer: 0.11 }
        ]
        : [
            { low: 0, high: 200, tax: 0, social: 0.03, employer: 0.22 },
            { low: 200, high: 2500, tax: 0.14, social: 0.03, employer: 0.22 },
            { low: 2500, high: 8000, tax: 0.25, social: 0.03, employer: 0.22 },
            { low: 8000, high: Infinity, tax: 0.25, social: 0.03, employer: 0.22 }
        ];
}

function lifeSavingsSegmentTotal(start, end, bands, getValue) {
    if (end <= start) {
        return 0;
    }

    return bands.reduce((total, band) => {
        const overlap = Math.max(
            0,
            Math.min(end, band.high) - Math.max(start, band.low)
        );

        return total + overlap * getValue(band);
    }, 0);
}

function lifeSavingsNetInsurance(
    grossSalary,
    grossInsurance,
    sector,
    year
) {
    const salary = Math.max(0, grossSalary);
    const insurance = Math.min(Math.max(0, grossInsurance), salary);
    const start = salary - insurance;
    const bands = lifeSavingsBands(sector, year);

    // İşsizlik və tibbi sığorta net sığorta haqqına daxil deyil;
    // onlar ayrıca nəticə kimi göstərilir.
    return lifeSavingsSegmentTotal(
        start,
        salary,
        bands,
        (band) => 1 - band.tax - band.social
    );
}

function lifeSavingsGrossInsuranceFromNet(
    grossSalary,
    netInsurance,
    sector,
    year
) {
    const target = Math.max(0, netInsurance);
    let low = 0;
    let high = Math.max(0, grossSalary);

    for (let step = 0; step < 90; step += 1) {
        const middle = (low + high) / 2;
        const net = lifeSavingsNetInsurance(
            grossSalary,
            middle,
            sector,
            year
        );

        if (net >= target) {
            high = middle;
        } else {
            low = middle;
        }
    }

    return high;
}

function lifeSavingsSupergrossFromGross(
    grossSalary,
    grossInsurance,
    sector,
    year
) {
    const salary = Math.max(0, grossSalary);
    const insurance = Math.min(Math.max(0, grossInsurance), salary);

    if (sector === 'state') {
        return insurance * 1.22;
    }

    const start = salary - insurance;
    const bands = lifeSavingsBands(sector, year);

    return lifeSavingsSegmentTotal(
        start,
        salary,
        bands,
        (band) => 1 + band.employer
    );
}

function lifeSavingsGrossFromSupergross(
    grossSalary,
    supergrossInsurance,
    sector,
    year
) {
    const target = Math.max(0, supergrossInsurance);
    let low = 0;
    let high = Math.max(0, grossSalary);

    for (let step = 0; step < 90; step += 1) {
        const middle = (low + high) / 2;
        const supergross = lifeSavingsSupergrossFromGross(
            grossSalary,
            middle,
            sector,
            year
        );

        if (supergross >= target) {
            high = middle;
        } else {
            low = middle;
        }
    }

    return high;
}

function lifeSavingsMaximumGrossInsurance(grossSalary, sector) {
    // Mövcud Excel qaydasındakı maksimum qoşulma nisbəti hər iki sektor üçün
    // eyni tətbiq olunur; sektor fərqi isə tutulma dərəcələrində hesablanır.
    return lifeSavingsRound(Math.max(0, grossSalary) * 0.4643);
}

function setLifeSavingsResult(element, value) {
    if (element) {
        element.textContent = value === null
            ? '—'
            : formatSalaryAZN(lifeSavingsRound(value));
    }
}

function resetLifeSavingsDeductionDetails() {
    [
        lifeSavingsIncomeTaxResult,
        lifeSavingsSocialResult,
        lifeSavingsUnemploymentResult,
        lifeSavingsMedicalResult,
        lifeSavingsUnionResult,
        lifeSavingsInsuranceDeductionsResult
    ].forEach((element) => setLifeSavingsResult(element, null));
}

function getSelectedNetInsurance(
    grossSalary,
    sector,
    year,
    forceMaximum = false
) {
    const maximumGross = lifeSavingsMaximumGrossInsurance(
        grossSalary,
        sector
    );
    const maximumNet = lifeSavingsRound(
        lifeSavingsNetInsurance(grossSalary, maximumGross, sector, year)
    );

    if (!lifeSavingsInsuranceAmount) {
        return { maximumGross, maximumNet, selectedNet: 0 };
    }

    lifeSavingsInsuranceAmount.max = maximumNet.toFixed(2);

    const enteredNet = Math.max(
        0,
        Number(lifeSavingsInsuranceAmount.value) || 0
    );

    if (
        forceMaximum ||
        !lifeSavingsNetInsuranceManuallyChanged ||
        enteredNet > maximumNet
    ) {
        lifeSavingsInsuranceAmount.value = maximumNet.toFixed(2);
    }

    return {
        maximumGross,
        maximumNet,
        selectedNet: Math.min(
            maximumNet,
            Math.max(0, Number(lifeSavingsInsuranceAmount.value) || 0)
        )
    };
}

function updateLegacyLifeSavingsAmountLabel() {
    if (!lifeSavingsMode || !lifeSavingsAmountLabel) {
        return;
    }

    const labels = {
        'gross-salary-to-net': 'Gross əmək haqqı',
        'net-salary-to-gross': 'Net əmək haqqı',
        'gross-insurance-to-supergross': 'Gross sığorta haqqı',
        'supergross-to-gross-insurance': 'Supergross sığorta haqqı'
    };

    lifeSavingsAmountLabel.textContent =
        labels[lifeSavingsMode.value] || 'Hesablanan məbləğ';

    const isSalaryInsuranceMode =
        lifeSavingsMode.value === 'gross-salary-to-net';

    if (isSalaryInsuranceMode) {
        lifeSavingsAmountLabel.textContent = 'Aylıq gross əmək haqqı';

        if (lifeSavingsSector) {
            lifeSavingsSector.value = 'private';
            lifeSavingsSector.disabled = true;
        }

        if (lifeSavingsInsuranceAmountLabel) {
            lifeSavingsInsuranceAmountLabel.textContent =
                'Net sığorta haqqı (kartdan ayrılan məbləğ)';
        }
    } else {
        if (lifeSavingsSector) {
            lifeSavingsSector.disabled = false;
        }

        if (lifeSavingsInsuranceAmountLabel) {
            lifeSavingsInsuranceAmountLabel.textContent =
                'Gross sığorta haqqı';
        }
    }

    if (lifeSavingsGrossSalaryField) {
        lifeSavingsGrossSalaryField.hidden =
            isSalaryInsuranceMode ||
            lifeSavingsMode.value === 'net-salary-to-gross';
    }

    if (lifeSavingsInsuranceField) {
        lifeSavingsInsuranceField.hidden =
            !isSalaryInsuranceMode &&
            lifeSavingsMode.value !== 'net-salary-to-gross';
    }
}

function calculateLegacyLifeSavings() {
    if (
        !lifeSavingsMode ||
        !lifeSavingsYear ||
        !lifeSavingsSector ||
        !lifeSavingsUnion ||
        !lifeSavingsGrossSalary ||
        !lifeSavingsAmount
    ) {
        return;
    }

    const mode = lifeSavingsMode.value;
    const year = Number(lifeSavingsYear.value);
    const sector = lifeSavingsSector.value;
    const unionRate = Number(lifeSavingsUnion.value) || 0;
    const enteredAmount = Math.max(0, Number(lifeSavingsAmount.value) || 0);
    const enteredGrossSalary = Math.max(
        0,
        Number(lifeSavingsGrossSalary.value) || 0
    );
    const enteredGrossInsurance = Math.max(
        0,
        Number(lifeSavingsInsuranceAmount?.value) || 0
    );

    if (mode === 'gross-salary-to-net') {
        const grossSalary = enteredAmount;
        const sector = 'private';
        const salaryResult = lifeSavingsSalaryBreakdown(
            grossSalary,
            sector,
            year,
            unionRate
        );
        const {
            maximumGross,
            maximumNet,
            selectedNet
        } = getSelectedNetInsurance(
            grossSalary,
            sector,
            year
        );
        const selectedGross = lifeSavingsGrossInsuranceFromNet(
            grossSalary,
            selectedNet,
            sector,
            year
        );
        const selectedSupergross = lifeSavingsSupergrossFromGross(
            grossSalary,
            selectedGross,
            sector,
            year
        );
        const insuranceDeductions = Math.max(
            0,
            selectedGross - selectedNet
        );
        const netSalaryAfterInsurance = Math.max(
            0,
            salaryResult.net - selectedNet
        );

        if (lifeSavingsPrimaryLabel) {
            lifeSavingsPrimaryLabel.textContent =
                'Maksimum net sığorta haqqı';
        }
        if (lifeSavingsInsuranceLabel) {
            lifeSavingsInsuranceLabel.textContent =
                'Maksimum gross sığorta haqqı';
        }
        if (lifeSavingsEmployerLabel) {
            lifeSavingsEmployerLabel.textContent =
                'Seçilmiş gross sığorta haqqı';
        }
        if (lifeSavingsSupergrossLabel) {
            lifeSavingsSupergrossLabel.textContent =
                'Seçilmiş sığorta üçün supergross məbləğ';
        }

        setLifeSavingsResult(lifeSavingsPrimaryResult, maximumNet);
        setLifeSavingsResult(lifeSavingsInsuranceResult, maximumGross);
        setLifeSavingsResult(lifeSavingsEmployerResult, selectedGross);
        setLifeSavingsResult(
            lifeSavingsSupergrossResult,
            selectedSupergross
        );
        setLifeSavingsResult(
            lifeSavingsIncomeTaxResult,
            salaryResult.incomeTax
        );
        setLifeSavingsResult(lifeSavingsSocialResult, salaryResult.social);
        setLifeSavingsResult(
            lifeSavingsUnemploymentResult,
            salaryResult.unemployment
        );
        setLifeSavingsResult(lifeSavingsMedicalResult, salaryResult.medical);
        setLifeSavingsResult(lifeSavingsUnionResult, salaryResult.union);
        setLifeSavingsResult(
            lifeSavingsInsuranceDeductionsResult,
            insuranceDeductions
        );
        setLifeSavingsResult(
            lifeSavingsDeductionsResult,
            salaryResult.total
        );

        if (lifeSavingsResultTitle) {
            lifeSavingsResultTitle.textContent =
                'Sığortadan sonra karta keçəcək net əmək haqqı';
        }
        setLifeSavingsResult(lifeSavingsNetResult, netSalaryAfterInsurance);

        return;
    }

    let grossSalary = enteredGrossSalary;
    let salaryResult = null;
    let grossInsurance = 0;
    let insuranceResult = null;
    let supergrossResult = null;
    let primaryLabel = '';
    let primaryResult = 0;
    let insuranceLabel = '';
    let employerLabel = '';
    let deductionsResult = null;
    let resultTitle = '';
    let resultValue = 0;

    if (mode === 'gross-salary-to-net') {
        grossSalary = enteredAmount;
        salaryResult = lifeSavingsSalaryBreakdown(
            grossSalary,
            sector,
            year,
            unionRate
        );
        grossInsurance = enteredGrossInsurance;
        insuranceResult = lifeSavingsNetInsurance(
            grossSalary,
            grossInsurance,
            sector,
            year
        );
        supergrossResult = lifeSavingsSupergrossFromGross(
            grossSalary,
            grossInsurance,
            sector,
            year
        );
        primaryLabel = 'Net əmək haqqı';
        primaryResult = salaryResult.net;
        insuranceLabel = 'Net sığorta haqqı';
        employerLabel = 'Supergross sığorta haqqı';
        deductionsResult = salaryResult.total;
        resultTitle = 'İşçinin alacağı net əmək haqqı';
        resultValue = salaryResult.net;
    } else if (mode === 'net-salary-to-gross') {
        salaryResult = lifeSavingsSalaryGrossFromNet(
            enteredAmount,
            sector,
            year,
            unionRate
        );
        grossSalary = salaryResult;
        const salaryBreakdown = lifeSavingsSalaryBreakdown(
            grossSalary,
            sector,
            year,
            unionRate
        );
        grossInsurance = enteredGrossInsurance;
        insuranceResult = lifeSavingsNetInsurance(
            grossSalary,
            grossInsurance,
            sector,
            year
        );
        supergrossResult = lifeSavingsSupergrossFromGross(
            grossSalary,
            grossInsurance,
            sector,
            year
        );
        primaryLabel = 'Gross əmək haqqı';
        primaryResult = grossSalary;
        insuranceLabel = 'Net sığorta haqqı';
        employerLabel = 'Supergross sığorta haqqı';
        deductionsResult = salaryBreakdown.total;
        resultTitle = 'Hesablanan gross əmək haqqı';
        resultValue = grossSalary;
    } else if (mode === 'gross-insurance-to-supergross') {
        grossInsurance = enteredAmount;
        supergrossResult = lifeSavingsSupergrossFromGross(
            grossSalary,
            grossInsurance,
            sector,
            year
        );
        insuranceResult = lifeSavingsNetInsurance(
            grossSalary,
            grossInsurance,
            sector,
            year
        );
        primaryLabel = 'Gross sığorta haqqı';
        primaryResult = grossInsurance;
        insuranceLabel = 'Net sığorta haqqı';
        employerLabel = 'Supergross sığorta haqqı';
        resultTitle = 'Hesablanan supergross sığorta haqqı';
        resultValue = supergrossResult;
    } else {
        supergrossResult = enteredAmount;
        grossInsurance = lifeSavingsGrossFromSupergross(
            grossSalary,
            supergrossResult,
            sector,
            year
        );
        insuranceResult = lifeSavingsNetInsurance(
            grossSalary,
            grossInsurance,
            sector,
            year
        );
        primaryLabel = 'Gross sığorta haqqı';
        primaryResult = grossInsurance;
        insuranceLabel = 'Net sığorta haqqı';
        employerLabel = 'Daxil edilən supergross sığorta haqqı';
        resultTitle = 'Hesablanan gross sığorta haqqı';
        resultValue = grossInsurance;
    }

    if (lifeSavingsPrimaryLabel) {
        lifeSavingsPrimaryLabel.textContent = primaryLabel;
    }
    if (lifeSavingsPrimaryResult) {
        lifeSavingsPrimaryResult.textContent = formatSalaryAZN(primaryResult);
    }
    if (lifeSavingsInsuranceLabel) {
        lifeSavingsInsuranceLabel.textContent = insuranceLabel;
    }
    if (lifeSavingsInsuranceResult) {
        lifeSavingsInsuranceResult.textContent = formatSalaryAZN(insuranceResult);
    }
    if (lifeSavingsEmployerLabel) {
        lifeSavingsEmployerLabel.textContent = employerLabel;
    }
    if (lifeSavingsEmployerResult) {
        lifeSavingsEmployerResult.textContent = formatSalaryAZN(supergrossResult);
    }
    if (lifeSavingsSupergrossLabel) {
        lifeSavingsSupergrossLabel.textContent =
            'Supergross sığorta haqqı';
    }
    setLifeSavingsResult(lifeSavingsSupergrossResult, supergrossResult);
    resetLifeSavingsDeductionDetails();
    if (lifeSavingsDeductionsResult) {
        lifeSavingsDeductionsResult.textContent = deductionsResult === null
            ? '—'
            : formatSalaryAZN(deductionsResult);
    }
    if (lifeSavingsResultTitle) {
        lifeSavingsResultTitle.textContent = resultTitle;
    }
    if (lifeSavingsNetResult) {
        lifeSavingsNetResult.textContent = formatSalaryAZN(resultValue);
    }
}

[
    lifeSavingsMode,
    lifeSavingsYear,
    lifeSavingsSector,
    lifeSavingsUnion,
    lifeSavingsGrossSalary,
    lifeSavingsAmount,
    lifeSavingsInsuranceAmount
].forEach((element) => {
    element?.addEventListener('input', (event) => {
        if (!lifeSavingsMode) {
            return;
        }

        if (
            event.target === lifeSavingsInsuranceAmount &&
            lifeSavingsMode?.value === 'gross-salary-to-net'
        ) {
            lifeSavingsNetInsuranceManuallyChanged = true;
        }

        updateLifeSavingsAmountLabel();
        calculateLifeSavings();
    });
    element?.addEventListener('change', (event) => {
        if (!lifeSavingsMode) {
            return;
        }

        if (event.target === lifeSavingsMode) {
            lifeSavingsNetInsuranceManuallyChanged = false;
        }

        if (
            event.target === lifeSavingsInsuranceAmount &&
            lifeSavingsMode?.value === 'gross-salary-to-net'
        ) {
            lifeSavingsNetInsuranceManuallyChanged = true;
        }

        updateLifeSavingsAmountLabel();
        calculateLifeSavings();
    });
});

/*
   Bu hissənin sadələşdirilmiş interfeysi aşağıdakı yeni funksiya və
   dinləyicilərlə işə salınır.
*/

const lifeSavingsGrossInsuranceAmount =
    document.getElementById('life-savings-gross-insurance-amount');
const lifeSavingsSupergrossInsuranceAmount =
    document.getElementById('life-savings-supergross-insurance-amount');
const lifeSavingsNetInsuranceLabel =
    document.getElementById('life-savings-net-insurance-label');
const lifeSavingsGrossInsuranceLabel =
    document.getElementById('life-savings-gross-insurance-label');
const lifeSavingsSupergrossInsuranceLabel =
    document.getElementById('life-savings-supergross-insurance-label');
const lifeSavingsLimitMessage =
    document.getElementById('life-savings-limit-message');

let lifeSavingsEditedInsuranceField = null;

function lifeSavingsInputValue(element) {
    return Math.max(0, Number(element?.value) || 0);
}

function updateLifeSavingsOtherDeductionSuffix() {
    if (lifeSavingsOtherDeductionSuffix) {
        lifeSavingsOtherDeductionSuffix.textContent =
            lifeSavingsOtherDeductionType?.value === 'percent'
                ? '%'
                : 'AZN';
    }
}

function lifeSavingsOtherDeductionValue(grossSalary) {
    const gross = Math.max(0, grossSalary);
    const entered = lifeSavingsInputValue(lifeSavingsOtherDeduction);
    const amount = lifeSavingsOtherDeductionType?.value === 'percent'
        ? gross * entered / 100
        : entered;

    return Math.min(gross, Math.max(0, amount));
}

function updateLifeSavingsInsuranceRequiredState() {
    const fields = [
        lifeSavingsInsuranceAmount,
        lifeSavingsGrossInsuranceAmount,
        lifeSavingsSupergrossInsuranceAmount
    ];
    const salaryEntered = lifeSavingsInputValue(lifeSavingsAmount) > 0;
    const insuranceEntered = fields.some((field) =>
        String(field?.value || '').trim() !== ''
    );

    lifeSavingsAmount?.classList.toggle(
        'life-savings-input-required',
        !salaryEntered
    );

    fields.forEach((field) => {
        field?.classList.toggle(
            'life-savings-input-required',
            salaryEntered && !insuranceEntered
        );
    });
}

function updateLifeSavingsNote() {
    if (!lifeSavingsNote) {
        return;
    }

    const salaryEntered = lifeSavingsInputValue(lifeSavingsAmount) > 0;
    const hasEnteredInsuranceAmount = [
        lifeSavingsInsuranceAmount,
        lifeSavingsGrossInsuranceAmount,
        lifeSavingsSupergrossInsuranceAmount
    ].some((field) => String(field?.value || '').trim() !== '');

    lifeSavingsNote.classList.toggle(
        'is-hidden',
        !salaryEntered || hasEnteredInsuranceAmount
    );
}

function lifeSavingsWriteInput(element, value, preserveActive = false) {
    if (element && !(preserveActive && document.activeElement === element)) {
        element.value = lifeSavingsRound(value).toFixed(2);
    }
}

function lifeSavingsSetMaximumPlaceholder(element, maximum) {
    if (element) {
        element.placeholder = `Maks. ${formatSalaryAZN(maximum)}`;
    }
}

function lifeSavingsSetLimitMessage(isExceeded, source = null) {
    const fields = {
        net: lifeSavingsInsuranceAmount,
        gross: lifeSavingsGrossInsuranceAmount,
        supergross: lifeSavingsSupergrossInsuranceAmount
    };

    Object.values(fields).forEach((field) => {
        field?.classList.remove('life-savings-input-error');
        field?.removeAttribute('aria-invalid');
    });

    const invalidField = fields[source];
    if (isExceeded && invalidField) {
        invalidField.classList.add('life-savings-input-error');
        invalidField.setAttribute('aria-invalid', 'true');
    }

    if (lifeSavingsLimitMessage) {
        lifeSavingsLimitMessage.textContent = isExceeded
            ? 'Maksimal həddən çox məbləğ daxil edilə bilməz.'
            : '';
    }
}

function updateLifeSavingsAmountLabel() {
    if (lifeSavingsSector) {
        lifeSavingsSector.disabled = false;
    }
}

function calculateLifeSavings(options = {}) {
    if (
        !lifeSavingsYear ||
        !lifeSavingsUnion ||
        !lifeSavingsAmount ||
        !lifeSavingsInsuranceAmount ||
        !lifeSavingsGrossInsuranceAmount ||
        !lifeSavingsSupergrossInsuranceAmount
    ) {
        return;
    }

    const preserveActive = options.preserveActive === true;
    const grossSalary = lifeSavingsInputValue(lifeSavingsAmount);
    const sector = lifeSavingsSector?.value || 'private';
    const workplace = lifeSavingsWorkplace?.value || 'main';
    const year = Number(lifeSavingsYear.value);
    const unionRate = Number(lifeSavingsUnion.value) || 0;
    const otherDeduction = lifeSavingsOtherDeductionValue(grossSalary);
    const salaryResult = lifeSavingsSalaryBreakdown(
        grossSalary,
        sector,
        year,
        unionRate,
        workplace
    );
    const maximumGross = lifeSavingsMaximumGrossInsurance(
        grossSalary,
        sector
    );
    const maximumNet = lifeSavingsRound(
        lifeSavingsNetInsurance(grossSalary, maximumGross, sector, year)
    );
    const maximumSupergross = lifeSavingsRound(
        lifeSavingsSupergrossFromGross(
            grossSalary,
            maximumGross,
            sector,
            year
        )
    );
    const activeId = document.activeElement?.id;
    const source = options.source || (activeId === 'life-savings-insurance-amount'
        ? 'net'
        : activeId === 'life-savings-gross-insurance-amount'
            ? 'gross'
            : activeId === 'life-savings-supergross-insurance-amount'
                ? 'supergross'
                : lifeSavingsEditedInsuranceField);

    let selectedNet = maximumNet;
    let selectedGross = maximumGross;
    let selectedSupergross = maximumSupergross;
    let isExceeded = false;

    if (source === 'net') {
        selectedNet = lifeSavingsInputValue(lifeSavingsInsuranceAmount);
        isExceeded = selectedNet > maximumNet;
        selectedNet = Math.min(selectedNet, maximumNet);
        selectedGross = lifeSavingsGrossInsuranceFromNet(
            grossSalary,
            selectedNet,
            sector,
            year
        );
        selectedSupergross = lifeSavingsSupergrossFromGross(
            grossSalary,
            selectedGross,
            sector,
            year
        );
    } else if (source === 'gross') {
        selectedGross = lifeSavingsInputValue(
            lifeSavingsGrossInsuranceAmount
        );
        isExceeded = selectedGross > maximumGross;
        selectedGross = Math.min(selectedGross, maximumGross);
        selectedNet = lifeSavingsNetInsurance(
            grossSalary,
            selectedGross,
            sector,
            year
        );
        selectedSupergross = lifeSavingsSupergrossFromGross(
            grossSalary,
            selectedGross,
            sector,
            year
        );
    } else if (source === 'supergross') {
        selectedSupergross = lifeSavingsInputValue(
            lifeSavingsSupergrossInsuranceAmount
        );
        isExceeded = selectedSupergross > maximumSupergross;
        selectedSupergross = Math.min(
            selectedSupergross,
            maximumSupergross
        );
        selectedGross = lifeSavingsGrossFromSupergross(
            grossSalary,
            selectedSupergross,
            sector,
            year
        );
        selectedNet = lifeSavingsNetInsurance(
            grossSalary,
            selectedGross,
            sector,
            year
        );
    }

    const budgetResult = lifeSavingsBudgetAfterInsurance(
        grossSalary,
        selectedGross,
        sector,
        year,
        unionRate,
        workplace,
        otherDeduction
    );

    lifeSavingsInsuranceAmount.max = maximumNet.toFixed(2);
    lifeSavingsGrossInsuranceAmount.max = maximumGross.toFixed(2);
    lifeSavingsSupergrossInsuranceAmount.max =
        maximumSupergross.toFixed(2);

    lifeSavingsSetMaximumPlaceholder(lifeSavingsInsuranceAmount, maximumNet);
    lifeSavingsSetMaximumPlaceholder(
        lifeSavingsGrossInsuranceAmount,
        maximumGross
    );
    lifeSavingsSetMaximumPlaceholder(
        lifeSavingsSupergrossInsuranceAmount,
        maximumSupergross
    );

    // İlkin görünüşdə maksimum rəqəmləri xanaya yazmırıq. Onlar yalnız
    // solğun placeholder kimi göstərilir; istifadəçi hansı istiqaməti
    // seçirsə, digər iki xana həmin seçimin nəticəsi ilə yenilənir.
    if (source) {
        lifeSavingsWriteInput(
            lifeSavingsInsuranceAmount,
            selectedNet,
            preserveActive
        );
        lifeSavingsWriteInput(
            lifeSavingsGrossInsuranceAmount,
            selectedGross,
            preserveActive
        );
        lifeSavingsWriteInput(
            lifeSavingsSupergrossInsuranceAmount,
            selectedSupergross,
            preserveActive
        );
    }
    // Xana fokusda ikən artıq məbləğ qırmızı görünür. Xana tərk ediləndə
    // dəyər maksimuma qaytarılır və xəbərdarlıq avtomatik silinir.
    lifeSavingsSetLimitMessage(
        isExceeded && preserveActive,
        source
    );
    updateLifeSavingsInsuranceRequiredState();

    setLifeSavingsResult(
        lifeSavingsIncomeTaxResult,
        budgetResult.incomeTax
    );
    setLifeSavingsResult(lifeSavingsSocialResult, budgetResult.social);
    setLifeSavingsResult(
        lifeSavingsUnemploymentResult,
        budgetResult.salaryUnemployment
    );
    setLifeSavingsResult(lifeSavingsMedicalResult, budgetResult.salaryMedical);
    setLifeSavingsResult(
        lifeSavingsInsuranceUnemploymentResult,
        budgetResult.insuranceUnemployment
    );
    setLifeSavingsResult(
        lifeSavingsInsuranceMedicalResult,
        budgetResult.insuranceMedical
    );
    setLifeSavingsResult(lifeSavingsUnionResult, budgetResult.union);
    setLifeSavingsResult(
        lifeSavingsOtherDeductionResult,
        budgetResult.otherDeduction
    );
    setLifeSavingsResult(
        lifeSavingsDeductionsResult,
        budgetResult.total
    );

    if (lifeSavingsResultTitle) {
        lifeSavingsResultTitle.textContent =
            'Sığortadan sonra karta köçürüləcək net əmək haqqı';
    }
    setLifeSavingsResult(
        lifeSavingsNetResult,
        budgetResult.netCash
    );
    updateLifeSavingsNote();
}

function resetLifeSavingsInsuranceInputs() {
    [
        lifeSavingsInsuranceAmount,
        lifeSavingsGrossInsuranceAmount,
        lifeSavingsSupergrossInsuranceAmount
    ].forEach((field) => {
        if (!field) {
            return;
        }

        field.value = '';
        delete field.dataset.lifeSavingsPreviousValue;
    });

    lifeSavingsEditedInsuranceField = null;
    lifeSavingsSetLimitMessage(false);
    updateLifeSavingsNote();
}

[
    [lifeSavingsAmount, null],
    [lifeSavingsWorkplace, 'preserve'],
    [lifeSavingsYear, 'preserve'],
    [lifeSavingsUnion, 'preserve'],
    [lifeSavingsOtherDeductionType, 'preserve'],
    [lifeSavingsOtherDeduction, 'preserve'],
    [lifeSavingsInsuranceAmount, 'net'],
    [lifeSavingsGrossInsuranceAmount, 'gross'],
    [lifeSavingsSupergrossInsuranceAmount, 'supergross']
].forEach(([element, source]) => {
    ['input', 'change', 'blur'].forEach((eventName) => {
        element?.addEventListener(eventName, () => {
            if (
                element === lifeSavingsAmount ||
                element === lifeSavingsWorkplace
            ) {
                resetLifeSavingsInsuranceInputs();
            }

            if (
                eventName === 'blur' &&
                element.value === '' &&
                element.dataset.lifeSavingsPreviousValue
            ) {
                element.value = element.dataset.lifeSavingsPreviousValue;
            }

            if (source !== 'preserve') {
                lifeSavingsEditedInsuranceField = source;
            }
            if (element === lifeSavingsOtherDeductionType) {
                updateLifeSavingsOtherDeductionSuffix();
            }
            calculateLifeSavings({
                preserveActive: eventName === 'input',
                source: source === 'preserve' ? null : source
            });

            if (element === lifeSavingsWorkplace) {
                resetLifeSavingsInsuranceInputs();
            }
        });
    });
});

[
    lifeSavingsInsuranceAmount,
    lifeSavingsGrossInsuranceAmount,
    lifeSavingsSupergrossInsuranceAmount
].forEach((element) => {
    element?.addEventListener('focus', () => {
        if (element.value) {
            element.dataset.lifeSavingsPreviousValue = element.value;
            element.value = '';
        }
    });

    // Bəzi brauzerlərdə və mobil klaviaturalarda seçilmiş mətnin üzərinə
    // yazmaq əvəzinə yeni rəqəm mövcud dəyərin sonuna əlavə oluna bilər.
    // İlk rəqəm daxil ediləndə əvvəlki hesablanmış dəyəri təmizləyirik.
});

lifeSavingsAmount?.addEventListener('focus', () => {
    if (
        lifeSavingsAmount.value !== '' &&
        Number(lifeSavingsAmount.value) === 0
    ) {
        lifeSavingsAmount.dataset.lifeSavingsPreviousValue =
            lifeSavingsAmount.value;
        lifeSavingsAmount.value = '';
    }
});

lifeSavingsAmount?.addEventListener('blur', () => {
    if (lifeSavingsAmount.value === '') {
        lifeSavingsAmount.value =
            lifeSavingsAmount.dataset.lifeSavingsPreviousValue || '0.00';
    }
    calculateLifeSavings();
});

updateLifeSavingsAmountLabel();
updateLifeSavingsOtherDeductionSuffix();
calculateLifeSavings();

/* =========================================
   İDXAL MALLARININ HESABLANMASI
   ========================================= */

const importCustomsCurrency =
    document.getElementById('import-customs-currency');
const importCustomsDate =
    document.getElementById('import-customs-date');
const importCustomsExcelFile =
    document.getElementById('import-customs-excel-file');
const importCustomsExcelExport =
    document.querySelector('[data-export-import-excel]');
const importCustomsExcelStatus =
    document.getElementById('import-customs-excel-status');
const importCustomsRate =
    document.getElementById('import-customs-rate');
const importCustomsProducts =
    document.getElementById('import-customs-products');
const importCustomsTransport =
    document.getElementById('import-customs-transport');
const importCustomsTransportCurrency =
    document.getElementById('import-customs-transport-currency');
const importCustomsTransportRate =
    document.getElementById('import-customs-transport-rate');
const importCustomsTransportAZN =
    document.getElementById('import-customs-transport-azn');
const importCustomsTransportAZNValue =
    document.querySelector('[data-import-transport-azn-value]');
const importCustomsAllocationMethod =
    document.getElementById('import-customs-allocation-method');
const importCustomsOther =
    document.getElementById('import-customs-other');
const importCustomsOtherCurrency =
    document.getElementById('import-customs-other-currency');
const importCustomsOtherRate =
    document.getElementById('import-customs-other-rate');
const importCustomsOtherAZN =
    document.getElementById('import-customs-other-azn');
const importCustomsOtherAZNValue =
    document.querySelector('[data-import-other-azn-value]');
const importCustomsOtherAllocationMethod =
    document.getElementById('import-customs-other-allocation-method');
const importCustomsOrderAZNResult =
    document.getElementById('import-customs-order-azn-result');
const importCustomsTransportAZNResult =
    document.getElementById('import-customs-transport-azn-result');
const importCustomsOtherAZNResult =
    document.getElementById('import-customs-other-azn-result');
const importCustomsCollectionResult =
    document.getElementById('import-customs-collection-result');
const importCustomsDutyAmountResult =
    document.getElementById('import-customs-duty-amount-result');
const importCustomsValueResult =
    document.getElementById('import-customs-value-result');
const importCustomsDutyResult =
    document.getElementById('import-customs-duty-result');
const importCustomsVATResult =
    document.getElementById('import-customs-vat-result');

function importCustomsNumber(element) {
    return Math.max(0, Number(element?.value) || 0);
}

function calculateImportCustomsCollection(invoiceAZNTotal) {
    if (invoiceAZNTotal <= 0) {
        return null;
    }

    if (invoiceAZNTotal <= 1000) {
        return 15;
    }
    if (invoiceAZNTotal <= 10000) {
        return 60;
    }
    if (invoiceAZNTotal <= 50000) {
        return 120;
    }
    if (invoiceAZNTotal <= 100000) {
        return 200;
    }
    if (invoiceAZNTotal <= 500000) {
        return 300;
    }
    if (invoiceAZNTotal <= 1000000) {
        return 600;
    }
    return 1000;
}

function formatImportCustomsNumber(value) {
    return new Intl.NumberFormat('az-AZ', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(Math.max(0, value));
}

function clearImportCustomsResults() {
    [
        importCustomsValueResult,
        importCustomsDutyAmountResult,
        importCustomsDutyResult,
        importCustomsVATResult
    ].forEach((element) => {
        if (element) {
            element.textContent = '—';
        }
    });
}

function updateImportCustomsCurrencyLabels() {
    const currency = importCustomsCurrency?.value || 'USD';

    document.querySelectorAll(
        '#import-customs-calculator-panel [data-import-currency]'
    ).forEach((label) => {
        label.textContent = currency;
    });
}

function updateImportCustomsWeightFields() {
    const useWeight = importCustomsAllocationMethod?.value === 'weight';

    importCustomsProductRows().forEach((row) => {
        const field = row.querySelector('.import-customs-weight-field');
        const input = row.querySelector('[data-import-weight]');
        const invoice = row.querySelector('[data-import-invoice]');
        const invoiceValue = importCustomsNumber(invoice);
        if (field && input) {
            field.hidden = false;
            field.classList.toggle('is-disabled', !useWeight);
            field.classList.toggle(
                'is-required',
                useWeight && invoiceValue > 0 && importCustomsNumber(input) <= 0
            );
            input.disabled = !useWeight;
        }
    });
}

function importCustomsProductRows() {
    return Array.from(
        importCustomsProducts?.querySelectorAll('[data-product-row]') || []
    );
}

function updateImportCustomsProductValues(exchangeRate) {
    importCustomsProductRows().forEach((row) => {
        const invoice = importCustomsNumber(
            row.querySelector('[data-import-invoice]')
        );
        const output = row.querySelector('[data-import-invoice-azn]');
        const outputValue = row.querySelector('[data-import-invoice-azn-value]');
        const displayValue = invoice > 0 && exchangeRate > 0
            ? formatImportCustomsAZN(invoice * exchangeRate)
            : '—';

        if (outputValue) {
            outputValue.textContent = displayValue;
        } else if (output) {
            output.textContent = displayValue;
        }
    });
}

function updateImportCustomsProductActionButtons() {
    const rows = importCustomsProductRows();

    rows.forEach((row, index) => {
        const actions = row.querySelector('.import-customs-product-actions');
        if (!actions) {
            return;
        }

        actions.innerHTML = '';

        if (index > 0) {
            const removeButton = document.createElement('button');
            removeButton.className = 'import-customs-remove-product';
            removeButton.type = 'button';
            removeButton.dataset.removeProduct = '';
            removeButton.setAttribute('aria-label', `${index + 1}-ci malı sil`);
            removeButton.textContent = '−';
            actions.append(removeButton);
        }

        if (index === rows.length - 1) {
            const addButton = document.createElement('button');
            addButton.className = 'import-customs-add-product';
            addButton.type = 'button';
            addButton.dataset.addProduct = '';
            addButton.setAttribute('aria-label', `${index + 2}-ci mal əlavə et`);
            addButton.textContent = '+';
            actions.append(addButton);
        }
    });
}

function removeImportCustomsProductRow(row) {
    const rows = importCustomsProductRows();
    if (!row || rows.length <= 1) {
        return;
    }

    row.remove();
    updateImportCustomsProductActionButtons();
    calculateImportCustoms();
}

function addImportCustomsProductRow() {
    if (!importCustomsProducts) {
        return;
    }

    const rows = importCustomsProductRows();
    const index = rows.length + 1;
    const previousAddButton = importCustomsProducts.querySelector(
        '[data-add-product]'
    );

    previousAddButton?.remove();

    const row = document.createElement('div');
    row.className = 'import-customs-product-row';
    row.dataset.productRow = '';
    row.innerHTML = `
        <div class="form-group">
            <label for="import-customs-invoice-${index}">Malın invoys dəyəri</label>
            <div class="import-customs-money-input">
                <input id="import-customs-invoice-${index}" class="import-customs-invoice" data-import-invoice type="number" min="0" step="0.01" placeholder="0.00" inputmode="decimal">
                <span class="import-customs-product-currency" data-import-currency aria-hidden="true">USD</span>
            </div>
        </div>
        <div class="form-group">
            <label for="import-customs-invoice-azn-${index}">Manatla dəyər</label>
            <div class="import-customs-output import-customs-product-value" id="import-customs-invoice-azn-${index}" data-import-invoice-azn>
                <span data-import-invoice-azn-value>—</span>
                <span class="import-customs-product-icon" aria-label="manat">₼</span>
            </div>
        </div>
        <div class="form-group">
            <label for="import-customs-duty-rate-${index}">Gömrük rüsumu</label>
            <div class="import-customs-rate-input">
                <input id="import-customs-duty-rate-${index}" class="import-customs-duty-rate" data-import-duty-rate type="number" min="0" step="0.01" placeholder="0.00" inputmode="decimal">
                <span>%</span>
            </div>
        </div>
        <div class="form-group import-customs-weight-field">
            <label for="import-customs-weight-${index}">Malın çəkisi (kq)</label>
            <input id="import-customs-weight-${index}" class="import-customs-weight" data-import-weight type="number" min="0" step="0.01" placeholder="0.00" inputmode="decimal">
        </div>
        <div class="import-customs-product-actions"></div>
    `;

    importCustomsProducts.append(row);
    updateImportCustomsProductActionButtons();
    updateImportCustomsWeightFields();
    updateImportCustomsCurrencyLabels();
    calculateImportCustoms();
}

function normalizeCbarRateDate(dateValue) {
    const value = String(dateValue || '').trim();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
        return null;
    }

    const parsedDate = new Date(`${value}T12:00:00Z`);
    return !Number.isNaN(parsedDate.getTime()) &&
        parsedDate.toISOString().slice(0, 10) === value
        ? value
        : null;
}

function getCbarRateDateCandidates(dateValue) {
    const normalizedDate = normalizeCbarRateDate(dateValue);
    if (!normalizedDate) {
        throw new Error('Məzənnə tarixi düzgün deyil');
    }

    const requestedDate = new Date(`${normalizedDate}T12:00:00Z`);
    return Array.from({ length: 8 }, (_, offset) => {
        const lookupDate = new Date(requestedDate);
        lookupDate.setUTCDate(lookupDate.getUTCDate() - offset);
        return {
            offset,
            date: lookupDate.toISOString().slice(0, 10)
        };
    });
}

function getConnectedRateDateHint(rateDate, requestedDate) {
    const effectiveDate =
        normalizeCbarRateDate(rateDate) ||
        normalizeCbarRateDate(requestedDate);
    if (!effectiveDate) {
        return '';
    }

    const [year, month, day] = effectiveDate.split('-');
    const formattedDate = `${day}.${month}.${year}`;
    return effectiveDate === requestedDate
        ? `Məzənnə ${formattedDate} tarixinə aiddir.`
        : `Seçilmiş tarixdə məzənnə dərc olunmadığı üçün ${formattedDate} tarixinə aid son məzənnə tətbiq edilib.`;
}

const cbarRateFetchTimeoutMs = 7000;

async function fetchCbarRateUrl(
    url,
    options = {},
    readResponse = async (response) => response
) {
    const controller = typeof AbortController === 'function'
        ? new AbortController()
        : null;
    let timeoutId;
    const timeout = new Promise((resolve, reject) => {
        timeoutId = setTimeout(() => {
            controller?.abort();
            reject(new Error('Məzənnə mənbəyi vaxtında cavab vermədi'));
        }, cbarRateFetchTimeoutMs);
    });

    try {
        const response = await Promise.race([
            fetch(url, {
                ...options,
                ...(controller ? { signal: controller.signal } : {})
            }),
            timeout
        ]);
        return await Promise.race([
            Promise.resolve(readResponse(response)),
            timeout
        ]);
    } finally {
        clearTimeout(timeoutId);
    }
}

function importCustomsOfficialRateUrl(dateValue) {
    const [year, month, day] = String(dateValue).split('-');
    return `https://cbar.az/currencies/${day}.${month}.${year}.xml`;
}

async function getImportCustomsOfficialRate(dateValue, currencyCode) {
    const dateCandidates = getCbarRateDateCandidates(dateValue);
    const results = await Promise.all(
        dateCandidates.map(async ({ offset, date }) => {
            try {
                return await fetchCbarRateUrl(
                    importCustomsOfficialRateUrl(date),
                    { cache: 'no-store' },
                    async (response) => {
                        if (!response.ok) {
                            return null;
                        }

                        const xml = await response.text();
                        const documentXml = new DOMParser().parseFromString(
                            xml,
                            'application/xml'
                        );
                        if (documentXml.querySelector('parsererror')) {
                            return null;
                        }

                        const selectedCurrency = Array.from(
                            documentXml.querySelectorAll('Valute')
                        ).find((item) =>
                            String(item.getAttribute('Code') || '').toUpperCase() === currencyCode
                        );
                        const nominal = Number(
                            selectedCurrency?.querySelector('Nominal')?.textContent
                                ?.trim()
                                ?.replace(',', '.') || 1
                        );
                        const value = Number(
                            selectedCurrency?.querySelector('Value')?.textContent
                                ?.trim()
                                ?.replace(',', '.')
                        );
                        const ratePerUnit = value / nominal;

                        return selectedCurrency &&
                            Number.isFinite(nominal) &&
                            nominal > 0 &&
                            Number.isFinite(ratePerUnit) &&
                            ratePerUnit > 0
                            ? { offset, ratePerUnit, rateDate: date, source: 'cbar-official' }
                            : null;
                    }
                );
            } catch (error) {
                return null;
            }
        })
    );

    const nearestRate = results
        .filter(Boolean)
        .sort((first, second) => first.offset - second.offset)[0];

    if (!nearestRate) {
        throw new Error('AMB üzrə valyuta məzənnəsi tapılmadı');
    }
    return nearestRate;
}

function importCustomsMirrorRateUrl(dateValue) {
    return `https://cdn.jsdelivr.net/gh/AllRates-Today/central-bank-exchange-rates@main/data/cbar/daily/${dateValue}.json`;
}

async function getImportCustomsMirrorRate(dateValue, currencyCode) {
    const dateCandidates = getCbarRateDateCandidates(dateValue);
    const results = await Promise.all(
        dateCandidates.map(async ({ offset, date }) => {
            try {
                return await fetchCbarRateUrl(
                    importCustomsMirrorRateUrl(date),
                    { cache: 'no-store' },
                    async (response) => {
                        if (!response.ok) {
                            return null;
                        }

                        const data = await response.json();
                        const selectedRate = (Array.isArray(data.rates) ? data.rates : []).find((item) =>
                            String(item.base || '').toUpperCase() === currencyCode &&
                            String(item.quote || '').toUpperCase() === 'AZN' &&
                            String(item.type || '').toLowerCase() === 'reference'
                        );
                        const ratePerUnit = Number(selectedRate?.value);

                        return Number.isFinite(ratePerUnit) && ratePerUnit > 0
                            ? { offset, ratePerUnit, rateDate: date, source: 'cbar-mirror' }
                            : null;
                    }
                );
            } catch (error) {
                return null;
            }
        })
    );

    const nearestRate = results
        .filter(Boolean)
        .sort((first, second) => first.offset - second.offset)[0];

    if (!nearestRate) {
        throw new Error('AMB ehtiyat məzənnə mənbəyində valyuta tapılmadı');
    }
    return nearestRate;
}

const connectedRateCachePrefix = 'best-think-cbar-rate:v2:';
const importCustomsRateRequestIds = new WeakMap();

function getConnectedCbarCachedRate(dateValue, currencyCode) {
    try {
        const cacheKey = `${connectedRateCachePrefix}${dateValue}:${currencyCode}`;
        const cached = JSON.parse(sessionStorage.getItem(cacheKey) || 'null');
        const ratePerUnit = Number(cached?.ratePerUnit);
        const rateDate = normalizeCbarRateDate(cached?.rateDate);
        return Number.isFinite(ratePerUnit) && ratePerUnit > 0 && rateDate
            ? { ratePerUnit, rateDate, source: cached.source || 'session-cache' }
            : null;
    } catch (error) {
        return null;
    }
}

function setConnectedCbarCachedRate(dateValue, currencyCode, rateData) {
    try {
        const cacheKey = `${connectedRateCachePrefix}${dateValue}:${currencyCode}`;
        sessionStorage.setItem(cacheKey, JSON.stringify(rateData));
    } catch (error) {
        // Keş əlçatan olmadıqda sorğu və hesablama normal davam edir.
    }
}

async function getConnectedCbarRate(dateValue, selectedCurrency) {
    const requestedDate = normalizeCbarRateDate(dateValue);
    const currencyCode = String(selectedCurrency || '').trim().toUpperCase();
    if (!requestedDate || !currencyCode) {
        throw new Error('Məzənnə tarixi və valyuta düzgün göstərilməyib');
    }

    const cacheKey = `${currencyCode}:${requestedDate}`;
    const cachedRate = getConnectedCbarCachedRate(requestedDate, currencyCode);
    if (cachedRate) {
        return cachedRate;
    }

    const existingRequest = connectedCbarRateRequests.get(cacheKey);
    if (existingRequest) {
        return existingRequest;
    }

    const request = (async () => {
        let rateData;
        try {
            rateData = await getImportCustomsMirrorRate(requestedDate, currencyCode);
        } catch (mirrorError) {
            try {
                rateData = await getImportCustomsOfficialRate(requestedDate, currencyCode);
            } catch (officialError) {
                const data = await getWorkerRate(requestedDate, currencyCode);
                const workerRateDate =
                    normalizeCbarRateDate(data.rateDate) ||
                    normalizeCbarRateDate(data.date);
                const workerRateOffset = workerRateDate
                    ? (
                        new Date(`${requestedDate}T12:00:00Z`).getTime() -
                        new Date(`${workerRateDate}T12:00:00Z`).getTime()
                    ) / 86400000
                    : 0;

                if (workerRateOffset < 0 || workerRateOffset > 7) {
                    throw new Error('API məzənnəni başqa tarix üçün qaytardı');
                }

                rateData = {
                    ratePerUnit: Number(data.ratePerUnit),
                    rateDate: workerRateDate ||
                        requestedDate,
                    source: 'best-think-api'
                };
            }
        }

        const ratePerUnit = Number(rateData?.ratePerUnit);
        const rateDate =
            normalizeCbarRateDate(rateData?.rateDate) ||
            requestedDate;
        if (!Number.isFinite(ratePerUnit) || ratePerUnit <= 0) {
            throw new Error('Məzənnə məlumatı düzgün əldə olunmadı');
        }

        const validatedRate = {
            ratePerUnit,
            rateDate,
            source: rateData.source || 'cbar'
        };
        setConnectedCbarCachedRate(requestedDate, currencyCode, validatedRate);
        return validatedRate;
    })();

    connectedCbarRateRequests.set(cacheKey, request);
    try {
        return await request;
    } finally {
        if (connectedCbarRateRequests.get(cacheKey) === request) {
            connectedCbarRateRequests.delete(cacheKey);
        }
    }
}

async function loadImportCustomsConnectedRate(
    dateInput,
    currencyInput,
    rateInput,
    errorLabel
) {
    if (!dateInput || !currencyInput || !rateInput) {
        return;
    }

    const requestId = (importCustomsRateRequestIds.get(rateInput) || 0) + 1;
    importCustomsRateRequestIds.set(rateInput, requestId);
    const requestedDate = dateInput.value;
    const requestedCurrency = String(currencyInput.value || '').toUpperCase();
    const isCurrentRequest = () =>
        importCustomsRateRequestIds.get(rateInput) === requestId &&
        dateInput.value === requestedDate &&
        String(currencyInput.value || '').toUpperCase() === requestedCurrency;

    rateInput.title = '';
    if (requestedCurrency === 'AZN') {
        rateInput.value = '1.0000';
        rateInput.readOnly = true;
        calculateImportCustoms();
        return;
    }

    if (!requestedDate) {
        rateInput.value = '';
        rateInput.readOnly = true;
        calculateImportCustoms();
        return;
    }

    rateInput.value = '';
    rateInput.readOnly = true;
    calculateImportCustoms();
    try {
        const rateData = await getConnectedCbarRate(
            requestedDate,
            requestedCurrency
        );
        if (!isCurrentRequest()) {
            return;
        }

        rateInput.value = rateData.ratePerUnit.toFixed(4);
        rateInput.title = getConnectedRateDateHint(
            rateData.rateDate,
            requestedDate
        );
    } catch (error) {
        if (!isCurrentRequest()) {
            return;
        }
        console.error(`${errorLabel} məzənnə xətası:`, error);
        rateInput.readOnly = false;
    }

    calculateImportCustoms();
}

async function loadImportCustomsRate() {
    return loadImportCustomsConnectedRate(
        importCustomsDate,
        importCustomsCurrency,
        importCustomsRate,
        'İdxal kalkulyatoru'
    );
}

async function loadImportCustomsTransportRate() {
    return loadImportCustomsConnectedRate(
        importCustomsDate,
        importCustomsTransportCurrency,
        importCustomsTransportRate,
        'Nəqliyyat'
    );
}

async function loadImportCustomsOtherRate() {
    return loadImportCustomsConnectedRate(
        importCustomsDate,
        importCustomsOtherCurrency,
        importCustomsOtherRate,
        'Digər xərclər üçün'
    );
}

function calculateImportCustoms() {
    if (
        !importCustomsCurrency ||
        !importCustomsRate ||
        !importCustomsProducts ||
        !importCustomsTransport ||
        !importCustomsOther ||
        !importCustomsTransportRate ||
        !importCustomsAllocationMethod ||
        !importCustomsOtherRate
    ) {
        return;
    }

    const products = importCustomsProductRows().map((row) => ({
        invoice: importCustomsNumber(row.querySelector('[data-import-invoice]')),
        dutyRate: importCustomsNumber(row.querySelector('[data-import-duty-rate]')),
        weight: importCustomsNumber(row.querySelector('[data-import-weight]'))
    }));
    const invoiceTotal = products.reduce(
        (total, product) => total + product.invoice,
        0
    );
    const transport = importCustomsNumber(importCustomsTransport);
    const other = importCustomsNumber(importCustomsOther);
    const exchangeRate = importCustomsNumber(importCustomsRate);
    const transportExchangeRate = importCustomsNumber(importCustomsTransportRate);
    const otherExchangeRate = importCustomsNumber(importCustomsOtherRate);
    const invoiceOtherTotal = invoiceTotal + other;
    const transportAZN = transport * transportExchangeRate;
    const invoiceAZNTotal = invoiceTotal * exchangeRate;
    const otherAZN = other * otherExchangeRate;
    const foreignTotal = invoiceOtherTotal + transport;
    const customsCollection = calculateImportCustomsCollection(invoiceAZNTotal);
    const transportAllocationMethod = importCustomsAllocationMethod.value;
    const otherAllocationMethod = importCustomsOtherAllocationMethod.value;
    const totalProductWeight = products.reduce(
        (total, product) => total + product.weight,
        0
    );

    updateImportCustomsProductValues(exchangeRate);

    if (importCustomsTransportAZN) {
        const displayValue = transport > 0 && transportExchangeRate > 0
            ? formatImportCustomsAZN(transportAZN)
            : '—';
        if (importCustomsTransportAZNValue) {
            importCustomsTransportAZNValue.textContent = displayValue;
        } else {
            importCustomsTransportAZN.textContent = displayValue;
        }
    }

    if (importCustomsOtherAZN) {
        const displayValue = other > 0 && otherExchangeRate > 0
            ? formatImportCustomsAZN(otherAZN)
            : '—';
        if (importCustomsOtherAZNValue) {
            importCustomsOtherAZNValue.textContent = displayValue;
        } else {
            importCustomsOtherAZN.textContent = displayValue;
        }
    }

    if (importCustomsOrderAZNResult) {
        importCustomsOrderAZNResult.textContent = invoiceTotal > 0 && exchangeRate > 0
            ? formatImportCustomsAmount(invoiceAZNTotal)
            : '—';
    }

    if (importCustomsTransportAZNResult) {
        importCustomsTransportAZNResult.textContent = transport > 0 && transportExchangeRate > 0
            ? formatImportCustomsAmount(transportAZN)
            : '—';
    }

    if (importCustomsOtherAZNResult) {
        importCustomsOtherAZNResult.textContent = other > 0 && otherExchangeRate > 0
            ? formatImportCustomsAmount(otherAZN)
            : '—';
    }

    if (importCustomsCollectionResult) {
        importCustomsCollectionResult.textContent = customsCollection === null
            ? '—'
            : formatImportCustomsAmount(customsCollection);
    }

    if (
        foreignTotal === 0 ||
        (invoiceTotal > 0 && exchangeRate === 0) ||
        (other > 0 && otherExchangeRate === 0) ||
        (transport > 0 && transportExchangeRate === 0)
    ) {
        clearImportCustomsResults();
        return;
    }

    if (
        transportAllocationMethod === 'weight' &&
        products.some((product) => product.invoice > 0 && product.weight <= 0)
    ) {
        clearImportCustomsResults();
        return;
    }

    const customsValue = invoiceAZNTotal + otherAZN + transportAZN;
    const duty = products.reduce((total, product) => {
        const invoiceAZN = product.invoice * exchangeRate;
        const transportAllocationBase = transportAllocationMethod === 'weight'
            ? (totalProductWeight > 0 ? product.weight / totalProductWeight : 0)
            : (invoiceAZNTotal > 0 ? invoiceAZN / invoiceAZNTotal : 0);
        const otherAllocationBase = otherAllocationMethod === 'weight'
            ? (totalProductWeight > 0 ? product.weight / totalProductWeight : 0)
            : (invoiceAZNTotal > 0 ? invoiceAZN / invoiceAZNTotal : 0);
        const allocatedTransport = transportAZN * transportAllocationBase;
        const allocatedOther = otherAZN * otherAllocationBase;
        return total + (
            (invoiceAZN + allocatedTransport + allocatedOther) * product.dutyRate / 100
        );
    }, 0);
    const vat = (customsValue + duty) * 0.18;
    const totalCustomsCharges = duty + (customsCollection || 0) + vat;

    importCustomsValueResult.textContent = formatImportCustomsAmount(customsValue);
    importCustomsDutyAmountResult.textContent = formatImportCustomsAmount(duty);
    importCustomsDutyResult.textContent = formatImportCustomsAmount(totalCustomsCharges);
    importCustomsVATResult.textContent = formatImportCustomsAmount(vat);
}

function importCustomsSetExcelStatus(message, isError = false) {
    if (!importCustomsExcelStatus) {
        return;
    }

    importCustomsExcelStatus.textContent = message;
    importCustomsExcelStatus.style.color = isError ? '#b4233c' : '';
}

function importCustomsExcelNumber(value) {
    if (typeof value === 'number') {
        return Number.isFinite(value) ? value : 0;
    }

    const normalized = String(value ?? '')
        .trim()
        .replace(/\\s/g, '')
        .replace(',', '.');
    const number = Number(normalized);
    return Number.isFinite(number) ? number : 0;
}

function importCustomsExcelDate(value) {
    if (!value) {
        return '';
    }

    if (value instanceof Date && !Number.isNaN(value.getTime())) {
        return value.toISOString().slice(0, 10);
    }

    if (typeof value === 'number' && window.XLSX?.SSF) {
        const parsed = window.XLSX.SSF.parse_date_code(value);
        if (parsed?.y && parsed?.m && parsed?.d) {
            return `${parsed.y}-${String(parsed.m).padStart(2, '0')}-${String(parsed.d).padStart(2, '0')}`;
        }
    }

    const text = String(value).trim();
    const dmy = text.match(/^(\\d{1,2})[./-](\\d{1,2})[./-](\\d{4})$/);
    if (dmy) {
        return `${dmy[3]}-${dmy[2].padStart(2, '0')}-${dmy[1].padStart(2, '0')}`;
    }

    const parsed = new Date(text);
    return Number.isNaN(parsed.getTime()) ? '' : parsed.toISOString().slice(0, 10);
}

function importCustomsExcelValue(rows, label) {
    for (const row of rows) {
        const labelIndex = row.findIndex(
            (cell) => String(cell ?? '').trim() === label
        );
        if (labelIndex >= 0) {
            return row[labelIndex + 1] ?? '';
        }
    }
    return '';
}

function importCustomsSelectValue(select, value, fallback = '') {
    if (!select) {
        return;
    }

    const text = String(value ?? '').trim();
    const option = Array.from(select.options).find(
        (candidate) => candidate.value === text || candidate.textContent.trim() === text
    );
    select.value = option ? option.value : fallback;
}

async function importCustomsImportExcelFile(file) {
    if (!file) {
        return;
    }

    if (!window.XLSX) {
        throw new Error('Excel oxuma modulu yüklənmədi. Səhifəni yeniləyib yenidən yoxlayın.');
    }

    const arrayBuffer = await file.arrayBuffer();
    const workbook = window.XLSX.read(arrayBuffer, {
        type: 'array',
        cellDates: true
    });
    const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
    const rows = window.XLSX.utils.sheet_to_json(firstSheet, {
        header: 1,
        defval: '',
        raw: true
    });

    const dateValue = importCustomsExcelDate(
        importCustomsExcelValue(rows, 'İdxal tarixi')
    );
    const currencyValue = importCustomsExcelValue(rows, 'Valyuta');
    const transportCurrencyValue = importCustomsExcelValue(rows, 'Nəqliyyat valyutası');
    const otherCurrencyValue = importCustomsExcelValue(rows, 'Digər xərclərin valyutası');
    const transportMethodValue = importCustomsExcelValue(rows, 'Nəqliyyat bölgü üsulu');
    const otherMethodValue = importCustomsExcelValue(rows, 'Digər xərclərin bölgü üsulu');

    if (dateValue) {
        importCustomsDate.value = dateValue;
    }
    importCustomsSelectValue(importCustomsCurrency, currencyValue, 'USD');
    importCustomsTransport.value = importCustomsExcelNumber(
        importCustomsExcelValue(rows, 'Nəqliyyat xərcləri')
    );
    importCustomsSelectValue(importCustomsTransportCurrency, transportCurrencyValue, 'AZN');
    importCustomsSelectValue(importCustomsAllocationMethod, transportMethodValue, 'weight');
    importCustomsOther.value = importCustomsExcelNumber(
        importCustomsExcelValue(rows, 'Digər xərclər')
    );
    importCustomsSelectValue(importCustomsOtherCurrency, otherCurrencyValue, 'AZN');
    importCustomsSelectValue(importCustomsOtherAllocationMethod, otherMethodValue, 'value');

    const headerIndex = rows.findIndex((row) =>
        String(row?.[0] ?? '').trim() === 'Məhsul №'
    );
    const products = headerIndex < 0
        ? []
        : rows.slice(headerIndex + 1)
            .filter((row) => String(row?.[0] ?? '').trim() !== '')
            .map((row) => ({
                invoice: importCustomsExcelNumber(row[1]),
                dutyRate: importCustomsExcelNumber(row[2]),
                weight: importCustomsExcelNumber(row[3])
            }))
            .filter((product) => product.invoice > 0 || product.dutyRate > 0 || product.weight > 0);

    while (importCustomsProductRows().length < products.length) {
        addImportCustomsProductRow();
    }

    importCustomsProductRows().forEach((row, index) => {
        const product = products[index];
        row.querySelector('[data-import-invoice]').value = product ? product.invoice : '';
        row.querySelector('[data-import-duty-rate]').value = product ? product.dutyRate : '';
        row.querySelector('[data-import-weight]').value = product ? product.weight : '';
    });

    updateImportCustomsCurrencyLabels();
    updateImportCustomsWeightFields();
    await Promise.all([
        loadImportCustomsRate(),
        loadImportCustomsTransportRate(),
        loadImportCustomsOtherRate()
    ]);
    calculateImportCustoms();
    importCustomsSetExcelStatus(
        `${file.name} yükləndi. ${products.length} məhsul sətri kalkulyatora əlavə edildi.`
    );
}

function importCustomsExportExcelFile() {
    if (!window.XLSX) {
        importCustomsSetExcelStatus(
            'Excel modulu yüklənmədi. Səhifəni yeniləyib yenidən yoxlayın.',
            true
        );
        return;
    }

    const number = (value) => Math.max(0, Number(value) || 0);
    const money = (value) => Number(number(value).toFixed(2));
    const currency = importCustomsCurrency?.value || 'USD';
    const transportCurrency = importCustomsTransportCurrency?.value || 'AZN';
    const otherCurrency = importCustomsOtherCurrency?.value || 'AZN';
    const exchangeRate = number(importCustomsRate?.value);
    const transportExchangeRate = number(importCustomsTransportRate?.value);
    const otherExchangeRate = number(importCustomsOtherRate?.value);
    const transport = number(importCustomsTransport?.value);
    const other = number(importCustomsOther?.value);
    const transportMethod = importCustomsAllocationMethod?.value === 'weight'
        ? 'Malın çəkisinə mütənasib'
        : 'Malın dəyərinə mütənasib';
    const otherMethod = importCustomsOtherAllocationMethod?.value === 'weight'
        ? 'Malın çəkisinə mütənasib'
        : 'Malın dəyərinə mütənasib';

    // Empty UI rows are not exported. The workbook therefore contains exactly
    // as many product rows as the user entered, while keeping one editable row
    // when the calculator is still empty.
    const products = importCustomsProductRows().map((row) => ({
        invoice: number(row.querySelector('[data-import-invoice]')?.value),
        dutyRate: number(row.querySelector('[data-import-duty-rate]')?.value),
        weight: number(row.querySelector('[data-import-weight]')?.value)
    })).filter((product) => (
        product.invoice > 0 || product.dutyRate > 0 || product.weight > 0
    ));
    if (products.length === 0) {
        products.push({ invoice: 0, dutyRate: 0, weight: 0 });
    }

    const firstProductRow = 8;
    const lastProductRow = firstProductRow + products.length - 1;
    const invoiceTotal = products.reduce((sum, product) => sum + product.invoice, 0);
    const invoiceAZNTotal = invoiceTotal * exchangeRate;
    const transportAZN = transport * transportExchangeRate;
    const otherAZN = other * otherExchangeRate;
    const totalWeight = products.reduce((sum, product) => sum + product.weight, 0);
    const collection = calculateImportCustomsCollection(invoiceAZNTotal) || 0;
    const hasValueAllocation = (method) => method === 'Malın dəyərinə mütənasib';
    const productValues = products.map((product) => product.invoice * exchangeRate);
    const dutyValues = products.map((product, index) => {
        const valueShare = invoiceAZNTotal > 0
            ? productValues[index] / invoiceAZNTotal
            : 0;
        const weightShare = totalWeight > 0
            ? product.weight / totalWeight
            : 0;
        const transportShare = hasValueAllocation(transportMethod)
            ? valueShare
            : weightShare;
        const otherShare = hasValueAllocation(otherMethod)
            ? valueShare
            : weightShare;
        const statisticalValue = productValues[index]
            + transportAZN * transportShare
            + otherAZN * otherShare;
        return statisticalValue * product.dutyRate / 100;
    });

    const rows = [
        [],
        ['İdxalın tarixi', importCustomsDate?.value ? new Date(`${importCustomsDate.value}T12:00:00`) : ''],
        ['İnvoys dəyəri', invoiceTotal, 'Valyuta', currency, 'Məzənnə', exchangeRate, 'Manatla dəyəri', invoiceAZNTotal],
        ['Nəqliyyat xərcləri', transport, 'Valyuta', transportCurrency, 'Məzənnə', transportExchangeRate, 'Manatla dəyəri', transportAZN, 'Nəqliyyat bölgü üsulu', '', transportMethod],
        ['Digər xərclər', other, 'Valyuta', otherCurrency, 'Məzənnə', otherExchangeRate, 'Manatla dəyəri', otherAZN, 'Digər xərclərin bölgü üsulu', '', otherMethod],
        [],
        [
            'Məhsul №',
            'Malın invoys dəyəri',
            'Malın manatla dəyəri',
            'Malın çəkisi (kq)',
            'Nomenklatura kodu',
            'Gömrük yığımları',
            'Daşınmanın bölgüsü (AZN)',
            'Digər xərclərin bölgüsü (AZN)',
            'Statistik dəyər',
            'Gömrük rüsumun dərəcəsi (%)',
            'Hesablanan Gömrük rüsumu',
            'Malın maya dəyəri',
            'ƏDV',
            'Qeydlər'
        ]
    ];

    products.forEach((product, index) => {
        const rowNumber = firstProductRow + index;
        const productValue = productValues[index];
        const valueShare = invoiceAZNTotal > 0 ? productValue / invoiceAZNTotal : 0;
        const weightShare = totalWeight > 0 ? product.weight / totalWeight : 0;
        const transportShare = hasValueAllocation(transportMethod) ? valueShare : weightShare;
        const otherShare = hasValueAllocation(otherMethod) ? valueShare : weightShare;
        const allocatedTransport = transportAZN * transportShare;
        const allocatedOther = otherAZN * otherShare;
        const statisticalValue = productValue + allocatedTransport + allocatedOther;
        const duty = dutyValues[index];
        rows.push([
            index + 1,
            product.invoice,
            productValue,
            product.weight,
            '',
            invoiceTotal > 0 ? collection * product.invoice / invoiceTotal : 0,
            allocatedTransport,
            allocatedOther,
            statisticalValue,
            product.dutyRate / 100,
            duty,
            productValue + (invoiceTotal > 0 ? collection * product.invoice / invoiceTotal : 0) + allocatedTransport + allocatedOther + duty,
            (statisticalValue + duty) * 0.18,
            ''
        ]);
    });

    const worksheet = window.XLSX.utils.aoa_to_sheet(rows);
    const setFormula = (address, formula, value, format = '0.00') => {
        worksheet[address] = {
            t: 'n',
            f: String(formula).replace(/^=/, ''),
            v: Number(value) || 0,
            z: format
        };
    };
    const productRange = `B${firstProductRow}:B${lastProductRow}`;
    const weightRange = `D${firstProductRow}:D${lastProductRow}`;

    setFormula('B3', `SUM(${productRange})`, invoiceTotal, '0.00');
    setFormula('H3', '=B3*F3', invoiceAZNTotal, '0.00');
    setFormula('H4', '=B4*F4', transportAZN, '0.00');
    setFormula('H5', '=B5*F5', otherAZN, '0.00');

    products.forEach((product, index) => {
        const rowNumber = firstProductRow + index;
        const valueShareFormula = `IFERROR(C${rowNumber}/$H$3,0)`;
        const weightShareFormula = `IFERROR(D${rowNumber}/SUM(${weightRange}),0)`;
        const transportShareFormula = hasValueAllocation(transportMethod)
            ? valueShareFormula
            : weightShareFormula;
        const otherShareFormula = hasValueAllocation(otherMethod)
            ? valueShareFormula
            : weightShareFormula;
        const allocatedTransport = transportAZN * (hasValueAllocation(transportMethod)
            ? (invoiceAZNTotal > 0 ? productValues[index] / invoiceAZNTotal : 0)
            : (totalWeight > 0 ? product.weight / totalWeight : 0));
        const allocatedOther = otherAZN * (hasValueAllocation(otherMethod)
            ? (invoiceAZNTotal > 0 ? productValues[index] / invoiceAZNTotal : 0)
            : (totalWeight > 0 ? product.weight / totalWeight : 0));

        setFormula(`C${rowNumber}`, `B${rowNumber}*$F$3`, productValues[index], '0.00');
        const collectionFormula = `IFERROR(IF($H$3<=1000,15,IF($H$3<=10000,60,IF($H$3<=50000,120,IF($H$3<=100000,200,IF($H$3<=500000,300,IF($H$3<=1000000,600,1000))))))*B${rowNumber}/$B$3,0)`;
        const allocatedCollection = invoiceTotal > 0
            ? collection * product.invoice / invoiceTotal
            : 0;
        setFormula(`F${rowNumber}`, collectionFormula, allocatedCollection, '0.00');
        setFormula(`G${rowNumber}`, `=$H$4*${transportShareFormula}`, allocatedTransport, '0.00');
        setFormula(`H${rowNumber}`, `=$H$5*${otherShareFormula}`, allocatedOther, '0.00');
        setFormula(`I${rowNumber}`, `=C${rowNumber}+G${rowNumber}+H${rowNumber}`, productValues[index] + allocatedTransport + allocatedOther, '0.00');
        setFormula(`K${rowNumber}`, `=I${rowNumber}*J${rowNumber}`, dutyValues[index], '0.00');
        setFormula(`L${rowNumber}`, `=C${rowNumber}+F${rowNumber}+G${rowNumber}+H${rowNumber}+K${rowNumber}`, productValues[index] + allocatedCollection + allocatedTransport + allocatedOther + dutyValues[index], '0.00');
        setFormula(`M${rowNumber}`, `=(I${rowNumber}+K${rowNumber})*0.18`, (productValues[index] + allocatedTransport + allocatedOther + dutyValues[index]) * 0.18, '0.00');
    });

    const totalRowNumber = lastProductRow + 1;
    for (let columnIndex = 0; columnIndex < 14; columnIndex += 1) {
        const address = window.XLSX.utils.encode_cell({
            r: totalRowNumber - 1,
            c: columnIndex
        });
        if (!worksheet[address]) {
            worksheet[address] = { t: 's', v: '' };
        }
    }
    worksheet[`A${totalRowNumber}`] = { t: 's', v: 'Cəmi' };
    worksheet['!ref'] = `A1:N${totalRowNumber}`;
    const totalStatisticalValue = products.reduce((sum, product, index) => {
        const valueShare = invoiceAZNTotal > 0 ? productValues[index] / invoiceAZNTotal : 0;
        const weightShare = totalWeight > 0 ? product.weight / totalWeight : 0;
        const transportShare = hasValueAllocation(transportMethod) ? valueShare : weightShare;
        const otherShare = hasValueAllocation(otherMethod) ? valueShare : weightShare;
        return sum + productValues[index] + transportAZN * transportShare + otherAZN * otherShare;
    }, 0);
    const totalDuty = dutyValues.reduce((sum, value) => sum + value, 0);
    const totalCost = invoiceAZNTotal + collection + transportAZN + otherAZN + totalDuty;
    const totalVAT = (totalStatisticalValue + totalDuty) * 0.18;
    const totalFormulaColumns = {
        B: invoiceTotal,
        C: invoiceAZNTotal,
        F: collection,
        G: transportAZN,
        H: otherAZN,
        I: totalStatisticalValue,
        K: totalDuty,
        L: totalCost,
        M: totalVAT
    };
    Object.entries(totalFormulaColumns).forEach(([column, value]) => {
        setFormula(
            `${column}${totalRowNumber}`,
            `SUM(${column}${firstProductRow}:${column}${lastProductRow})`,
            value,
            '0.00'
        );
    });

    worksheet['!merges'] = [
        { s: { r: 3, c: 8 }, e: { r: 3, c: 9 } },
        { s: { r: 3, c: 10 }, e: { r: 3, c: 11 } },
        { s: { r: 4, c: 8 }, e: { r: 4, c: 9 } },
        { s: { r: 4, c: 10 }, e: { r: 4, c: 11 } }
    ];
    worksheet['!cols'] = [
        { wch: 17.4 }, { wch: 13 }, { wch: 12.3 }, { wch: 13 },
        { wch: 11.9 }, { wch: 14.5 }, { wch: 15.5 }, { wch: 12.5 },
        { wch: 14.6 }, { wch: 13.7 }, { wch: 11.6 }, { wch: 12.5 },
        { wch: 8.8 }, { wch: 18.3 }
    ];
    worksheet['!rows'] = [
        {}, { hpt: 18 }, { hpt: 18 }, { hpt: 18 }, { hpt: 18 },
        { hpt: 33 }, { hpt: 45 }, ...products.map(() => ({ hpt: 18 })), { hpt: 20 }
    ];
    worksheet['!autofilter'] = { ref: `A7:N${lastProductRow}` };

    const mergeCellStyle = (cell, nextStyle) => {
        if (!cell) {
            return;
        }
        cell.s = {
            ...(cell.s || {}),
            ...nextStyle,
            alignment: {
                ...(cell.s?.alignment || {}),
                ...(nextStyle.alignment || {})
            }
        };
    };
    const headerStyle = {
        fill: {
            patternType: 'solid',
            fgColor: { rgb: 'D9EAD3' }
        },
        font: {
            bold: true,
            color: { rgb: '1B4332' }
        },
        alignment: {
            horizontal: 'center',
            vertical: 'center',
            wrapText: true
        }
    };
    for (let rowIndex = 0; rowIndex < totalRowNumber; rowIndex += 1) {
        for (let columnIndex = 0; columnIndex < 14; columnIndex += 1) {
            const address = window.XLSX.utils.encode_cell({
                r: rowIndex,
                c: columnIndex
            });
            mergeCellStyle(worksheet[address], {
                alignment: { vertical: 'center' }
            });
        }
    }
    for (let rowIndex = 7; rowIndex < totalRowNumber; rowIndex += 1) {
        for (let columnIndex = 0; columnIndex < 14; columnIndex += 1) {
            const address = window.XLSX.utils.encode_cell({
                r: rowIndex,
                c: columnIndex
            });
            mergeCellStyle(worksheet[address], {
                alignment: {
                    horizontal: 'center',
                    vertical: 'center'
                }
            });
        }
    }
    for (let columnIndex = 0; columnIndex < 14; columnIndex += 1) {
        const address = window.XLSX.utils.encode_cell({ r: 6, c: columnIndex });
        mergeCellStyle(worksheet[address], headerStyle);
    }
    for (let columnIndex = 0; columnIndex < 14; columnIndex += 1) {
        const address = window.XLSX.utils.encode_cell({
            r: totalRowNumber - 1,
            c: columnIndex
        });
        mergeCellStyle(worksheet[address], {
            font: { bold: true },
            alignment: { horizontal: 'center', vertical: 'center' }
        });
    }
    for (let rowIndex = 7; rowIndex < totalRowNumber - 1; rowIndex += 1) {
        const address = `J${rowIndex + 1}`;
        if (worksheet[address]) {
            worksheet[address].z = '0%';
        }
    }

    const exportBook = window.XLSX.utils.book_new();
    window.XLSX.utils.book_append_sheet(exportBook, worksheet, 'İdxal məlumatları');
    worksheet.B2.z = 'dd/mm/yyyy';
    ['F3', 'F4', 'F5'].forEach((address) => {
        if (worksheet[address]) {
            worksheet[address].z = '0.0000';
        }
    });
    exportBook.Workbook = exportBook.Workbook || {};
    exportBook.Workbook.CalcPr = {
        fullCalcOnLoad: true,
        forceFullCalc: true,
        calcMode: 'auto'
    };
    window.XLSX.writeFile(exportBook, 'İdxal_kalkulyatoru_exsport.xlsx');
    importCustomsSetExcelStatus(
        `Kalkulyator məlumatları Excel faylına eksport edildi (${products.length} məhsul sətri).`
    );
}

[
    importCustomsCurrency,
    importCustomsDate,
    importCustomsRate,
    importCustomsTransport,
    importCustomsTransportCurrency,
    importCustomsTransportRate,
    importCustomsAllocationMethod,
    importCustomsOther,
    importCustomsOtherCurrency,
    importCustomsOtherRate,
    importCustomsOtherAllocationMethod
].forEach((element) => {
    ['input', 'change'].forEach((eventName) => {
        element?.addEventListener(eventName, () => {
            if (element === importCustomsCurrency) {
                updateImportCustomsCurrencyLabels();
            }
            if (element === importCustomsCurrency || element === importCustomsDate) {
                loadImportCustomsRate();
                if (element === importCustomsDate) {
                    loadImportCustomsTransportRate();
                    loadImportCustomsOtherRate();
                }
                return;
            }
            if (element === importCustomsTransportCurrency) {
                loadImportCustomsTransportRate();
                return;
            }
            if (element === importCustomsOtherCurrency) {
                loadImportCustomsOtherRate();
                return;
            }
            if (element === importCustomsAllocationMethod) {
                updateImportCustomsWeightFields();
            }
            calculateImportCustoms();
        });
    });
});

importCustomsProducts?.addEventListener('input', (event) => {
    if (event.target.matches('[data-import-invoice], [data-import-duty-rate], [data-import-weight]')) {
        if (event.target.matches('[data-import-invoice], [data-import-weight]')) {
            updateImportCustomsWeightFields();
        }
        calculateImportCustoms();
    }
});

importCustomsProducts?.addEventListener('change', (event) => {
    if (event.target.matches('[data-import-invoice], [data-import-duty-rate], [data-import-weight]')) {
        if (event.target.matches('[data-import-invoice], [data-import-weight]')) {
            updateImportCustomsWeightFields();
        }
        calculateImportCustoms();
    }
});

importCustomsProducts?.addEventListener('click', (event) => {
    if (event.target.closest('[data-add-product]')) {
        addImportCustomsProductRow();
        return;
    }

    const removeButton = event.target.closest('[data-remove-product]');
    if (removeButton) {
        removeImportCustomsProductRow(
            removeButton.closest('[data-product-row]')
        );
    }
});

updateImportCustomsCurrencyLabels();
updateImportCustomsProductActionButtons();
updateImportCustomsWeightFields();
loadImportCustomsTransportRate();
loadImportCustomsOtherRate();
calculateImportCustoms();

importCustomsExcelFile?.addEventListener('change', async () => {
    const selectedFile = importCustomsExcelFile.files?.[0];
    if (!selectedFile) {
        return;
    }

    try {
        await importCustomsImportExcelFile(selectedFile);
    } catch (error) {
        console.error('Excel import xətası:', error);
        importCustomsSetExcelStatus(
            error?.message || 'Excel faylı oxunarkən xəta baş verdi.',
            true
        );
    } finally {
        importCustomsExcelFile.value = '';
    }
});

importCustomsExcelExport?.addEventListener('click', importCustomsExportExcelFile);

document.addEventListener('click', (event) => {
    if (event.target.closest('details')) {
        return;
    }

    document.querySelectorAll('details[open]:not(.vacation-earnings-details):not(.useful-info-entry)').forEach((details) => {
        details.removeAttribute('open');
    });
});

/* =========================================================
   İLK GİRİŞ KALKULYATOR BANNERİ
   ========================================================= */

(() => {
    const storageKey = 'bestThinkCalculatorPromoSeen';

    const isHomePage = () => {
        const pagePath = window.location.pathname.replace(/\/+$/, '').toLowerCase();
        return pagePath === '' || pagePath === '/index.html';
    };

    const hasSeenPromo = () => {
        try {
            return window.localStorage.getItem(storageKey) === '1';
        } catch (error) {
            return false;
        }
    };

    const rememberPromo = () => {
        try {
            window.localStorage.setItem(storageKey, '1');
        } catch (error) {
            // Məhdud brauzer rejimində bannerin özü yenə işləməlidir.
        }
    };

    const showCalculatorPromo = () => {
        if (!isHomePage() || hasSeenPromo() || document.querySelector('.site-calculator-promo')) {
            return;
        }

        const banner = document.createElement('aside');
        banner.className = 'site-calculator-promo';
        banner.setAttribute('role', 'dialog');
        banner.setAttribute('aria-label', 'Kalkulyatorlar haqqında məlumat');
        banner.innerHTML = `
            <span class="site-calculator-promo-icon" aria-hidden="true">₼</span>
            <div class="site-calculator-promo-content">
                <h2>Kalkulyatorlardan istifadə edin</h2>
                <p>Əmək haqqı, məzənnə və yığım sığortasını daha rahat və sürətli hesablayın.</p>
            </div>
            <div class="site-calculator-promo-actions">
                <a class="site-calculator-promo-link" href="/kalkulyator.html">Kalkulyatorlara keç</a>
                <button class="site-calculator-promo-close" type="button" aria-label="Banneri bağla">×</button>
            </div>
        `;

        banner.querySelector('.site-calculator-promo-close')?.addEventListener('click', () => {
            banner.remove();
        });

        document.body.appendChild(banner);
        rememberPromo();
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', showCalculatorPromo, { once: true });
    } else {
        showCalculatorPromo();
    }
})();

(() => {
    const carousels = [
        { section: '#service-vergi-ucotu', slide: '.vergi-illustration-stage img', delay: () => 4500 },
        { section: '#service-muhasibat-ucotu', slide: '.accounting-illustration-slide', delay: index => index === 0 ? 7000 : 5500, flow: true },
        { section: '#service-kadr-karguzarligi', slide: '.kadr-illustration-slide', delay: () => 6000 },
        { section: '#service-huquq', slide: '.huquq-illustration-slide', delay: () => 6000 },
        { section: '#service-meslehet', slide: '.meslehet-illustration-slide', delay: () => 6000 },
        { section: '#service-diger', slide: '.diger-illustration-slide', delay: () => 6000 }
    ];

    carousels.forEach(({ section: sectionSelector, slide: slideSelector, delay, flow }) => {
        const section = document.querySelector(sectionSelector);
        const slides = section ? [...section.querySelectorAll(slideSelector)] : [];
        if (slides.length < 2) return;

        let activeIndex = 0;
        let rotationTimer;
        let inViewport = false;
        let running = false;

        function showSlide(index) {
            activeIndex = index;
            slides.forEach((slide, slideIndex) => {
                const active = slideIndex === index;
                slide.classList.toggle('is-active', active);
                slide.setAttribute('aria-hidden', String(!active));
                if (flow) slide.classList.toggle('is-playing', active && slideIndex === 0 && running);
            });
        }

        function scheduleNextSlide() {
            clearTimeout(rotationTimer);
            if (!running) return;
            rotationTimer = setTimeout(() => {
                showSlide((activeIndex + 1) % slides.length);
                scheduleNextSlide();
            }, delay(activeIndex));
        }

        function updateRunningState() {
            const shouldRun = inViewport && !document.hidden;
            if (shouldRun === running) return;
            running = shouldRun;
            clearTimeout(rotationTimer);
            if (running) {
                // Returning to this section begins its sequence again; other sections stay still.
                showSlide(0);
                scheduleNextSlide();
            } else if (flow) {
                slides[0].classList.remove('is-playing');
            }
        }

        // The accounting flow must not start before its section reaches the viewport.
        if (flow) slides[0].classList.remove('is-playing');
        const observer = new IntersectionObserver(entries => {
            inViewport = entries[0].intersectionRatio >= 0.15;
            updateRunningState();
        }, { threshold: [0, 0.15] });
        observer.observe(section);
        document.addEventListener('visibilitychange', updateRunningState);
    });
})();

/* =========================================================
   KALKULYATOR XƏTA BİLDİRİŞİ
   ========================================================= */

(() => {
    const calculatorReportCards = document.querySelectorAll('.calculator-grid .calculator-card');
    const modal = document.querySelector('#calculator-error-report-modal');
    const dialog = modal?.querySelector('.calculator-error-report-dialog');
    const closeButton = modal?.querySelector('.calculator-error-report-close');
    const form = document.querySelector('#calculator-error-report-form');
    const status = document.querySelector('#calculator-error-report-status');
    const calculatorSelect = document.querySelector('#calculator-error-report-calculator');
    const screenshotInput = document.querySelector('#calculator-error-report-screenshot');
    const phoneInput = form?.querySelector('[name="reporterPhone"]');
    const acceptedScreenshotTypes = new Set(['image/jpeg', 'image/png', 'image/gif']);
    const acceptedScreenshotName = /\.(?:jpe?g|png|gif)$/i;
    const maxScreenshotSize = 1024 * 1024;

    if (!calculatorReportCards.length || !modal || !dialog || !closeButton || !form || !calculatorSelect || !screenshotInput || !phoneInput) {
        return;
    }

    calculatorReportCards.forEach((card) => {
        const title = card.querySelector('.calculator-main-title');
        if (!title || card.querySelector('.calculator-error-report-card')) {
            return;
        }

        const reportArea = document.createElement('div');
        reportArea.className = 'calculator-error-report-card';

        const reportButton = document.createElement('button');
        reportButton.className = 'calculator-error-report-trigger';
        reportButton.type = 'button';
        reportButton.setAttribute('aria-haspopup', 'dialog');
        reportButton.innerHTML = `
            <span class="calculator-error-report-trigger-icon" aria-hidden="true">!</span>
            <span>Xəta bildir</span>
        `;
        reportButton.addEventListener('click', () => {
            openReportModal(title.textContent.trim().replace(/\s+/g, ' '));
        });

        reportArea.appendChild(reportButton);
        const loanExportActions = card.matches('.credit-loan-card')
            ? card.querySelector('.credit-loan-export-actions')
            : null;
        if (loanExportActions) {
            loanExportActions.appendChild(reportArea);
        } else {
            card.appendChild(reportArea);
        }
    });

    calculatorReportCards.forEach((card) => {
        const title = card.querySelector('.calculator-main-title');
        const normalizedTitle = title?.textContent.trim().replace(/\s+/g, ' ');
        if (!normalizedTitle) {
            return;
        }

        const option = document.createElement('option');
        option.value = normalizedTitle;
        option.textContent = normalizedTitle;
        calculatorSelect.appendChild(option);
    });

    const requiredFieldMessages = {
        reporterName: 'Zəhmət olmasa, ad və soyadınızı daxil edin.',
        calculator: 'Zəhmət olmasa, kalkulyatoru seçin.',
        reporterEmail: 'Zəhmət olmasa, e-poçt ünvanınızı daxil edin.',
        reporterPhone: 'Zəhmət olmasa, əlaqə nömrənizi daxil edin.',
        problem: 'Zəhmət olmasa, xəta haqqında məlumatı yazın.'
    };

    form.addEventListener('invalid', (event) => {
        const field = event.target;
        let message = '';

        if (field.validity.valueMissing) {
            message = requiredFieldMessages[field.name] || 'Bu sahəni doldurun.';
        } else if (field.name === 'reporterEmail' && field.validity.typeMismatch) {
            message = 'Düzgün e-poçt ünvanı daxil edin.';
        } else if (field.name === 'reporterPhone' && field.validity.patternMismatch) {
            message = 'Nömrəni 050 123 45 67 formatında daxil edin.';
        }

        field.setCustomValidity(message);
    }, true);

    form.addEventListener('input', (event) => {
        event.target.setCustomValidity?.('');
    }, true);

    form.addEventListener('change', (event) => {
        event.target.setCustomValidity?.('');
    }, true);

    function getScreenshotValidationMessage(file) {
        if (!acceptedScreenshotName.test(file.name) || (file.type && !acceptedScreenshotTypes.has(file.type))) {
            return 'Yalnız JPG/JPEG, PNG və GIF formatlı şəkillər əlavə edin.';
        }
        if (file.size > maxScreenshotSize) {
            return 'Şəklin ölçüsü 1 MB-dan çox olmamalıdır.';
        }
        return '';
    }

    screenshotInput.addEventListener('change', () => {
        const file = screenshotInput.files?.[0];
        if (!file) {
            return;
        }

        const message = getScreenshotValidationMessage(file);
        if (message) {
            screenshotInput.value = '';
            if (status) {
                status.textContent = message;
            }
            return;
        }

        if (status) {
            status.textContent = '';
        }
    });

    const closeModal = () => {
        modal.hidden = true;
        closeButton.classList.remove('is-highlighted');
        document.body.classList.remove('calculator-report-open');
    };

    function openReportModal(calculatorName) {
        const calculatorField = form.querySelector('[name="calculator"]');
        const userAgentField = form.querySelector('[name="userAgent"]');

        if (calculatorField) {
            calculatorField.value = calculatorName || '';
        }
        if (userAgentField) {
            userAgentField.value = navigator.userAgent;
        }
        if (status) {
            status.textContent = '';
        }
        closeButton.classList.remove('is-highlighted');

        modal.hidden = false;
        document.body.classList.add('calculator-report-open');
        form.querySelector('[name="reporterName"]')?.focus();
    }

    closeButton.addEventListener('click', closeModal);

    phoneInput.addEventListener('input', () => {
        const digits = phoneInput.value.replace(/\D/g, '').slice(0, 10);
        const parts = [digits.slice(0, 3), digits.slice(3, 6), digits.slice(6, 8), digits.slice(8, 10)]
            .filter(Boolean);
        phoneInput.value = parts.join(' ');
    });

    modal.addEventListener('click', (event) => {
        if (event.target === modal) {
            closeButton.classList.add('is-highlighted');
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && !modal.hidden) {
            closeModal();
        }
    });

    form.addEventListener('submit', async (event) => {
        event.preventDefault();

        const file = screenshotInput.files?.[0];
        const screenshotValidationMessage = file ? getScreenshotValidationMessage(file) : '';
        if (screenshotValidationMessage) {
            if (status) {
                status.textContent = screenshotValidationMessage;
            }
            return;
        }

        if (status) {
            status.textContent = 'Göndərilir...';
        }

        try {
            if (file) {
                const screenshot = await prepareScreenshot(file);
                form.querySelector('[name="fileData"]').value = screenshot.dataUrl;
                form.querySelector('[name="fileName"]').value = screenshot.fileName;
                form.querySelector('[name="fileType"]').value = screenshot.fileType;
            } else {
                form.querySelector('[name="fileData"]').value = '';
                form.querySelector('[name="fileName"]').value = '';
                form.querySelector('[name="fileType"]').value = '';
            }

            HTMLFormElement.prototype.submit.call(form);

            window.setTimeout(() => {
                if (status) {
                    status.textContent = 'Xəta bildirişiniz göndərildi. Təşəkkür edirik.';
                }
                form.reset();
                window.setTimeout(closeModal, 1400);
            }, 800);
        } catch (error) {
            console.error('Xəta bildirişi hazırlanarkən problem:', error);
            if (status) {
                status.textContent = 'Şəkil hazırlanmadı. Başqa şəkil seçib yenidən yoxlayın.';
            }
        }
    });

    function prepareScreenshot(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => {
                const image = new Image();
                image.onload = () => {
                    const maxSide = 1600;
                    const scale = Math.min(1, maxSide / Math.max(image.width, image.height));
                    const canvas = document.createElement('canvas');
                    canvas.width = Math.max(1, Math.round(image.width * scale));
                    canvas.height = Math.max(1, Math.round(image.height * scale));
                    canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);

                    resolve({
                        dataUrl: canvas.toDataURL('image/jpeg', .78),
                        fileName: 'best-think-xeta-screenshoti.jpg',
                        fileType: 'image/jpeg'
                    });
                };
                image.onerror = reject;
                image.src = reader.result;
            };
            reader.onerror = reject;
            reader.readAsDataURL(file);
        });
    }
})();

/* =========================================================
   SABİT MÜDDƏTLİ KREDİT KALKULYATORU
   Verilmə gününə bağlanan sabit tarixli annuitet ödənişi.
   ========================================================= */
(() => {
    const card = document.querySelector('#credit-loan-calculator-panel');
    if (!card) return;

    const modeButtons = card.querySelectorAll('[data-loan-mode]');
    const modeAnimatedElements = card.querySelectorAll(
        '.credit-loan-form > .form-group, .credit-loan-message, .credit-loan-results, .credit-loan-schedule-wrap'
    );
    const amountGroup = card.querySelector('[data-loan-amount-group]');
    const budgetGroup = card.querySelector('[data-loan-budget-group]');
    const amountInput = card.querySelector('#credit-loan-amount');
    const budgetInput = card.querySelector('#credit-loan-budget');
    const annualRateInput = card.querySelector('#credit-loan-rate');
    const termInput = card.querySelector('#credit-loan-term');
    const dateInput = card.querySelector('#credit-loan-date');
    const commissionType = card.querySelector('#credit-loan-commission-type');
    const commissionInput = card.querySelector('#credit-loan-commission-value');
    const commissionSuffix = card.querySelector('#credit-loan-commission-suffix');
    const otherExpenseType = card.querySelector('#credit-loan-other-type');
    const otherExpenseInput = card.querySelector('#credit-loan-other-value');
    const otherExpenseSuffix = card.querySelector('#credit-loan-other-suffix');
    const message = card.querySelector('#credit-loan-message');
    const primaryLabel = card.querySelector('#credit-loan-primary-label');
    const scheduleBody = card.querySelector('#credit-loan-schedule-body');
    const excelExportButton = card.querySelector('#credit-loan-export-excel');
    const pdfExportButton = card.querySelector('#credit-loan-export-pdf');
    const exportStatus = card.querySelector('#credit-loan-export-status');
    const effectiveRateLabel = card.querySelector('#credit-loan-effective-rate-label');
    let currentCalculation = null;
    let modeTransitionTimer = null;
    const incompleteFieldTargets = [
        { input: annualRateInput, container: annualRateInput.closest('.credit-loan-input-affix') },
        { input: termInput, container: termInput.closest('.credit-loan-input-affix') },
        { input: commissionInput, container: commissionInput.closest('.credit-loan-inline-cost') },
        { input: otherExpenseInput, container: otherExpenseInput.closest('.credit-loan-inline-cost') }
    ];
    const outputIds = {
        principal: '#credit-loan-primary-result',
        monthly: '#credit-loan-monthly-result',
        first: '#credit-loan-first-result',
        interest: '#credit-loan-interest-result',
        total: '#credit-loan-total-result',
        deductions: '#credit-loan-deductions-result',
        contractRate: '#credit-loan-contract-rate-result',
        effectiveRate: '#credit-loan-effective-rate-result',
        net: '#credit-loan-net-result'
    };
    const outputs = Object.fromEntries(
        Object.entries(outputIds).map(([key, selector]) => [key, card.querySelector(selector)])
    );
    const azn = new Intl.NumberFormat('az-AZ', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
    const oneDecimal = new Intl.NumberFormat('az-AZ', {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1
    });
    const money = (value) => `${azn.format(value)} ₼`;
    const numberValue = (input) => {
        const value = Number(String(input?.value ?? '').trim().replace(',', '.'));
        return Number.isFinite(value) ? value : NaN;
    };
    const optionalNumberValue = (input) => String(input?.value ?? '').trim() === ''
        ? 0
        : numberValue(input);
    const localDate = (value) => {
        if (!value) return null;
        const [year, month, day] = value.split('-').map(Number);
        if (!year || !month || !day) return null;
        return new Date(year, month - 1, day, 12);
    };
    const isoLocalDate = (date) => {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    };
    const displayDate = (date) => new Intl.DateTimeFormat('az-AZ', {
        day: '2-digit', month: '2-digit', year: 'numeric'
    }).format(date);

    if (!dateInput.value) dateInput.value = isoLocalDate(new Date());

    const readModeSettings = () => ({
        annualRate: annualRateInput.value,
        term: termInput.value,
        issueDate: dateInput.value,
        commissionType: commissionType.value,
        commissionValue: commissionInput.value,
        otherExpenseType: otherExpenseType.value,
        otherExpenseValue: otherExpenseInput.value
    });
    const defaultModeSettings = () => ({
        annualRate: '',
        term: '',
        issueDate: dateInput.value,
        commissionType: commissionType.querySelector('option[selected]')?.value || commissionType.options[0]?.value || 'percent',
        commissionValue: '',
        otherExpenseType: otherExpenseType.querySelector('option[selected]')?.value || otherExpenseType.options[0]?.value || 'amount',
        otherExpenseValue: ''
    });
    const modeSettings = {
        amount: readModeSettings(),
        budget: defaultModeSettings()
    };
    let settingsMode = 'amount';
    function switchModeSettings(nextMode) {
        if (settingsMode === nextMode) return;

        modeSettings[settingsMode] = readModeSettings();
        const nextSettings = modeSettings[nextMode] || defaultModeSettings();
        annualRateInput.value = nextSettings.annualRate;
        termInput.value = nextSettings.term;
        dateInput.value = nextSettings.issueDate;
        commissionType.value = nextSettings.commissionType;
        commissionInput.value = nextSettings.commissionValue;
        otherExpenseType.value = nextSettings.otherExpenseType;
        otherExpenseInput.value = nextSettings.otherExpenseValue;
        modeSettings[nextMode] = nextSettings;
        settingsMode = nextMode;
    }

    function annuityPayment(principal, annualRate, months) {
        const monthlyRate = annualRate / 12;
        return monthlyRate === 0
            ? principal / months
            : principal * monthlyRate / (1 - Math.pow(1 + monthlyRate, -months));
    }

    function sameDayInFollowingMonth(issueDate, monthOffset) {
        const targetMonth = issueDate.getMonth() + monthOffset;
        const targetYear = issueDate.getFullYear() + Math.floor(targetMonth / 12);
        const normalizedMonth = ((targetMonth % 12) + 12) % 12;
        const lastDay = new Date(targetYear, normalizedMonth + 1, 0).getDate();
        return new Date(
            targetYear,
            normalizedMonth,
            Math.min(issueDate.getDate(), lastDay),
            12
        );
    }

    function createSchedule(principal, annualRate, months, issueDate) {
        const rawPayment = annuityPayment(principal, annualRate, months);
        const paymentCents = annualRate > 0
            ? Math.ceil((rawPayment - 1e-10) * 100)
            : null;
        const regularPayment = paymentCents === null ? rawPayment : paymentCents / 100;
        let balance = principal;
        let balanceCents = Math.round(principal * 100);
        const rows = [];

        for (let index = 0; index < months; index += 1) {
            const dueDate = sameDayInFollowingMonth(issueDate, index + 1);
            const finalPayment = index === months - 1;
            let principalPart;
            let interest;
            let payment = regularPayment;

            if (paymentCents !== null) {
                const interestCents = Math.round(balanceCents * annualRate / 12);
                const principalPartCents = finalPayment
                    ? balanceCents
                    : Math.min(balanceCents, paymentCents - interestCents);
                const finalInterestCents = finalPayment
                    ? paymentCents - principalPartCents
                    : interestCents;
                principalPart = principalPartCents / 100;
                interest = finalInterestCents / 100;
                payment = paymentCents / 100;
                balanceCents = Math.max(0, balanceCents - principalPartCents);
                balance = balanceCents / 100;
            } else {
                principalPart = finalPayment
                    ? balance
                    : Math.min(balance, regularPayment);
                interest = 0;
                balance = Math.max(0, balance - principalPart);
            }

            rows.push({
                number: index + 1,
                date: dueDate,
                payment,
                principal: principalPart,
                interest,
                balance
            });
        }

        return {
            regularPayment,
            firstPayment: rows[0]?.payment || 0,
            totalInterest: rows.reduce((sum, row) => sum + row.interest, 0),
            totalPayment: rows.reduce((sum, row) => sum + row.payment, 0),
            rows
        };
    }

    function calculateMaximumPrincipal(paymentCap, annualRate, months, issueDate) {
        let low = 0;
        let high = paymentCap * months;

        for (let iteration = 0; iteration < 64; iteration += 1) {
            const mid = (low + high) / 2;
            const schedule = createSchedule(mid, annualRate, months, issueDate);
            const highestInstallment = schedule.rows.reduce(
                (max, row) => Math.max(max, row.payment), 0
            );
            if (highestInstallment <= paymentCap + 1e-9) low = mid;
            else high = mid;
        }

        let principal = Math.floor((low + 1e-8) * 100) / 100;
        let schedule = createSchedule(principal, annualRate, months, issueDate);
        let maxInstallment = schedule.rows.reduce((max, row) => Math.max(max, row.payment), 0);
        while (principal > 0 && maxInstallment > paymentCap + 1e-9) {
            principal = Math.max(0, principal - 0.01);
            schedule = createSchedule(principal, annualRate, months, issueDate);
            maxInstallment = schedule.rows.reduce((max, row) => Math.max(max, row.payment), 0);
        }
        return { principal, schedule };
    }

    function commissionFor(principal) {
        const entered = optionalNumberValue(commissionInput);
        return commissionType.value === 'percent'
            ? principal * entered / 100
            : entered;
    }

    function otherExpensesFor(principal) {
        return otherExpenseType.value === 'percent'
            ? principal * optionalNumberValue(otherExpenseInput) / 100
            : optionalNumberValue(otherExpenseInput);
    }

    function effectiveRatePercentFor(result) {
        if (!(result.principal > 0) || !(result.months > 0)) return 0;
        const totalFinancingCost = result.schedule.totalInterest + result.fee + result.otherExpenses;
        const rateForLoanTerm = totalFinancingCost / result.principal * 100;
        return result.months < 12
            ? rateForLoanTerm
            : totalFinancingCost / result.principal / result.months * 12 * 100;
    }

    function effectiveRateLabelFor() {
        return 'Effektiv (real) faiz';
    }

    function setOutputs(result) {
        currentCalculation = result;
        if (excelExportButton) excelExportButton.disabled = false;
        if (pdfExportButton) pdfExportButton.disabled = false;
        if (exportStatus) exportStatus.textContent = '';
        outputs.principal.textContent = money(result.principal);
        outputs.monthly.textContent = money(result.schedule.regularPayment);
        outputs.first.textContent = money(result.schedule.firstPayment);
        outputs.interest.textContent = money(result.schedule.totalInterest);
        outputs.total.textContent = money(result.schedule.totalPayment);
        const totalCosts = result.fee + result.otherExpenses;
        outputs.deductions.textContent = money(totalCosts);
        outputs.contractRate.textContent = `${azn.format(result.annualRatePercent)}%`;
        const effectiveRatePercent = effectiveRatePercentFor(result);
        outputs.effectiveRate.textContent = `${oneDecimal.format(effectiveRatePercent)}%`;
        if (effectiveRateLabel) {
            effectiveRateLabel.textContent = effectiveRateLabelFor();
        }
        outputs.net.textContent = money(result.principal - totalCosts);

        const rowsHtml = result.schedule.rows.map((row) => `
            <tr>
                <td>${row.number}</td>
                <td>${displayDate(row.date)}</td>
                <td>${money(row.payment)}</td>
                <td>${money(row.principal)}</td>
                <td>${money(row.interest)}</td>
                <td>${money(row.balance)}</td>
            </tr>`).join('');
        scheduleBody.innerHTML = `${rowsHtml}
            <tr class="credit-loan-table-total"><td colspan="2">Cəmi</td><td>${money(result.schedule.totalPayment)}</td><td>${money(result.principal)}</td><td>${money(result.schedule.totalInterest)}</td><td>—</td></tr>`;
    }

    function clearOutputs() {
        currentCalculation = null;
        if (excelExportButton) excelExportButton.disabled = true;
        if (pdfExportButton) pdfExportButton.disabled = true;
        if (exportStatus) exportStatus.textContent = '';
        Object.values(outputs).forEach((output) => { output.textContent = '—'; });
        scheduleBody.innerHTML = '<tr><td colspan="6">Məlumatları yoxlayıb yenidən cəhd edin.</td></tr>';
    }

    function updateVisibility() {
        const mode = card.querySelector('[data-loan-mode][aria-pressed="true"]')?.dataset.loanMode || 'amount';
        amountGroup.hidden = mode !== 'amount';
        budgetGroup.hidden = mode !== 'budget';
        primaryLabel.textContent = mode === 'budget' ? 'Bu aylıq ödənişlə maksimum kredit məbləği' : 'Kredit məbləği';
        commissionSuffix.textContent = commissionType.value === 'percent' ? '%' : 'AZN';
        otherExpenseSuffix.textContent = otherExpenseType.value === 'percent' ? '%' : 'AZN';
    }

    function updateIncompleteFieldHighlights(mode) {
        const primaryInput = mode === 'budget' ? budgetInput : amountInput;
        const primaryHasValue = primaryInput.value.trim() !== '' && Number.isFinite(numberValue(primaryInput));
        incompleteFieldTargets.forEach(({ input, container }) => {
            container?.classList.toggle(
                'credit-loan-incomplete',
                primaryHasValue && input.value.trim() === ''
            );
        });
    }

    function calculate() {
        const mode = card.querySelector('[data-loan-mode][aria-pressed="true"]')?.dataset.loanMode || 'amount';
        updateIncompleteFieldHighlights(mode);
        const annualRatePercent = numberValue(annualRateInput);
        const months = numberValue(termInput);
        const issueDate = localDate(dateInput.value);
        const inputPrincipal = mode === 'amount' ? numberValue(amountInput) : null;
        const paymentCap = mode === 'budget' ? numberValue(budgetInput) : null;
        const enteredCommission = optionalNumberValue(commissionInput);
        const enteredOtherExpense = optionalNumberValue(otherExpenseInput);

        message.textContent = '';
        clearOutputs();

        const inputAmount = mode === 'amount' ? inputPrincipal : paymentCap;
        if (!Number.isFinite(inputAmount) || inputAmount <= 0) {
            if (mode === 'amount' && amountInput.value.trim() === '') return;
            if (mode === 'budget' && budgetInput.value.trim() === '') return;
            message.textContent = mode === 'amount'
                ? 'Kredit məbləğini sıfırdan böyük daxil edin.'
                : 'Aylıq ödəyə biləcəyiniz məbləği sıfırdan böyük daxil edin.';
            return;
        }
        if (!Number.isFinite(annualRatePercent) || annualRatePercent < 0) {
            if (annualRateInput.value.trim() === '') return;
            message.textContent = 'İllik faiz dərəcəsini sıfır və ya daha böyük daxil edin.';
            return;
        }
        if (annualRateInput.value.trim() === '') {
            return;
        }
        if (!Number.isInteger(months) || months < 1) {
            if (termInput.value.trim() === '') return;
            message.textContent = 'Kredit müddətini tam ay sayı kimi daxil edin.';
            return;
        }
        if (!issueDate) {
            message.textContent = 'Kreditin verilmə tarixini seçin.';
            return;
        }
        if (!Number.isFinite(enteredCommission) || enteredCommission < 0) {
            message.textContent = 'Komissiya dərəcəsi və ya məbləği mənfi ola bilməz.';
            return;
        }
        if (!Number.isFinite(enteredOtherExpense) || enteredOtherExpense < 0) {
            message.textContent = 'Digər xərclərin dərəcəsi və ya məbləği mənfi ola bilməz.';
            return;
        }
        const annualRate = annualRatePercent / 100;
        let principal;
        let schedule;
        if (mode === 'budget') {
            const maximum = calculateMaximumPrincipal(paymentCap, annualRate, months, issueDate);
            principal = maximum.principal;
            schedule = maximum.schedule;
        } else {
            principal = inputPrincipal;
            schedule = createSchedule(principal, annualRate, months, issueDate);
        }

        const fee = commissionFor(principal);
        const otherExpenses = otherExpensesFor(principal);
        if (!Number.isFinite(fee) || fee < 0) {
            message.textContent = 'Komissiya məlumatını yoxlayın.';
            return;
        }
        if (!Number.isFinite(otherExpenses) || otherExpenses < 0) {
            message.textContent = 'Digər xərclər məlumatını yoxlayın.';
            return;
        }
        if (fee + otherExpenses > principal) {
            message.textContent = 'Komissiya və digər xərclərin cəmi kredit məbləğindən çox ola bilməz.';
            return;
        }

        setOutputs({
            principal,
            schedule,
            fee,
            otherExpenses,
            mode,
            inputPrincipal,
            paymentCap,
            annualRatePercent,
            months,
            issueDate,
            commissionType: commissionType.value,
            commissionInput: enteredCommission,
            otherExpenseType: otherExpenseType.value,
            otherExpenseInput: enteredOtherExpense
        });
    }

    const exportDate = (date) => new Intl.DateTimeFormat('az-AZ', {
        day: '2-digit', month: '2-digit', year: 'numeric'
    }).format(date);
    const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[character]);
    const exportAmount = (value) => `${azn.format(value)} ₼`;
    function getLoanSummary(result) {
        const totalCosts = result.fee + result.otherExpenses;
        const effectiveRatePercent = effectiveRatePercentFor(result);
        return [
            { label: 'Hesablama istiqaməti', value: result.mode === 'budget' ? 'Aylıq ödənişə görə' : 'Kredit məbləğinə görə', display: result.mode === 'budget' ? 'Aylıq ödənişə görə' : 'Kredit məbləğinə görə', format: '@' },
            { label: result.mode === 'budget' ? 'Daxil edilmiş aylıq ödəniş limiti' : 'Daxil edilmiş kredit məbləği', value: result.mode === 'budget' ? result.paymentCap : result.inputPrincipal, display: exportAmount(result.mode === 'budget' ? result.paymentCap : result.inputPrincipal), format: '#,##0.00 "₼"' },
            { label: 'Hesablanan kredit məbləği', value: result.principal, display: exportAmount(result.principal), format: '#,##0.00 "₼"' },
            { label: 'Müqavilə üzrə illik faiz dərəcəsi', value: result.annualRatePercent / 100, display: `${azn.format(result.annualRatePercent)}%`, format: '0.00%' },
            { label: 'Kredit müddəti', value: result.months, display: `${result.months} ay`, format: '0 "ay"' },
            { label: 'Kreditin alınma tarixi', value: result.issueDate, display: exportDate(result.issueDate), format: 'dd/mm/yyyy' },
            { label: 'İlk ödəniş tarixi', value: result.schedule.rows[0]?.date || result.issueDate, display: exportDate(result.schedule.rows[0]?.date || result.issueDate), format: 'dd/mm/yyyy' },
            { label: 'Standart aylıq ödəniş', value: result.schedule.regularPayment, display: exportAmount(result.schedule.regularPayment), format: '#,##0.00 "₼"' },
            { label: 'İlk ayın ödənişi', value: result.schedule.firstPayment, display: exportAmount(result.schedule.firstPayment), format: '#,##0.00 "₼"' },
            { label: 'Ümumi faiz məbləği', value: result.schedule.totalInterest, display: exportAmount(result.schedule.totalInterest), format: '#,##0.00 "₼"' },
            { label: 'Ümumi ödəniş', value: result.schedule.totalPayment, display: exportAmount(result.schedule.totalPayment), format: '#,##0.00 "₼"' },
            { label: 'Komissiya üsulu', value: result.commissionType === 'percent' ? 'Faiz' : 'Sabit məbləğ', display: result.commissionType === 'percent' ? 'Faiz' : 'Sabit məbləğ', format: '@' },
            { label: 'Daxil edilmiş komissiya', value: result.commissionType === 'percent' ? result.commissionInput / 100 : result.commissionInput, display: result.commissionType === 'percent' ? `${azn.format(result.commissionInput)}%` : exportAmount(result.commissionInput), format: result.commissionType === 'percent' ? '0.00%' : '#,##0.00 "₼"' },
            { label: 'Hesablanan komissiya', value: result.fee, display: exportAmount(result.fee), format: '#,##0.00 "₼"' },
            { label: 'Digər xərclərin üsulu', value: result.otherExpenseType === 'percent' ? 'Faiz' : 'Sabit məbləğ', display: result.otherExpenseType === 'percent' ? 'Faiz' : 'Sabit məbləğ', format: '@' },
            { label: 'Daxil edilmiş digər xərclər', value: result.otherExpenseType === 'percent' ? result.otherExpenseInput / 100 : result.otherExpenseInput, display: result.otherExpenseType === 'percent' ? `${azn.format(result.otherExpenseInput)}%` : exportAmount(result.otherExpenseInput), format: result.otherExpenseType === 'percent' ? '0.00%' : '#,##0.00 "₼"' },
            { label: 'Hesablanan digər xərclər', value: result.otherExpenses, display: exportAmount(result.otherExpenses), format: '#,##0.00 "₼"' },
            { label: 'Tutulacaq komissiya və xərclər', value: totalCosts, display: exportAmount(totalCosts), format: '#,##0.00 "₼"' },
            { label: effectiveRateLabelFor(), value: effectiveRatePercent / 100, display: `${oneDecimal.format(effectiveRatePercent)}%`, format: '0.0%' },
            { label: 'Kassadan net alınacaq məbləğ', value: result.principal - totalCosts, display: exportAmount(result.principal - totalCosts), format: '#,##0.00 "₼"' }
        ];
    }

    function exportLoanToExcel() {
        if (!currentCalculation) return;
        if (!window.XLSX) {
            if (exportStatus) exportStatus.textContent = 'Excel ixracı hazırda əlçatan deyil. Səhifəni yeniləyib yenidən yoxlayın.';
            return;
        }
        const result = currentCalculation;
        const summary = getLoanSummary(result);
        const workbook = window.XLSX.utils.book_new();
        const summaryRows = [
            ['BEST THINK KONSALTİNQ', ''],
            ['Kredit kalkulyatoru – nəticə', ''],
            ['Kredit məlumatları', ''],
            ['Göstərici', 'Dəyər'],
            ...summary.map((item) => [item.label, item.value])
        ];
        const summarySheet = window.XLSX.utils.aoa_to_sheet(summaryRows);
        summarySheet['!merges'] = [
            { s: { r: 0, c: 0 }, e: { r: 0, c: 1 } },
            { s: { r: 1, c: 0 }, e: { r: 1, c: 1 } },
            { s: { r: 2, c: 0 }, e: { r: 2, c: 1 } }
        ];
        summarySheet['!cols'] = [{ wch: 39 }, { wch: 29 }];
        summarySheet['!rows'] = [{ hpt: 28 }, { hpt: 25 }, { hpt: 22 }, { hpt: 22 }, ...summary.map(() => ({ hpt: 22 }))];
        const setCellStyle = (sheet, address, style) => {
            if (sheet[address]) sheet[address].s = style;
        };
        const titleStyle = {
            fill: { patternType: 'solid', fgColor: { rgb: '173F70' } },
            font: { name: 'Arial', bold: true, color: { rgb: 'FFFFFF' }, sz: 15 },
            alignment: { horizontal: 'center', vertical: 'center', wrapText: true }
        };
        const sectionStyle = {
            fill: { patternType: 'solid', fgColor: { rgb: 'E7EFF8' } },
            font: { name: 'Arial', bold: true, color: { rgb: '244F82' }, sz: 11 },
            alignment: { horizontal: 'center', vertical: 'center', wrapText: true }
        };
        const headerStyle = {
            fill: { patternType: 'solid', fgColor: { rgb: 'D9E4F1' } },
            font: { name: 'Arial', bold: true, color: { rgb: '26384D' }, sz: 10 },
            alignment: { horizontal: 'center', vertical: 'center', wrapText: true }
        };
        const cellStyle = {
            font: { name: 'Arial', color: { rgb: '26384D' }, sz: 10 },
            alignment: { horizontal: 'center', vertical: 'center', wrapText: true },
            border: {
                bottom: { style: 'thin', color: { rgb: 'E2E8F0' } }
            }
        };
        ['A1', 'A2'].forEach((address) => setCellStyle(summarySheet, address, titleStyle));
        setCellStyle(summarySheet, 'A3', sectionStyle);
        ['A4', 'B4'].forEach((address) => setCellStyle(summarySheet, address, headerStyle));
        for (let row = 4; row < summaryRows.length; row += 1) {
            ['A', 'B'].forEach((column) => setCellStyle(summarySheet, `${column}${row + 1}`, cellStyle));
            const item = summary[row - 4];
            if (summarySheet[`B${row + 1}`]) summarySheet[`B${row + 1}`].z = item.format;
        }
        const emphasizedLabels = new Set([
            'Hesablanan kredit məbləği',
            'Tutulacaq komissiya və xərclər',
            'Kassadan net alınacaq məbləğ'
        ]);
        summary.forEach((item, index) => {
            if (!emphasizedLabels.has(item.label)) return;
            const row = index + 5;
            ['A', 'B'].forEach((column) => setCellStyle(summarySheet, `${column}${row}`, {
                ...cellStyle,
                font: { name: 'Arial', bold: true, color: { rgb: '173F70' }, sz: 10 },
                fill: { patternType: 'solid', fgColor: { rgb: 'F0F5FA' } }
            }));
        });
        window.XLSX.utils.book_append_sheet(workbook, summarySheet, 'Kredit məlumatları');

        const scheduleRows = [
            ['Aylıq ödəniş qrafiki'],
            ['№', 'Ödəniş tarixi', 'Aylıq ödəniş', 'Əsas borc', 'Faiz məbləği', 'Qalıq borc'],
            ...result.schedule.rows.map((row) => [
                row.number, row.date, row.payment, row.principal, row.interest, row.balance
            ]),
            ['Cəmi', '', result.schedule.totalPayment, result.principal, result.schedule.totalInterest, '—']
        ];
        const scheduleSheet = window.XLSX.utils.aoa_to_sheet(scheduleRows);
        scheduleSheet['!merges'] = [{ s: { r: 0, c: 0 }, e: { r: 0, c: 5 } }];
        scheduleSheet['!cols'] = [
            { wch: 8 }, { wch: 18 }, { wch: 20 }, { wch: 20 }, { wch: 20 }, { wch: 20 }
        ];
        scheduleSheet['!rows'] = [{ hpt: 28 }, { hpt: 34 }, ...result.schedule.rows.map(() => ({ hpt: 21 })), { hpt: 23 }];
        setCellStyle(scheduleSheet, 'A1', titleStyle);
        for (let column = 0; column < 6; column += 1) {
            const address = window.XLSX.utils.encode_cell({ r: 1, c: column });
            setCellStyle(scheduleSheet, address, headerStyle);
        }
        for (let row = 2; row < scheduleRows.length; row += 1) {
            for (let column = 0; column < 6; column += 1) {
                const address = window.XLSX.utils.encode_cell({ r: row, c: column });
                setCellStyle(scheduleSheet, address, row === scheduleRows.length - 1
                    ? { ...cellStyle, font: { name: 'Arial', bold: true, color: { rgb: '173F70' }, sz: 10 }, fill: { patternType: 'solid', fgColor: { rgb: 'F0F5FA' } } }
                    : cellStyle);
            }
        }
        for (let row = 2; row < result.schedule.rows.length + 2; row += 1) {
            const address = `B${row + 1}`;
            if (scheduleSheet[address]) scheduleSheet[address].z = 'dd/mm/yyyy';
            for (const column of ['C', 'D', 'E', 'F']) {
                const amountAddress = `${column}${row + 1}`;
                if (scheduleSheet[amountAddress]) scheduleSheet[amountAddress].z = '#,##0.00';
            }
        }
        const scheduleTotalRow = result.schedule.rows.length + 3;
        ['C', 'D', 'E'].forEach((column) => {
            const address = `${column}${scheduleTotalRow}`;
            if (scheduleSheet[address]) scheduleSheet[address].z = '#,##0.00';
        });
        window.XLSX.utils.book_append_sheet(workbook, scheduleSheet, 'Ödəniş qrafiki');
        workbook.Props = {
            ...(workbook.Props || {}),
            Title: 'Kredit ödəniş qrafiki',
            Subject: 'Kredit kalkulyatoru hesablaması',
            Author: 'Best Think Konsaltinq'
        };
        window.XLSX.writeFile(workbook, 'BestThink_kredit_odenis_qrafiki.xlsx', {
            bookType: 'xlsx', cellStyles: true
        });
        if (exportStatus) exportStatus.textContent = 'Excel hesabatı yükləndi.';
    }

    function exportLoanToPdf() {
        if (!currentCalculation) return;
        const printWindow = window.open('', '_blank');
        if (!printWindow) {
            if (exportStatus) exportStatus.textContent = 'PDF pəncərəsi açılmadı. Brauzerdə açılan pəncərələrə icazə verib yenidən cəhd edin.';
            return;
        }
        const result = currentCalculation;
        const summaryRows = getLoanSummary(result).map((item) => `
            <tr><th>${escapeHtml(item.label)}</th><td>${escapeHtml(item.display)}</td></tr>`).join('');
        const scheduleRows = result.schedule.rows.map((row) => `
            <tr><td>${row.number}</td><td>${escapeHtml(exportDate(row.date))}</td><td>${escapeHtml(exportAmount(row.payment))}</td><td>${escapeHtml(exportAmount(row.principal))}</td><td>${escapeHtml(exportAmount(row.interest))}</td><td>${escapeHtml(exportAmount(row.balance))}</td></tr>`).join('');
        const totalCosts = result.fee + result.otherExpenses;
        const html = `<!doctype html><html lang="az"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Best Think - Kredit ödəniş qrafiki</title>
            <style>
                @page { size: A4 landscape; margin: 12mm; }
                * { box-sizing: border-box; }
                body { margin: 0; color: #243447; font: 10pt Arial, sans-serif; }
                h1 { margin: 0 0 4px; color: #173f70; font-size: 20pt; text-align: center; }
                .brand { margin: 0 0 18px; color: #68788b; font-size: 9pt; text-align: center; }
                h2 { margin: 18px 0 8px; color: #244f82; font-size: 12pt; }
                table { width: 100%; border-collapse: collapse; table-layout: fixed; }
                th, td { padding: 6px 8px; border: 1px solid #dce3eb; text-align: center; vertical-align: middle; }
                .summary th { width: 42%; background: #f2f6fb; font-weight: 600; }
                .summary td { width: 58%; }
                .schedule { margin-top: 4px; font-size: 8.5pt; font-variant-numeric: tabular-nums; }
                .schedule thead { display: table-header-group; }
                .schedule th { background: #e8eff7; color: #244f82; }
                .schedule tr { break-inside: avoid; page-break-inside: avoid; }
                .total-row { background: #f2f6fb; font-weight: 700; }
                @media print { body { -webkit-print-color-adjust: exact; print-color-adjust: exact; } }
            </style></head><body>
            <h1>Kredit ödəniş qrafiki</h1><p class="brand">Best Think Konsaltinq</p>
            <h2>Kredit məlumatları</h2><table class="summary"><tbody>${summaryRows}</tbody></table>
            <h2>Aylıq ödəniş qrafiki</h2><table class="schedule"><thead><tr><th>№</th><th>Ödəniş tarixi</th><th>Aylıq ödəniş</th><th>Əsas borc</th><th>Faiz məbləği</th><th>Qalıq borc</th></tr></thead><tbody>${scheduleRows}
            <tr class="total-row"><td colspan="2">Cəmi</td><td>${escapeHtml(exportAmount(result.schedule.totalPayment))}</td><td>${escapeHtml(exportAmount(result.principal))}</td><td>${escapeHtml(exportAmount(result.schedule.totalInterest))}</td><td>—</td></tr>
            </tbody></table><script>window.addEventListener('load', function(){ setTimeout(function(){ window.focus(); window.print(); }, 300); });</script></body></html>`;
        printWindow.document.open();
        printWindow.document.write(html);
        printWindow.document.close();
        if (exportStatus) exportStatus.textContent = 'Çap pəncərəsində “PDF kimi saxla” seçin.';
    }

    excelExportButton?.addEventListener('click', exportLoanToExcel);
    pdfExportButton?.addEventListener('click', exportLoanToPdf);

    modeButtons.forEach((button) => {
        button.addEventListener('click', () => {
            const nextMode = button.dataset.loanMode;
            const currentMode = settingsMode;
            const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            const animatedElements = Array.from(modeAnimatedElements);

            if (modeTransitionTimer) {
                window.clearTimeout(modeTransitionTimer);
                modeTransitionTimer = null;
            }
            animatedElements.forEach((element) => element.getAnimations().forEach((animation) => animation.cancel()));

            switchModeSettings(nextMode);

            if (currentMode === nextMode && !modeTransitionTimer) {
                modeButtons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
                updateVisibility();
                calculate();
                return;
            }

            if (reduceMotion) {
                modeButtons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
                updateVisibility();
                calculate();
                return;
            }

            const exitOffset = nextMode === 'budget' ? -26 : 26;
            animatedElements.filter((element) => !element.hidden).forEach((element) => {
                element.animate(
                    [{ transform: 'translateX(0)', opacity: 1 }, { transform: `translateX(${exitOffset}px)`, opacity: 0 }],
                    { duration: 145, easing: 'ease-in', fill: 'forwards' }
                );
            });
            modeButtons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
            modeTransitionTimer = window.setTimeout(() => {
                animatedElements.forEach((element) => element.getAnimations().forEach((animation) => animation.cancel()));
                updateVisibility();
                calculate();

                const enterOffset = nextMode === 'budget' ? 26 : -26;
                animatedElements.filter((element) => !element.hidden).forEach((element) => {
                    element.animate(
                        [{ transform: `translateX(${enterOffset}px)`, opacity: 0 }, { transform: 'translateX(0)', opacity: 1 }],
                        { duration: 255, easing: 'cubic-bezier(.22,.61,.36,1)' }
                    );
                });
                modeTransitionTimer = window.setTimeout(() => {
                    animatedElements.forEach((element) => element.getAnimations().forEach((animation) => animation.cancel()));
                    modeTransitionTimer = null;
                }, 270);
            }, 145);
        });
    });
    commissionType.addEventListener('change', () => {
        updateVisibility();
        calculate();
    });
    otherExpenseType.addEventListener('change', () => {
        updateVisibility();
        calculate();
    });
    [amountInput, budgetInput, annualRateInput, termInput, dateInput,
        commissionInput, otherExpenseInput].forEach((input) => {
        input.addEventListener('input', calculate);
        input.addEventListener('change', calculate);
    });

    updateVisibility();
    calculate();
})();

/* =========================================================
   MƏZUNİYYƏT HAQQI KALKULYATORU — ilkin preview
   Təqvim günləri, 12 aylıq orta qazanc və aylıq iş günü müqayisəsi.
   ========================================================= */
(() => {
    const card = document.querySelector('#vacation-calculator-panel');
    if (!card) return;

    const leaveDaysInput = card.querySelector('#vacation-days');
    const leaveStartInput = card.querySelector('#vacation-start');
    const leaveEndOutput = card.querySelector('#vacation-end');
    const holidayDialog = card.querySelector('#vacation-holiday-dialog');
    const openHolidayDialogButton = card.querySelector('#vacation-holidays-open');
    const closeHolidayDialogButton = card.querySelector('#vacation-holiday-dialog-close');
    const saveHolidayChangesButton = card.querySelector('#vacation-holiday-save');
    const holidayDialogList = card.querySelector('#vacation-holiday-list');
    const customHolidayNameInput = card.querySelector('#vacation-custom-holiday-name');
    const holidayNameControl = card.querySelector('.vacation-holiday-name-control');
    const holidayNameToggle = card.querySelector('#vacation-holiday-name-toggle');
    const holidayNameOptions = card.querySelector('#vacation-holiday-name-options');
    const holidayNameOptionButtons = Array.from(holidayNameOptions.querySelectorAll('[data-holiday-name]'));
    const customHolidayDateInput = card.querySelector('#vacation-custom-holiday-date');
    const customHolidayDaysInput = card.querySelector('#vacation-custom-holiday-days');
    const addCustomHolidayButton = card.querySelector('#vacation-custom-holiday-add');
    const votingHolidayNote = card.querySelector('#vacation-voting-note');
    const customHolidayStatus = card.querySelector('#vacation-holiday-add-status');
    const employmentStartInput = card.querySelector('#vacation-employment-start');
    const tenureNote = card.querySelector('#vacation-tenure-note');
    const earningsMonthHeading = card.querySelector('#vacation-earnings-month-heading');
    const earningsHeader = card.querySelector('.vacation-earnings-header');
    const earningsExclusionHeading = card.querySelector('.vacation-earnings-exclusion-heading');
    const earningsWorkdaysHeading = card.querySelector('.vacation-earnings-workdays-heading');
    const earningsDailyHeading = card.querySelector('.vacation-earnings-daily-heading');
    const holidayCountOutput = card.querySelector('#vacation-holiday-count');
    const earningsList = card.querySelector('#vacation-earnings-list');
    const sameWageToggle = card.querySelector('#vacation-same-wage-toggle');
    sameWageToggle.defaultChecked = false;
    sameWageToggle.checked = false;
    const earningsSummaryMonthCount = card.querySelector('#vacation-summary-month-count');
    const earningsSummaryWageTotal = card.querySelector('#vacation-summary-wage-total');
    const earningsSummaryCalendarDays = card.querySelector('#vacation-summary-calendar-days');
    const earningsSummaryDaysLabel = card.querySelector('#vacation-summary-days-label');
    const earningsSummaryDailyWage = card.querySelector('#vacation-summary-daily-wage');
    const earningsSummaryCalculationNote = card.querySelector('#vacation-summary-calculation-note');
    const previousEarningsSummary = card.querySelector('.vacation-earnings-details > summary');
    const sortMonthsButton = card.querySelector('#vacation-sort-months');
    const excludedPaymentsDialog = card.querySelector('#vacation-excluded-payments-dialog');
    const excludedPaymentsOpenButton = card.querySelector('#vacation-excluded-payments-open');
    const excludedPaymentsCloseButton = card.querySelector('#vacation-excluded-payments-close');
    const vacationScheduleDays = 5;
    const lastSalaryList = card.querySelector('#vacation-last-salary-list');
    const status = card.querySelector('#vacation-status');
    const averageResult = card.querySelector('#vacation-average-result');
    const averageDetail = card.querySelector('#vacation-average-detail');
    const lastSalaryResult = card.querySelector('#vacation-last-salary-result');
    const lastSalaryDetail = card.querySelector('#vacation-last-salary-detail');
    const averageCard = card.querySelector('#vacation-average-card');
    const lastSalaryCard = card.querySelector('#vacation-last-salary-card');
    const monthlyAllocationPanel = card.querySelector('#vacation-monthly-allocation');
    const monthlyAllocationRows = card.querySelector('#vacation-allocation-rows');

    const earningsState = new Map();
    const currentWageState = new Map();
    const customHolidayDates = new Set();
    const customHolidayDetails = new Map();
    const excludedAutomaticHolidayDates = new Set();
    let holidayDraftDates = null;
    let holidayDraftDetails = null;
    let holidayDraftExcludedAutomaticDates = null;
    let oldestFirst = false;
    let activeLeaveEnd = null;
    const azMonths = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avqust', 'sentyabr', 'oktyabr', 'noyabr', 'dekabr'];

    const parseDate = (value) => {
        if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
        const parts = value.split('-').map(Number);
        const date = new Date(parts[0], parts[1] - 1, parts[2]);
        return Number.isNaN(date.getTime()) ? null : date;
    };
    const toIso = (date) => {
        if (!date) return '';
        return date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0') + '-' + String(date.getDate()).padStart(2, '0');
    };
    const dateLabel = (date) => date
        ? String(date.getDate()).padStart(2, '0') + '.' + String(date.getMonth() + 1).padStart(2, '0') + '.' + date.getFullYear()
        : '—';
    const monthKey = (date) => date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0');
    const monthStart = (date) => new Date(date.getFullYear(), date.getMonth(), 1);
    const shiftMonth = (date, amount) => new Date(date.getFullYear(), date.getMonth() + amount, 1);
    const calendarDaysInMonth = (date) => new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
    const calendarDaysBetween = (start, endExclusive) => start && endExclusive
        ? Math.round((Date.UTC(endExclusive.getFullYear(), endExclusive.getMonth(), endExclusive.getDate()) - Date.UTC(start.getFullYear(), start.getMonth(), start.getDate())) / 86400000)
        : null;
    const addCalendarMonths = (date, amount) => {
        const targetMonth = new Date(date.getFullYear(), date.getMonth() + amount, 1);
        return new Date(targetMonth.getFullYear(), targetMonth.getMonth(), Math.min(date.getDate(), calendarDaysInMonth(targetMonth)));
    };
    function getEmploymentTenure() {
        const employmentStart = parseDate(employmentStartInput.value);
        const leaveStart = parseDate(leaveStartInput.value);
        if (!employmentStart || !leaveStart || employmentStart > leaveStart) {
            return { employmentStart, leaveStart, under12Months: false, underOneMonth: false, completedMonthCount: 0, datesValid: false };
        }
        const firstCompletedMonth = new Date(
            employmentStart.getFullYear(),
            employmentStart.getMonth() + (employmentStart.getDate() === 1 ? 0 : 1),
            1
        );
        const lastCompletedMonth = shiftMonth(monthStart(leaveStart), -1);
        const completedMonthCount = firstCompletedMonth <= lastCompletedMonth
            ? (lastCompletedMonth.getFullYear() - firstCompletedMonth.getFullYear()) * 12
                + lastCompletedMonth.getMonth() - firstCompletedMonth.getMonth() + 1
            : 0;
        return {
            employmentStart,
            leaveStart,
            under12Months: completedMonthCount < 12,
            underOneMonth: leaveStart < addCalendarMonths(employmentStart, 1),
            completedMonthCount,
            datesValid: true
        };
    }
    const monthLabel = (date) => azMonths[date.getMonth()] + ' ' + date.getFullYear();
    const vacationPeriodLabel = (start, end) => {
        const firstMonth = monthStart(start);
        const lastMonth = monthStart(end);
        const firstName = azMonths[firstMonth.getMonth()];
        const lastName = azMonths[lastMonth.getMonth()];
        const capitalize = (text) => text.charAt(0).toLocaleUpperCase('az-AZ') + text.slice(1);
        if (firstMonth.getFullYear() === lastMonth.getFullYear()) {
            return capitalize(firstName) + '–' + capitalize(lastName) + ' ' + firstMonth.getFullYear();
        }
        return capitalize(monthLabel(firstMonth)) + ' – ' + capitalize(monthLabel(lastMonth));
    };
    const currency = (amount) => new Intl.NumberFormat('az-AZ', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(amount) + ' ₼';
    const numericValue = (input) => {
        if (!input || input.value.trim() === '') return null;
        const value = Number(input.value);
        return Number.isFinite(value) && value >= 0 ? value : null;
    };
    function getAutomaticHolidayDates() {
        const dates = new Set();
        const start = parseDate(leaveStartInput.value);
        const requestedDays = Number(leaveDaysInput.value);
        if (start) {
            const yearsToCheck = Math.min(5, Math.max(1, Math.ceil((requestedDays > 0 ? requestedDays : 1) / 365) + 1));
            for (let offset = 0; offset <= yearsToCheck; offset += 1) {
                const year = start.getFullYear() + offset;
                [
                    year + '-01-01', year + '-01-02', year + '-01-20',
                    year + '-03-08',
                    year + '-05-09', year + '-05-28',
                    year + '-06-15', year + '-06-26',
                    year + '-11-08', year + '-11-09', year + '-12-31'
                ].forEach((date) => dates.add(date));
            }
        }
        return dates;
    }

    function getHolidayDates(customDates = customHolidayDates, excludedDates = excludedAutomaticHolidayDates) {
        const dates = getAutomaticHolidayDates();
        excludedDates.forEach((date) => dates.delete(date));
        customDates.forEach((date) => dates.add(date));
        return dates;
    }

    function getHolidayName(dateValue, detailsMap = customHolidayDetails, datesSet = customHolidayDates, excludedDates = excludedAutomaticHolidayDates) {
        const monthDay = dateValue.slice(5);
        const names = [];
        const isAutomatic = getAutomaticHolidayDates().has(dateValue) && !excludedDates.has(dateValue);
        if (isAutomatic && (monthDay === '01-01' || monthDay === '01-02')) names.push('Yeni il bayramı');
        if (isAutomatic && monthDay === '01-20') names.push('20 Yanvar — ümumxalq hüzn günü');
        if (isAutomatic && monthDay === '03-08') names.push('Qadınlar günü');
        if (isAutomatic && monthDay === '05-09') names.push('Faşizm üzərində qələbə günü');
        if (isAutomatic && monthDay === '05-28') names.push('Müstəqillik Günü');
        if (isAutomatic && monthDay === '06-15') names.push('Milli qurtuluş günü');
        if (isAutomatic && monthDay === '06-26') names.push('Silahlı Qüvvələr günü');
        if (isAutomatic && monthDay === '11-08') names.push('Zəfər Günü');
        if (isAutomatic && monthDay === '11-09') names.push('Dövlət bayrağı günü');
        if (isAutomatic && monthDay === '12-31') names.push('Dünya azərbaycanlılarının həmrəyliyi günü');
        const customDetails = detailsMap.get(dateValue) || [];
        customDetails.forEach((detail) => {
            const suffixes = { 0: '-cu', 1: '-ci', 2: '-ci', 3: '-cü', 4: '-cü', 5: '-ci', 6: '-cı', 7: '-ci', 8: '-ci', 9: '-cu' };
            const dayText = detail.dayCount > 1
                ? ' — ' + detail.dayNumber + suffixes[detail.dayNumber % 10] + ' gün'
                : '';
            names.push(detail.name + dayText);
        });
        if (datesSet.has(dateValue) && customDetails.length === 0) names.push('Əlavə edilmiş bayram günü');
        return names.join(' · ') || 'Əlavə bayram günü';
    }

    function renderHolidayDialogList() {
        holidayDialogList.replaceChildren();
        const activeCustomDates = holidayDraftDates || customHolidayDates;
        const activeHolidayDetails = holidayDraftDetails || customHolidayDetails;
        const activeExcludedAutomaticDates = holidayDraftExcludedAutomaticDates || excludedAutomaticHolidayDates;
        const automaticHolidayDates = getAutomaticHolidayDates();
        const dialogHolidayDates = getHolidayDates(activeCustomDates, activeExcludedAutomaticDates);
        const start = parseDate(leaveStartInput.value);
        const end = activeLeaveEnd;
        const inRangeDates = start && end
            ? Array.from(dialogHolidayDates).filter((value) => {
                const date = parseDate(value);
                return date && date >= start && date <= end;
            })
            : [];
        const shownDates = new Set(inRangeDates);
        activeCustomDates.forEach((date) => shownDates.add(date));

        if (!start || !end) {
            const empty = document.createElement('p');
            empty.className = 'vacation-holiday-empty';
            empty.textContent = 'Bayram günlərini görmək üçün məzuniyyətin başlanma tarixini və gün sayını daxil edin.';
            holidayDialogList.appendChild(empty);
        } else if (inRangeDates.length === 0) {
            const empty = document.createElement('p');
            empty.className = 'vacation-holiday-empty';
            empty.textContent = 'Seçilən məzuniyyət aralığında avtomatik nəzərə alınan bayram günü yoxdur.';
            holidayDialogList.appendChild(empty);
        }

        Array.from(shownDates).sort().forEach((dateValue) => {
            const date = parseDate(dateValue);
            const isInRange = Boolean(start && end && date && date >= start && date <= end);
            const entry = document.createElement('div');
            entry.className = 'vacation-holiday-entry';
            const main = document.createElement('div');
            main.className = 'vacation-holiday-entry-main';
            const dateText = document.createElement('span');
            dateText.className = 'vacation-holiday-entry-date';
            dateText.textContent = dateLabel(date);
            const name = document.createElement('span');
            name.className = 'vacation-holiday-entry-name';
            name.textContent = getHolidayName(dateValue, activeHolidayDetails, activeCustomDates, activeExcludedAutomaticDates);
            main.append(dateText, name);
            entry.appendChild(main);

            const actions = document.createElement('div');
            actions.className = 'vacation-holiday-entry-actions';
            const isAutomatic = automaticHolidayDates.has(dateValue) && !activeExcludedAutomaticDates.has(dateValue);
            if (isAutomatic) {
                const removeAutomatic = document.createElement('button');
                removeAutomatic.type = 'button';
                removeAutomatic.className = 'vacation-holiday-entry-remove is-danger';
                removeAutomatic.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"></path><path d="M8 6V4h8v2"></path><path d="M19 6l-1 14H6L5 6"></path><path d="M10 11v5M14 11v5"></path></svg>';
                removeAutomatic.setAttribute('aria-label', dateLabel(date) + ' tarixli avtomatik bayram gününü siyahıdan çıxar');
                removeAutomatic.title = 'Avtomatik bayram gününü siyahıdan çıxar';
                removeAutomatic.addEventListener('click', () => {
                    const confirmed = window.confirm(dateLabel(date) + ' tarixli avtomatik bayram gününü siyahıdan çıxarmaq istədiyinizə əminsiniz? Bu tarix məzuniyyətin bitmə tarixinə daxil ediləcək.');
                    if (!confirmed) return;
                    activeExcludedAutomaticDates.add(dateValue);
                    customHolidayStatus.textContent = 'Avtomatik bayram günü siyahıdan çıxarıldı. Dəyişikliyi tətbiq etmək üçün “Yadda saxla” düyməsini basın.';
                    renderHolidayDialogList();
                });
                actions.appendChild(removeAutomatic);
            }
            if (activeCustomDates.has(dateValue)) {
                if (!isInRange) {
                    const rangeNote = document.createElement('span');
                    rangeNote.className = 'vacation-holiday-entry-status';
                    rangeNote.textContent = 'Cari məzuniyyət aralığına düşmür; bitmə tarixinə hazırda təsir etmir.';
                    entry.appendChild(rangeNote);
                }
                const remove = document.createElement('button');
                remove.type = 'button';
                remove.className = 'vacation-holiday-entry-remove';
                remove.textContent = '×';
                remove.setAttribute('aria-label', dateLabel(date) + ' tarixini sil');
                remove.addEventListener('click', () => {
                    activeCustomDates.delete(dateValue);
                    activeHolidayDetails.delete(dateValue);
                    customHolidayStatus.textContent = 'Tarix siyahıdan silindi. Dəyişikliyi tətbiq etmək üçün “Yadda saxla” düyməsini basın.';
                    renderHolidayDialogList();
                });
                actions.appendChild(remove);
            }
            if (actions.childElementCount) entry.appendChild(actions);
            holidayDialogList.appendChild(entry);
        });
    }

    function addCustomHolidayDate() {
        const holidayName = customHolidayNameInput.value.trim();
        const dateValue = customHolidayDateInput.value;
        const dayCount = Number(customHolidayDaysInput.value);
        if (!holidayName) {
            customHolidayStatus.textContent = 'Bayramın adını daxil edin.';
            return;
        }
        if (!parseDate(dateValue)) {
            customHolidayStatus.textContent = 'Bayramın birinci gününün tarixini seçin.';
            return;
        }
        if (!Number.isInteger(dayCount) || dayCount < 1 || dayCount > 366) {
            customHolidayStatus.textContent = 'Gün sayını 1–366 aralığında tam ədəd kimi daxil edin.';
            return;
        }

        const activeCustomDates = holidayDraftDates || customHolidayDates;
        const activeHolidayDetails = holidayDraftDetails || customHolidayDetails;
        const activeExcludedAutomaticDates = holidayDraftExcludedAutomaticDates || excludedAutomaticHolidayDates;
        const existingDates = getHolidayDates(activeCustomDates, activeExcludedAutomaticDates);
        let overlapCount = 0;
        const firstDate = parseDate(dateValue);
        for (let dayNumber = 1; dayNumber <= dayCount; dayNumber += 1) {
            const currentDate = new Date(firstDate.getFullYear(), firstDate.getMonth(), firstDate.getDate() + dayNumber - 1);
            const currentDateValue = toIso(currentDate);
            if (existingDates.has(currentDateValue)) overlapCount += 1;
            activeCustomDates.add(currentDateValue);
            const details = activeHolidayDetails.get(currentDateValue) || [];
            details.push({ name: holidayName, dayNumber, dayCount });
            activeHolidayDetails.set(currentDateValue, details);
        }
        customHolidayNameInput.value = '';
        customHolidayDateInput.value = '';
        customHolidayDaysInput.value = '1';
        updateVotingHolidayNote();
        setHolidayNameOptionsOpen(false);
        customHolidayStatus.textContent = dayCount + ' gün siyahıya əlavə edildi.' + (overlapCount ? ' ' + overlapCount + ' üst-üstə düşən tarix hesablamada bir dəfə nəzərə alınır.' : '') + ' Dəyişikliyi tətbiq etmək üçün “Yadda saxla” düyməsini basın.';
        renderHolidayDialogList();
    }

    function setHolidayNameOptionsOpen(isOpen) {
        holidayNameOptions.hidden = !isOpen;
        holidayNameToggle.setAttribute('aria-expanded', String(isOpen));
        holidayNameToggle.setAttribute('aria-label', isOpen ? 'Bayram seçimlərini bağla' : 'Bayram seçimlərini aç');
        customHolidayNameInput.setAttribute('aria-expanded', String(isOpen));
        if (isOpen) filterHolidayNameOptions();
    }

    function filterHolidayNameOptions() {
        const query = customHolidayNameInput.value.trim().toLocaleLowerCase('az');
        let visibleCount = 0;
        holidayNameOptionButtons.forEach((option) => {
            const matches = option.dataset.holidayName.toLocaleLowerCase('az').includes(query);
            option.hidden = !matches;
            option.setAttribute('aria-selected', String(option.dataset.holidayName === customHolidayNameInput.value.trim()));
            if (matches) visibleCount += 1;
        });
        let emptyMessage = holidayNameOptions.querySelector('.vacation-holiday-name-empty');
        if (!visibleCount) {
            if (!emptyMessage) {
                emptyMessage = document.createElement('p');
                emptyMessage.className = 'vacation-holiday-name-empty';
                emptyMessage.textContent = 'Uyğun hazır seçim yoxdur; yazdığınız adı əlavə edə bilərsiniz.';
                holidayNameOptions.appendChild(emptyMessage);
            }
        } else if (emptyMessage) {
            emptyMessage.remove();
        }
    }

    function updateVotingHolidayNote() {
        const isVotingDay = customHolidayNameInput.value.trim().toLocaleLowerCase('az') === 'səsvermə günü';
        votingHolidayNote.hidden = !isVotingDay;
    }

    function saveHolidayChanges() {
        if (!holidayDraftDates || !holidayDraftDetails) {
            holidayDialog.close();
            return;
        }
        customHolidayDates.clear();
        holidayDraftDates.forEach((date) => customHolidayDates.add(date));
        customHolidayDetails.clear();
        holidayDraftDetails.forEach((details, date) => {
            customHolidayDetails.set(date, details.map((detail) => ({ ...detail })));
        });
        excludedAutomaticHolidayDates.clear();
        (holidayDraftExcludedAutomaticDates || new Set()).forEach((date) => excludedAutomaticHolidayDates.add(date));
        holidayDraftDates = null;
        holidayDraftDetails = null;
        holidayDraftExcludedAutomaticDates = null;
        updateLeaveEnd(getHolidayDates());
        renderCurrentWageMonths();
        calculate();
        holidayDialog.close();
    }

    function calculateLeaveEnd(start, paidCalendarDays, holidaySet) {
        if (!start || !Number.isInteger(paidCalendarDays) || paidCalendarDays < 1) return null;
        const cursor = new Date(start.getFullYear(), start.getMonth(), start.getDate());
        let counted = 0;
        let safety = 0;
        while (counted < paidCalendarDays && safety < 740) {
            if (!holidaySet.has(toIso(cursor))) counted += 1;
            if (counted < paidCalendarDays) cursor.setDate(cursor.getDate() + 1);
            safety += 1;
        }
        return counted === paidCalendarDays ? cursor : null;
    }

    function updateLeaveEnd(holidaySet) {
        const start = parseDate(leaveStartInput.value);
        const days = Number(leaveDaysInput.value);
        const end = calculateLeaveEnd(start, days, holidaySet);
        activeLeaveEnd = end;
        leaveEndOutput.value = end ? dateLabel(end) : '';
        const count = start && end
            ? Array.from(holidaySet).filter((value) => {
                const date = parseDate(value);
                return date && date >= start && date <= end;
            }).length
            : 0;
        holidayCountOutput.textContent = 'Bayram günləri: ' + count;
        return end;
    }

    function snapshotEarningsRows() {
        earningsList.querySelectorAll('[data-vacation-month-row]').forEach((row) => {
            const key = row.dataset.vacationMonthRow;
            const previousEntry = earningsState.get(key) || {};
            const statusSelect = row.querySelector('[data-vacation-earnings-status]');
            earningsState.set(key, {
                amount: row.querySelector('[data-vacation-earnings-amount]').value,
                status: statusSelect ? statusSelect.value : (previousEntry.status || 'include')
            });
        });
    }

    function setAllEarningsAmounts(value, isDefaultZero = false) {
        earningsList.querySelectorAll('[data-vacation-earnings-amount]').forEach((input) => {
            input.value = value;
            input.classList.toggle('is-default-zero', isDefaultZero);
        });
    }

    function getEarningsMonthRows() {
        const tenure = getEmploymentTenure();
        const { leaveStart, employmentStart, under12Months, underOneMonth, completedMonthCount, datesValid } = tenure;
        if (!datesValid) {
            return { rows: [], targetCount: 0, included: 0, under12Months: false, underOneMonth: false, completedMonthCount: 0, datesValid: false };
        }

        const lastCompletedMonth = shiftMonth(monthStart(leaveStart), -1);
        const rows = [];
        let included = 0;

        if (under12Months) {
            const firstCompletedMonth = new Date(
                employmentStart.getFullYear(),
                employmentStart.getMonth() + (employmentStart.getDate() === 1 ? 0 : 1),
                1
            );
            for (let date = firstCompletedMonth; date <= lastCompletedMonth; date = shiftMonth(date, 1)) {
                const key = monthKey(date);
                const entry = earningsState.get(key) || { amount: '', status: 'include' };
                rows.push({ date, key, entry, isVacationMonth: false });
                if (entry.status === 'include') included += 1;
            }

            // When no prior full calendar month exists, keep the leave month visible.
            if (completedMonthCount === 0 && rows.length === 0) {
                const date = monthStart(leaveStart);
                const key = monthKey(date);
                const entry = earningsState.get(key) || { amount: '', status: 'include' };
                rows.push({ date, key, entry, isVacationMonth: true, workPeriodStart: monthStart(employmentStart) });
                if (entry.status === 'include') included += 1;
            }

            return { rows, targetCount: rows.length, included, under12Months, underOneMonth, completedMonthCount, datesValid: true };
        }

        // For a full-year averaging period, use up to 12 months before the leave month.
        // If a month is excluded, continue backwards, but never before employment began.
        const firstEmploymentMonth = monthStart(employmentStart);
        for (let index = 0; index < 60 && included < 12; index += 1) {
            const date = shiftMonth(lastCompletedMonth, -index);
            if (date < firstEmploymentMonth) break;
            const key = monthKey(date);
            const entry = earningsState.get(key) || { amount: '', status: 'include' };
            rows.push({ date, key, entry, isVacationMonth: false });
            if (entry.status === 'include') included += 1;
        }
        return { rows, targetCount: 12, included, under12Months, underOneMonth, completedMonthCount, datesValid: true };
    }

    function updateEarningsSummary(monthData) {
        const includedRows = monthData.rows.filter((row) => row.entry.status === 'include');
        const noCompleteMonth = monthData.datesValid && monthData.completedMonthCount === 0;
        const allWagesEntered = includedRows.length > 0 && includedRows.every((row) => {
            const rawAmount = String(row.entry.amount ?? '').trim();
            return rawAmount !== '' && Number.isFinite(Number(rawAmount)) && Number(rawAmount) >= 0;
        });
        const wageTotal = allWagesEntered
            ? includedRows.reduce((sum, row) => sum + Number(row.entry.amount), 0)
            : null;
        const workedCalendarDays = noCompleteMonth
            ? calendarDaysBetween(parseDate(employmentStartInput.value), parseDate(leaveStartInput.value))
            : null;
        const calendarDayTotal = monthData.under12Months && !noCompleteMonth
            ? includedRows.reduce((sum, row) => sum + calendarDaysInMonth(row.date), 0)
            : null;
        const dailyWageDivisor = noCompleteMonth
            ? workedCalendarDays
            : monthData.under12Months
            ? calendarDayTotal
            : includedRows.length * 30.4;

        earningsSummaryMonthCount.textContent = includedRows.length + ' ay';
        earningsSummaryWageTotal.textContent = wageTotal == null ? '—' : currency(wageTotal);
        earningsSummaryDaysLabel.textContent = noCompleteMonth ? 'İşlənmiş təqvim günlərinin sayı' : 'Təqvim günlərinin sayı';
        earningsSummaryCalendarDays.textContent = noCompleteMonth
            ? workedCalendarDays == null || workedCalendarDays < 1 ? '—' : workedCalendarDays + ' təqvim günü'
            : monthData.under12Months
            ? calendarDayTotal + ' gün'
            : monthData.datesValid ? '30.4 gün' : '—';
        earningsSummaryDailyWage.textContent = wageTotal == null || dailyWageDivisor <= 0
            ? '—'
            : currency(wageTotal / dailyWageDivisor);
        earningsSummaryCalculationNote.textContent = noCompleteMonth
            ? 'Bir günlük orta əmək haqqı nəzərə alınan ümumi əmək haqqının faktiki işlənmiş təqvim günlərinə bölünməsi ilə hesablanır.'
            : monthData.under12Months
            ? 'Bir günlük orta əmək haqqı nəzərə alınan əmək haqqının tam işlənmiş ayların təqvim günləri cəminə bölünməsi ilə hesablanır.'
            : '12 aylıq hesablamada bir günlük məbləğ 30,4 günlük norma ilə hesablanır.';
        if (noCompleteMonth) {
            const entriesByKey = new Map(monthData.rows.map((row) => [row.key, row.entry]));
            earningsList.querySelectorAll('[data-vacation-earnings-daily-wage]').forEach((output) => {
                const entry = entriesByKey.get(output.dataset.vacationEarningsDailyWage);
                const amount = Number(entry?.amount);
                output.textContent = Number.isFinite(amount) && amount >= 0 && Number.isInteger(workedCalendarDays) && workedCalendarDays > 0
                    ? currency(amount / workedCalendarDays)
                    : '—';
            });
        }
    }

    function renderEarningsMonths() {
        snapshotEarningsRows();
        const monthData = getEarningsMonthRows();
        const noCompleteMonth = monthData.datesValid && monthData.completedMonthCount === 0;
        tenureNote.hidden = !monthData.under12Months;
        if (monthData.under12Months) {
            tenureNote.innerHTML = monthData.completedMonthCount === 0
                ? 'Müqavilə heç bir tam təqvim ayını əhatə etmədiyi üçün orta aylıq əmək haqqı nəzərə alınan ümumi əmək haqqının işçinin faktiki işlədiyi təqvim günlərinin sayına nisbəti ilə hesablanır.'
                : '12 təqvim ayından az <em>əmək münasibətində olub</em> məzuniyyətə çıxan işçinin orta aylıq əmək haqqı onun <em>faktiki</em> işlədiyi (müqavilənin bağlandığı) tam təqvim aylarına əsasən hesablanır.';
        }
        earningsHeader.classList.toggle('is-no-complete-month', noCompleteMonth);
        earningsExclusionHeading.hidden = noCompleteMonth;
        earningsWorkdaysHeading.hidden = !noCompleteMonth;
        earningsDailyHeading.hidden = !noCompleteMonth;
        earningsMonthHeading.textContent = noCompleteMonth
            ? 'Məzuniyyət ayı'
            : monthData.under12Months ? 'Tam təqvim ayı işlənmiş aylar' : 'Ayların siyahısı';
        sortMonthsButton.hidden = monthData.under12Months || !monthData.datesValid;
        const rows = !monthData.under12Months && oldestFirst ? monthData.rows.slice().reverse() : monthData.rows;
        const fragment = document.createDocumentFragment();
        const renderedRows = [];
        if (!monthData.datesValid || rows.length === 0) {
            const empty = document.createElement('p');
            empty.className = 'vacation-earnings-empty';
            if (!parseDate(employmentStartInput.value)) {
                empty.textContent = 'Ayların siyahısını hesablamaq üçün işçinin işə başladığı tarixi daxil edin.';
            } else if (!parseDate(leaveStartInput.value)) {
                empty.textContent = 'Ayların siyahısını hesablamaq üçün məzuniyyətin başlanma tarixini daxil edin.';
            } else if (parseDate(employmentStartInput.value) > parseDate(leaveStartInput.value)) {
                empty.textContent = 'İşə başlama tarixi məzuniyyətin başlanma tarixindən sonra ola bilməz.';
            } else {
                empty.textContent = 'Məzuniyyət ayından əvvəl tam işlənmiş təqvim ayı yoxdur.';
            }
            fragment.appendChild(empty);
        }
        rows.forEach(({ date, key, entry, isVacationMonth, workPeriodStart }) => {
            const row = document.createElement('div');
            row.className = 'vacation-month-row' + (noCompleteMonth ? ' is-no-complete-month' : '');
            row.dataset.vacationMonthRow = key;

            const name = document.createElement('span');
            name.className = 'vacation-month-name';
            const spansMultipleMonths = isVacationMonth && workPeriodStart && monthKey(workPeriodStart) !== monthKey(date);
            const periodName = spansMultipleMonths
                ? vacationPeriodLabel(workPeriodStart, date)
                : monthLabel(date) + (isVacationMonth ? ' — məzuniyyət ayı' : '');
            name.textContent = periodName;
            const nameCell = document.createElement('div');
            nameCell.className = 'vacation-month-name-cell';
            nameCell.appendChild(name);

            const amount = document.createElement('input');
            amount.type = 'number';
            amount.min = '0';
            amount.step = '0.01';
            amount.inputMode = 'decimal';
            amount.placeholder = 'Əmək haqqı (AZN)';
            const hasSavedAmount = entry.amount !== '' && entry.amount !== undefined && entry.amount !== null;
            const initialAmount = hasSavedAmount ? entry.amount : '0.00';
            amount.value = initialAmount;
            const isDefaultZero = !hasSavedAmount || Number(initialAmount) === 0;
            amount.classList.toggle('is-default-zero', isDefaultZero);
            amount.setAttribute('aria-label', periodName + ' üzrə əmək haqqı, manatla');
            amount.dataset.vacationEarningsAmount = '';
            amount.addEventListener('wheel', () => {
                if (document.activeElement === amount) amount.blur();
            }, { passive: true });
            const clearDefaultAmount = () => {
                if (amount.classList.contains('is-default-zero')) {
                    amount.value = '';
                    amount.classList.remove('is-default-zero');
                }
            };
            amount.addEventListener('pointerdown', clearDefaultAmount);
            amount.addEventListener('focus', clearDefaultAmount);
            amount.addEventListener('input', () => {
                amount.classList.remove('is-default-zero');
                snapshotEarningsRows();
                calculate();
            });
            amount.addEventListener('blur', () => {
                if (amount.value !== '') return;
                amount.value = '0.00';
                amount.classList.add('is-default-zero');
                snapshotEarningsRows();
                calculate();
            });

            row.append(nameCell, amount);
            if (noCompleteMonth) {
                const workedCalendarDays = calendarDaysBetween(
                    parseDate(employmentStartInput.value),
                    parseDate(leaveStartInput.value)
                );
                const calendarDaysOutput = document.createElement('output');
                calendarDaysOutput.className = 'vacation-earnings-daily-output';
                calendarDaysOutput.textContent = Number.isInteger(workedCalendarDays) && workedCalendarDays > 0
                    ? workedCalendarDays + ' təqvim günü'
                    : '—';
                calendarDaysOutput.setAttribute('aria-label', periodName + ' üzrə işçinin faktiki işlədiyi təqvim günlərinin sayı');

                const dailyWage = document.createElement('output');
                dailyWage.className = 'vacation-earnings-daily-output';
                dailyWage.dataset.vacationEarningsDailyWage = key;
                dailyWage.textContent = '—';
                row.append(calendarDaysOutput, dailyWage);
            } else {
                const reason = document.createElement('select');
                reason.setAttribute('aria-label', monthLabel(date) + ' ayının hesablanmada nəzərə alınması');
                reason.dataset.vacationEarningsStatus = '';
                [
                    ['include', 'Nəzərə alınır'],
                    ['social-partial', 'Qismən ödənişli sosial məzuniyyət'],
                    ['unpaid-not-worker', 'İşçinin təşəbbüsü olmadan ödənişsiz məzuniyyət'],
                    ['idle-not-worker', 'İşçinin təqsiri olmadan boşdayanma']
                ].forEach(([value, label]) => {
                    const option = document.createElement('option');
                    option.value = value;
                    option.textContent = label;
                    reason.appendChild(option);
                });
                reason.value = reason.querySelector('option[value="' + entry.status + '"]') ? entry.status : 'include';
                reason.addEventListener('change', () => {
                    snapshotEarningsRows();
                    renderEarningsMonths();
                    calculate();
                });

                const reasonCell = document.createElement('div');
                reasonCell.className = 'vacation-month-reason-cell';
                reasonCell.appendChild(reason);
                row.appendChild(reasonCell);
            }
            renderedRows.push(row);
        });
        const usesTwoColumnLayout = renderedRows.length > 6 && !noCompleteMonth;
        earningsHeader.classList.toggle('is-two-column-layout', usesTwoColumnLayout);
        earningsList.classList.toggle('is-two-column-layout', usesTwoColumnLayout);

        if (usesTwoColumnLayout) {
            const columns = document.createElement('div');
            columns.className = 'vacation-earnings-columns';
            const leftColumn = document.createElement('div');
            leftColumn.className = 'vacation-earnings-column';
            const rightColumn = document.createElement('div');
            rightColumn.className = 'vacation-earnings-column';
            const leftColumnCount = Math.ceil(renderedRows.length / 2);

            const createColumnHeader = () => {
                const header = document.createElement('div');
                header.className = 'vacation-earnings-column-header';
                ['Ay', 'Əmək haqqı', 'Nəzərə alınması'].forEach((label) => {
                    const heading = document.createElement('span');
                    heading.textContent = label;
                    header.appendChild(heading);
                });
                return header;
            };

            leftColumn.appendChild(createColumnHeader());
            rightColumn.appendChild(createColumnHeader());

            renderedRows.forEach((row, index) => {
                (index < leftColumnCount ? leftColumn : rightColumn).appendChild(row);
            });
            columns.append(leftColumn, rightColumn);
            fragment.appendChild(columns);
        } else {
            renderedRows.forEach((row) => fragment.appendChild(row));
        }
        earningsList.replaceChildren(fragment);
        return monthData;
    }

    function isScheduledWorkday(date, scheduleDays) {
        const day = date.getDay();
        return scheduleDays === 6 ? day !== 0 : day !== 0 && day !== 6;
    }

    function countScheduledWorkdays(start, end, scheduleDays, holidaySet) {
        let count = 0;
        const cursor = new Date(start.getFullYear(), start.getMonth(), start.getDate());
        while (cursor <= end) {
            if (isScheduledWorkday(cursor, scheduleDays) && !holidaySet.has(toIso(cursor))) count += 1;
            cursor.setDate(cursor.getDate() + 1);
        }
        return count;
    }

    function countVacationCalendarDays(start, end, holidaySet) {
        let count = 0;
        const cursor = new Date(start.getFullYear(), start.getMonth(), start.getDate());
        while (cursor <= end) {
            if (!holidaySet.has(toIso(cursor))) count += 1;
            cursor.setDate(cursor.getDate() + 1);
        }
        return count;
    }

    function snapshotCurrentWageRows() {
        lastSalaryList.querySelectorAll('[data-vacation-current-row]').forEach((row) => {
            const key = row.dataset.vacationCurrentRow;
            currentWageState.set(key, {
                salary: row.querySelector('[data-vacation-current-salary]').value,
                monthlyWorkdays: row.querySelector('[data-vacation-month-workdays]').value,
                manualWorkdays: row.querySelector('[data-vacation-month-workdays]').dataset.manual === 'true',
                leaveWorkdays: row.querySelector('[data-vacation-month-leave-workdays]').value
            });
        });
    }

    function getVacationMonthSegments(start, end, scheduleDays, holidaySet) {
        if (!start || !end || end < start) return [];
        const segments = [];
        let month = monthStart(start);
        const finalMonth = monthStart(end);
        while (month <= finalMonth) {
            const from = new Date(Math.max(start.getTime(), month.getTime()));
            const monthEnd = new Date(month.getFullYear(), month.getMonth() + 1, 0);
            const to = new Date(Math.min(end.getTime(), monthEnd.getTime()));
            const totalMonthWorkdays = countScheduledWorkdays(month, monthEnd, scheduleDays, holidaySet);
            const leaveWorkdays = countScheduledWorkdays(from, to, scheduleDays, holidaySet);
            const leaveCalendarDays = countVacationCalendarDays(from, to, holidaySet);
            segments.push({ date: month, key: monthKey(month), totalMonthWorkdays, leaveWorkdays, leaveCalendarDays });
            month = shiftMonth(month, 1);
        }
        return segments;
    }

    function updateLeaveWorkdayLimits() {
        const paidDays = Number(leaveDaysInput.value);
        let remainingDays = Number.isInteger(paidDays) && paidDays >= 0 ? paidDays : Infinity;
        const leaveWorkdayInputs = Array.from(lastSalaryList.querySelectorAll('[data-vacation-month-leave-workdays]'));

        leaveWorkdayInputs.forEach((input) => {
            const row = input.closest('.vacation-current-month-row');
            const monthlyWorkdaysRaw = row?.querySelector('[data-vacation-month-workdays]')?.value ?? '';
            const monthlyWorkdays = Number(monthlyWorkdaysRaw);
            const monthlyLimit = monthlyWorkdaysRaw.trim() !== '' && Number.isInteger(monthlyWorkdays) && monthlyWorkdays >= 0
                ? monthlyWorkdays
                : Infinity;
            const maximum = Math.max(0, Math.min(remainingDays, monthlyLimit));
            if (Number.isFinite(maximum)) input.max = String(maximum);
            else input.removeAttribute('max');

            if (input.value.trim() === '') return;
            let value = Number(input.value);
            if (Number.isInteger(value) && value < 0) value = 0;
            if (Number.isInteger(value) && value > maximum) value = maximum;
            if (Number.isInteger(value) && String(value) !== input.value) input.value = String(value);
            if (Number.isInteger(value) && value >= 0) remainingDays -= value;
        });
    }

    function renderCurrentWageMonths() {
        snapshotCurrentWageRows();
        const start = parseDate(leaveStartInput.value);
        const end = activeLeaveEnd;
        const holidaySet = getHolidayDates();
        const segments = getVacationMonthSegments(start, end, vacationScheduleDays, holidaySet);
        const fragment = document.createDocumentFragment();
        if (segments.length === 0) {
            const empty = document.createElement('p');
            empty.className = 'vacation-current-empty';
            empty.textContent = 'Məzuniyyətin başlanma tarixini və gün sayını daxil etdikdə, uyğun ayların göstəriciləri burada görünəcək.';
            fragment.appendChild(empty);
        } else {
            const header = document.createElement('div');
            header.className = 'vacation-current-month-header';
            ['Aylar', 'İşçinin müqavilə üzrə əmək haqqı məbləği', 'Ay ərzində cəmi iş günlərinin sayı', 'Məzuniyyətə təsadüf edən iş günlərinin sayı', 'Alınacaq əmək haqqı'].forEach((text) => {
                const cell = document.createElement('span');
                cell.textContent = text;
                header.appendChild(cell);
            });
            fragment.appendChild(header);
        }

        segments.forEach((segment) => {
            const row = document.createElement('div');
            row.className = 'vacation-current-month-row';
            row.dataset.vacationCurrentRow = segment.key;

            const monthName = azMonths[segment.date.getMonth()];
            const monthNameTitle = monthName.charAt(0).toLocaleUpperCase('az-AZ') + monthName.slice(1);
            const monthLabelCell = document.createElement('span');
            monthLabelCell.className = 'vacation-current-month-name';
            monthLabelCell.textContent = monthLabel(segment.date);
            const makeField = (labelText, control) => {
                const field = document.createElement('label');
                field.className = 'vacation-current-month-field';
                const label = document.createElement('span');
                label.className = 'vacation-current-mobile-label';
                label.textContent = labelText;
                field.append(label, control);
                return field;
            };

            const salary = document.createElement('input');
            salary.type = 'number';
            salary.min = '0';
            salary.step = '0.01';
            salary.inputMode = 'decimal';
            salary.placeholder = '0';
            salary.value = (currentWageState.get(segment.key) || {}).salary || '';
            salary.setAttribute('aria-label', monthNameTitle + ' ayında müqavilə üzrə əmək haqqı məbləği, manatla');
            salary.dataset.vacationCurrentSalary = '';
            salary.addEventListener('input', () => {
                snapshotCurrentWageRows();
                calculate();
            });

            const workdays = document.createElement('input');
            workdays.type = 'number';
            workdays.min = '1';
            workdays.step = '1';
            workdays.inputMode = 'numeric';
            workdays.placeholder = '0';
            workdays.value = (currentWageState.get(segment.key) || {}).manualWorkdays
                ? currentWageState.get(segment.key).monthlyWorkdays
                : '';
            workdays.dataset.vacationMonthWorkdays = '';
            workdays.dataset.manual = (currentWageState.get(segment.key) || {}).manualWorkdays ? 'true' : 'false';
            workdays.setAttribute('aria-label', monthLabel(segment.date) + ' ayı ərzində cəmi iş günlərinin sayı');
            workdays.addEventListener('input', () => {
                workdays.dataset.manual = 'true';
                updateLeaveWorkdayLimits();
                snapshotCurrentWageRows();
                calculate();
            });
            workdays.title = 'Ay ərzindəki cəmi iş günlərinin sayını daxil edin';

            const wageState = currentWageState.get(segment.key) || {};
            const leaveWorkdays = document.createElement('input');
            leaveWorkdays.type = 'number';
            leaveWorkdays.min = '0';
            leaveWorkdays.step = '1';
            leaveWorkdays.inputMode = 'numeric';
            leaveWorkdays.placeholder = '0';
            leaveWorkdays.value = wageState.leaveWorkdays ?? '';
            leaveWorkdays.dataset.vacationMonthLeaveWorkdays = '';
            leaveWorkdays.setAttribute('aria-label', monthNameTitle + ' ayında məzuniyyətə təsadüf edən iş günlərinin sayı');
            leaveWorkdays.addEventListener('input', () => {
                updateLeaveWorkdayLimits();
                snapshotCurrentWageRows();
                calculate();
            });

            const amountOutput = document.createElement('output');
            amountOutput.className = 'vacation-current-month-output';
            amountOutput.textContent = '—';
            amountOutput.dataset.vacationCurrentAmount = '';

            row.append(
                monthLabelCell,
                makeField('İşçinin müqavilə üzrə əmək haqqı məbləği', salary),
                makeField('Ay ərzində cəmi iş günlərinin sayı', workdays),
                makeField('Məzuniyyətə təsadüf edən iş günlərinin sayı', leaveWorkdays),
                makeField('Alınacaq əmək haqqı', amountOutput)
            );
            fragment.appendChild(row);
        });
        if (segments.length >= 2) {
            const total = document.createElement('div');
            total.className = 'vacation-current-total';
            const totalLabel = document.createElement('span');
            totalLabel.textContent = 'Cəmi alınacaq əmək haqqı';
            const totalAmount = document.createElement('strong');
            totalAmount.dataset.vacationLastSalaryTotal = '';
            totalAmount.textContent = '—';
            total.append(totalLabel, totalAmount);
            fragment.appendChild(total);
        }
        lastSalaryList.replaceChildren(fragment);
        updateLeaveWorkdayLimits();
        snapshotCurrentWageRows();
        return segments;
    }

    function resetResults() {
        averageResult.textContent = '—';
        lastSalaryResult.textContent = '—';
        averageCard.classList.remove('is-selected');
        lastSalaryCard.classList.remove('is-selected');
        monthlyAllocationPanel.hidden = true;
        monthlyAllocationRows.replaceChildren();
        const tenure = getEmploymentTenure();
        averageDetail.textContent = tenure.completedMonthCount === 0
            ? 'Nəzərə alınan ümumi əmək haqqı ÷ faktiki işlənmiş təqvim günləri × məzuniyyət günləri'
            : tenure.under12Months
            ? 'Nəzərə alınan əmək haqqı ÷ tam işlənmiş ayların təqvim günləri cəmi × məzuniyyət günləri'
            : 'Əvvəlki ayların qazancı ÷ ay sayı ÷ 30,4 × məzuniyyət günləri';
        lastSalaryDetail.textContent = 'Cari aylıq əmək haqqı ÷ ay ərzindəki iş günləri × məzuniyyətə təsadüf edən iş günləri';
    }

    function renderMonthlyAllocation(amount, totalLeaveDays, monthParts) {
        const dayTotal = monthParts.reduce((sum, part) => sum + part.days, 0);
        if (!Number.isFinite(amount) || !Number.isInteger(totalLeaveDays) || totalLeaveDays < 1 || dayTotal !== totalLeaveDays) return;

        const parts = monthParts.filter((part) => part.days > 0);
        if (parts.length === 0) return;

        const totalCents = Math.round(amount * 100);
        let cumulativeDays = 0;
        let cumulativeCents = 0;
        const fragment = document.createDocumentFragment();
        parts.forEach((part, index) => {
            cumulativeDays += part.days;
            const nextCumulativeCents = Math.round(totalCents * cumulativeDays / totalLeaveDays);
            const partCents = nextCumulativeCents - cumulativeCents;
            cumulativeCents = nextCumulativeCents;

            const row = document.createElement('tr');
            const monthCell = document.createElement('td');
            monthCell.textContent = monthLabel(part.date);
            const daysCell = document.createElement('td');
            daysCell.textContent = part.days + ' gün';
            const amountCell = document.createElement('td');
            amountCell.textContent = currency(partCents / 100);
            row.appendChild(monthCell);
            if (index === 0) {
                const baseAmountCell = document.createElement('td');
                baseAmountCell.className = 'vacation-allocation-merged-value';
                baseAmountCell.textContent = currency(amount);
                baseAmountCell.rowSpan = parts.length;
                const totalDaysCell = document.createElement('td');
                totalDaysCell.className = 'vacation-allocation-merged-value';
                totalDaysCell.textContent = totalLeaveDays + ' gün';
                totalDaysCell.rowSpan = parts.length;
                row.append(baseAmountCell, totalDaysCell);
            }
            row.append(daysCell, amountCell);
            fragment.appendChild(row);
        });
        monthlyAllocationRows.replaceChildren(fragment);
        monthlyAllocationPanel.hidden = false;
    }

    function calculate() {
        const holidaySet = getHolidayDates();
        const leaveEnd = updateLeaveEnd(holidaySet);
        renderHolidayDialogList();
        const leaveStart = parseDate(leaveStartInput.value);
        const earningsMonthData = getEarningsMonthRows();
        updateEarningsSummary(earningsMonthData);
        const segments = getVacationMonthSegments(
            leaveStart,
            leaveEnd,
            vacationScheduleDays,
            holidaySet
        );
        const paidDays = Number(leaveDaysInput.value);
        const messages = [];
        resetResults();
        const monthAmountOutputs = lastSalaryList.querySelectorAll('[data-vacation-current-amount]');
        monthAmountOutputs.forEach((output) => { output.textContent = '—'; });
        const lastSalaryTotalOutput = lastSalaryList.querySelector('[data-vacation-last-salary-total]');
        if (lastSalaryTotalOutput) lastSalaryTotalOutput.textContent = '—';

        if (!leaveStart) messages.push('Məzuniyyətin başlanma tarixini daxil edin.');
        if (!Number.isInteger(paidDays) || paidDays < 1) messages.push('Məzuniyyət günlərinin sayını daxil edin.');
        if (!parseDate(employmentStartInput.value)) messages.push('İşçinin işə başladığı tarixi daxil edin.');
        else if (leaveStart && parseDate(employmentStartInput.value) > leaveStart) messages.push('İşə başlama tarixi məzuniyyətin başlanma tarixindən sonra ola bilməz.');
        if (!leaveStart || !leaveEnd || !Number.isInteger(paidDays) || paidDays < 1) {
            status.textContent = messages.join(' ');
            return;
        }

        const consideredRows = earningsMonthData.rows.filter((row) => row.entry.status === 'include');
        const noCompleteMonth = earningsMonthData.datesValid && earningsMonthData.completedMonthCount === 0;
        const earningsMissing = consideredRows.some((row) => row.entry.amount.trim() === '' || !Number.isFinite(Number(row.entry.amount)) || Number(row.entry.amount) < 0);
        const workedCalendarDays = noCompleteMonth
            ? calendarDaysBetween(parseDate(employmentStartInput.value), leaveStart)
            : null;
        const calendarDaysMissing = noCompleteMonth && (!Number.isInteger(workedCalendarDays) || workedCalendarDays < 1);
        const averageHasEnoughRows = earningsMonthData.under12Months
            ? consideredRows.length > 0
            : consideredRows.length === earningsMonthData.targetCount;
        const averageIsReady = earningsMonthData.datesValid && earningsMonthData.targetCount > 0 && averageHasEnoughRows && !earningsMissing && !calendarDaysMissing;
        let averageAmount = null;
        if (averageIsReady) {
            const earningsTotal = consideredRows.reduce((sum, row) => sum + Number(row.entry.amount), 0);
            const calendarDayDivisor = earningsMonthData.under12Months && !noCompleteMonth
                ? consideredRows.reduce((sum, row) => sum + calendarDaysInMonth(row.date), 0)
                : null;
            averageAmount = noCompleteMonth
                ? earningsTotal / workedCalendarDays * paidDays
                : earningsMonthData.under12Months
                ? earningsTotal / calendarDayDivisor * paidDays
                : earningsTotal / consideredRows.length / 30.4 * paidDays;
            averageResult.textContent = currency(averageAmount);
            averageDetail.textContent = noCompleteMonth
                ? currency(earningsTotal) + ' ÷ ' + workedCalendarDays + ' təqvim günü × ' + paidDays + ' təqvim günü'
                : earningsMonthData.under12Months
                ? currency(earningsTotal) + ' ÷ ' + calendarDayDivisor + ' təqvim günü × ' + paidDays + ' təqvim günü'
                : currency(earningsTotal) + ' ÷ ' + consideredRows.length + ' ay ÷ 30,4 × ' + paidDays + ' təqvim günü';
        }

        let lastSalaryAmount = null;
        const relevantSegments = segments;
        if (relevantSegments.length > 0) {
            const leaveWorkdayParts = [];
            let complete = true;
            let total = 0;
            relevantSegments.forEach((segment, index) => {
                const state = currentWageState.get(segment.key) || {};
                const salary = state.salary === '' || state.salary == null ? null : Number(state.salary);
                const divisor = Number(state.monthlyWorkdays);
                const leaveWorkdays = state.leaveWorkdays === '' || state.leaveWorkdays == null
                    ? null
                    : Number(state.leaveWorkdays);
                if (salary == null || !Number.isFinite(salary) || salary < 0 || !Number.isInteger(divisor) || divisor < 1 || !Number.isInteger(leaveWorkdays) || leaveWorkdays < 0 || leaveWorkdays > divisor || leaveWorkdays > paidDays) {
                    complete = false;
                    return;
                }
                const part = salary / divisor * leaveWorkdays;
                total += part;
                if (monthAmountOutputs[index]) monthAmountOutputs[index].textContent = currency(part);
                leaveWorkdayParts.push(leaveWorkdays);
            });
            if (leaveWorkdayParts.reduce((sum, days) => sum + days, 0) > paidDays) {
                complete = false;
                messages.push('Məzuniyyətə təsadüf edən iş günlərinin ümumi sayı məzuniyyət günlərinin sayından çox ola bilməz.');
            }
            if (complete && leaveWorkdayParts.length === relevantSegments.length) {
                lastSalaryAmount = total;
                lastSalaryResult.textContent = currency(lastSalaryAmount);
                if (lastSalaryTotalOutput) lastSalaryTotalOutput.textContent = currency(lastSalaryAmount);
                lastSalaryDetail.textContent = leaveWorkdayParts.map((days) => days + ' iş günü').join(' + ') + ' üzrə hesablanıb';
            }
        } else if (segments.length > 0) {
            lastSalaryAmount = 0;
            lastSalaryResult.textContent = currency(0);
            lastSalaryDetail.textContent = 'Seçilmiş iş qrafikində məzuniyyət dövrünə iş günü düşmür.';
        } else {
            messages.push('Sonuncu əmək haqqı prinsipi üçün məzuniyyət dövrünü yoxlayın.');
        }

        if (averageAmount != null && lastSalaryAmount != null) {
            const selected = averageAmount >= lastSalaryAmount ? 'average' : 'last';
            averageCard.classList.toggle('is-selected', selected === 'average');
            lastSalaryCard.classList.toggle('is-selected', selected === 'last');
            const allocationParts = segments.map((segment) => ({
                date: segment.date,
                days: segment.leaveCalendarDays
            }));
            renderMonthlyAllocation(
                selected === 'average' ? averageAmount : lastSalaryAmount,
                paidDays,
                allocationParts
            );
        }
        status.textContent = Array.from(new Set(messages)).join(' ');
    }

    [leaveStartInput, leaveDaysInput].forEach((input) => {
        input.addEventListener('input', () => {
            updateLeaveEnd(getHolidayDates());
            renderEarningsMonths();
            renderCurrentWageMonths();
            calculate();
        });
        input.addEventListener('change', () => {
            updateLeaveEnd(getHolidayDates());
            renderEarningsMonths();
            renderCurrentWageMonths();
            calculate();
        });
    });
    openHolidayDialogButton.addEventListener('click', () => {
        holidayDraftDates = new Set(customHolidayDates);
        holidayDraftDetails = new Map(Array.from(customHolidayDetails, ([date, details]) => [date, details.map((detail) => ({ ...detail }))]));
        holidayDraftExcludedAutomaticDates = new Set(excludedAutomaticHolidayDates);
        customHolidayStatus.textContent = '';
        setHolidayNameOptionsOpen(false);
        renderHolidayDialogList();
        holidayDialog.showModal();
    });
    excludedPaymentsOpenButton.addEventListener('click', () => excludedPaymentsDialog.showModal());
    excludedPaymentsCloseButton.addEventListener('click', () => excludedPaymentsDialog.close());
    closeHolidayDialogButton.addEventListener('click', () => holidayDialog.close());
    holidayDialog.addEventListener('close', () => {
        holidayDraftDates = null;
        holidayDraftDetails = null;
        holidayDraftExcludedAutomaticDates = null;
        setHolidayNameOptionsOpen(false);
    });
    saveHolidayChangesButton.addEventListener('click', saveHolidayChanges);
    addCustomHolidayButton.addEventListener('click', addCustomHolidayDate);
    holidayNameToggle.addEventListener('click', () => {
        setHolidayNameOptionsOpen(holidayNameOptions.hidden);
        if (!holidayNameOptions.hidden) customHolidayNameInput.focus();
    });
    customHolidayNameInput.addEventListener('focus', () => setHolidayNameOptionsOpen(true));
    customHolidayNameInput.addEventListener('input', () => {
        filterHolidayNameOptions();
        updateVotingHolidayNote();
    });
    customHolidayNameInput.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowDown') {
            event.preventDefault();
            setHolidayNameOptionsOpen(true);
            const firstOption = holidayNameOptionButtons.find((option) => !option.hidden);
            if (firstOption) firstOption.focus();
            return;
        }
        if (event.key === 'Escape' && !holidayNameOptions.hidden) {
            event.preventDefault();
            event.stopPropagation();
            setHolidayNameOptionsOpen(false);
            return;
        }
        if (event.key === 'Enter') {
            event.preventDefault();
            const exactOption = holidayNameOptionButtons.find((option) => !option.hidden && option.dataset.holidayName.toLocaleLowerCase('az') === customHolidayNameInput.value.trim().toLocaleLowerCase('az'));
            if (exactOption) {
                customHolidayNameInput.value = exactOption.dataset.holidayName;
                updateVotingHolidayNote();
                setHolidayNameOptionsOpen(false);
            } else {
                addCustomHolidayDate();
            }
        }
    });
    holidayNameOptions.addEventListener('click', (event) => {
        const option = event.target.closest('[data-holiday-name]');
        if (!option) return;
        customHolidayNameInput.value = option.dataset.holidayName;
        updateVotingHolidayNote();
        setHolidayNameOptionsOpen(false);
        customHolidayDateInput.focus();
    });
    holidayNameOptions.addEventListener('keydown', (event) => {
        if (!['ArrowDown', 'ArrowUp', 'Escape'].includes(event.key)) return;
        event.preventDefault();
        if (event.key === 'Escape') {
            setHolidayNameOptionsOpen(false);
            customHolidayNameInput.focus();
            return;
        }
        const visibleOptions = holidayNameOptionButtons.filter((option) => !option.hidden);
        const currentIndex = visibleOptions.indexOf(document.activeElement);
        const nextIndex = event.key === 'ArrowDown'
            ? Math.min(visibleOptions.length - 1, currentIndex + 1)
            : Math.max(0, currentIndex - 1);
        if (visibleOptions[nextIndex]) visibleOptions[nextIndex].focus();
    });
    holidayDialog.addEventListener('click', (event) => {
        if (!holidayNameControl.contains(event.target)) setHolidayNameOptionsOpen(false);
    });
    [customHolidayDateInput, customHolidayDaysInput].forEach((input) => input.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            event.preventDefault();
            addCustomHolidayDate();
        }
    }));
    previousEarningsSummary.addEventListener('click', (event) => {
        if (!event.target.closest('.vacation-summary-title, .vacation-summary-arrow')) {
            event.preventDefault();
        }
    });
    sameWageToggle.addEventListener('change', () => {
        if (!sameWageToggle.checked) return;
        const firstAmount = earningsList.querySelector('[data-vacation-month-row] [data-vacation-earnings-amount]');
        const amount = firstAmount?.value || '0.00';
        setAllEarningsAmounts(amount, Number(amount) === 0);
        snapshotEarningsRows();
        calculate();
    });
    employmentStartInput.addEventListener('change', () => {
        renderEarningsMonths();
        calculate();
    });
    sortMonthsButton.addEventListener('click', () => {
        oldestFirst = !oldestFirst;
        sortMonthsButton.setAttribute('aria-pressed', String(oldestFirst));
        const sortLabel = oldestFirst ? 'Ən köhnə ay əvvəl' : 'Ən yeni ay əvvəl';
        sortMonthsButton.setAttribute('aria-label', sortLabel);
        sortMonthsButton.title = sortLabel;
        sortMonthsButton.querySelector('[data-sort-letter="first"]').textContent = oldestFirst ? 'Z' : 'A';
        sortMonthsButton.querySelector('[data-sort-letter="second"]').textContent = oldestFirst ? 'A' : 'Z';
        renderEarningsMonths();
        calculate();
    });

    renderEarningsMonths();
    renderCurrentWageMonths();
    calculate();
})();

(() => {
    const homeServices = document.querySelector('.home-services-section');
    if (!homeServices || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const slideTargets = [
        ['.home-services-section .section-head', 0],
        ['.home-services-section .service-grid', 140],
        ['.service-offer-section .service-offer-banner', 0],
        ['.home-coverage-section .section-head', 0],
        ['.home-coverage-section .industry-grid', 140],
        ['.outcomes-section .section-head', 0],
        ['.outcomes-section .outcome-grid', 140],
        ['.home-advisory-section .section-head', 0],
        ['.home-workflow-section .section-head', 0],
        ['.home-latest-blogs-section .section-head', 0],
        ['.home-latest-blogs-section .home-latest-blog-grid', 140]
    ].flatMap(([selector, delay]) => {
        const target = document.querySelector(selector);
        return target ? [{ target, delay }] : [];
    });

    if (!slideTargets.length) return;

    let previousScrollY = window.scrollY;
    let scrollDirection = 'down';
    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        if (currentScrollY !== previousScrollY) {
            scrollDirection = currentScrollY > previousScrollY ? 'down' : 'up';
            previousScrollY = currentScrollY;
        }
    }, { passive: true });

    const observer = new IntersectionObserver((entries, activeObserver) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.style.setProperty('--home-slide-offset', scrollDirection === 'up' ? '-36px' : '36px');
                requestAnimationFrame(() => entry.target.classList.add('home-slide-in-visible'));
            } else {
                entry.target.classList.remove('home-slide-in-visible');
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: '0px 0px -8% 0px'
    });

    slideTargets.forEach(({ target, delay }) => {
        target.style.setProperty('--home-slide-delay', `${delay}ms`);
        target.classList.add('home-slide-in');
        observer.observe(target);
    });
})();

(() => {
    const section = document.querySelector('.home-workflow-section');
    if (!section || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const cards = Array.from(section.querySelectorAll('.home-workflow-card'));
    if (!cards.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                requestAnimationFrame(() => entry.target.classList.add('home-side-reveal-visible'));
            } else {
                entry.target.classList.remove('home-side-reveal-visible');
            }
        });
    }, { threshold: 0.18, rootMargin: '0px 0px -6% 0px' });

    cards.forEach((card, index) => {
        card.style.setProperty('--home-side-offset', index % 2 === 0 ? '-42px' : '42px');
        card.style.setProperty('--home-side-delay', `${index * 100}ms`);
        card.classList.add('home-side-reveal');
        observer.observe(card);
    });
})();

(() => {
    const section = document.querySelector('.home-advisory-section');
    if (!section || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const messageCards = [
        ['.home-advisory-message--left', '-42px', 0],
        ['.home-advisory-message--right', '42px', 100]
    ].flatMap(([selector, offset, delay]) => {
        const card = section.querySelector(selector);
        return card ? [{ card, offset, delay }] : [];
    });

    if (!messageCards.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                requestAnimationFrame(() => entry.target.classList.add('home-side-reveal-visible'));
            } else {
                entry.target.classList.remove('home-side-reveal-visible');
            }
        });
    }, { threshold: 0.18, rootMargin: '0px 0px -6% 0px' });

    messageCards.forEach(({ card, offset, delay }) => {
        card.style.setProperty('--home-side-offset', offset);
        card.style.setProperty('--home-side-delay', `${delay}ms`);
        card.classList.add('home-side-reveal');
        observer.observe(card);
    });
})();

(() => {
    const grid = document.getElementById('blog-article-grid');
    if (!grid) return;

    const searchInput = document.getElementById('blog-search-input');
    const resultCount = document.getElementById('blog-result-count');
    const emptyMessage = document.getElementById('blog-empty-message');
    const filters = Array.from(document.querySelectorAll('[data-blog-filter]'));
    const articles = Array.from(grid.querySelectorAll('.blog-card'));
    const replacements = { 'ə': 'e', 'ı': 'i', 'ö': 'o', 'ü': 'u', 'ş': 's', 'ç': 'c', 'ğ': 'g' };
    const categoryNames = {
        tax: 'Vergi',
        technology: 'Vergi və texnologiya',
        accounting: 'Mühasibatlıq',
        social: 'Sosial müdafiə',
        guides: 'Praktiki təlimatlar'
    };
    const activeCategories = new Set();

    const normalize = (value) => String(value)
        .toLocaleLowerCase('az')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[əıöüşçğ]/g, (character) => replacements[character])
        .replace(/\s+/g, ' ')
        .trim();

    const updateArticles = () => {
        const query = normalize(searchInput?.value || '');
        let visibleCount = 0;

        articles.forEach((article) => {
            const categories = (article.dataset.blogCategories || '').split(/\s+/).filter(Boolean);
            const searchableText = normalize([
                article.textContent,
                ...Array.from(article.querySelectorAll('img'), (image) => image.alt),
                ...categories.map((category) => categoryNames[category] || '')
            ].join(' '));
            const categoryMatches = activeCategories.size === 0
                || categories.some((category) => activeCategories.has(category));
            const searchMatches = !query || searchableText.includes(query);
            article.hidden = !(categoryMatches && searchMatches);
            if (!article.hidden) visibleCount += 1;
        });

        if (resultCount) resultCount.textContent = `${visibleCount} məqalə`;
        if (emptyMessage) emptyMessage.hidden = visibleCount > 0;
    };

    filters.forEach((filter) => {
        filter.addEventListener('click', () => {
            const category = filter.dataset.blogFilter;
            if (!category) return;

            if (activeCategories.has(category)) activeCategories.delete(category);
            else activeCategories.add(category);

            const isActive = activeCategories.has(category);
            filter.classList.toggle('is-active', isActive);
            filter.setAttribute('aria-pressed', String(isActive));
            updateArticles();
        });
    });

    searchInput?.addEventListener('input', updateArticles);
    updateArticles();
})();

/* WhatsApp düyməsi (bütün səhifələrdə, sağ aşağı küncdə) */
(function initWhatsAppButton() {
    const phone = '994502280036';
    const message = 'Salam, Best Think. Xidmətləriniz barədə məlumat almaq istəyirəm.';

    function addButton() {
        if (document.querySelector('.site-whatsapp')) return;
        const link = document.createElement('a');
        link.className = 'site-whatsapp';
        link.href = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
        link.target = '_blank';
        link.rel = 'noopener';
        link.setAttribute('aria-label', 'WhatsApp ilə yazın');
        link.title = 'WhatsApp ilə yazın';
        link.innerHTML = `
            <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false"><path fill="currentColor" d="M16.04 3C9 3 3.3 8.7 3.3 15.73c0 2.25.59 4.45 1.71 6.39L3.2 28.8l6.85-1.79a12.7 12.7 0 0 0 5.99 1.52h.01c7.03 0 12.74-5.7 12.74-12.73 0-3.4-1.33-6.6-3.73-9A12.66 12.66 0 0 0 16.04 3Zm0 23.38h-.01a10.6 10.6 0 0 1-5.4-1.48l-.39-.23-4.07 1.06 1.09-3.96-.25-.41a10.56 10.56 0 0 1-1.62-5.63c0-5.84 4.76-10.6 10.61-10.6 2.83 0 5.49 1.1 7.5 3.11a10.53 10.53 0 0 1 3.1 7.5c0 5.85-4.76 10.64-10.56 10.64Zm5.82-7.94c-.32-.16-1.88-.93-2.17-1.03-.29-.11-.5-.16-.71.16-.21.32-.82 1.03-1 1.24-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.56-1.58-.95-.85-1.59-1.89-1.77-2.21-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.71-1.71-.97-2.34-.26-.62-.52-.53-.71-.54h-.61c-.21 0-.56.08-.85.4-.29.32-1.11 1.09-1.11 2.65 0 1.56 1.14 3.07 1.3 3.28.16.21 2.24 3.42 5.43 4.8.76.33 1.35.52 1.81.67.76.24 1.45.21 2 .13.61-.09 1.88-.77 2.14-1.51.27-.74.27-1.38.19-1.51-.08-.13-.29-.21-.61-.37Z"/></svg>
            <span class="site-whatsapp-label">WhatsApp ilə yazın</span>`;
        document.body.appendChild(link);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', addButton);
    } else {
        addButton();
    }
})();

/* Formaların spamdan qorunması: gizli tələ sahəsi, doldurma vaxtı və yoxlama nişanı */
(function initFormSpamGuard() {
    const FORM_SELECTOR = 'form[action*="script.google.com"]';
    const TOKEN = 'bt-form-2026';

    function ensureHidden(form, name) {
        let input = form.querySelector(`input[name="${name}"]`);
        if (!input) {
            input = document.createElement('input');
            input.type = 'hidden';
            input.name = name;
            form.appendChild(input);
        }
        return input;
    }

    document.addEventListener('focusin', (event) => {
        const form = event.target.closest?.(FORM_SELECTOR);
        if (form && !form.dataset.startedAt) form.dataset.startedAt = String(Date.now());
    });

    document.addEventListener('submit', (event) => {
        const form = event.target.closest?.(FORM_SELECTOR);
        if (!form) return;
        const startedAt = Number(form.dataset.startedAt || Date.now());
        ensureHidden(form, 'formToken').value = TOKEN;
        ensureHidden(form, 'formElapsed').value = String(Math.round((Date.now() - startedAt) / 1000));
    }, true);
})();
