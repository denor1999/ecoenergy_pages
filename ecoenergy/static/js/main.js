document.addEventListener('DOMContentLoaded', function() {
    var metricNumbers = document.querySelectorAll('.metric-number');

    if (!metricNumbers.length) return;

    var animated = false;

    function animateNumber(el) {
        var target = parseFloat(el.dataset.target);
        if (!target || isNaN(target)) return;

        var percentSpan = el.querySelector('.percent');
        var duration = 1500;
        var startTime = performance.now();

        function update(currentTime) {
            var elapsed = currentTime - startTime;
            var progress = Math.min(elapsed / duration, 1);
            var eased = 1 - Math.pow(1 - progress, 3);
            var current = eased * target;

            if (Number.isInteger(target)) {
                el.textContent = Math.round(current);
            } else {
                el.textContent = current.toFixed(1);
            }

            if (percentSpan) {
                el.appendChild(percentSpan);
            }

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                if (Number.isInteger(target)) {
                    el.textContent = target;
                } else {
                    el.textContent = target.toFixed(1);
                }
                if (percentSpan) {
                    el.appendChild(percentSpan);
                }
            }
        }

        requestAnimationFrame(update);
    }

    var observer = new IntersectionObserver(function(entries) {
        if (animated) return;

        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                animated = true;
                metricNumbers.forEach(function(el) {
                    animateNumber(el);
                });
                observer.disconnect();
            }
        });
    }, { threshold: 0.3 });

    var metricsContainer = document.querySelector('.hero-metrics');
    if (metricsContainer) {
        observer.observe(metricsContainer);
    }
});