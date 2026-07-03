(function () {
    // ▼ 設定パラメーター ▼
    var AUTOPLAY_ENABLED = true;   // 自動スライドのON/OFF（true: 自動再生する / false: 手動操作のみ）
    var AUTOPLAY_MS = 4000;        // 自動スライドの切り替え間隔（ミリ秒）
    var TRANSITION_MS = 600;       // スライドアニメーションの時間（ミリ秒）
    var LIGHTBOX_FADE_MS = 300;    // Lightboxのフェードイン・アウト時間（ミリ秒、CSSのtransitionと合わせる）
    // ▲ 設定パラメーター ▲

    document.addEventListener('DOMContentLoaded', function () {
        init();
        initLightbox();
    });

    function init() {
        var slider = document.querySelector('.banner-slider');
        if (!slider) return;

        var viewport = slider.querySelector('.slider-viewport');
        var track = slider.querySelector('.slider-track');
        var prevBtn = slider.querySelector('.slider-btn--prev');
        var nextBtn = slider.querySelector('.slider-btn--next');
        var indicatorsWrap = slider.querySelector('.slider-indicators');

        var realSlides = Array.prototype.slice.call(track.children);
        var total = realSlides.length;
        if (total === 0) return;

        // 先頭・末尾を複製して無限ループを実現する
        var firstClone = realSlides[0].cloneNode(true);
        var lastClone = realSlides[total - 1].cloneNode(true);
        firstClone.setAttribute('aria-hidden', 'true');
        lastClone.setAttribute('aria-hidden', 'true');
        track.appendChild(firstClone);
        track.insertBefore(lastClone, track.firstChild);

        var slides = Array.prototype.slice.call(track.children);
        var currentIndex = 1; // 実スライドの1枚目
        var isAnimating = false;
        var autoplayTimer = null;

        // インジケーター生成
        var dots = [];
        for (var i = 0; i < total; i++) {
            (function (realIndex) {
                var dot = document.createElement('button');
                dot.type = 'button';
                dot.setAttribute('role', 'tab');
                dot.setAttribute('aria-label', (realIndex + 1) + '枚目のスライドへ');
                dot.addEventListener('click', function () {
                    goTo(realIndex + 1);
                    resetAutoplay();
                });
                indicatorsWrap.appendChild(dot);
                dots.push(dot);
            })(i);
        }

        function updateActiveState() {
            slides.forEach(function (slide, i) {
                slide.classList.toggle('is-active', i === currentIndex);
            });
            var realIndex = (currentIndex - 1 + total) % total;
            dots.forEach(function (dot, i) {
                dot.classList.toggle('is-active', i === realIndex);
            });
        }

        function centerSlide(animate) {
            var target = slides[currentIndex];
            var viewportWidth = viewport.clientWidth;
            var offset = target.offsetLeft + target.offsetWidth / 2 - viewportWidth / 2;
            track.style.transition = animate ? 'transform ' + TRANSITION_MS + 'ms cubic-bezier(.4,0,.2,1)' : 'none';
            track.style.transform = 'translateX(' + (-offset) + 'px)';
        }

        function goTo(index, animate) {
            if (isAnimating) return;
            if (animate === undefined) animate = true;
            isAnimating = animate;
            currentIndex = index;
            updateActiveState();
            centerSlide(animate);
            if (!animate) {
                requestAnimationFrame(function () {
                    isAnimating = false;
                });
            }
        }

        function next() {
            goTo(currentIndex + 1);
        }

        function prev() {
            goTo(currentIndex - 1);
        }

        track.addEventListener('transitionend', function () {
            isAnimating = false;
            if (currentIndex === 0) {
                currentIndex = total;
                centerSlide(false);
                updateActiveState();
            } else if (currentIndex === slides.length - 1) {
                currentIndex = 1;
                centerSlide(false);
                updateActiveState();
            }
        });

        prevBtn.addEventListener('click', function () {
            prev();
            resetAutoplay();
        });

        nextBtn.addEventListener('click', function () {
            next();
            resetAutoplay();
        });

        function startAutoplay() {
            if (!AUTOPLAY_ENABLED) return;
            autoplayTimer = setInterval(next, AUTOPLAY_MS);
        }

        function resetAutoplay() {
            if (!AUTOPLAY_ENABLED) return;
            clearInterval(autoplayTimer);
            startAutoplay();
        }

        var resizeTimer = null;
        window.addEventListener('resize', function () {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(function () {
                centerSlide(false);
            }, 100);
        });

        updateActiveState();
        centerSlide(false);
        startAutoplay();
    }

    function initLightbox() {
        var lightbox = document.getElementById('lightbox');
        if (!lightbox) return;

        var track = document.querySelector('.slider-track');
        var image = lightbox.querySelector('.lightbox-image');
        var moreBtn = lightbox.querySelector('.lightbox-more');
        var closeBtn = lightbox.querySelector('.lightbox-close');
        var closeTimer = null;

        function openLightbox(link) {
            var linkedImg = link.querySelector('img');
            var moreUrl = link.getAttribute('data-more-url');

            clearTimeout(closeTimer);
            image.src = link.getAttribute('data-target');
            image.alt = linkedImg ? linkedImg.getAttribute('alt') : '';

            if (moreUrl) {
                moreBtn.href = moreUrl;
                moreBtn.hidden = false;
            } else {
                moreBtn.removeAttribute('href');
                moreBtn.hidden = true;
            }

            lightbox.classList.add('is-open');
            lightbox.setAttribute('aria-hidden', 'false');
            document.body.classList.add('lightbox-open');

            requestAnimationFrame(function () {
                lightbox.classList.add('is-visible');
            });
        }

        function closeLightbox() {
            lightbox.classList.remove('is-visible');
            lightbox.setAttribute('aria-hidden', 'true');
            document.body.classList.remove('lightbox-open');

            closeTimer = setTimeout(function () {
                lightbox.classList.remove('is-open');
                image.src = '';
            }, LIGHTBOX_FADE_MS);
        }

        if (track) {
            track.addEventListener('click', function (e) {
                var link = e.target.closest('.slide-link');
                if (!link || link.closest('[aria-hidden="true"]')) return;
                e.preventDefault();
                openLightbox(link);
            });

            track.addEventListener('keydown', function (e) {
                if (e.key !== 'Enter' && e.key !== ' ') return;
                var link = e.target.closest('.slide-link');
                if (!link || link.closest('[aria-hidden="true"]')) return;
                e.preventDefault();
                openLightbox(link);
            });
        }

        // 画像自体以外（背景・余白）のクリックで閉じる
        lightbox.addEventListener('click', function (e) {
            if (e.target === image) return;
            closeLightbox();
        });

        closeBtn.addEventListener('click', closeLightbox);

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && lightbox.classList.contains('is-open')) {
                closeLightbox();
            }
        });
    }
})();
