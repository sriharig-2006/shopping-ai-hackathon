import "./Dashboard.css";

export default function Dashboard() {
  return (
    <div className="dashboard">

      <div className="sidebar">

        <h2>🛒 Shopping AI</h2>

        <ul>
          <li>🏠 Dashboard</li>
          <li>📦 Products</li>
          <li>➕ Add Product</li>
          <li>✏️ Edit Product</li>
          <li>👤 Users</li>
          <li>🚪 Logout</li>
        </ul>

      </div>

      <div className="content">

        <h1>Admin Dashboard</h1>

        <div className="cards">

          <div className="card">
            <h2>150</h2>
            <p>Total Products</p>
          </div>

          <div className="card">
            <h2>12</h2>
            <p>Categories</p>
          </div>

          <div className="card">
            <h2>80</h2>
            <p>Users</p>
          </div>

          <div className="card">
            <h2>25</h2>
            <p>Orders</p>
          </div>

        </div>

      </div>

    </div>
  );
}