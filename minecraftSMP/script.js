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


const header = document.querySelector("header");
const headerBottom = document.querySelector(".header-bottom");

function scaleHeaderBottom() {
    // Reset scale before measuring
    headerBottom.style.transform = "scale(1)";

    // Get the available width and natural width
    const availableWidth = header.clientWidth - 32; // Account for header padding
    const contentWidth = headerBottom.scrollWidth;

    // Calculate scale, never enlarging beyond original size
    const scale = Math.min(1, availableWidth / contentWidth);

    headerBottom.style.transform = `scale(${scale})`;
}

const observer = new ResizeObserver(scaleHeaderBottom);
observer.observe(header);

scaleHeaderBottom();

