import { useEffect, useState } from "react";
import axios from "axios";

function Category() {
  const [categories, setCategories] = useState([]);
  const [formData, setFormData] = useState({ name: "", description: "" });

  useEffect(() => {
    fetchCategories();
  }, []);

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
      await axios.post("https://localhost:7198/api/Categories", formData);
      fetchCategories(); // Refresh list after adding
      setFormData({ name: "", description: "" }); // Reset form
    } catch (error) {
      console.error("Error adding category", error);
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
      backgroundColor: "#333",
      color: "#fff",
    },
    td: {
      padding: "10px",
      borderBottom: "1px solid #ddd",
    },
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Manage Category</h1>

      {/* Form to add a category */}
      <form onSubmit={handleSubmit} style={styles.form}>
        <input type="text" name="name" placeholder="Category Name" value={formData.name} onChange={handleChange} style={styles.input} required />
        <input type="text" name="description" placeholder="Category Description" value={formData.description} onChange={handleChange} style={styles.input} required />
        <button type="submit" style={styles.button}>Add Category</button>
      </form>

      {/* List of categories */}
      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>ID</th>
            <th style={styles.th}>Name</th>
            <th style={styles.th}>Description</th>
          </tr>
        </thead>
        <tbody>
          {categories.map((category) => (
            <tr key={category.cId}>
              <td style={styles.td}>{category.cId}</td>
              <td style={styles.td}>{category.name}</td>
              <td style={styles.td}>{category.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Category;
