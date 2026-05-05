export default function Car(props) {
    return (
        <div style={{ border: "1px solid #ccc", borderRadius: "8px", padding: "10px", margin: "10px", width: "200px" }}>
            <h2>{props.children}</h2>
            <p>Couleur : {props.color}</p>
        </div>
    );
}