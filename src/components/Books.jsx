import { useEffect, useState } from "react";
import axios from "axios";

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
      fetchBooks(); // Refresh book list after adding
      setFormData({ aId: "", cId: "", title: "", description: "", publicationYear: "" }); // Reset form
    } catch (error) {
      console.error("Error adding book", error);
    }
  };

  const styles = {
    container: {
      textAlign: "center",
      padding: "20px",
      backgroundColor: "#f4f4f4",
      height: "100vh",
    },
    title: {
      fontSize: "30px",
      color: "#333",
      marginBottom: "20px",
    },
    form: {
      marginBottom: "20px",
    },
    input: {
      padding: "10px",
      margin: "5px",
      fontSize: "16px",
      width: "250px",
    },
    select: {
      padding: "10px",
      margin: "5px",
      fontSize: "16px",
      width: "270px",
    },
    button: {
      padding: "10px 20px",
      backgroundColor: "#007bff",
      color: "#fff",
      border: "none",
      fontSize: "16px",
      cursor: "pointer",
    },
    table: {
      width: "80%",
      margin: "auto",
      borderCollapse: "collapse",
    },
    th: {
      padding: "10px",
      backgroundColor: "#0000FF",
      color: "#fff",
    },
    td: {
      padding: "10px",
      borderBottom: "1px solid #ddd",
    },
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Manage Books</h1>

      {/* Form to add a book */}
      <form onSubmit={handleSubmit} style={styles.form}>
        <select name="aId" value={formData.aId} onChange={handleChange} style={styles.select} required>
          <option value="">Select Author</option>
          {authors.map((author) => (
            <option key={author.aId} value={author.aId}>
              {author.name}
            </option>
          ))}
        </select>

        <select name="cId" value={formData.cId} onChange={handleChange} style={styles.select} required>
          <option value="">Select Category</option>
          {categories.map((category) => (
            <option key={category.cId} value={category.cId}>
              {category.name}
            </option>
          ))}
        </select>

        <input type="text" name="title" placeholder="Book Title" value={formData.title} onChange={handleChange} style={styles.input} required />
        <input type="text" name="description" placeholder="Book Description" value={formData.description} onChange={handleChange} style={styles.input} required />
        <input type="number" name="publicationYear" placeholder="Publication Year" value={formData.publicationYear} onChange={handleChange} style={styles.input} required />

        <button type="submit" style={styles.button}>Add Book</button>
      </form>

      {/* List of books */}
      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>ID</th>
            <th style={styles.th}>Title</th>
            <th style={styles.th}>Description</th>
            <th style={styles.th}>Publication Year</th>
            <th style={styles.th}>Author</th>
            <th style={styles.th}>Category</th>
          </tr>
        </thead>
        <tbody>
          {books.map((book) => (
            <tr key={book.bId}>
              <td style={styles.td}>{book.bId}</td>
              <td style={styles.td}>{book.title}</td>
              <td style={styles.td}>{book.description}</td>
              <td style={styles.td}>{book.publicationYear}</td>
              <td style={styles.td}>{book.author.name}</td>
              <td style={styles.td}>{book.category.name}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Books;
