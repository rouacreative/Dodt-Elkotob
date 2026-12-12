// وضع التسجيل: بيوقف كل الأنيميشن ويخلي سكربت التصوير يقدّم الزمن فريم فريم.
// من غير ?record=1 الصفحة بتشتغل عادي بالـCSS، ومفيش أي حاجة من الكود ده بتشتغل.
(function () {
    var record = new URLSearchParams(location.search).has('record');
    document.documentElement.classList.toggle('record', record);
    if (!record) return;

    var student = document.querySelector('[data-btn="student"]');
    var teacher = document.querySelector('[data-btn="teacher"]');
    var cursor = document.querySelector('.bh-cursor');
    var clamp = function (n) { return Math.max(0, Math.min(1, n || 0)); };

    window.__seek = function (t, state) {
        state = state || {};
        document.getAnimations().forEach(function (animation) {
            try {
                animation.pause();
                animation.currentTime = t;
            } catch (error) {
                /* الأنيميشن اللي خلص ممكن يرفض القفز */
            }
        });

        var hs = clamp(state.hs);
        var ht = clamp(state.ht);
        var press = clamp(state.press);

        if (student) {
            student.style.transform = 'translateY(' + (-3 * hs + press).toFixed(2) + 'px)';
            student.style.background = 'color-mix(in srgb, #FF5A3C ' + Math.round(100 - 40 * hs - 8 * press) + '%, #F04E31)';
            student.style.boxShadow = '0 ' + (6 + 6 * hs - 2 * press).toFixed(1) + 'px ' +
                (18 + 8 * hs).toFixed(0) + 'px rgba(255,90,60,' + (0.22 + 0.08 * hs - 0.04 * press).toFixed(3) + ')';
        }
        if (teacher) {
            teacher.style.transform = 'translateY(' + (-3 * ht).toFixed(2) + 'px)';
            teacher.style.borderColor = 'color-mix(in srgb, #E6E1D6 ' + Math.round(100 - 100 * ht) + '%, #CFC7B6)';
            teacher.style.boxShadow = '0 ' + (10 * ht).toFixed(1) + 'px ' + (22 * ht).toFixed(0) + 'px rgba(17,24,39,' + (0.09 * ht).toFixed(3) + ')';
        }
        if (typeof state.scroll === 'number') window.scrollTo(0, state.scroll);
        if (cursor && state.cursor) {
            cursor.style.transform = 'translate(' + state.cursor[0] + 'px, ' + state.cursor[1] + 'px)';
            cursor.style.opacity = String(state.cursor[2]);
        }
    };
}());
