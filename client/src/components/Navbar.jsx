import "../styles/Navbar.css";
function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">
        Printora<span>.</span>
      </h2>

      <div className="nav-links">
        <a href="/">Home</a>
        <a href="#features">Features</a>
        <a href="#contact">Contact</a>
      </div>

      <button className="shop-btn">
        For Shopkeepers
      </button>
    </nav>
  );
}

export default Navbar;
