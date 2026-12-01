
import './About.css';

function About() {
  return (
    <div className="about-page">
      <div className="about-header">
        <span className="about-label">ROYAL BET</span>
        <h1>Poznaj naszych twórców</h1>
        <p>
          Za każdym projektem stoją ludzie, pomysły i wspólna wizja.
        </p>
      </div>

      <section className="mental-author">
        <div className="crown">♛</div>
        <span className="mental-label">WYJĄTKOWE WYRÓŻNIENIE</span>
        <h2>Michał Gajewski</h2>
        <h3>Patron i Sponsor</h3>
        <p>
          Pozwolił nam na użycie tego pomysłu.
          Jego wielka dobrodusznośc dała sznase na wykazanie się w tym projekcie. 
          Bez jego przewodnictwa nie zaszlibyśmy aż tak dalego.
        </p>
        <div className="gold-line"></div>
        <span className="royal-signature">THE MIND BEHIND ROYAL BET</span>
      </section>

      <section className="authors-section">
        <h2>Pozostali autorzy</h2>
        <div className="authors-grid">
          <div className="author-card">
            <div className="author-icon">♔</div>
            <h3>Kacper Maciejowski</h3>
            <span>Autor projektu</span>
          </div>

          <div className="author-card">
            <div className="author-icon">♔</div>
            <h3>Bartosz Pitra</h3>
            <span>Autor projektu</span>
          </div>
        </div>
      </section>

      <div className="about-footer">
        <span>ROYAL BET</span>
        <p>Projekt tworzony z pasją.</p>
      </div>
    </div>
  );
}

export default About;
