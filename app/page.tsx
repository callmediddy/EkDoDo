import LeadForm from "@/components/LeadForm";
import NavBar from "@/components/NavBar";
import WhatsappCTA from "@/components/WhatsappCTA";

export default function Home() {
  return (
    <main>
      <WhatsappCTA />
      <NavBar />
      <div className="nav-spacer" />
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="badge">122 Estates • Gurgaon</span>
            <h1 className="heading-xl" style={{ marginTop: 20 }}>
              Premium property moves, without the premium headache.
            </h1>
            <p className="lead" style={{ marginTop: 20 }}>
              We help buyers, sellers, and renters across Gurgaon move fast with
              verified listings, sharp pricing, and white-glove support. From
              golf-course apartments to high-street commercial spaces, we curate
              the right options, negotiate hard, and close with confidence.
            </p>
            <div style={{ marginTop: 28, display: "flex", gap: 16, flexWrap: "wrap" }}>
              <a className="button button-primary" href="#lead">
                Get curated listings
              </a>
              <a className="button button-outline" href="https://wa.me/919810036979">
                <span aria-hidden style={{ marginRight: 8 }}>🟢</span>
                WhatsApp +91 98100 36979
              </a>
              <a className="button button-outline" href="#services">
                Explore services
              </a>
            </div>
            <div className="hero-stats">
              <div className="stat">
                <strong>Top 1%</strong>
                <span className="lead">Gurgaon inventory coverage</span>
              </div>
              <div className="stat">
                <strong>48 hrs</strong>
                <span className="lead">To shortlist and schedule visits</span>
              </div>
              <div className="stat">
                <strong>360°</strong>
                <span className="lead">Buy, sell, rent, and manage</span>
              </div>
            </div>
          </div>
          <div className="hero-panel">
            <p className="pill">Trusted by professionals & families</p>
            <h2 className="heading-lg" style={{ marginTop: 16 }}>
              The Gurgaon edge, delivered with data and taste.
            </h2>
            <p className="lead" style={{ marginTop: 16 }}>
              We blend local intelligence, on-ground inspections, and market
              analytics to help you move faster than the listing feeds. Expect
              curated visits, transparent pricing advice, and a team that follows
              through until the keys are in your hand.
            </p>
            <ul className="list">
              <li>
                <span>01</span> Live shortlists from 100+ verified sources
              </li>
              <li>
                <span>02</span> Neighbourhood insights & pricing heatmaps
              </li>
              <li>
                <span>03</span> Dedicated relationship manager for every deal
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section" id="services">
        <div className="container">
          <div className="split">
            <div>
              <span className="badge">Services</span>
              <h2 className="heading-lg" style={{ marginTop: 18 }}>
                Real estate, designed for how Gurgaon really moves.
              </h2>
              <p className="lead" style={{ marginTop: 18 }}>
                122 Estates blends premium service with on-the-ground hustle. We
                represent buyers, sellers, and investors with the same
                playbook—data first, human always.
              </p>
              <ul className="list">
                <li>
                  <span>✓</span> Buying advisory for residential and commercial
                </li>
                <li>
                  <span>✓</span> Strategic selling for builders and owners
                </li>
                <li>
                  <span>✓</span> Corporate leasing and relocation support
                </li>
                <li>
                  <span>✓</span> Rental management and tenant screening
                </li>
              </ul>
            </div>
            <div className="grid grid-2">
              <div className="card-soft">
                <h3 className="heading-md">Buy with clarity</h3>
                <p className="lead" style={{ marginTop: 12 }}>
                  We shortlist only the best-fit properties, arrange private
                  walkthroughs, and keep your negotiations sharp.
                </p>
              </div>
              <div className="card-soft">
                <h3 className="heading-md">Sell with speed</h3>
                <p className="lead" style={{ marginTop: 12 }}>
                  Launch with high-impact marketing, buyer qualification, and a
                  pricing strategy built on real Gurgaon comps.
                </p>
              </div>
              <div className="card-soft">
                <h3 className="heading-md">Rent with confidence</h3>
                <p className="lead" style={{ marginTop: 12 }}>
                  From corporate leases to family relocations, we align your
                  property with high-quality tenants quickly.
                </p>
              </div>
              <div className="card-soft">
                <h3 className="heading-md">Invest smarter</h3>
                <p className="lead" style={{ marginTop: 12 }}>
                  We track micro-markets, upcoming infra, and rental yields to
                  guide long-term investment decisions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--bg-alt)" }}>
        <div className="container">
          <span className="badge">Neighborhood focus</span>
          <h2 className="heading-lg" style={{ marginTop: 18 }}>
            Gurgaon sectors we cover end-to-end
          </h2>
          <div className="grid grid-3" style={{ marginTop: 32 }}>
            {[
              "Golf Course Road",
              "Golf Course Extension",
              "DLF Phases 1-5",
              "Sohna Road",
              "New Gurgaon",
              "Cyber City & Udyog Vihar"
            ].map((label) => (
              <div className="card-soft" key={label}>
                <h3 className="heading-md">{label}</h3>
                <p className="lead" style={{ marginTop: 10 }}>
                  Local insights, builder relationships, and verified inventory.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="split">
            <div>
              <span className="badge">Why 122 Estates</span>
              <h2 className="heading-lg" style={{ marginTop: 18 }}>
                Built for founders, families, and fast decision-makers.
              </h2>
              <p className="lead" style={{ marginTop: 18 }}>
                We are obsessive about verification. Every listing is checked,
                photographed, and matched against your brief so you never waste a
                visit.
              </p>
            </div>
            <div className="grid grid-2">
              <div className="card">
                <h3 className="heading-md">Verified intelligence</h3>
                <p className="lead" style={{ marginTop: 12 }}>
                  We scrape and validate listings daily, then layer owner context
                  and builder history.
                </p>
              </div>
              <div className="card">
                <h3 className="heading-md">Negotiation leverage</h3>
                <p className="lead" style={{ marginTop: 12 }}>
                  Market data, price trends, and rental yields at your fingertips
                  to close with confidence.
                </p>
              </div>
              <div className="card">
                <h3 className="heading-md">Concierge execution</h3>
                <p className="lead" style={{ marginTop: 12 }}>
                  One relationship manager, multiple specialists for legal,
                  mortgage, interiors, and more.
                </p>
              </div>
              <div className="card">
                <h3 className="heading-md">Post-move support</h3>
                <p className="lead" style={{ marginTop: 12 }}>
                  We stay with you after the deal—tenant management, resale
                  planning, and portfolio growth.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="lead" style={{ background: "#fdf8f2" }}>
        <div className="container split">
          <div>
            <span className="badge">Get started</span>
            <h2 className="heading-lg" style={{ marginTop: 18 }}>
              Your Gurgaon shortlist is a form away.
            </h2>
            <p className="lead" style={{ marginTop: 18 }}>
              Tell us your intent, budget, and timeline. We will share verified
              options and schedule visits within 48 hours.
            </p>
            <div className="card-soft" style={{ marginTop: 24 }}>
              <h3 className="heading-md">What you get</h3>
              <ul className="list">
                <li>
                  <span>✓</span> Curated listings with pricing rationale
                </li>
                <li>
                  <span>✓</span> Site visits coordinated by our team
                </li>
                <li>
                  <span>✓</span> Negotiation support and closure assistance
                </li>
              </ul>
            </div>
          </div>
          <LeadForm />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <span className="badge">FAQs</span>
          <h2 className="heading-lg" style={{ marginTop: 18 }}>
            Answers before you ask.
          </h2>
          <div className="grid grid-2" style={{ marginTop: 28 }}>
            {[
              {
                q: "Do you charge upfront fees?",
                a: "No upfront fees. We work on success-based brokerage with transparent terms."
              },
              {
                q: "How fast can you share listings?",
                a: "Within 24-48 hours of your brief, we share a verified shortlist."
              },
              {
                q: "Can you handle commercial leases?",
                a: "Yes. We support office, retail, and warehouse leasing across Gurgaon."
              },
              {
                q: "Do you help with legal and loans?",
                a: "We coordinate legal due diligence, documentation, and mortgage partners."
              }
            ].map((item) => (
              <div className="card-soft" key={item.q}>
                <h3 className="heading-md">{item.q}</h3>
                <p className="lead" style={{ marginTop: 12 }}>
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container split">
          <div>
            <h2 className="heading-lg">122 Estates</h2>
            <p className="lead" style={{ marginTop: 12, color: "#e7d9c7" }}>
              Gurgaon real estate advisors for discerning buyers, sellers, and
              renters.
            </p>
          </div>
          <div>
            <p style={{ fontWeight: 600 }}>Contact</p>
            <p style={{ marginTop: 8 }}>manishk.dad@gmail.com</p>
            <p>+91 98100 36979</p>
            <p style={{ marginTop: 16, fontWeight: 600 }}>Office</p>
            <p>Golf Course Road, Gurgaon</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
