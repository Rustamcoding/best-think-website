/* "Əməkdaşlığa necə başlayırıq?" — hərəkətli variant.
   Bölmə ekrana gələndə bir dəfə oynayır: xətt çəkilir, mərhələlər ardıcıl aktivləşir. */
(function () {
    const section = document.querySelector('.home-workflow-section');
    const list = section && section.querySelector('.home-workflow-list');
    if (!section || !list) return;
    const cards = Array.from(list.querySelectorAll('.home-workflow-card'));
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    section.classList.add('wf-motion');

    cards.forEach((card, i) => card.style.setProperty('--wf-delay', (i * 176) + 'ms'));

    const play = () => {
        section.classList.add('wf-play');
        cards.forEach((card, i) => {
            setTimeout(() => card.classList.add('wf-active'), reduced ? 0 : 495 + i * 682);
        });
    };

    if (reduced || !('IntersectionObserver' in window)) { play(); return; }
    const io = new IntersectionObserver((entries) => {
        if (entries.some((e) => e.isIntersecting)) { play(); io.disconnect(); }
    }, { threshold: 0.35 });
    io.observe(list);
})();
