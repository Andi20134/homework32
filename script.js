// This function runs when the page is fully loaded
document.addEventListener('DOMContentLoaded', (event) => {
    console.log('Page loaded!');

    // Example JS for page2.html: Dynamically adding content
    if (document.body.id === 'recipes-page') {
        const recipes = [
            "Spaghetti Carbonara",
            "Chicken Tikka Masala",
            "Vegan Buddha Bowl"
        ];

        const list = document.getElementById('recipe-list');
        if (list) {
            recipes.forEach(recipe => {
                const li = document.createElement('li');
                li.textContent = recipe;
                list.appendChild(li);
            });
        }
    }
});