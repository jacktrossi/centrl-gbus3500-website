import { Link } from 'react-router';
import { CloseCta } from '../components/CloseCta';
import { FaqList } from '../components/FaqList';
import { Seo } from '../components/Seo';
import { plans } from '../content';

export function Pricing() {
  return (
    <>
      <Seo
        title="Pricing | Centrl"
        description="Choose a planned Centrl workspace tier: Free, Personal at $19, Professional at $49, or Business at $149 a month."
        path="/pricing"
      />
      <header className="page-hero">
        <h1>
          Your workforce.
          <span className="dim"> Your scale.</span>
        </h1>
        <p>
          Start with one agent and expand as work grows. These are planned launch prices. Join early access to discuss your needs; no payment is collected on this site.
        </p>
      </header>

      <section className="plan-grid" id="plan" aria-label="Planned monthly subscriptions">
        {plans.map((plan) => (
          <article className={`plan-card${plan.name === 'Professional' ? ' plan-featured' : ''}`} key={plan.name}>
            <div className="plan-label">{plan.name}{plan.name === 'Professional' && <small>Recommended</small>}</div>
            <p className="price"><span>${plan.price}</span><small>/ month</small></p>
            <p className="price-note">{plan.audience}</p>
            <ul className="includes"><li><strong>{plan.agents}</strong></li>{plan.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
            <Link className={plan.name === 'Professional' ? 'cta' : 'cta-ghost'} to={`/contact?plan=${plan.name}`}>{plan.name === 'Free' ? 'Start free' : `Choose ${plan.name}`}</Link>
          </article>
        ))}
      </section>

      <section className="custom-plan">
        <h2>Expand through the marketplace.</h2>
        <p>
          Discover specialized agents for the work you need. Optional third-party agents will have separate prices. All workspace tiers have usage limits; exact allowances will be confirmed before activation.
        </p>
        <Link to="/features#marketplace" className="text-link">
          Explore the agent marketplace
        </Link>
      </section>

      <section className="faq" aria-labelledby="pricing-faq">
        <h2 id="pricing-faq">Questions</h2>
        <FaqList />
      </section>

      <CloseCta />
    </>
  );
}
