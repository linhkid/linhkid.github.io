/*
 * Projects page: one list, newest first, with All / Technical / Community filters.
 *
 * Each card in .project-list needs:
 *   data-category="technical" or "community"
 *   data-date="YYYY-MM"            (used for sorting and the label; optional)
 *   data-since="true"              (optional: label reads "Since Aug 2024" for ongoing work)
 * Cards without a date go to the end.
 */
(function () {
    var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
                  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    var NAMES = { technical: 'Technical', community: 'Community' };

    function formatDate(card) {
        var d = card.getAttribute('data-date');
        if (!d) return '';
        var parts = d.split('-');
        var text = (parts[1] ? MONTHS[parseInt(parts[1], 10) - 1] + ' ' : '') + parts[0];
        return card.getAttribute('data-since') === 'true' ? 'Since ' + text : text;
    }

    function init() {
        var list = document.querySelector('.project-list');
        var bar = document.querySelector('.project-filters');
        if (!list || !bar) return;

        var cards = Array.prototype.slice.call(list.querySelectorAll('.project-card'));

        // Newest first; undated cards keep their order at the end.
        cards
            .map(function (c, i) { return { c: c, i: i, d: c.getAttribute('data-date') || '' }; })
            .sort(function (a, b) {
                if (a.d === b.d) return a.i - b.i;
                if (!a.d) return 1;
                if (!b.d) return -1;
                return a.d < b.d ? 1 : -1;
            })
            .forEach(function (x) { list.appendChild(x.c); });

        // Category + date label above each title.
        cards.forEach(function (card) {
            var cat = card.getAttribute('data-category');
            var meta = document.createElement('div');
            meta.className = 'project-meta';
            if (NAMES[cat]) {
                var tag = document.createElement('span');
                tag.className = 'project-tag project-tag--' + cat;
                tag.textContent = NAMES[cat];
                meta.appendChild(tag);
            }
            var date = formatDate(card);
            if (date) {
                var span = document.createElement('span');
                span.className = 'project-date';
                span.textContent = date;
                meta.appendChild(span);
            }
            card.insertBefore(meta, card.firstChild);
        });

        // Filter buttons with counts.
        var buttons = Array.prototype.slice.call(bar.querySelectorAll('button[data-filter]'));
        buttons.forEach(function (btn) {
            var f = btn.getAttribute('data-filter');
            var n = f === 'all' ? cards.length : cards.filter(function (c) {
                return c.getAttribute('data-category') === f;
            }).length;
            var count = document.createElement('span');
            count.className = 'project-filter-count';
            count.textContent = n;
            btn.appendChild(count);
            btn.addEventListener('click', function () {
                apply(f);
                try { history.replaceState(null, '', f === 'all' ? location.pathname : '#' + f); } catch (e) {}
            });
        });

        function apply(f) {
            buttons.forEach(function (b) {
                var on = b.getAttribute('data-filter') === f;
                b.classList.toggle('is-active', on);
                b.setAttribute('aria-pressed', on ? 'true' : 'false');
            });
            cards.forEach(function (c) {
                c.hidden = f !== 'all' && c.getAttribute('data-category') !== f;
            });
        }

        var start = location.hash.replace('#', '');
        apply(NAMES[start] ? start : 'all');
        bar.hidden = false;
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
