import "../styles/Features.css";
function Features() {
  return (
    <section className="features" id="features">
      <div className="section-heading">
        <span>WHY PRINTORA?</span>
        <h2>Printing made effortless.</h2>
        <p>
          Skip the queues and simplify your printing experience.
        </p>
      </div>

      <div className="feature-list">
        <div className="feature-card">
          <h3>01. Scan & Upload</h3>
          <p>
            Scan the shop QR code and upload PDFs or photos
            directly from your phone.
          </p>
        </div>

        <div className="feature-card">
          <h3>02. Choose Preferences</h3>
          <p>
            Select colour, paper size, copies and other
            printing preferences.
          </p>
        </div>

        <div className="feature-card">
          <h3>03. Collect Your Prints</h3>
          <p>
            Track your request and collect your documents
            when they're ready.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Features;
