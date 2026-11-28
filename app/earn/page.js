import Link from "next/link";
import { SITE } from "../../lib/site";

export const metadata = {
  title: "How to Earn Online as a Teen in India | Funngro",
  description: "Become a teen earner in 5 steps. Pick brand campaigns, post content, get paid in UPI. From ₹1K to ₹15K+ per month, no investment needed.",
  alternates: { canonical: "/earn" },
  openGraph: { title: "How to Earn Online as a Teen in India | Funngro", url: "/earn", type: "website" },
};

const steps = [
  ["Create your profile", "Sign up on Funngro and tell us what you’re into, from fashion and gaming to food and fitness."],
  ["Pick a brand campaign", "Browse live campaigns from brands and choose the ones that match your interests."],
  ["Create and post content", "Follow the brief, make something that feels like you, and publish it on your channels."],
  ["Submit for review", "Share your post so the campaign can be verified and approved."],
  ["Get paid in UPI", "Once approved, your earnings land directly in your UPI account."],
];
const faqs = [
  ["What is Funngro?", "Funngro is an India-based platform where teens pick brand campaigns, create content and earn through UPI."],
  ["Do I need money to start?", "No. There is no investment needed. You pick a campaign, create content and get paid."],
  ["How do I get paid?", "Earnings are paid out through UPI."],
  ["How much can I earn?", "Teens earn from ₹1K to ₹15K+ per month depending on the campaigns they complete."],
];
const crumbs = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: SITE }, { "@type": "ListItem", position: 2, name: "How to earn", item: `${SITE}/earn` }] };
const howTo = { "@context": "https://schema.org", "@type": "HowTo", name: "How to earn online as a teen in India", step: steps.map(([t, d], i) => ({ "@type": "HowToStep", position: i + 1, name: t, text: d })) };
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
};

export default function Earn() {
  return (
    <>
      {[jsonLd, crumbs, howTo].map((j, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(j) }} />
      ))}
      <div className="wrap" style={{ paddingTop: 80, paddingBottom: 40 }}>
        <span className="tag">How to earn online as a teen in India</span>
        <h1>
          <span className="w"><i style={{ "--d": 0 }}>Five</i></span>{" "}
          <span className="w"><i style={{ "--d": 1 }} className="out">steps</i></span><br />
          <span className="w"><i style={{ "--d": 2 }}>to</i></span>{" "}
          <span className="w"><i style={{ "--d": 3 }}><span className="hl">payday.</span></i></span>
        </h1>
        <p className="lead" style={{ maxWidth: 560 }}>Pick a brand campaign, post your content, get paid in UPI. From ₹1K to ₹15K+ a month with no investment.</p>
      </div>

      <section style={{ paddingTop: 40 }}>
        <div className="wrap">
          <div className="steps">
            {steps.map(([t, d], i) => (
              <div className="step" key={t}>
                <div className="n">0{i + 1}</div>
                <div><h3>{t}</h3><p>{d}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 20 }}>
        <div className="wrap">
          <h2 className="rv pre">What teens <span className="out">earn.</span></h2>
          <div className="tiers">
            <div className="tier rv pre"><b><span data-n="1" data-p="₹" data-s="K">₹1K</span></b><span>Starting out: a few campaigns a month alongside school.</span></div>
            <div className="tier rv pre" style={{ "--rd": "120ms" }}><b><span data-n="5" data-p="₹" data-s="K+">₹5K+</span></b><span>Getting consistent: regular campaigns and a growing audience.</span></div>
            <div className="tier rv pre" style={{ "--rd": "240ms" }}><b><span data-n="15" data-p="₹" data-s="K+">₹15K+</span></b><span>Top earners: creators who treat it like a craft.</span></div>
          </div>
          <p className="note">Earnings vary with campaigns completed.</p>
        </div>
      </section>

      <section id="faq" style={{ paddingTop: 20 }}>
        <div className="wrap" style={{ maxWidth: 860 }}>
          <h2 className="rv pre" style={{ marginBottom: 48 }}>Got <span className="out">questions?</span></h2>
          {faqs.map(([q, a], i) => (
            <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>
          ))}
        </div>
      </section>

      <div className="wrap">
        <div className="final rv pre">
          <h2>Start with one campaign. See where it goes.</h2>
          <Link className="btn" href="/">Join Funngro</Link>
        </div>
      </div>
    </>
  );
}
