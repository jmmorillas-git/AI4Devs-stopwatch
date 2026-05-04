(function () {
    // ── State ──────────────────────────────────────────────
    var startTime = 0;       // timestamp when last started
    var elapsed = 0;         // accumulated ms before current run
    var rafId = null;        // requestAnimationFrame id
    var running = false;

    // ── DOM references ─────────────────────────────────────
    var timeMain = document.getElementById('timeMain');
    var timeMs   = document.getElementById('timeMs');
    var btnStart = document.getElementById('btnStart');
    var btnClear = document.getElementById('btnClear');

    // ── Render ─────────────────────────────────────────────
    function pad(n, digits) {
        return String(n).padStart(digits, '0');
    }

    function render(totalMs) {
        var ms   = totalMs % 1000;
        var secs = Math.floor(totalMs / 1000) % 60;
        var mins = Math.floor(totalMs / 60000) % 60;
        var hrs  = Math.floor(totalMs / 3600000);

        timeMain.textContent = pad(hrs, 2) + ':' + pad(mins, 2) + ':' + pad(secs, 2);
        timeMs.textContent   = pad(ms, 3);
    }

    // ── Animation loop ─────────────────────────────────────
    function tick() {
        var now = Date.now();
        render(elapsed + (now - startTime));
        rafId = requestAnimationFrame(tick);
    }

    // ── Button: Start / Pause / Continue ───────────────────
    btnStart.addEventListener('click', function () {
        if (!running) {
            // Start or Continue
            startTime = Date.now();
            running = true;
            rafId = requestAnimationFrame(tick);

            if (elapsed === 0) {
                // Fresh start
                btnStart.textContent = 'Pause';
                btnStart.className = 'btn state-pause';
            } else {
                // Resuming after pause
                btnStart.textContent = 'Pause';
                btnStart.className = 'btn state-pause';
            }
        } else {
            // Pause
            elapsed += Date.now() - startTime;
            running = false;
            cancelAnimationFrame(rafId);
            rafId = null;

            render(elapsed); // freeze display

            btnStart.textContent = 'Continue';
            btnStart.className = 'btn state-continue';
        }
    });

    // ── Button: Clear ──────────────────────────────────────
    btnClear.addEventListener('click', function () {
        // Stop if running
        if (running) {
            cancelAnimationFrame(rafId);
            rafId = null;
            running = false;
        }

        elapsed = 0;
        startTime = 0;
        render(0);

        // Reset start button to initial state
        btnStart.textContent = 'Start';
        btnStart.className = 'btn';
        btnStart.style.background = ''; // let CSS class take over (#2e7d32 default)
    });

    // ── Initial render ─────────────────────────────────────
    render(0);
})();
