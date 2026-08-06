import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-section">
          <h2>🛒 Shopping AI</h2>
          <p>
            AI-powered online shopping platform for smart product discovery and
            category prediction.
          </p>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>

          <ul>
            <li>Home</li>
            <li>Products</li>
            <li>Login</li>
            <li>Register</li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Contact</h3>

          <p>Email: shoppingai@gmail.com</p>
          <p>Phone: +91 9876543210</p>
          <p>Chennai, India</p>
        </div>

      </div>

      <hr />

      <p className="copyright">
        © 2026 Shopping AI. All Rights Reserved.
      </p>

    </footer>
  );
}