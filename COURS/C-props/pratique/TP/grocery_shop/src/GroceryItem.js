export default function GroceryItem(props) {
    function handleClick() {
        alert(props.name + " a été ajouté au panier !");
    }

    return (
        <button onClick={handleClick} style={{ margin: "8px", padding: "10px 20px", fontSize: "16px", cursor: "pointer" }}>
            {props.name}
        </button>
    );
}
