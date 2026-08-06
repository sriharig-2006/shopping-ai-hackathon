import { useState } from "react";
import "./EditProduct.css";

export default function EditProduct() {

  const [product, setProduct] = useState({
    name: "Nike Air Jordan",
    price: 4500,
    description: "Premium sports shoes for everyday comfort.",
    category: "Shoes",
    stock: 20,
    image: "https://picsum.photos/300"
  });

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value
    });
  };

  const updateProduct = (e) => {
    e.preventDefault();
    alert("Product Updated Successfully!");
  };

  const deleteProduct = () => {
    alert("Product Deleted Successfully!");
  };

  return (
    <div className="edit-container">

      <div className="edit-card">

        <h1>Edit Product</h1>

        <form onSubmit={updateProduct}>

          <input
            type="text"
            name="name"
            value={product.name}
            onChange={handleChange}
            placeholder="Product Name"
          />

          <input
            type="number"
            name="price"
            value={product.price}
            onChange={handleChange}
            placeholder="Price"
          />

          <textarea
            rows="4"
            name="description"
            value={product.description}
            onChange={handleChange}
            placeholder="Description"
          />

          <input
            type="text"
            name="category"
            value={product.category}
            onChange={handleChange}
            placeholder="Category"
          />

          <input
            type="number"
            name="stock"
            value={product.stock}
            onChange={handleChange}
            placeholder="Stock"
          />

          <input
            type="text"
            name="image"
            value={product.image}
            onChange={handleChange}
            placeholder="Image URL"
          />

          <div className="btn-group">

            <button className="update-btn">
              Update Product
            </button>

            <button
              type="button"
              className="delete-btn"
              onClick={deleteProduct}
            >
              Delete Product
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}