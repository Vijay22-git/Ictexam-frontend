import { useEffect, useState } from "react";
import axios from "axios";
import "./Category.css";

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
      fetchCategories();
      setFormData({ name: "", description: "" });
    } catch (error) {
      console.error("Error adding category", error);
    }
  };

  return (
    <div className="category-container">
      <h1 className="category-title">Manage Category</h1>

      <form onSubmit={handleSubmit} className="category-form">
        <input
          type="text"
          name="name"
          placeholder="Category Name"
          value={formData.name}
          onChange={handleChange}
          className="category-input"
          required
        />
        <input
          type="text"
          name="description"
          placeholder="Category Description"
          value={formData.description}
          onChange={handleChange}
          className="category-input"
          required
        />
        <button type="submit" className="category-button">Add Category</button>
      </form>

      <table className="category-table">
        <thead>
          <tr>
            <th className="category-th">ID</th>
            <th className="category-th">Name</th>
            <th className="category-th">Description</th>
          </tr>
        </thead>
        <tbody>
          {categories.map((category) => (
            <tr key={category.cId}>
              <td className="category-td">{category.cId}</td>
              <td className="category-td">{category.name}</td>
              <td className="category-td">{category.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Category;
