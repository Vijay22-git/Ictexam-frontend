import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./components/home";
import Category from "./components/Category";
import Books from "./components/Books";
import Author from "./components/Author";
import "./css/app.css";

function App() {
  return (
    <Router>
      <div className="app-container">
        <nav className="nav-bar">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/category" className="nav-link">Category</Link>
          <Link to="/author" className="nav-link">Author</Link>
          <Link to="/books" className="nav-link">Books</Link>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/category" element={<Category />} />
          <Route path="/books" element={<Books />} />
          <Route path="/author" element={<Author />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
