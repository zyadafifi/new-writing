import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ProgressProvider } from "./contexts/ProgressContext";
import Home from "./pages/Home";
import Article from "./pages/Article";
import Questions from "./pages/Questions";
import Results from "./pages/Results";

function App() {
  return (
    <ProgressProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/article/:topicId" element={<Article />} />
          <Route path="/questions/:topicId" element={<Questions />} />
          <Route path="/results/:topicId" element={<Results />} />
        </Routes>
      </Router>
    </ProgressProvider>
  );
}

export default App;
