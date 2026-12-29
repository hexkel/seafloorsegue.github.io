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

function scaleHeaderBottom() {
    headerBottom.style.transform = "scale(1)";

    const headerRect = headerBottom.getBoundingClientRect();
    const navRect = nav.getBoundingClientRect();
    const rightInset = 16;
    const rightLimit = document.documentElement.clientWidth - rightInset;
    const navRightFromOrigin = navRect.right - headerRect.left;
    const availableWidthFromOrigin = rightLimit - headerRect.left;
    const scale = Math.min(1, availableWidthFromOrigin / navRightFromOrigin);

    headerBottom.style.transform = `scale(${scale})`;
    headerBottom.style.transformOrigin = "left bottom";
}

const observer = new ResizeObserver(scaleHeaderBottom);
observer.observe(headerBottom);
observer.observe(nav);
window.addEventListener("resize", scaleHeaderBottom);
scaleHeaderBottom();
