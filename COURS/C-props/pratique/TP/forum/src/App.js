import './App.css';
import { comments } from './CommentData';
import Card from './Card';

function App() {
  return (
    <div className="App">
      <h1>CodeyOverflow Forum</h1>
      {comments.map((comment) => (
        <Card key={comment.username} commentObject={comment} />
      ))}
    </div>
  );
}

export default App;
