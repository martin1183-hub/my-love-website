import { useState } from "react";
import Landing from "./components/Landing";
import Gallery from "./components/Gallery";
import Surprise from "./components/Surprise";

function App() {
  const [page, setPage] = useState("landing");

  return (
    <div className="bg-gradient-to-br from-pink-200 via-red-100 to-yellow-100 min-h-screen flex flex-col items-center justify-center font-sans">
      {page === "landing" && <Landing nextPage={() => setPage("gallery")} />}
      {page === "gallery" && <Gallery nextPage={() => setPage("surprise")} />}
      {page === "surprise" && <Surprise />}
    </div>
  );
}

export default App;
