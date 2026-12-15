/* =========================================
   EFECTO NIEVE NAVIDEÑA
========================================= */
(function () {
    // Respeta "reducir movimiento" del sistema (accesibilidad)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Desactivar con ?nosnow=1 en la URL (útil para pruebas)
    if (new URLSearchParams(location.search).has('nosnow')) return;

    const canvas = document.createElement('canvas');
    canvas.id = 'snowCanvas';
    canvas.setAttribute('aria-hidden', 'true');
    canvas.style.cssText =
        'position:fixed;inset:0;width:100%;height:100%;' +
        'pointer-events:none;z-index:999;';
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    let W, H;
    const flakes = [];
    const COUNT = Math.min(120, Math.floor(window.innerWidth / 10));

    function resize() {
        W = canvas.width = window.innerWidth;
        H = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    function makeFlake(initial) {
        return {
            x: Math.random() * W,
            y: initial ? Math.random() * H : -10,
            r: Math.random() * 2.5 + 0.8,
            speedY: Math.random() * 1 + 0.4,
            speedX: Math.random() * 0.8 - 0.4,
            drift: Math.random() * Math.PI * 2,
            opacity: Math.random() * 0.5 + 0.4
        };
    }

    for (let i = 0; i < COUNT; i++) flakes.push(makeFlake(true));

    function draw() {
        ctx.clearRect(0, 0, W, H);
        ctx.fillStyle = 'rgba(230, 240, 255, 0.95)'; // ligeramente azulado para verse sobre blanco

        for (const f of flakes) {
            ctx.globalAlpha = f.opacity;
            ctx.beginPath();
            ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
            ctx.fill();

            f.y += f.speedY;
            f.drift += 0.01;
            f.x += f.speedX + Math.sin(f.drift) * 0.4;

            if (f.y > H + 10 || f.x < -20 || f.x > W + 20) {
                Object.assign(f, makeFlake(false));
            }
        }
        ctx.globalAlpha = 1;
        requestAnimationFrame(draw);
    }
    draw();
})();
