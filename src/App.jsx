import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import Category from "./components/Category";
import Books from "./components/Books";
import Author from "./components/Author";
import "./css/app.css";

function App() {
  return (
    <div className="app-container">
      <nav className="nav-bar">
        <a href="/" className="nav-link">Home</a>
        <a href="/category" className="nav-link">Category</a>
        <a href="/author" className="nav-link">Author</a>
                <a href="/books" className="nav-link">Books</a>

      </nav>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/category" element={<Category />} />
          <Route path="/books" element={<Books />} />
          <Route path="/author" element={<Author />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
