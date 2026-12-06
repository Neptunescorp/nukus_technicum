
document.addEventListener("DOMContentLoaded", function () {

    const toggle = document.getElementById("snowToggle");

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    // Snow starts enabled unless reduced motion is preferred.
    let snowEnabled = !reducedMotion;

    const snowflakes = [];
    const sparkles = [];

    // Update button and snow visibility
    function updateSnow() {

        document.body.classList.toggle(
            "snow-disabled",
            !snowEnabled
        );

        if (toggle) {
            toggle.textContent = snowEnabled
                ? "❄ Snow: ON"
                : "❄ Snow: OFF";

            toggle.setAttribute(
                "aria-pressed",
                snowEnabled.toString()
            );
        }
    }

    // Create snowfall
    function createSnowflakes() {

        const count = window.innerWidth < 768 ? 30 : 75;

        const symbols = ["❄", "❅", "❆", "•"];

        for (let i = 0; i < count; i++) {

            const snow = document.createElement("div");

            snow.className = "snowflake";

            snow.textContent = symbols[
                Math.floor(Math.random() * symbols.length)
            ];

            snow.style.left = Math.random() * 100 + "vw";

            snow.style.fontSize =
                (Math.random() * 12 + 8) + "px";

            snow.style.opacity =
                (Math.random() * 0.6 + 0.3).toString();

            snow.style.animationDuration =
                (Math.random() * 10 + 8) + "s";

            snow.style.animationDelay =
                -(Math.random() * 18) + "s";

            document.body.appendChild(snow);

            snowflakes.push(snow);
        }
    }

    // Create sparkling particles
    function createSparkles() {

        const count = window.innerWidth < 768 ? 8 : 18;

        for (let i = 0; i < count; i++) {

            const sparkle = document.createElement("div");

            sparkle.className = "snow-sparkle";

            sparkle.style.left = Math.random() * 100 + "vw";

            sparkle.style.top = Math.random() * 100 + "vh";

            sparkle.style.animationDuration =
                (Math.random() * 3 + 2) + "s";

            sparkle.style.animationDelay =
                -(Math.random() * 5) + "s";

            document.body.appendChild(sparkle);

            sparkles.push(sparkle);
        }
    }

    // Create snow accumulation
    function createSnowGround() {

        const ground = document.createElement("div");

        ground.className = "snow-ground";

        ground.setAttribute("aria-hidden", "true");

        document.body.appendChild(ground);
    }

    // Create animated snowman
    function createSnowman() {

        const snowman = document.createElement("div");

        snowman.className = "winter-snowman";

        snowman.setAttribute("aria-hidden", "true");

        snowman.innerHTML = `
            <div class="snowman-head">
                <span class="snowman-eye left"></span>
                <span class="snowman-eye right"></span>
                <span class="snowman-nose"></span>
            </div>

            <div class="snowman-scarf"></div>

            <div class="snowman-body"></div>
        `;

        document.body.appendChild(snowman);
    }

    // Initialize winter effects
    function initializeWinter() {

        if (reducedMotion) {
            snowEnabled = false;
            updateSnow();
            return;
        }

        createSnowflakes();
        createSparkles();
        createSnowGround();
        createSnowman();

        updateSnow();
    }

    // Snow ON/OFF button
    if (toggle) {

        toggle.addEventListener("click", function () {

            if (reducedMotion) return;

            snowEnabled = !snowEnabled;

            updateSnow();

        });
    }

    initializeWinter();

});
