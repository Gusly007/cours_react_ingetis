import Wrapper from "./commons/Wrapper";
import Header from "./commons/Header";

const recipes = [
    {
        name: "Gâteau",
        ingredients: ["farine", "sucre", "oeufs", "beurre"],
        description: "Mélangez farine, sucre, oeufs et beurre. Cuisez 30 min à 180°C.",
    },
    {
        name: "Crêpes",
        ingredients: ["farine", "oeufs", "lait"],
        description: "Mélangez farine, oeufs et lait. Faites cuire à la poêle.",
    },
    {
        name: "Spaghetti bolognaise",
        ingredients: ["pâtes", "tomate"],
        description: "Faites cuire les pâtes. Ajoutez la sauce tomate et servez.",
    },
    {
        name: "Omelette",
        ingredients: ["oeufs", "beurre"],
        description: "Battez les oeufs, faites fondre le beurre et cuisez l'omelette.",
    },
    {
        name: "Chocolat chaud",
        ingredients: ["lait", "chocolat"],
        description: "Chauffez le lait et faites fondre le chocolat dedans.",
    },
];

function findRecipe(selected) {
    if (selected.length === 0) return null;
    return recipes.find((recipe) =>
        recipe.ingredients.every((ing) => selected.includes(ing))
    ) || null;
}

export default function Recipe(props) {
    const recipe = findRecipe(props.selectedIngredients);

    if (!recipe) {
        return (
            <Wrapper>
                <p style={{ color: "#999" }}>
                    {props.selectedIngredients.length === 0
                        ? "Sélectionnez des ingrédients pour voir une recette."
                        : "Aucune recette trouvée pour cette combinaison."}
                </p>
            </Wrapper>
        );
    }

    return (
        <Wrapper>
            <Header title={recipe.name} />
            <p>{recipe.description}</p>
            <p><strong>Ingrédients utilisés :</strong> {recipe.ingredients.join(", ")}</p>
        </Wrapper>
    );
}
