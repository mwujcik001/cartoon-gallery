import React from "react";
import Image from "./Image";
import "./App.css";
import ScoobyDoo from "./Scooby.webp";
import Daphne from "./Daphne.webp";
import Shaggy from "./Shaggy.jpg";
import ScrappyDoo from "./ScrappyDoo.jpeg";
import Background from "./SDFlowers.png";

function App() {
  const cartoon = [
    { id: 1, name: "Scooby Doo", image: ScoobyDoo },
    { id: 2, name: "Shaggy", image: Shaggy },
    { id: 3, name: "Daphne", image: Daphne },
    { id: 4, name: "Scrappy Doo", image: ScrappyDoo },
  ];

  return (
    <div style={{ backgroundImage: `url(${Background})` }}>
      <h1>Scooby Doo Cartoon Characters</h1>
      {cartoon.map((char) => (
        <Image key={char.id} source={char.image} width="200" height="300" />
      ))}
    </div>
  );
}

export default App;
