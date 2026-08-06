
import "./AdminLogin.css";

export default function AdminLogin() {
  return (
    <div className="admin-login-container">

      <div className="admin-login-card">

        <h1>🛒 Shopping AI</h1>

        <h2>Admin Login</h2>

        <form>

          <input
            type="email"
            placeholder="Admin Email"
          />

          <input
            type="password"
            placeholder="Admin Password"
          />

          <button type="submit">
            Login
          </button>

        </form>

      </div>

    </div>
  );
}