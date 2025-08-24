import React, { useState } from "react";
import "./App.css";

function App() {
  const [joke, setJoke] = useState("Click button to fetch a joke");

  const fetchJoke = async () => {
    setJoke("Loading...");
    try {
      const res = await fetch("https://official-joke-api.appspot.com/random_joke");
      const data = await res.json();
      setJoke(`${data.setup} \n ${data.punchline}`);
    } catch (err) {
      setJoke("Error fetching joke.");
    }
  };

  return (
    <div className="App">
      <h1>React + Electron Demo</h1>
      <button onClick={fetchJoke}>Get Joke</button>
      <p>{joke}</p>
    </div>
  );
}

export default App;
