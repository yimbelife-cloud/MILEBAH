"use client";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Menu, X, Target, Clapperboard, MessageCircle, BarChart3, Sparkles } from "lucide-react";

const services = [
  { icon: Target, n: "01", title: "Social strategy", copy: "A clear direction shaped around your audience, positioning and business goals." },
  { icon: Clapperboard, n: "02", title: "Content & creative", copy: "Short-form video, visual concepts and copy with a recognisable point of view." },
  { icon: MessageCircle, n: "03", title: "Community management", copy: "Thoughtful conversations that make your brand feel present, consistent and human." },
  { icon: BarChart3, n: "04", title: "Paid social & insights", copy: "Campaign planning, creative testing and clear reporting to guide the next move." }
];
const steps = [
  ["01", "Discover", "We understand your business, audience, offer and ambitions."],
  ["02", "Define", "We agree the strategy, creative direction and what success should mean."],
  ["03", "Create", "We build platform-ready content and prepare every asset for review."],
  ["04", "Approve & learn", "You approve the exact final version. We then learn from verified results."]
];
const faqs = [
  ["Who do you work with?", "We work with ambitious businesses and founders who want a clearer, more consistent social media presence. The right scope starts with understanding your goals."],
  ["Do you create the content?", "Yes. Depending on the agreed scope, this can include creative direction, short-form video, design, captions and platform-specific adaptations."],
  ["Do you publish without approval?", "No. The agency reviews content first, then the client approves the exact final version. Publishing or scheduling is a separate authorised step."],
  ["Can you manage paid advertising?", "We can discuss paid social strategy and campaign management. Budgets, account access and campaign changes always require clear client authorisation."],
  ["How do we begin?", "Start with a conversation about your business and priorities. We will clarify what support makes sense before proposing a scope."]
];
function Mark() { return <span className="brand-mark" aria-hidden="true"><i/><i/><i/></span>; }
function ContactLink({ children }: { children: ReactNode }) { return <a className="button button-dark" href="mailto:business.prominka@gmail.com?subject=MILEBAH%20Creative%20Studio%20Enquiry">{children}<ArrowUpRight size={16}/></a>; }

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState<number | null>(0);
  const [sent, setSent] = useState(false);
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll(".reveal"));
    if (!("IntersectionObserver" in window)) { nodes.forEach(n => n.classList.add("visible")); return; }
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); }
    }), { threshold: 0.12 });
    nodes.forEach(n => observer.observe(n));
    return () => observer.disconnect();
  }, []);
  function sendEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent("MILEBAH website enquiry");
    const body = encodeURIComponent("Name: " + data.get("name") + "\nEmail: " + data.get("email") + "\n\n" + data.get("message"));
    window.location.href = "mailto:business.prominka@gmail.com?subject=" + subject + "&body=" + body;
    setSent(true);
  }
  return <main id="top">
    <div className="announcement"><span>INDEPENDENT CREATIVE STUDIO</span><span className="announcement-center">CYPRUS · WORKING WORLDWIDE</span><span>STRATEGY WITH CHARACTER</span></div>
    <header className="site-header">
      <a className="brand" href="#top" aria-label="MILEBAH home"><Mark/><span className="brand-name">MILEBAH</span><span className="brand-descriptor">CREATIVE STUDIO</span></a>
      <button className="menu-button" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
      <nav className={menuOpen ? "navigation navigation-open" : "navigation"} aria-label="Main navigation">
        <a href="#services" onClick={() => setMenuOpen(false)}>Services</a><a href="#work" onClick={() => setMenuOpen(false)}>Creative direction</a><a href="#approach" onClick={() => setMenuOpen(false)}>Our approach</a><a href="#studio" onClick={() => setMenuOpen(false)}>The studio</a><ContactLink>Let’s talk</ContactLink>
      </nav>
    </header>

    <section className="hero"><div className="hero-inner page-width">
      <div className="hero-copy reveal"><div className="eyebrow"><span/> TWO FOUNDERS. ONE CREATIVE VISION.</div><h1>Make your brand<br/>impossible to <em>ignore.</em></h1>
        <p className="hero-description">We bring strategy, content and social media together to help ambitious brands show up with clarity, confidence and character.</p>
        <div className="hero-actions"><ContactLink>Start a conversation</ContactLink><a className="text-link" href="#services">Explore what we do <ArrowDown size={15}/></a></div>
        <div className="hero-note"><span className="gold-dot"/> HUMAN-LED THINKING. CREATIVE-LED EXECUTION.</div>
      </div>
      <div className="hero-collage reveal" aria-label="Editorial campaign photography">
        <div className="photo-main"><img src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1100&q=88" alt="Editorial fashion campaign portrait" fetchPriority="high"/><span className="photo-index">01 / CREATIVE THAT CONNECTS</span></div>
        <div className="photo-side"><img src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=700&q=85" alt="Contemporary fashion campaign styling"/><span>IDEAS IN MOTION</span></div>
        <div className="gold-stamp"><span>MB</span><small>CREATIVE<br/>STUDIO</small></div><div className="collage-caption">VISUAL STORYTELLING<br/><b>WITH PURPOSE.</b></div>
      </div>
    </div><div className="hero-bottom page-width"><span>SCROLL TO DISCOVER</span><span className="hero-line"/><span>01 — 05</span></div></section>

    <section className="brand-statement"><div className="page-width statement-inner"><p>GOOD SOCIAL IS MORE THAN <strong>SHOWING UP.</strong></p><span>It’s knowing what to say, how to say it, and why it matters.</span></div></section>
    <section className="intro-section page-width reveal"><div className="section-label">01 / THE STUDIO</div><div className="intro-grid"><h2>Less noise.<br/><em>More meaning.</em></h2><div className="intro-copy"><p>Social media moves quickly. Your brand deserves more than rushed posts and disconnected ideas.</p><p>MILEBAH is a creative studio built around thoughtful strategy, distinctive content and clear collaboration. We make the moving parts work together—so your presence feels considered, consistent and unmistakably yours.</p><a className="inline-link" href="#approach">A better way to work <ArrowUpRight size={16}/></a></div></div></section>

    <section className="services-section" id="services"><div className="page-width"><div className="section-label reveal">02 / WHAT WE DO</div><div className="section-heading reveal"><h2>One partner.<br/><em>A connected approach.</em></h2><p>From the first strategic question to the content people remember, we bring clarity to every stage.</p></div><div className="service-grid">{services.map(s => <article className="service-card reveal" key={s.n}><div className="service-card-top"><span>{s.n}</span><s.icon size={23} strokeWidth={1.4}/></div><h3>{s.title}</h3><p>{s.copy}</p><span className="service-arrow"><ArrowUpRight size={18}/></span></article>)}</div></div></section>

    <section className="work-section page-width" id="work"><div className="section-label reveal">03 / CREATIVE DIRECTION</div><div className="section-heading reveal"><h2>Make people<br/><em>feel something.</em></h2><p>Visual references show the kind of editorial, lifestyle and product storytelling that can shape a brand campaign. These are inspiration examples, not client work.</p></div>
      <div className="editorial-grid">
        <article className="editorial-card editorial-tall reveal"><img src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1000&q=88" alt="Editorial beauty and lifestyle portrait" loading="lazy"/><div className="editorial-overlay"><span>01 / BEAUTY & LIFESTYLE</span><h3>Quiet<br/>confidence.</h3></div></article>
        <article className="editorial-card reveal"><img src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=88" alt="Streetwear fashion editorial" loading="lazy"/><div className="editorial-overlay"><span>02 / FASHION & CULTURE</span><h3>Own your<br/>point of view.</h3></div></article>
        <article className="editorial-card reveal"><img src="https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?auto=format&fit=crop&w=1000&q=88" alt="Fashion styling and product editorial" loading="lazy"/><div className="editorial-overlay"><span>03 / PRODUCT STORYTELLING</span><h3>Details that<br/>stay with you.</h3></div></article>
      </div><p className="image-disclaimer">Editorial imagery is used as visual inspiration only. It does not represent MILEBAH clients, commissioned campaigns or results.</p>
    </section>

    <section className="manifesto"><div className="page-width manifesto-inner reveal"><span className="section-label">THE MILEBAH POINT OF VIEW</span><p>Distinctive by design.<br/><em>Human by nature.</em></p><div className="manifesto-bottom"><span>CREATIVITY WITH A CLEAR PURPOSE</span><span className="manifesto-symbol">✳</span><span>PEOPLE BEFORE PLATFORMS</span></div></div></section>

    <section className="approach-section page-width" id="approach"><div className="section-label reveal">04 / HOW WE WORK</div><div className="section-heading reveal"><h2>Clear thinking.<br/><em>Considered delivery.</em></h2><p>A collaborative process that keeps the strategy clear, the creative moving and you in control.</p></div>
      <div className="steps">{steps.map(s => <div className="step reveal" key={s[0]}><span className="step-number">{s[0]}</span><div><h3>{s[1]}</h3><p>{s[2]}</p></div><Check size={19}/></div>)}</div>
      <div className="approval-note reveal"><Sparkles size={20}/><p><strong>Your brand. Your final say.</strong><br/>AI can help prepare content. The agency reviews it first. You approve the exact final version. Nothing is published or scheduled without the required approvals and separate authorisation.</p></div>
    </section>

    <section className="studio-section" id="studio"><div className="page-width studio-grid"><div className="studio-copy reveal"><div className="section-label">05 / THE PEOPLE BEHIND THE STUDIO</div><h2>Two founders.<br/><em>One creative vision.</em></h2><p>MILEBAH brings together Minka Mileva and Youssouf Bah—two perspectives united by a shared belief in the power of thoughtful creative work.</p><p>We’re building a studio where strategy has a human voice, creative has a clear purpose and collaboration is part of the process.</p><ContactLink>Meet us in a conversation</ContactLink></div><div className="founder-art reveal"><div className="founder-monogram">M<span>&</span>B</div><div className="founder-ring ring-one"/><div className="founder-ring ring-two"/><div className="founder-art-label">MINKA MILEVA <i/> YOUSSOUF BAH</div><div className="founder-art-caption">TWO PERSPECTIVES.<br/>ONE SHARED DIRECTION.</div></div></div></section>

    <section className="faq-section page-width" id="faq"><div className="section-label reveal">GOOD QUESTIONS</div><div className="faq-grid"><h2 className="reveal">Before we<br/><em>get into it.</em></h2><div className="faq-list">{faqs.map((faq,i) => <article className="faq-item reveal" key={faq[0]}><button onClick={() => setFaqOpen(faqOpen === i ? null : i)} aria-expanded={faqOpen === i}><span>{faq[0]}</span><span>{faqOpen === i ? "−" : "+"}</span></button>{faqOpen === i && <p>{faq[1]}</p>}</article>)}</div></div></section>

    <section className="contact-section" id="contact"><div className="page-width contact-grid"><div className="contact-copy reveal"><div className="section-label">YOUR NEXT CHAPTER STARTS HERE</div><h2>Let’s make<br/><em>something matter.</em></h2><p>Tell us what you’re building, where you want to go and how we can help bring your brand into focus.</p><a className="contact-email" href="mailto:business.prominka@gmail.com">business.prominka@gmail.com <ArrowUpRight size={17}/></a></div>
      <form className="contact-form reveal" onSubmit={sendEnquiry}><label htmlFor="name">Your name</label><input id="name" name="name" placeholder="Name" required/><label htmlFor="email">Email address</label><input id="email" name="email" type="email" placeholder="you@company.com" required/><label htmlFor="message">A little about your project</label><textarea id="message" name="message" rows={4} placeholder="What would you like to achieve?" required/><button className="button button-gold" type="submit">Send an enquiry <ArrowUpRight size={16}/></button>{sent && <p className="form-note" role="status">Your email app should open with your enquiry prepared. If it doesn’t, email us directly at business.prominka@gmail.com.</p>}<small>This form opens your email app. It does not submit data to a server.</small></form>
    </div></section>
    <footer className="footer"><div className="page-width footer-main"><a className="brand footer-brand" href="#top"><Mark/><span className="brand-name">MILEBAH</span><span className="brand-descriptor">CREATIVE STUDIO</span></a><p>Two Founders.<br/>One Creative Vision.</p><a href="#top" className="back-top">BACK TO TOP ↑</a></div><div className="page-width footer-bottom"><span>© {new Date().getFullYear()} MILEBAH CREATIVE STUDIO</span><span>CYPRUS · WORKING WORLDWIDE</span><a href="mailto:business.prominka@gmail.com">GET IN TOUCH</a></div></footer>
  </main>;
}
