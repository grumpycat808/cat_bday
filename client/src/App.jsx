import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    fetch("/api/hello")
      .then((res) => res.json())
      .then((data) => setMessage(data.message))
      .catch(() => setMessage("Could not reach server."));
  }, []);

  return (
    <div>
      <h1>Cat Bday App ...</h1>
      <p>
        Server says: <strong>{message}</strong>
      </p>
    </div>
  );
}

export default App;
