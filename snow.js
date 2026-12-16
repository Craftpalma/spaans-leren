/* =========================================
   EFECTO NIEVE NAVIDEÑA (visible en fondo claro)
========================================= */
(function () {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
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
    const COUNT = Math.min(110, Math.floor(window.innerWidth / 11));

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
            r: Math.random() * 2.4 + 1.1,
            speedY: Math.random() * 0.9 + 0.4,
            speedX: Math.random() * 0.7 - 0.35,
            drift: Math.random() * Math.PI * 2,
            opacity: Math.random() * 0.35 + 0.55
        };
    }

    for (let i = 0; i < COUNT; i++) flakes.push(makeFlake(true));

    function draw() {
        ctx.clearRect(0, 0, W, H);

        for (const f of flakes) {
            // 1) Contorno azul grisáceo suave para que se vea sobre crema/amanecer
            ctx.globalAlpha = f.opacity * 0.55;
            ctx.beginPath();
            ctx.arc(f.x, f.y, f.r + 0.9, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(23, 107, 135, 0.45)'; // azul marca
            ctx.fill();

            // 2) Copo blanco encima
            ctx.globalAlpha = f.opacity;
            ctx.beginPath();
            ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
            ctx.fillStyle = '#ffffff';
            ctx.fill();

            // Movimiento
            f.y += f.speedY;
            f.drift += 0.01;
            f.x += f.speedX + Math.sin(f.drift) * 0.35;

            if (f.y > H + 10 || f.x < -20 || f.x > W + 20) {
                Object.assign(f, makeFlake(false));
            }
        }
        ctx.globalAlpha = 1;
        requestAnimationFrame(draw);
    }
    draw();
})();
