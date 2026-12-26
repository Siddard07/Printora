
import "../styles/Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <a href="/" className="logo">
        Printora<span>.</span>
      </a>

      <a href="#upload" className="nav-upload-btn">
        Upload Documents
      </a>
    </nav>
  );
}

export default Navbar;
