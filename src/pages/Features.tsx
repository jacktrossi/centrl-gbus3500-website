import { Link } from 'react-router';
import { CloseCta } from '../components/CloseCta';
import { GrowthMock, OpsMock, SupportMock } from '../components/Mocks';
import { Seo } from '../components/Seo';
import { connections, howSteps } from '../content';

export function Features() {
  return (
    <>
      <Seo
        title="Features | Centrl"
        description="Discover agent roles in the Centrl marketplace and manage approved integrations, delegated work, and activity in one workspace."
        path="/features"
      />
      <header className="page-hero">
        <h1>
          Specialized agents.
          <span className="dim"> One workspace.</span>
        </h1>
        <p>
          Centrl is designed for independent professionals and small teams. The workspace brings agents, integrations, permissions, and task history together. The examples below illustrate possible agent roles, not live customer results.
        </p>
      </header>

      <section className="custom-plan" id="marketplace">
        <h2>Agent marketplace</h2>
        <p>Discover and acquire specialized agents for research, administrative work, marketing, and operations. The planned catalog will include curated role descriptions and optional paid third-party listings. Deploy selected agents into your workspace and manage their access there.</p>
        <Link to="/pricing" className="text-link">Compare workspace plans</Link>
      </section>

      <section className="feature" id="support">
        <div className="feature-copy">
          <h2>Centrl Support</h2>
          <p>
            Customer questions, support email, and follow-ups. The agent reads the thread you already have, prepares
            the reply in the shop’s voice, and queues the next check-in.
          </p>
          <ul className="plain">
            <li>Open questions stop sitting in a shared inbox with no owner.</li>
            <li>Follow-ups are tied to the original thread, not a separate reminder list.</li>
            <li>You approve anything a customer will receive.</li>
          </ul>
        </div>
        <SupportMock />
      </section>

      <section className="feature reverse" id="growth">
        <div className="feature-copy">
          <h2>Centrl Growth</h2>
          <p>
            Marketing execution, sales assist, and lead follow-up. When an estimate goes quiet, Centrl prepares the
            next note from the record instead of waiting for someone to remember it after hours.
          </p>
          <ul className="plain">
            <li>Stalled leads are named, with how long they have been quiet.</li>
            <li>The next outreach uses the notes already on the job.</li>
            <li>A visit or a call can be proposed on the calendar you share.</li>
          </ul>
        </div>
        <GrowthMock />
      </section>

      <section className="feature" id="ops">
        <div className="feature-copy">
          <h2>Centrl Ops</h2>
          <p>
            Scheduling, workflow coordination, admin, and organizing information for independent professionals and small teams.
          </p>
          <ul className="plain">
            <li>Overlapping visits are caught before the crew drives them.</li>
            <li>Details are filed where the team already looks.</li>
            <li>Handoffs leave a record, not a verbal passing comment.</li>
          </ul>
        </div>
        <OpsMock />
      </section>

      <section className="move" id="move" aria-labelledby="move-heading">
        <h2 id="move-heading">How a request moves</h2>
        <ol className="move-list">
          {howSteps.map((step) => (
            <li key={step.n}>
              <span>{step.n}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="stack-block" id="stack" aria-labelledby="stack-page-heading">
        <div className="stack-intro">
          <h2 id="stack-page-heading">Connect your stack</h2>
          <p>
            These are the places Centrl is designed to meet the work. They are not a claim that every connector is
            switched on. We confirm the exact connections with you before anything is live.
          </p>
          <Link to="/contact" className="text-link">
            Talk through your stack
          </Link>
        </div>
        <div className="stack-grid">
          {connections.map((item, index) => (
            <article key={item.name}>
              <p className="cell-index">{String(index + 1).padStart(2, '0')}</p>
              <h3>{item.name}</h3>
              <p>{item.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <CloseCta />
    </>
  );
}
