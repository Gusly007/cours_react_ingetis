import Header from "./Header";
import Body from "./Body";

export default function Card(props) {
    return (
        <div style={{ border: "1px solid #ccc", borderRadius: "8px", padding: "16px", margin: "10px", maxWidth: "500px" }}>
            <Header profileImg={props.commentObject.profileImg} username={props.commentObject.username} />
            <Body comment={props.commentObject.comment} />
        </div>
    );
}
