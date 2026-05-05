import { Component } from "react";
import './App.css';
import Header from "./commons/Header";
import IngredientSelector from "./IngredientSelector";
import Recipe from "./Recipe";

const ALL_INGREDIENTS = ["farine", "sucre", "oeufs", "beurre", "lait", "pâtes", "tomate", "chocolat"];

export default class App extends Component {
  state = {
    selectedIngredients: [],
  };

  handleToggle = (ingredient) => {
    const { selectedIngredients } = this.state;
    const isSelected = selectedIngredients.includes(ingredient);
    this.setState({
      selectedIngredients: isSelected
        ? selectedIngredients.filter((i) => i !== ingredient)
        : [...selectedIngredients, ingredient],
    });
  };

  render() {
    return (
      <div style={{ maxWidth: "600px", margin: "0 auto", padding: "20px" }}>
        <Header title="Recette App" />
        <IngredientSelector
          ingredients={ALL_INGREDIENTS}
          selected={this.state.selectedIngredients}
          onToggle={this.handleToggle}
        />
        <Recipe selectedIngredients={this.state.selectedIngredients} />
      </div>
    );
  }
}
