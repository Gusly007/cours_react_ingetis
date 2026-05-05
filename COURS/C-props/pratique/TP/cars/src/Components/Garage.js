import { Component } from "react";
import Car from "./Car";

export default class Garage extends Component {
    state = {
        cars: [
            { brand: "Peugeot", color: "rouge" },
            { brand: "Renault", color: "bleu" },
            { brand: "Toyota", color: "blanc" },
        ],
    };

    handleAddCar = () => {
        const input = prompt("Entrez la marque et la couleur de la voiture (ex: Ford vert)");
        if (!input) return;
        const [brand, color] = input.split(" ");
        this.setState({ cars: [...this.state.cars, { brand, color }] });
    };

    render() {
        return (
            <div>
                {this.state.cars.map((car) => (
                    <Car key={car.brand} color={car.color}>
                        {car.brand}
                    </Car>
                ))}
                <button onClick={this.handleAddCar}>Ajouter une voiture</button>
            </div>
        );
    }
}