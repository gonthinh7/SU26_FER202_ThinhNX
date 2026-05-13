import logo from "./logo.svg";
import "./App.css";
import { useState } from "react";

function App() {

  const [card, setCard] = useState(null);

  let displayCard = (id, name) => {
    setCard(
      <div>
        <p>MS: {id}</p>
        <p>Tên: {name}</p>
      </div>
    )
  };
  return (
    <div className="App">
      <header className="App-header">
        <div>
          <button onClick={() => displayCard(1, "Thinh")}>Click</button>
        </div>

        {card}
      </header>
    </div>
  );
}

export default App;
