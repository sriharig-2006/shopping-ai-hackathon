import "./AddProduct.css";

export default function AddProduct() {
  return (
    <div className="add-product-container">

      <div className="add-product-card">

        <h1>Add New Product</h1>

        <form>

          <input
            type="text"
            placeholder="Product Name"
          />

          <input
            type="number"
            placeholder="Price"
          />

          <textarea
            placeholder="Product Description"
            rows="4"
          ></textarea>

          <input
            type="text"
            placeholder="Category (AI Prediction)"
          />

          <input
            type="number"
            placeholder="Stock"
          />

          <input
            type="text"
            placeholder="Image URL"
          />

          <div className="button-group">

            <button
              type="button"
              className="predict-btn"
            >
              Predict Category
            </button>

            <button
              type="submit"
              className="save-btn"
            >
              Save Product
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}