document.querySelectorAll<HTMLButtonElement>(".copy-btn").forEach((button) => {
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
