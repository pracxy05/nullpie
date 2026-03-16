import { useState } from "react";
import Home from "./components/Home";
import History from "./components/History";

function App() {
  const [page, setPage] = useState("home");

  return (
    <div className="App" style={{ fontFamily: "Poppins, sans-serif", padding: "20px" }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1>NullPie 🍥</h1>
        <nav>
          <button onClick={() => setPage("home")}>Home</button>
          <button onClick={() => setPage("history")}>History</button>
        </nav>
      </header>

      <main style={{ marginTop: "20px" }}>
        {page === "home" && <Home />}
        {page === "history" && <History />}
      </main>
    </div>
  );
}

export default App;
