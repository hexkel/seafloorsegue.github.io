const menuItems = document.querySelectorAll(".menu-item");
const contentSections = document.querySelectorAll(".content-section");

menuItems.forEach(item => {
    item.addEventListener("click", () => {

        // Check if the clicked item is already active
        const isActive = item.classList.contains("active");

        // Deactivate all menu items
        menuItems.forEach(menu => {
            menu.classList.remove("active");
        });

        // Deactivate all content sections
        contentSections.forEach(section => {
            section.classList.remove("active");
        });

        // Only activate it if it wasn't already active
        if (!isActive) {
            item.classList.add("active");

            const sectionId = item.dataset.section;
            document.getElementById(sectionId).classList.add("active");
        }

    });
});