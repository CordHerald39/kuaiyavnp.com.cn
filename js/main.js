/* 快鸭加速器 qkuaikuaiya.cn —— 交互脚本（无第三方依赖） */
(function () {
    'use strict';

    /* ---------- 移动端导航 ---------- */
    var toggle = document.querySelector('.nav-toggle');
    var menu = document.querySelector('.nav-menu');
    if (toggle && menu) {
        toggle.addEventListener('click', function () {
            menu.classList.toggle('open');
            toggle.classList.toggle('is-open');
        });
        menu.addEventListener('click', function (e) {
            if (e.target.tagName === 'A') {
                menu.classList.remove('open');
                toggle.classList.remove('is-open');
            }
        });
    }

    /* ---------- 滚动入场 ---------- */
    var revealNodes = document.querySelectorAll('[data-reveal]');
    if (revealNodes.length && 'IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'none';
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });
        revealNodes.forEach(function (el) {
            el.style.opacity = '0';
            el.style.transform = 'translateY(14px)';
            el.style.transition = 'opacity .5s ease, transform .5s ease';
            io.observe(el);
        });
    }

    /* ---------- 测速条动画（演示数据） ---------- */
    var bars = document.querySelectorAll('.bars i');
    if (bars.length) {
        bars.forEach(function (bar) {
            var h = 26 + Math.round(Math.random() * 70);
            bar.style.height = h + '%';
            bar.style.transition = 'height .6s ease';
        });
        setInterval(function () {
            bars.forEach(function (bar) {
                var h = 26 + Math.round(Math.random() * 70);
                bar.style.height = h + '%';
            });
        }, 2200);
    }

    /* ---------- 首页滚动提示条 ---------- */
    var ctaBar = document.querySelector('.cta-bar');
    if (ctaBar) {
        var shown = false;
        window.addEventListener('scroll', function () {
            var y = window.scrollY;
            if (!shown && y > 900) {
                ctaBar.classList.add('show');
                shown = true;
            }
        });
    }

    /* ---------- 浮动广告关闭 ---------- */
    var floatAd = document.querySelector('.float-ad');
    if (floatAd) {
        var closeBtn = floatAd.querySelector('.float-ad-close');
        if (closeBtn) {
            closeBtn.addEventListener('click', function () {
                floatAd.classList.add('hide');
            });
        }
    }

    /* ---------- 目录高亮 ---------- */
    var tocLinks = document.querySelectorAll('.toc a[href^="#"]');
    if (tocLinks.length && 'IntersectionObserver' in window) {
        var map = {};
        tocLinks.forEach(function (link) {
            var id = link.getAttribute('href').slice(1);
            var target = document.getElementById(id);
            if (target) { map[id] = link; }
        });
        var headIO = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                var link = map[entry.target.id];
                if (!link) { return; }
                if (entry.isIntersecting) {
                    tocLinks.forEach(function (l) { l.style.fontWeight = '400'; l.style.color = ''; });
                    link.style.fontWeight = '700';
                    link.style.color = '#e8471c';
                }
            });
        }, { rootMargin: '-80px 0px -70% 0px' });
        Object.keys(map).forEach(function (id) {
            headIO.observe(document.getElementById(id));
        });
    }

    /* ---------- 复制命令行 ---------- */
    document.querySelectorAll('[data-copy]').forEach(function (btn) {
        btn.addEventListener('click', function () {
            var text = btn.getAttribute('data-copy');
            var done = function () {
                var old = btn.textContent;
                btn.textContent = '已复制';
                setTimeout(function () { btn.textContent = old; }, 1600);
            };
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(text).then(done, done);
            } else {
                var ta = document.createElement('textarea');
                ta.value = text;
                document.body.appendChild(ta);
                ta.select();
                try { document.execCommand('copy'); } catch (err) {}
                document.body.removeChild(ta);
                done();
            }
        });
    });

    /* ---------- 年份 ---------- */
    document.querySelectorAll('[data-year]').forEach(function (el) {
        el.textContent = new Date().getFullYear();
    });

    /* ---------- 首页演示测速数字轻微浮动 ---------- */
    var demoSpeed = document.getElementById('demoSpeed');
    if (demoSpeed) {
        setInterval(function () {
            var base = 440 + Math.round(Math.random() * 90);
            demoSpeed.textContent = base;
        }, 2600);
    }

    /* ---------- 弹窗广告：每次进入/刷新都弹出 ---------- */
    (function () {
        var popup = document.querySelector('.popup-ad');
        if (!popup) { return; }

        var mask = document.querySelector('.popup-mask');
        var closeBtn = popup.querySelector('.popup-close');
        var config = window.KYP_POPUP_CONFIG || {};
        var showDelay = typeof config.showDelay === 'number' ? config.showDelay : 1200;
        var autoCloseAfter = typeof config.autoCloseAfter === 'number' ? config.autoCloseAfter : 0;
        var rememberClosed = config.rememberClosed === true;
        var storeKey = 'kyp_popup_closed_at';
        var timerId = null;
        var opened = false;

        function open() {
            opened = true;
            popup.classList.add('is-visible');
            popup.setAttribute('aria-hidden', 'false');
            if (mask) { mask.classList.add('is-visible'); }
            clearTimeout(timerId);
            if (autoCloseAfter > 0) {
                timerId = setTimeout(close, autoCloseAfter);
            }
        }

        function close() {
            popup.classList.remove('is-visible');
            popup.setAttribute('aria-hidden', 'true');
            if (mask) { mask.classList.remove('is-visible'); }
            clearTimeout(timerId);
        }

        if (showDelay <= 0) {
            open();
        } else {
            setTimeout(open, showDelay);
        }

        if (closeBtn) {
            closeBtn.addEventListener('click', function (e) {
                e.preventDefault();
                e.stopPropagation();
                close();
            });
        }

        if (mask) {
            mask.addEventListener('click', close);
        }

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && popup.classList.contains('is-visible')) { close(); }
        });

        /* 刷新时若浏览器从往返缓存恢复页面，重新弹一次 */
        window.addEventListener('pageshow', function (e) {
            if (e.persisted && !popup.classList.contains('is-visible')) {
                open();
            }
        });

        popup.querySelectorAll('.popup-link, .popup-shop-btn').forEach(function (link) {
            link.addEventListener('click', function () {
                if (rememberClosed) {
                    try { window.localStorage.setItem(storeKey, String(new Date().getTime())); } catch (err) {}
                }
            });
        });
    })();
})();