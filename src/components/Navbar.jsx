import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <ul className="navbar-list">
        <li><Link to="/" className="navbar-link">Home</Link></li>
        <li><Link to="/books" className="navbar-link">Manage Books</Link></li>
        <li><Link to="/category" className="navbar-link">Manage Category</Link></li>
        <li><Link to="/author" className="navbar-link">Manage Author</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;
