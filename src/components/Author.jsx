import { useEffect, useState } from "react";
import axios from "axios";
import "./Author.css";

function Author() {
  const [authors, setAuthors] = useState([]);
  const [formData, setFormData] = useState({ name: "", bio: "" });
  const [error, setError] = useState("");

  useEffect(() => {
    fetchAuthors();
  }, []);

  const fetchAuthors = async () => {
    try {
      const response = await axios.get("https://localhost:7198/api/Authors/getauthors");
      setAuthors(response.data);
      setError("");
    } catch (err) {
      console.error("Error fetching authors", err);
      setError("Failed to load authors.");
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("https://localhost:7198/api/Authors/addauthor", formData);
      fetchAuthors();
      setFormData({ name: "", bio: "" });
      setError("");
    } catch (err) {
      console.error("Error adding author", err);
      setError("Failed to add author.");
    }
  };

  return (
    <div className="author-container">
      <h1 className="author-title">Manage Authors</h1>

      {error && <div className="author-error">{error}</div>}

      <form onSubmit={handleSubmit} className="author-form">
        <input
          type="text"
          name="name"
          placeholder="Author Name"
          value={formData.name}
          onChange={handleChange}
          className="author-input"
          required
        />
        <input
          type="text"
          name="bio"
          placeholder="Author Bio"
          value={formData.bio}
          onChange={handleChange}
          className="author-input"
          required
        />
        <button type="submit" className="author-button">Add Author</button>
      </form>

      <table className="author-table">
        <thead>
          <tr>
            <th className="author-th">ID</th>
            <th className="author-th">Name</th>
            <th className="author-th">Bio</th>
          </tr>
        </thead>
        <tbody>
          {authors.map((author) => (
            <tr key={author.aId}>
              <td className="author-td">{author.aId}</td>
              <td className="author-td">{author.name}</td>
              <td className="author-td">{author.bio}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Author;
