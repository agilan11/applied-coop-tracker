import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <p className="muted">
          Built by Srujan Kothuri and Lakshmana Kontemukkula
        </p>
        <ul className="footer-links">
          <li>
            <a href="https://johnguerra.co/classes/webDevelopment_online_fall_2026/">
              Web Development class
            </a>
          </li>
          <li>
            <a href="https://github.com/srujankothuri/applied-coop-tracker">
              GitHub repository
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
