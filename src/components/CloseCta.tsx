import { Link } from 'react-router';

export function CloseCta() {
  return (
    <section className="close">
      <h2>
        Your AI workforce, in one place.
      </h2>
      <p>Discover your first agent and join early access.</p>
      <Link to="/contact?plan=Free" className="cta">
        Start free
      </Link>
    </section>
  );
}
