/*
 * Auto image carousel.
 * Put 2+ <img> tags directly inside an .event-container or .project-card
 * and they become a sliding carousel (auto-advance, arrows, dots, swipe).
 * A single image is left untouched.
 */
(function () {
    var INTERVAL_MS = 4500;
    var reduceMotion = window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function build(container) {
        var imgs = Array.prototype.filter.call(container.children, function (el) {
            return el.tagName === 'IMG';
        });
        if (imgs.length < 2) return;

        var carousel = document.createElement('div');
        carousel.className = 'img-carousel';
        carousel.setAttribute('role', 'region');
        carousel.setAttribute('aria-roledescription', 'carousel');
        carousel.setAttribute('aria-label', imgs[0].alt || 'Image gallery');

        var track = document.createElement('div');
        track.className = 'img-carousel__track';

        container.insertBefore(carousel, imgs[0]);
        imgs.forEach(function (img) { track.appendChild(img); });
        carousel.appendChild(track);

        var prev = document.createElement('button');
        prev.type = 'button';
        prev.className = 'img-carousel__btn img-carousel__btn--prev';
        prev.setAttribute('aria-label', 'Previous image');
        prev.innerHTML = '&#8249;';

        var next = document.createElement('button');
        next.type = 'button';
        next.className = 'img-carousel__btn img-carousel__btn--next';
        next.setAttribute('aria-label', 'Next image');
        next.innerHTML = '&#8250;';

        var dotsWrap = document.createElement('div');
        dotsWrap.className = 'img-carousel__dots';
        var dots = imgs.map(function (_, i) {
            var d = document.createElement('button');
            d.type = 'button';
            d.className = 'img-carousel__dot';
            d.setAttribute('aria-label', 'Show image ' + (i + 1) + ' of ' + imgs.length);
            d.addEventListener('click', function () { go(i); restart(); });
            dotsWrap.appendChild(d);
            return d;
        });

        carousel.appendChild(prev);
        carousel.appendChild(next);
        carousel.appendChild(dotsWrap);

        var index = 0;
        var timer = null;

        function go(i) {
            index = (i + imgs.length) % imgs.length;
            track.style.transform = 'translateX(' + (-100 * index) + '%)';
            dots.forEach(function (d, j) {
                d.classList.toggle('is-active', j === index);
                d.setAttribute('aria-current', j === index ? 'true' : 'false');
            });
        }

        function start() {
            if (reduceMotion || timer) return;
            timer = setInterval(function () { go(index + 1); }, INTERVAL_MS);
        }
        function stop() { clearInterval(timer); timer = null; }
        function restart() { stop(); start(); }

        prev.addEventListener('click', function () { go(index - 1); restart(); });
        next.addEventListener('click', function () { go(index + 1); restart(); });

        carousel.addEventListener('mouseenter', stop);
        carousel.addEventListener('mouseleave', start);
        carousel.addEventListener('focusin', stop);
        carousel.addEventListener('focusout', start);

        var touchX = null;
        carousel.addEventListener('touchstart', function (e) {
            touchX = e.touches[0].clientX;
            stop();
        }, { passive: true });
        carousel.addEventListener('touchend', function (e) {
            if (touchX === null) return;
            var dx = e.changedTouches[0].clientX - touchX;
            if (Math.abs(dx) > 40) go(dx < 0 ? index + 1 : index - 1);
            touchX = null;
            start();
        });

        go(0);
        start();
    }

    function init() {
        document.querySelectorAll('.event-container, .project-card').forEach(build);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
