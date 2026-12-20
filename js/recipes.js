
// =========================================
// MAISON SUCRÉ — RECIPE FILTER
// =========================================

const filterButtons = document.querySelectorAll(".filter-btn");

const recipeCards = document.querySelectorAll(
    ".recipe-collection .recipe-card"
);

filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        // Remove active class from all buttons
        filterButtons.forEach(function (item) {
            item.classList.remove("active");
        });

        // Activate clicked button
        button.classList.add("active");

        // Get selected category
        const selectedCategory = button.dataset.filter;

        // Filter recipe cards
        recipeCards.forEach(function (card) {

            const cardCategory = card.dataset.category;

            if (
                selectedCategory === "all" ||
                selectedCategory === cardCategory
            ) {
                card.classList.remove("hidden");
            } else {
                card.classList.add("hidden");
            }

        });

    });

});
