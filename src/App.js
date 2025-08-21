import { useState } from "react";
import Landing from "./components/Landing";
import Gallery from "./components/Gallery";
import Surprise from "./components/Surprise";
import "./App.css";

function App() {
  const [page, setPage] = useState("landing");

  return (
    <div className="app-container">
      {page === "landing" && <Landing nextPage={() => setPage("gallery")} />}
      {page === "gallery" && <Gallery nextPage={() => setPage("surprise")} />}
      {page === "surprise" && <Surprise />}
    </div>
  );
}

export default App;
