import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/books">Manage Books</Link></li>
        <li><Link to="/category">Manage Category</Link></li>
        <li><Link to="/author">Manage Author</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;
