import "./Register.css";
export default function Register() {
  return (
    <div className="register-container">

      <div className="register-card">

        <h1>🛒 Shopping AI</h1>

        <h2>Create Account</h2>

        <form>

          <input
            type="text"
            placeholder="Enter Full Name"
          />

          <input
            type="email"
            placeholder="Enter Email"
          />

          <input
            type="password"
            placeholder="Enter Password"
          />

          <input
            type="password"
            placeholder="Confirm Password"
          />

          <button type="submit">
            Register
          </button>

        </form>

        <p>
          Already have an account? <span>Login</span>
        </p>

      </div>

    </div>
  );
}