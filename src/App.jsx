import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Flashcards from "./pages/Flashcards";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/flashcards" element={<Flashcards />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
