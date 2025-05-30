import { useEffect, useState } from "react";
import axios from "axios";

function Author() {
  const [authors, setAuthors] = useState([]);
  const [formData, setFormData] = useState({ name: "", bio: "" });

  useEffect(() => {
    fetchAuthors();
  }, []);

  const fetchAuthors = async () => {
    try {
      const response = await axios.get("https://localhost:7198/api/Authors/getauthors");
      setAuthors(response.data);
    } catch (error) {
      console.error("Error fetching authors", error);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("https://localhost:7198/api/Authors/addauthor", formData);
      fetchAuthors(); // Refresh the list after adding
      setFormData({ name: "", bio: "" }); // Reset form
    } catch (error) {
      console.error("Error adding author", error);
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
      <h1 style={styles.title}>Manage Authors</h1>

      {/* Form to add an author */}
      <form onSubmit={handleSubmit} style={styles.form}>
        <input type="text" name="name" placeholder="Author Name" value={formData.name} onChange={handleChange} style={styles.input} required />
        <input type="text" name="bio" placeholder="Author Bio" value={formData.bio} onChange={handleChange} style={styles.input} required />
        <button type="submit" style={styles.button}>Add Author</button>
      </form>

      {/* List of authors */}
      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>ID</th>
            <th style={styles.th}>Name</th>
            <th style={styles.th}>Bio</th>
          </tr>
        </thead>
        <tbody>
          {authors.map((author) => (
            <tr key={author.aId}>
              <td style={styles.td}>{author.aId}</td>
              <td style={styles.td}>{author.name}</td>
              <td style={styles.td}>{author.bio}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Author;
