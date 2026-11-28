import Link from "next/link";

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <div className="wrap hero">
        <div>
          <span className="tag">India’s teen earning platform</span>
          <h1>
            <span className="w"><i style={{ "--d": 0 }}>Get</i></span>{" "}
            <span className="w"><i style={{ "--d": 1 }}>paid</i></span>{" "}
            <span className="w"><i style={{ "--d": 2 }}>to</i></span><br />
            <span className="w"><i style={{ "--d": 3 }} className="out">be</i></span>{" "}
            <span className="w"><i style={{ "--d": 4 }}><span className="hl">yourself.</span></i></span>
          </h1>
          <p className="lead">Work with real brands, post content you’d make anyway, and get paid straight to your UPI. No investment needed.</p>
          <div className="cta">
            <Link className="btn" href="/earn">See how it works</Link>
            <Link className="btn ghost" href="/earn">View earnings</Link>
          </div>
        </div>
        <div className="pay" aria-hidden="true">
          <small>Sample payout</small>
          <b>₹4,500</b>
          <div className="row"><span>Brand campaign</span><span className="ok">Approved</span></div>
          <div className="row"><span>Paid via</span><span>UPI</span></div>
        </div>
      </div>

      <div className="marq" aria-hidden="true">
        <div>
          {[0, 1, 2, 3].map((i) => (
            <span key={`a${i}`} style={{ display: "contents" }}>
              <span>Pick a campaign</span><span>Post content</span><span>Get paid in UPI</span>
            </span>
          ))}
        </div>
      </div>

      <section>
        <div className="wrap">
          <div className="stats">
            <div className="stat rv pre"><b><span data-n="15" data-p="₹1K–" data-s="K+">₹1K–15K+</span></b><span>earned per month by teens</span></div>
            <div className="stat rv pre" style={{ "--rd": "120ms" }}><b><span data-n="5" data-s=" steps">5 steps</span></b><span>from sign-up to payout</span></div>
            <div className="stat rv pre" style={{ "--rd": "240ms" }}><b><span data-n="0" data-p="₹">₹0</span></b><span>to get started</span></div>
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2 className="big rv pre">Made for a generation that <span className="out">already creates.</span></h2>
          <div className="cards">
            <article className="card rv pre"><span className="n">01</span><div><h3>Teenlancer</h3><p>Take on brand campaigns as a teen earner. Pick what fits your style and your schedule.</p></div></article>
            <article className="card rv pre" style={{ "--rd": "120ms" }}><span className="n">02</span><div><h3>Shelancer</h3><p>A space shaped for girls building their earning journey with confidence and community.</p></div></article>
            <article className="card rv pre" style={{ "--rd": "240ms" }}><span className="n">03</span><div><h3>Funngro Arcade</h3><p>Play, compete and unlock more ways to stay engaged while you earn.</p></div></article>
          </div>
        </div>
      </section>

      <div className="wrap">
        <div className="final rv pre">
          <h2>Your first rupee is one campaign away.</h2>
          <Link className="btn" href="/earn">Learn how to start</Link>
        </div>
      </div>
    </>
  );
}
