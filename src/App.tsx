import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="app">
      <h1>Counter App</h1>

      <p>Count: {count}</p>

      <div className="button-group">
        <button type="button" onClick={() => setCount(count + 1)}>
          Increment
        </button>

        <button type="button" onClick={() => setCount(count - 1)}>
          Decrement
        </button>
      </div>
    </div>
  );
}

export default App;