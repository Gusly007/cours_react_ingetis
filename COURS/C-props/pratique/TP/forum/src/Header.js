export default function Header(props) {
    return (
        <div>
            <img src={props.profileImg} alt={props.username} width="50" />
            <h1>{props.username}</h1>
        </div>
    );
}
