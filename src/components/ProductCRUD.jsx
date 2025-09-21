import { useEffect, useState } from "react";
import axios from "axios";

export default function ProductCRUD() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ title: "", price: "" });
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch products (Read)
  useEffect(() => {
    setLoading(true);
    axios
      .get("https://fakestoreapi.com/products?limit=5")
      .then((res) => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to fetch products");
        setLoading(false);
      });
  }, []);

  // Handle form changes
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Create product
  const handleCreate = () => {
    if (!form.title || !form.price) return alert("Fill all fields");
    axios
      .post("https://fakestoreapi.com/products", form)
      .then((res) => {
        setProducts([...products, res.data]);
        setForm({ title: "", price: "" });
      })
      .catch(() => setError("Failed to create product"));
  };

  // Update product
  const handleUpdate = (id) => {
    axios
      .put(`https://fakestoreapi.com/products/${id}`, form)
      .then((res) => {
        setProducts(
          products.map((p) => (p.id === id ? { ...p, ...res.data } : p))
        );
        setEditingId(null);
        setForm({ title: "", price: "" });
      })
      .catch(() => setError("Failed to update product"));
  };

  // Delete product
  const handleDelete = (id) => {
    axios
      .delete(`https://fakestoreapi.com/products/${id}`)
      .then(() => {
        setProducts(products.filter((p) => p.id !== id));
      })
      .catch(() => setError("Failed to delete product"));
  };

  if (loading) return <p>Loading products...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div>
      <h2>🛒 Product CRUD App</h2>

      {/* Form */}
      <div style={{ marginBottom: "1rem" }}>
        <input
          type="text"
          name="title"
          placeholder="Product Title"
          value={form.title}
          onChange={handleChange}
        />
        <input
          type="number"
          name="price"
          placeholder="Price"
          value={form.price}
          onChange={handleChange}
        />
        {editingId ? (
          <button onClick={() => handleUpdate(editingId)}>Update</button>
        ) : (
          <button onClick={handleCreate}>Add</button>
        )}
      </div>

      {/* List */}
      <ul>
        {products.map((product) => (
          <li key={product.id} style={{ marginBottom: "10px" }}>
            <strong>{product.title}</strong> - 💲{product.price}
            <button
              onClick={() => {
                setEditingId(product.id);
                setForm({ title: product.title, price: product.price });
              }}
              style={{ marginLeft: "10px" }}
            >
              Edit
            </button>
            <button
              onClick={() => handleDelete(product.id)}
              style={{ marginLeft: "5px" }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
