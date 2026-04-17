import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./Home";
import Tarot from "./Tarot";
import Reading from "./Reading";
import Result from "./Result";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/tarot" element={<Tarot />} />
        <Route path="/reading" element={<Reading />} />
        <Route path="/result" element={<Result />} />
      </Routes>
    </Router>
  );
}

export default App;