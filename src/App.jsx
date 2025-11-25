import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Splash from "./pages/Splash";
import Home from "./pages/Home";
import IDRSCalculator from "./pages/IDRSCalculator";
import Result from "./pages/Result";
import Suggestions from "./pages/Suggestions";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Splash />} />
        <Route path="/home" element={<Home />} />
        <Route path="/idrs-calculator" element={<IDRSCalculator />} />
        <Route path="/result" element={<Result />} />
        <Route path="/suggestions" element={<Suggestions />} />
      </Routes>
    </Router>
  );
}



