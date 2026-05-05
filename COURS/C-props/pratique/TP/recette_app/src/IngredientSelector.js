export default function IngredientSelector(props) {
    return (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", margin: "16px 0" }}>
            {props.ingredients.map((ingredient) => (
                <label key={ingredient} style={{ fontSize: "16px", cursor: "pointer" }}>
                    <input
                        type="checkbox"
                        checked={props.selected.includes(ingredient)}
                        onChange={() => props.onToggle(ingredient)}
                        style={{ marginRight: "6px" }}
                    />
                    {ingredient}
                </label>
            ))}
        </div>
    );
}
