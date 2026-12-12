/* "Əməkdaşlığa necə başlayırıq?" — hərəkətli variant.
   Bölmə ekrana gələndə bir dəfə oynayır: xətt çəkilir, mərhələlər ardıcıl aktivləşir. */
(function () {
    const section = document.querySelector('.home-workflow-section');
    const list = section && section.querySelector('.home-workflow-list');
    if (!section || !list) return;
    const cards = Array.from(list.querySelectorAll('.home-workflow-card'));
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    section.classList.add('wf-motion');
    const dot = document.createElement('span');
    dot.className = 'wf-dot';
    dot.setAttribute('aria-hidden', 'true');
    // Nöqtə kartların siyahısının içinə yox, yanına qoyulur ki, kartların rəng qaydaları pozulmasın
    const holder = list.parentElement;
    holder.style.position = 'relative';
    holder.appendChild(dot);
    const placeDot = () => { dot.style.top = (list.offsetTop + 73) + 'px'; };
    placeDot();
    window.addEventListener('resize', placeDot, { passive: true });

    cards.forEach((card, i) => card.style.setProperty('--wf-delay', (i * 160) + 'ms'));

    const play = () => {
        section.classList.add('wf-play');
        cards.forEach((card, i) => {
            setTimeout(() => card.classList.add('wf-active'), reduced ? 0 : 450 + i * 620);
        });
    };

    if (reduced || !('IntersectionObserver' in window)) { play(); return; }
    const io = new IntersectionObserver((entries) => {
        if (entries.some((e) => e.isIntersecting)) { play(); io.disconnect(); }
    }, { threshold: 0.35 });
    io.observe(list);
})();
