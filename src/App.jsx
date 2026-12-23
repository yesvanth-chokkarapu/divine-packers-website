import React, { useState } from "react";
import {
  ArrowRight, ArrowUpRight, Check, CheckCircle2, ChevronDown, Clock3,
  MapPin, Menu, MessageCircle, PackageCheck, Phone, ShieldCheck,
  Truck, X, Boxes, Building2, CarFront, Users, MoveRight
} from "lucide-react";

const PHONE = "9347885565";
const WHATSAPP = "919347885565"; // India country code + business number

const services = [
  {
    icon: Boxes,
    number: "01",
    title: "House Shifting",
    description: "Thoughtful handling for household moves, from packing everyday essentials to transporting furniture and appliances."
  },
  {
    icon: Building2,
    number: "02",
    title: "Office Relocation",
    description: "Organised office moves with careful handling of furniture, equipment, files and workplace essentials."
  },
  {
    icon: CarFront,
    number: "03",
    title: "Vehicle Transport",
    description: "Convenient transport arrangements for cars and two-wheelers, with care taken during handling and movement."
  },
  {
    icon: Users,
    number: "04",
    title: "Loading & Unloading",
    description: "Moving support for lifting, loading and unloading household and office goods at the pickup or destination."
  }
];

const steps = [
  ["01", "Tell us about your move", "Call or WhatsApp us with your pickup, destination and moving requirements."],
  ["02", "Discuss your requirements", "We’ll understand the items, preferred date and service you need before sharing a quote."],
  ["03", "Packing & moving", "The moving plan is carried out with careful packing, handling and transportation."],
  ["04", "Delivery at destination", "Your goods are transported to the destination and unloaded as agreed."]
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({
    name: "", phone: "", from: "", to: "", service: "House Shifting", date: "", message: ""
  });

  const waLink = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Hello Divine Packers and Movers, I would like to enquire about your packing and moving services.")}`;

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submitEnquiry = (e) => {
    e.preventDefault();
    const message = [
      "Hello Divine Packers and Movers, I would like a moving quote.",
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Service: ${form.service}`,
      `Pickup: ${form.from}`,
      `Destination: ${form.to}`,
      `Moving date: ${form.date || "Not decided"}`,
      `Additional details: ${form.message || "None"}`
    ].join("\n");
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <span><MapPin size={14}/> Based in Hyderabad | Serving Customers Across India</span>
          <a href={`tel:${PHONE}`}><Phone size={14}/> {PHONE}</a>
        </div>
      </div>

      <header className="header">
        <div className="container nav-wrap">
          <a href="#home" className="brand" aria-label="Divine Packers and Movers home" onClick={closeMenu}>
            <img className="brand-logo" src="/logo.png" alt="Divine Packers and Movers Hyderabad logo" />
            <span className="brand-copy"><strong>DIVINE <em>PACKERS & MOVERS</em></strong><small>RELOCATION SERVICES</small></span>
          </a>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
            {menuOpen ? <X/> : <Menu/>}
          </button>
          <nav className={menuOpen ? "nav-links open" : "nav-links"}>
            <a href="#home" onClick={closeMenu}>Home</a>
            <a href="#services" onClick={closeMenu}>Services</a>
            <a href="#process" onClick={closeMenu}>How It Works</a>
            <a href="#about" onClick={closeMenu}>Why Divine</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>
            <a className="nav-cta" href={`tel:${PHONE}`}><Phone size={16}/> Call Now</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-shape shape-one"></div>
          <div className="hero-shape shape-two"></div>
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="eyebrow light"><span></span> YOUR MOVE, OUR CARE</div>
              <h1>Packers and Movers in Hyderabad <span>Relocation Services Across India</span></h1>
              <p className="hero-lead">From household shifting and office relocation to vehicle transport, Divine Packers and Movers provides moving support from Hyderabad to destinations across India.</p>
              <div className="hero-actions">
                <a className="btn btn-teal" href="#contact">Get a Free Quote <ArrowUpRight size={18}/></a>
                <a className="btn btn-outline-light" href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Hello Divine Packers and Movers, I need a moving quote.")}`} target="_blank" rel="noreferrer"><MessageCircle size={18}/> WhatsApp Us</a>
              </div>
              <div className="hero-points">
                <span><CheckCircle2 size={17}/> Personalised moving support</span>
                <span><CheckCircle2 size={17}/> Multiple shifting services</span>
              </div>
            </div>
            <div className="hero-visual">
              <div className="hero-image-frame">
                <img src="/moving-hero.png" alt="Household packing and moving services by Divine Packers and Movers in Hyderabad" />
              </div>
              <div className="floating-note">
                <span className="note-icon"><Truck size={22}/></span>
                <span><strong>Ready for a move?</strong><small>Let's plan it together.</small></span>
              </div>
              <div className="hero-stamp"><span>DIVINE</span><strong>MOVE<br/>WITH CARE</strong></div>
            </div>
          </div>
          <div className="hero-bottom container">
            <span>ALL-INDIA SERVICE</span><i></i><span>CAREFUL HANDLING</span><i></i><span>PERSONAL SUPPORT</span>
          </div>
        </section>

        <section className="intro-strip">
  <div className="container intro-inner">
    <div>
      <span className="section-kicker">A BETTER MOVING EXPERIENCE</span>
      <h2>Every move matters. <span>Every item deserves care.</span></h2>
    </div>
    <p>
      Whether you're moving your home, workplace or vehicle, tell us what you need.
      We’ll help you understand the next steps. Looking for local services?
      <a
  href="/packers-and-movers-in-hastinapuram/"
  style={{ color: "#0d9488", fontWeight: "700", textDecoration: "underline" }}
>
  Packers and Movers in Hastinapuram
</a>
    </p>
  </div>
</section>

        <section className="section services-section" id="services">
          <div className="container">
            <div className="section-heading centered">
              <span className="section-kicker">WHAT WE DO</span>
              <h2>Moving services for <span>every new beginning.</span></h2>
              <p>Choose the support you need. Our team will discuss your requirements and help plan the move.</p>
            </div>
            <div className="service-grid">
              {services.map(({ icon: Icon, number, title, description }) => (
                <article className="service-card" key={number}>
                  <div className="service-card-top"><span className="service-icon"><Icon size={25}/></span><span className="service-number">{number}</span></div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <a href="#contact" className="text-link">Enquire now <ArrowUpRight size={16}/></a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="container about-grid">
            <div className="about-visual">
             <img src="/about-moving.jpeg" alt="Professional packing services for home shifting in Hyderabad"/>
            <div className="about-caption"><ShieldCheck size={22}/><span><strong>Care in every step</strong><small>From pickup to delivery</small></span></div>
            </div>
            <div className="about-copy">
              <span className="section-kicker">WHY DIVINE PACKERS</span>
              <h2>A smoother move starts with <span>the right support.</span></h2>
              <p className="body-copy">Whether you're moving within Hyderabad or to another city in India, Divine Packers and Movers helps you organise your relocation requirements and plan your move.</p>
              <div className="benefit-list">
                <div><span><Check size={16}/></span><p><strong>Service that fits your move</strong><small>Support for home, office and vehicle relocation needs.</small></p></div>
                <div><span><Check size={16}/></span><p><strong>Clear communication</strong><small>Discuss your requirements and moving schedule with us.</small></p></div>
                <div><span><Check size={16}/></span><p><strong>Careful handling</strong><small>Attention to your belongings during the moving process.</small></p></div>
              </div>
              <a className="btn btn-dark" href="#contact">Talk to our team <ArrowRight size={17}/></a>
            </div>
          </div>
        </section>

        <section className="section process-section" id="process">
          <div className="container">
            <div className="section-heading centered">
              <span className="section-kicker">SIMPLE & STRAIGHTFORWARD</span>
              <h2>Your move in <span>four simple steps.</span></h2>
              <p>Here's how to get started with Divine Packers and Movers.</p>
            </div>
            <div className="steps-grid">
              {steps.map(([number, title, description], index) => (
                <div className="step-card" key={number}>
                  <div className="step-number">{number}{index < 3 && <MoveRight className="step-arrow" size={20}/>}</div>
                  <h3>{title}</h3><p>{description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="quote-band">
          <div className="container quote-band-inner">
            <div><span className="section-kicker light">PLANNING A MOVE?</span><h2>Let's make your next move <span>a little easier.</span></h2><p>Share a few details and we'll get in touch to discuss your moving requirements.</p></div>
            <a href="#contact" className="btn btn-light">Request a Quote <ArrowUpRight size={18}/></a>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="container contact-grid">
            <div className="contact-copy">
              <span className="section-kicker">GET IN TOUCH</span>
              <h2>Tell us about <span>your move.</span></h2>
              <p>Fill in the details and continue to WhatsApp with your enquiry ready to send. You can also call us directly.</p>
              <a className="contact-method" href={`tel:${PHONE}`}><span><Phone size={20}/></span><div><small>CALL US</small><strong>+91 {PHONE}</strong></div></a>
              <a className="contact-method" href={waLink} target="_blank" rel="noreferrer"><span><MessageCircle size={20}/></span><div><small>WHATSAPP</small><strong>Chat with Divine Packers and Movers</strong></div></a>
              <div className="contact-method"><span><MapPin size={20}/></span><div><small>LOCATION</small><strong>Shop No. 1, Plot No. 42, H.No. 8-7-92, Road No. 3, Keshavapuri Colony, Hastinapuram, Hyderabad, Telangana 500079</strong></div></div>
              <div className="map-card">
                <div><MapPin size={22}/><strong>Divine Packers and Movers</strong><span>Hastinapuram, Hyderabad</span></div>
                <a href="https://www.google.com/maps/search/?api=1&query=Divine+Packers+and+Movers%2C+Shop+No.+1%2C+Plot+No.+42%2C+Hastinapuram%2C+Hyderabad%2C+Telangana+500079" target="_blank" rel="noreferrer">Open in Google Maps <ArrowUpRight size={15}/></a>
              </div>
            </div>
            <form className="quote-form" onSubmit={submitEnquiry}>
              <div className="form-heading"><span className="form-icon"><PackageCheck size={22}/></span><div><h3>Get a moving quote</h3><p>Share your details to start your enquiry.</p></div></div>
              <div className="form-row">
                <label>Your name<input name="name" value={form.name} onChange={update} placeholder="Enter your name" required /></label>
                <label>Phone number<input name="phone" value={form.phone} onChange={update} placeholder="10-digit mobile number" inputMode="numeric" pattern="[6-9][0-9]{9}" title="Enter a valid 10-digit Indian mobile number" required /></label>
              </div>
              <label>Service required
                <select name="service" value={form.service} onChange={update}>
                  {services.map(s => <option key={s.title}>{s.title}</option>)}
                </select>
              </label>
              <div className="form-row">
                <label>Moving from<input name="from" value={form.from} onChange={update} placeholder="Pickup area / city" required /></label>
                <label>Moving to<input name="to" value={form.to} onChange={update} placeholder="Destination area / city" required /></label>
              </div>
              <label>Preferred moving date<input type="date" name="date" value={form.date} onChange={update} min={new Date().toISOString().split("T")[0]} /></label>
              <label>Additional details <textarea name="message" value={form.message} onChange={update} placeholder="Tell us about your requirements (optional)" rows="3"/></label>
              <button className="btn btn-teal submit-btn" type="submit">Continue on WhatsApp <MessageCircle size={18}/></button>
              <p className="form-note"><ShieldCheck size={14}/> Your enquiry details will be prepared in WhatsApp for you to send.</p>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-main">
          <div className="footer-brand">
            <a href="#home" className="brand brand-footer"><img className="brand-logo" src="/logo.png" alt="Divine Packers and Movers Hyderabad logo" /><span className="brand-copy"><strong>DIVINE <em>PACKERS & MOVERS</em></strong><small>RELOCATION SERVICES</small></span></a>
            <p>House shifting, office relocation and vehicle transport services across India. Based in Hyderabad, Telangana.</p>
          </div>
          <div>
  <h4>Quick Links</h4>
  <a href="#home">Home</a>
  <a href="#services">Our Services</a>
  <a href="#about">Why Divine</a>
  <a href="#contact">Get a Quote</a>
  <a href="/packers-and-movers-in-hastinapuram/">Packers and Movers in Hastinapuram</a>
</div>
          <div><h4>Our Services</h4><a href="#services">House Shifting</a><a href="#services">Office Relocation</a><a href="#services">Vehicle Transport</a><a href="#services">Loading & Unloading</a></div>
          <div><h4>Contact</h4><a href={`tel:${PHONE}`}>+91 {PHONE}</a><a href={waLink} target="_blank" rel="noreferrer">WhatsApp Us</a><span>Hastinapuram, Hyderabad</span></div>
        </div>
        <div className="container footer-bottom"><span>© {new Date().getFullYear()} Divine Packers and Movers. All rights reserved.</span><span>Designed for a smoother move.</span></div>
      </footer>

      <div className="floating-actions">
        <a className="float-whatsapp" href={waLink} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><MessageCircle size={23}/></a>
        <a className="float-call" href={`tel:${PHONE}`} aria-label="Call Divine Packers and Movers"><Phone size={21}/></a>
      </div>
    </>
  );
}

export default App;
