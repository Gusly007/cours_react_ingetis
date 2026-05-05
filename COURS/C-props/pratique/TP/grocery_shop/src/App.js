import './App.css';
import GroceryItem from './GroceryItem';

function App() {
  return (
    <div className="App">
      <h1>Grocery Shop</h1>
      <GroceryItem name="Eggs" />
      <GroceryItem name="Banana" />
      <GroceryItem name="Strawberry" />
      <GroceryItem name="Bread" />
    </div>
  );
}

export default App;
