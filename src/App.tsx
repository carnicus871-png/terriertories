import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import MapPage from "./pages/MapPage";
import LeaderboardPage from "./pages/LeaderboardPage";
import { useState } from "react";
import type { Dog } from "./types/Dog";
import Navbar from "./components/Navbar";
import "./App.css";

function App() {
  const [dogs, setDogs] = useState<Dog[]>([
    {
      id: 1,
      name: "Biscuit",
      position: [51.75, -2.24],
      score: 0,
      color: "blue",
    },
    {
      id: 2,
      name: "Mabel",
      position: [51.74, -2.22],
      score: 0,
      color: "red",
    },
    {
      id: 3,
      name: "Ralph",
      position: [51.73, -2.25],
      score: 0,
      color: "green",
    },
  ]);
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/map"
          element={<MapPage dogs={dogs} setDogs={setDogs} />}
        />
        <Route path="/leaderboard" element={<LeaderboardPage dogs={dogs} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
