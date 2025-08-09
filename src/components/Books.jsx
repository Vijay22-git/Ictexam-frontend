import { useEffect, useState } from "react";
import axios from "axios";
import "./Books.css";

function Books() {
  const [books, setBooks] = useState([]);
  const [authors, setAuthors] = useState([]);
  const [categories, setCategories] = useState([]);
  const [formData, setFormData] = useState({
    aId: "",
    cId: "",
    title: "",
    description: "",
    publicationYear: "",
  });

  useEffect(() => {
    fetchBooks();
    fetchAuthors();
    fetchCategories();
  }, []);

  const fetchBooks = async () => {
    try {
      const response = await axios.get("https://localhost:7198/api/Books");
      setBooks(response.data);
    } catch (error) {
      console.error("Error fetching books", error);
    }
  };

  const fetchAuthors = async () => {
    try {
      const response = await axios.get("https://localhost:7198/api/Authors/getauthors");
      setAuthors(response.data);
    } catch (error) {
      console.error("Error fetching authors", error);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await axios.get("https://localhost:7198/api/Categories");
      setCategories(response.data);
    } catch (error) {
      console.error("Error fetching categories", error);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("https://localhost:7198/api/Books", {
        aId: parseInt(formData.aId),
        cId: parseInt(formData.cId),
        title: formData.title,
        description: formData.description,
        publicationYear: parseInt(formData.publicationYear),
      });
      fetchBooks();
      setFormData({ aId: "", cId: "", title: "", description: "", publicationYear: "" });
    } catch (error) {
      console.error("Error adding book", error);
    }
  };

  return (
    <div className="books-container">
      <h1 className="books-title">Manage Books</h1>

      <form onSubmit={handleSubmit} className="books-form">
        <select name="aId" value={formData.aId} onChange={handleChange} className="books-select" required>
          <option value="">Select Author</option>
          {authors.map((author) => (
            <option key={author.aId} value={author.aId}>
              {author.name}
            </option>
          ))}
        </select>

        <select name="cId" value={formData.cId} onChange={handleChange} className="books-select" required>
          <option value="">Select Category</option>
          {categories.map((category) => (
            <option key={category.cId} value={category.cId}>
              {category.name}
            </option>
          ))}
        </select>

        <input type="text" name="title" placeholder="Book Title" value={formData.title} onChange={handleChange} className="books-input" required />
        <input type="text" name="description" placeholder="Book Description" value={formData.description} onChange={handleChange} className="books-input" required />
        <input type="number" name="publicationYear" placeholder="Publication Year" value={formData.publicationYear} onChange={handleChange} className="books-input" required />

        <button type="submit" className="books-button">Add Book</button>
      </form>

      <table className="books-table">
        <thead>
          <tr>
            <th className="books-th">ID</th>
            <th className="books-th">Title</th>
            <th className="books-th">Description</th>
            <th className="books-th">Publication Year</th>
            <th className="books-th">Author</th>
            <th className="books-th">Category</th>
          </tr>
        </thead>
        <tbody>
          {books.map((book) => (
            <tr key={book.bId}>
              <td className="books-td">{book.bId}</td>
              <td className="books-td">{book.title}</td>
              <td className="books-td">{book.description}</td>
              <td className="books-td">{book.publicationYear}</td>
              <td className="books-td">{book.author.name}</td>
              <td className="books-td">{book.category.name}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Books;
