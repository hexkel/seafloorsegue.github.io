document.querySelectorAll(".copy-btn").forEach((button) => {
    button.addEventListener("click", async () => {
        const targetId = button.dataset.copy;
        if (!targetId) return;

        const text = document.getElementById(targetId)?.textContent?.trim();
        if (!text) return;

        try {
            await navigator.clipboard.writeText(text);

            button.textContent = "Copied!";

            setTimeout(() => {
                button.textContent = "Copy";
            }, 2000);
        } catch (err) {
            console.error("Failed to copy text:", err);
            button.textContent = "Failed";
        }
    });
});

const headerBottom = document.querySelector(".header-bottom");
const nav = document.querySelector("nav");
const main = document.querySelector("main");

function scaleHeaderBottom() {
    const mainRect = main.getBoundingClientRect();
    const mainPaddingRight = parseFloat(getComputedStyle(main).paddingRight);
    const rightLimit = mainRect.right - mainPaddingRight;
    const navLeft = headerBottom.offsetLeft + nav.offsetLeft;
    const availableWidth = rightLimit - navLeft;
    const navWidth = nav.offsetWidth;
    const scale = Math.min(1, availableWidth / navWidth);

    headerBottom.style.transform = `scale(${scale})`;
    headerBottom.style.transformOrigin = `${nav.offsetLeft}px bottom`;
}

let scaleFrame = 0;

function scheduleScaleHeaderBottom() {
    cancelAnimationFrame(scaleFrame);
    scaleFrame = requestAnimationFrame(() => {
        scaleFrame = 0;
        scaleHeaderBottom();
    });
}

const observer = new ResizeObserver(scheduleScaleHeaderBottom);
observer.observe(headerBottom);
observer.observe(nav);
observer.observe(main);
observer.observe(document.documentElement);
window.addEventListener("resize", scheduleScaleHeaderBottom);
window.visualViewport?.addEventListener("resize", scheduleScaleHeaderBottom);
scheduleScaleHeaderBottom();
