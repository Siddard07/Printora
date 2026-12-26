import "../styles/Hero.css";
function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <span className="hero-tag">
          SMART PRINTING MADE SIMPLE
        </span>

        <h1>
          Your Documents.
          <br />
          Our Printing.
        </h1>

        <p>
          Upload your PDFs or photos, select your
          printing preferences, and send your
          request directly to your printing shop.
        </p>

        <a href="#upload" className="hero-button">
          Upload Documents
          </a>

        <small>
          No registration. No app installation.
        </small>
      </div>
    </section>
  );
}

export default Hero;
