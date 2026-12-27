export default function App() {
  return (
    <main className="shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="MedChain home">
          <span className="brand-mark">M</span><span>MedChain</span>
        </a>
        <span className="environment">Development preview</span>
      </header>
      <section className="hero">
        <p className="eyebrow">PATIENT-CENTRIC HEALTH RECORDS</p>
        <h1>Your medical history.<br /><span>Securely connected.</span></h1>
        <p className="intro">
          A secure foundation for managing medical records across healthcare
          providers, with patient-controlled access and traceable retrieval.
        </p>
        <div className="notice">
          <strong>Foundation phase</strong>
          <p>Authentication, record ingestion, encryption, storage, and consent workflows will be implemented and tested in successive phases.</p>
        </div>
      </section>
      <section className="principles" aria-label="Platform principles">
        <article><span>01</span><h2>Patient control</h2><p>Access is governed by explicit, scoped authorization.</p></article>
        <article><span>02</span><h2>Protected records</h2><p>Documents are designed to be encrypted before external storage.</p></article>
        <article><span>03</span><h2>Traceable access</h2><p>Sensitive retrieval actions are designed to produce audit events.</p></article>
      </section>
      <footer>MedChain · Prototype only · Do not upload real patient information</footer>
    </main>
  );
}
