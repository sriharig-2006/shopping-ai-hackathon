
import "./Login.css";

export default function Login() {
  return (
    <div className="login-container">

      <div className="login-card">

        <h1>🛒 Shopping AI</h1>

        <h2>Welcome Back</h2>

        <form>

          <input
            type="email"
            placeholder="Enter Email"
          />

          <input
            type="password"
            placeholder="Enter Password"
          />

          <button type="submit">
            Login
          </button>

        </form>

        <p>
          Don't have an account? <span>Register</span>
        </p>

      </div>

    </div>
  );
}