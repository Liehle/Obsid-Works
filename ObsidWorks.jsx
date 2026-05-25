import { useState, useEffect } from "react";
import "./ObsidWorks.css";
import obsidLogo from "./assets/Logo Black transparent.png";

const DARK_LOGO = obsidLogo;
const LIGHT_LOGO = obsidLogo;

const COLORS = {
  black: "#0a0a0a",
  black2: "#111111",
  black3: "#1a1a1a",
  purple: "#6B5CE7",
  purpleLt: "#8B7FF0",
  purpleDk: "#4A3DB5",
  silver: "#C0C0C8",
  silverLt: "#E8E8EE",
  silverDk: "#888896",
  white: "#FFFFFF",
  off: "#F5F5F7",
};

const events = [
  { icon: "💍", label: "Weddings" },
  { icon: "🎉", label: "21st Birthday" },
  { icon: "👶", label: "Baby's 1st" },
  { icon: "🎓", label: "Graduation" },
  { icon: "🌿", label: "Umembeso" },
  { icon: "🥁", label: "Umabo" },
  { icon: "✨", label: "Umemulo" },
  { icon: "🙏", label: "Shembe Event" },
  { icon: "🕊️", label: "Funeral" },
  { icon: "🪨", label: "Unveiling" },
  { icon: "🏠", label: "Ukubuyisa" },
  { icon: "🎗️", label: "Memorial" },
  { icon: "👗", label: "Matric Dance" },
  { icon: "🏫", label: "School Events" },
  { icon: "🍼", label: "Baby Shower" },
  { icon: "🩷", label: "Gender Reveal" },
  { icon: "🎂", label: "Kids Party" },
  { icon: "🥂", label: "Engagement" },
  { icon: "🫖", label: "Kitchen Tea" },
  { icon: "💒", label: "Church Events" },
  { icon: "🎊", label: "Year-End" },
  { icon: "🏡", label: "House Warming" },
  { icon: "🤝", label: "Stokvel Event" },
  { icon: "🎈", label: "& Many More" },
];

const packages = [
  {
    num: "01",
    name: "Spark",
    tag: "Web invitation — no video",
    price: "R800",
    features: [
      "Hosted web invitation link",
      "Matching digital card image",
      "WhatsApp & Facebook ready",
      "Event details — date, time, venue",
      "2 revisions · 48hr delivery",
    ],
    ideal: "Best for: kids parties, engagements, bridal showers, baby showers, church events",
    hot: false,
  },
  {
    num: "02",
    name: "Gold",
    tag: "Web invite + animated video",
    price: "R1 500",
    features: [
      "Hosted web invitation link",
      "Matching digital card image",
      "45-sec animated video invitation",
      "Luxury motion design — no photos needed",
      "WhatsApp, TikTok & Facebook ready",
      "3 revisions · 48hr delivery",
    ],
    ideal: "Best for: 21sts, weddings, umembeso, matric dance, umemulo, graduations",
    hot: true,
  },
  {
    num: "03",
    name: "Crown",
    tag: "Full luxury experience",
    price: "R2 200",
    features: [
      "Everything in Gold package",
      "60-sec premium animated video",
      "RSVP system on web invite",
      "3 WhatsApp countdown status videos",
      "Dress code graphic included",
      "Thank-you card after event",
      "Unlimited revisions · Priority delivery",
    ],
    ideal: "Best for: weddings, traditional ceremonies, big 21sts, year-end, Shembe events",
    hot: false,
  },
];

const addons = [
  { icon: "🎬", name: "Longer video (90s)", desc: "Extended animated video for big events", price: "+ R400" },
  { icon: "✅", name: "RSVP system", desc: "Guest RSVP form on your web invite", price: "+ R300" },
  { icon: "👔", name: "Dress code graphic", desc: "Branded attire and theme graphic", price: "+ R200" },
  { icon: "📱", name: "WhatsApp status pack", desc: "3 animated countdown status videos", price: "+ R250" },
  { icon: "📋", name: "Digital programme", desc: "Order of events PDF or web page", price: "+ R350" },
  { icon: "💌", name: "Thank-you card", desc: "Matching digital card after the event", price: "+ R200" },
  { icon: "⚡", name: "Rush delivery", desc: "Delivered within 3 hours", price: "+ R300" },
  { icon: "🗣️", name: "isiZulu version", desc: "Full bilingual — isiZulu and English", price: "+ R200" },
];

const partners = [
  { icon: "🏥", name: "Funeral Parlours", desc: "3-hour delivery. Your families get dignity, you earn R150 per referral.", earn: "R150 per referral" },
  { icon: "🎪", name: "Event Planners", desc: "Every client you plan for needs an invite. Refer them and earn automatically.", earn: "R150 per referral" },
  { icon: "⛪", name: "Churches & Pastors", desc: "Funerals, anniversaries, choir events. Refer your congregation and earn.", earn: "R100 per referral" },
  { icon: "💒", name: "Wedding Venues", desc: "Every couple booking your venue needs an invite. One referral earns R150.", earn: "R150 per referral" },
  { icon: "🎓", name: "Schools & Universities", desc: "Matric dance, graduation, prize giving — refer the admin or SRC.", earn: "R100 per referral" },
  { icon: "🪨", name: "Tombstone Suppliers", desc: "You work with unveiling families every day. Recommend Obsid Works and earn.", earn: "R150 per referral" },
];

const marqueeItems = ["Weddings","21st Birthdays","Umembeso","Funerals","Matric Dance","Baby Showers","Shembe Events","Graduations","Unveilings","Gender Reveals","Umemulo","Year-End Events"];

const steps = [
  { num: "01", icon: "📦", title: "Choose your package", body: "Pick Spark, Gold or Crown. Add any extras — RSVP, rush delivery or isiZulu version.", active: true },
  { num: "02", icon: "💬", title: "Send your details", body: "WhatsApp us your event info — name, date, venue, theme colours. No photos needed.", active: true },
  { num: "03", icon: "💳", title: "Pay 50% deposit", body: "Confirm with a 50% deposit via EFT, SnapScan or Capitec Pay. We start immediately.", active: true },
  { num: "04", icon: "🎉", title: "We deliver", body: "Web link, video and card delivered for approval. Revisions included. Balance on completion.", active: false },
];

// ─── COMPONENTS ───────────────────────────────────────────────

function Nav({ scrolled }) {
  return (
    <nav className={`site-nav${scrolled ? " site-nav--scrolled" : ""}`}>
      <img className="site-nav__logo" src={DARK_LOGO} alt="Obsid Works" />
      <div className="site-nav__links">
        {["Events","Packages","Add-ons","Earn R100","Partners"].map(item => (
          <a key={item} href={`#${item.toLowerCase().replace(" ","").replace("-","")}`}
            className="site-nav__link"
          >{item}</a>
        ))}
        <a href="#contact" className="site-nav__cta">Order Now</a>
      </div>
    </nav>
  );
}

function Eyebrow({ text, center }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, justifyContent: center ? "center" : "flex-start", marginBottom: "1rem" }}>
      <div style={{ width: 20, height: 1, background: COLORS.purple, flexShrink: 0 }} />
      <span style={{ fontSize: 10, letterSpacing: "0.28em", color: COLORS.purpleLt, fontWeight: 700, textTransform: "uppercase", fontFamily: "sans-serif" }}>{text}</span>
    </div>
  );
}

function Hero() {
  const [visible, setVisible] = useState(false);
  useEffect(() => { setTimeout(() => setVisible(true), 100); }, []);
  return (
    <section id="home" style={{
      minHeight: "100vh", background: COLORS.black,
      display: "grid", gridTemplateColumns: "1fr 380px",
      alignItems: "center", gap: "4rem",
      padding: "9rem 4rem 5rem",
      position: "relative", overflow: "hidden",
    }}>
      {/* Purple glow */}
      <div style={{ position: "absolute", right: -100, top: "50%", transform: "translateY(-50%)", width: 600, height: 600, borderRadius: "50%", background: "radial-gradient(circle,rgba(107,92,231,0.15) 0%,transparent 65%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", left: -80, bottom: -100, width: 350, height: 350, borderRadius: "50%", background: "radial-gradient(circle,rgba(107,92,231,0.08) 0%,transparent 70%)", pointerEvents: "none" }} />
      {/* Dot grid */}
      <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(rgba(255,255,255,0.04) 1px,transparent 1px)", backgroundSize: "36px 36px", pointerEvents: "none" }} />

      {/* Left content */}
      <div style={{ position: "relative", zIndex: 2, opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(30px)", transition: "all 0.8s cubic-bezier(0.22,1,0.36,1)" }}>
        <img src={DARK_LOGO} alt="Obsid Works" style={{ height: 160, width: "auto", marginBottom: "2rem", display: "block" }} />
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(107,92,231,0.1)", border: "1px solid rgba(107,92,231,0.3)", padding: "6px 16px", borderRadius: 2, fontSize: 11, fontWeight: 600, letterSpacing: "0.2em", color: COLORS.purpleLt, marginBottom: "2rem", textTransform: "uppercase", fontFamily: "sans-serif" }}>
          <div style={{ width: 6, height: 6, borderRadius: "50%", background: COLORS.purple }} />
          Johannesburg's Premier Invitation Studio
        </div>
        <h1 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(48px,6.5vw,82px)", color: COLORS.white, fontWeight: 400, lineHeight: 1.05, marginBottom: "1.5rem" }}>
          Every moment,<br /><em style={{ color: COLORS.purpleLt, fontStyle: "italic" }}>beautifully</em><br />announced.
        </h1>
        <p style={{ fontSize: 16, color: COLORS.silverDk, lineHeight: 1.8, marginBottom: "2.5rem", maxWidth: 440, fontWeight: 300 }}>
          Premium web invitations and animated video invites for every South African celebration — Zulu ceremonies, weddings, 21sts, funerals and everything in between. No photos needed.
        </p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: "3.5rem" }}>
          <a href="#packages" style={{ background: COLORS.purple, color: "#fff", padding: "14px 30px", borderRadius: 2, fontSize: 14, fontWeight: 600, textDecoration: "none", letterSpacing: "0.06em" }}>View Packages</a>
          <a href="#events" style={{ background: "transparent", color: COLORS.silver, padding: "14px 30px", borderRadius: 2, fontSize: 14, fontWeight: 400, textDecoration: "none", letterSpacing: "0.06em", border: "1px solid rgba(255,255,255,0.12)" }}>See All Events</a>
        </div>
        <div style={{ display: "flex", gap: "2.5rem", paddingTop: "2rem", borderTop: "1px solid rgba(255,255,255,0.07)" }}>
          {[["50+","EVENT TYPES"],["3hr","RUSH DELIVERY"],["R100","REFERRAL REWARD"]].map(([num, lbl]) => (
            <div key={lbl}>
              <div style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: 36, color: COLORS.purpleLt, fontWeight: 400, lineHeight: 1 }}>{num}</div>
              <div style={{ fontSize: 10, color: COLORS.silverDk, letterSpacing: "0.12em", marginTop: 3, textTransform: "uppercase", fontFamily: "sans-serif" }}>{lbl}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Right — stacked invite cards */}
      <div style={{ position: "relative", zIndex: 2, display: "flex", flexDirection: "column", gap: 12, opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(40px)", transition: "all 1s cubic-bezier(0.22,1,0.36,1) 0.2s" }}>
        {[
          { tag: "Obsid Works Gold · Sample", name: "Naledi & Sipho", ev: "Traditional Wedding · Durban", rows: [["DATE","14 June 2025"],["TIME","10:00 AM"],["VENUE","Durban, KZN"],["RSVP","obsidworks.co.za/naledi"]], opacity: 1, scale: 1, ml: 0 },
          { tag: "Obsid Works Crown · Sample", name: "Thabo's 21st", ev: "Key To The Door · Joburg", rows: [["DATE","22 Aug 2025"],["THEME","Black & Purple"]], opacity: 0.5, scale: 0.97, ml: 16 },
          { tag: "Obsid Works Spark · Sample", name: "Imbeleko Ceremony", ev: "Baby Naming · Soweto", rows: [], opacity: 0.22, scale: 0.94, ml: 32 },
        ].map((card, i) => (
          <div key={i} style={{
            background: "rgba(255,255,255,0.03)", border: "1px solid rgba(107,92,231,0.22)", borderRadius: 4, padding: "1.75rem",
            backdropFilter: "blur(10px)", position: "relative", overflow: "hidden",
            opacity: card.opacity, transform: `scale(${card.scale})`, marginLeft: card.ml, transformOrigin: "right center",
          }}>
            <div style={{ position: "absolute", top: 0, left: 0, width: 2, height: "100%", background: "linear-gradient(to bottom,#6B5CE7,#8B7FF0)" }} />
            <div style={{ fontSize: 9, letterSpacing: "0.25em", color: COLORS.purpleLt, fontWeight: 700, marginBottom: "0.75rem", textTransform: "uppercase", fontFamily: "sans-serif" }}>{card.tag}</div>
            <div style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: 22, color: COLORS.white, fontWeight: 400, marginBottom: 2, letterSpacing: "0.04em" }}>{card.name}</div>
            <div style={{ fontSize: 10, color: COLORS.silverDk, letterSpacing: "0.18em", marginBottom: "1rem", textTransform: "uppercase", fontFamily: "sans-serif" }}>{card.ev}</div>
            {card.rows.map(([lbl, val]) => (
              <div key={lbl} style={{ display: "flex", justifyContent: "space-between", fontSize: 12, padding: "5px 0", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                <span style={{ color: "rgba(255,255,255,0.25)", letterSpacing: "0.06em", fontFamily: "sans-serif" }}>{lbl}</span>
                <span style={{ color: lbl === "RSVP" ? COLORS.purpleLt : COLORS.silver, fontWeight: 500, fontFamily: "sans-serif" }}>{val}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

function Marquee() {
  const items = [...marqueeItems, ...marqueeItems];
  return (
    <div style={{ background: COLORS.purple, padding: "11px 0", overflow: "hidden", whiteSpace: "nowrap" }}>
      <div style={{ display: "inline-flex", animation: "marquee 32s linear infinite" }}>
        {items.map((item, i) => (
          <span key={i} style={{ fontSize: 11, letterSpacing: "0.22em", color: "rgba(255,255,255,0.9)", fontWeight: 600, padding: "0 2rem", textTransform: "uppercase", fontFamily: "sans-serif" }}>
            {item} <span style={{ color: "rgba(255,255,255,0.3)", fontSize: 8 }}>◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function Events() {
  return (
    <section id="events" style={{ padding: "6rem 4rem", background: COLORS.off }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "2rem", marginBottom: "2.5rem", flexWrap: "wrap" }}>
        <div>
          <Eyebrow text="What we cover" />
          <h2 style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(32px,3.8vw,52px)", fontWeight: 400, lineHeight: 1.1, color: COLORS.black }}>Every South African<br />celebration & occasion</h2>
        </div>
        <p style={{ fontSize: 15, color: "#555", lineHeight: 1.8, maxWidth: 480, fontWeight: 300 }}>From the most joyful celebrations to the most sacred traditions — Obsid Works creates beautiful digital invitations for every moment that matters.</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(148px,1fr))", gap: 8 }}>
        {events.map(({ icon, label }) => (
          <div key={label} style={{ background: COLORS.white, border: "1px solid #e0e0e8", borderRadius: 2, padding: "12px 14px", display: "flex", alignItems: "center", gap: 9, fontSize: 13, fontWeight: 400, color: "#333", cursor: "default", transition: "all 0.2s", fontFamily: "sans-serif" }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = COLORS.purple; e.currentTarget.style.color = COLORS.purple; e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 4px 16px rgba(107,92,231,0.1)"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "#e0e0e8"; e.currentTarget.style.color = "#333"; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
          >
            <span style={{ fontSize: 16 }}>{icon}</span>{label}
          </div>
        ))}
      </div>
    </section>
  );
}

function Packages() {
  return (
    <section id="packages" style={{ padding: "6rem 4rem", background: COLORS.black2, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", right: -80, bottom: -60, fontFamily: "'Playfair Display',Georgia,serif", fontSize: 420, color: "rgba(107,92,231,0.04)", fontWeight: 700, lineHeight: 1, pointerEvents: "none", userSelect: "none" }}>O</div>
      <div style={{ position: "absolute", top: -150, right: -150, width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle,rgba(107,92,231,0.1) 0%,transparent 65%)", pointerEvents: "none" }} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "2rem", flexWrap: "wrap", marginBottom: "3.5rem", position: "relative", zIndex: 2 }}>
        <div>
          <Eyebrow text="Choose your package" />
          <h2 style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(32px,3.8vw,52px)", fontWeight: 400, lineHeight: 1.1, color: COLORS.white }}>Obsid Works Packages</h2>
        </div>
        <p style={{ fontSize: 15, color: COLORS.silverDk, lineHeight: 1.8, maxWidth: 480, fontWeight: 300 }}>Web invite link + matching card in every package. No photos needed — just your event details.</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(270px,1fr))", gap: 1, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.05)", position: "relative", zIndex: 2 }}>
        {packages.map(pkg => (
          <div key={pkg.name} style={{ background: pkg.hot ? "rgba(107,92,231,0.08)" : COLORS.black2, borderLeft: pkg.hot ? `2px solid ${COLORS.purple}` : "none", padding: "2.5rem 2rem", position: "relative", transition: "background 0.3s" }}
            onMouseEnter={e => { if (!pkg.hot) e.currentTarget.style.background = "rgba(107,92,231,0.04)"; }}
            onMouseLeave={e => { if (!pkg.hot) e.currentTarget.style.background = COLORS.black2; }}
          >
            {pkg.hot && <div style={{ position: "absolute", top: "2rem", right: "2rem", background: COLORS.purple, color: "#fff", fontSize: 10, fontWeight: 700, padding: "3px 10px", letterSpacing: "0.08em", textTransform: "uppercase", borderRadius: 2, fontFamily: "sans-serif" }}>⭐ Most Popular</div>}
            <div style={{ fontSize: 9, letterSpacing: "0.22em", color: "rgba(107,92,231,0.6)", textTransform: "uppercase", marginBottom: 8, fontFamily: "sans-serif" }}>Package {pkg.num}</div>
            <div style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: 28, color: COLORS.white, fontWeight: 400, marginBottom: 4 }}>{pkg.name}</div>
            <div style={{ fontSize: 12, color: COLORS.silverDk, marginBottom: "1.75rem", fontWeight: 300, fontFamily: "sans-serif" }}>{pkg.tag}</div>
            <div style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: 52, color: COLORS.purpleLt, fontWeight: 400, lineHeight: 1, marginBottom: "2rem" }}>
              {pkg.price} <span style={{ fontSize: 14, color: "rgba(255,255,255,0.3)", fontFamily: "sans-serif", fontWeight: 300, marginLeft: 4 }}>once off</span>
            </div>
            <hr style={{ border: "none", borderTop: "1px solid rgba(255,255,255,0.06)", marginBottom: "1.5rem" }} />
            {pkg.features.map(f => (
              <div key={f} style={{ display: "flex", gap: 10, alignItems: "flex-start", marginBottom: 10, fontSize: 13, color: COLORS.silverDk, lineHeight: 1.45, fontWeight: 300, fontFamily: "sans-serif" }}>
                <div style={{ width: 4, height: 4, background: COLORS.purple, borderRadius: "50%", flexShrink: 0, marginTop: 6 }} />{f}
              </div>
            ))}
            <div style={{ fontSize: 12, color: "rgba(107,92,231,0.7)", marginTop: "1.5rem", paddingTop: "1.25rem", borderTop: "1px solid rgba(255,255,255,0.06)", lineHeight: 1.6, fontStyle: "italic", fontFamily: "sans-serif" }}>{pkg.ideal}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function FuneralBand() {
  return (
    <div style={{ background: "#080808", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "2rem 4rem", gap: "2rem", flexWrap: "wrap", borderTop: "1px solid rgba(107,92,231,0.15)", borderBottom: "1px solid rgba(107,92,231,0.15)" }}>
      <div>
        <h3 style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: 22, color: COLORS.white, fontWeight: 400, marginBottom: 3 }}>Funeral & Memorial Packages</h3>
        <p style={{ fontSize: 13, color: COLORS.silverDk, fontFamily: "sans-serif" }}>Dignified, fast-turnaround designs for families in grief. Delivered within 3 hours.</p>
      </div>
      <div style={{ display: "flex", gap: "2.5rem", flexWrap: "wrap" }}>
        {[["R400","ANNOUNCEMENT"],["R900","MEMORIAL SUITE"],["R700","UNVEILING"]].map(([amt, lbl]) => (
          <div key={lbl} style={{ textAlign: "center" }}>
            <div style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: 26, color: COLORS.silver, fontWeight: 400 }}>{amt}</div>
            <div style={{ fontSize: 9, letterSpacing: "0.14em", color: "rgba(255,255,255,0.25)", marginTop: 2, textTransform: "uppercase", fontFamily: "sans-serif" }}>{lbl}</div>
          </div>
        ))}
      </div>
      <a href="#contact" style={{ border: "1px solid rgba(107,92,231,0.4)", color: COLORS.purpleLt, padding: "10px 22px", borderRadius: 2, fontSize: 13, textDecoration: "none", whiteSpace: "nowrap", fontFamily: "sans-serif" }}>Enquire Now</a>
    </div>
  );
}

function HowItWorks() {
  return (
    <section id="how" style={{ padding: "6rem 4rem", background: COLORS.off }}>
      <Eyebrow text="Simple process" />
      <h2 style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(32px,3.8vw,52px)", fontWeight: 400, lineHeight: 1.1, color: COLORS.black, marginBottom: "3.5rem" }}>How to order from Obsid Works</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 0, border: "1px solid #e0e0e8" }}>
        {steps.map((step, i) => (
          <div key={step.num} style={{ padding: "2.5rem 2rem", borderRight: i < 3 ? "1px solid #e0e0e8" : "none", background: COLORS.white, position: "relative" }}>
            <div style={{ position: "absolute", top: -1, left: 0, right: 0, height: 3, background: step.active ? COLORS.purple : "#e0e0e8" }} />
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.5rem" }}>
              <div style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: 52, color: step.active ? COLORS.purple : "#e0e0e8", fontWeight: 400, lineHeight: 1 }}>{step.num}</div>
              <div style={{ width: 36, height: 36, borderRadius: "50%", background: step.active ? COLORS.purple : "#e0e0e8", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>{step.icon}</div>
            </div>
            <div style={{ fontSize: 15, fontWeight: 600, color: "#1a1a2e", marginBottom: 8, fontFamily: "sans-serif" }}>{step.title}</div>
            <div style={{ fontSize: 13, color: "#888", lineHeight: 1.7, fontWeight: 300, fontFamily: "sans-serif" }}>{step.body}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Addons() {
  return (
    <section id="addons" style={{ padding: "6rem 4rem", background: COLORS.black3 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "2rem", flexWrap: "wrap", marginBottom: "2.5rem" }}>
        <div>
          <Eyebrow text="Extras" />
          <h2 style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(32px,3.8vw,52px)", fontWeight: 400, lineHeight: 1.1, color: COLORS.white }}>Add-ons</h2>
        </div>
        <p style={{ fontSize: 15, color: COLORS.silverDk, lineHeight: 1.8, maxWidth: 480, fontWeight: 300 }}>Bolt any of these onto any package to make your Obsid Works invitation complete.</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(190px,1fr))", gap: 1, background: "rgba(255,255,255,0.05)" }}>
        {addons.map(addon => (
          <div key={addon.name} style={{ background: COLORS.black3, padding: "1.5rem", transition: "all 0.2s", cursor: "default" }}
            onMouseEnter={e => e.currentTarget.style.background = "rgba(107,92,231,0.06)"}
            onMouseLeave={e => e.currentTarget.style.background = COLORS.black3}
          >
            <span style={{ fontSize: 24, marginBottom: 10, display: "block" }}>{addon.icon}</span>
            <div style={{ fontSize: 14, fontWeight: 600, color: COLORS.white, marginBottom: 4, fontFamily: "sans-serif" }}>{addon.name}</div>
            <div style={{ fontSize: 12, color: COLORS.silverDk, lineHeight: 1.5, marginBottom: 10, fontWeight: 300, fontFamily: "sans-serif" }}>{addon.desc}</div>
            <div style={{ fontSize: 14, color: COLORS.purpleLt, fontWeight: 700, fontFamily: "sans-serif" }}>{addon.price}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Referral() {
  return (
    <section id="earnr100" style={{ padding: "6rem 4rem", background: COLORS.black, textAlign: "center", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle,rgba(107,92,231,0.12) 0%,transparent 65%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)", width: 800, height: 800, borderRadius: "50%", border: "1px solid rgba(107,92,231,0.06)", pointerEvents: "none" }} />
      <div style={{ position: "relative", zIndex: 2, maxWidth: 700, margin: "0 auto" }}>
        <Eyebrow text="Refer & Earn" center />
        <h2 style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(32px,4vw,52px)", fontWeight: 400, lineHeight: 1.1, color: COLORS.white, marginBottom: "1rem" }}>Send us a client.<br />We pay you.</h2>
        <div style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(80px,12vw,140px)", color: COLORS.purpleLt, fontWeight: 400, lineHeight: 1, margin: "0.75rem 0 0.5rem" }}>R100</div>
        <p style={{ fontSize: 15, color: COLORS.silverDk, lineHeight: 1.8, maxWidth: 500, fontWeight: 300, margin: "0 auto", fontFamily: "sans-serif" }}>For every new client you refer — paid same day via EFT, SnapScan or Capitec Pay. No limit. No sign-up. Anyone can refer.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))", gap: 1, background: "rgba(255,255,255,0.05)", marginTop: "3rem", textAlign: "left" }}>
          {[["1","Refer someone","Share our WhatsApp or post on your status. Anyone can do it."],["2","They mention you","When they order, they tell us your name or number."],["3","They pay & confirm","Order confirmed and paid. Your R100 is locked in."],["4","You get paid","Same day. Refer 10 = R1 000. No cap ever."]].map(([n, t, b]) => (
            <div key={n} style={{ background: COLORS.black, padding: "1.5rem 1.25rem", transition: "background 0.2s" }}
              onMouseEnter={e => e.currentTarget.style.background = "rgba(107,92,231,0.07)"}
              onMouseLeave={e => e.currentTarget.style.background = COLORS.black}
            >
              <div style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: 28, color: COLORS.purpleLt, lineHeight: 1, marginBottom: 8 }}>{n}</div>
              <div style={{ fontSize: 13, color: COLORS.white, fontWeight: 600, marginBottom: 4, fontFamily: "sans-serif" }}>{t}</div>
              <div style={{ fontSize: 12, color: COLORS.silverDk, lineHeight: 1.6, fontWeight: 300, fontFamily: "sans-serif" }}>{b}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Partners() {
  return (
    <section id="partners" style={{ padding: "6rem 4rem", background: COLORS.off }}>
      <Eyebrow text="Business partnerships" />
      <h2 style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(32px,3.8vw,52px)", fontWeight: 400, lineHeight: 1.1, color: COLORS.black, marginBottom: "0.75rem" }}>Partner with Obsid Works</h2>
      <p style={{ fontSize: 15, color: "#555", lineHeight: 1.8, maxWidth: 480, fontWeight: 300, marginBottom: 0, fontFamily: "sans-serif" }}>Funeral parlour, event planner, church or venue? Partner with us and earn on every client you refer.</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(190px,1fr))", gap: 1, background: "#e0e0e8", marginTop: "3rem", border: "1px solid #e0e0e8" }}>
        {partners.map(p => (
          <div key={p.name} style={{ background: COLORS.white, padding: "1.5rem", transition: "all 0.2s" }}
            onMouseEnter={e => e.currentTarget.style.background = "#f0f0f8"}
            onMouseLeave={e => e.currentTarget.style.background = COLORS.white}
          >
            <div style={{ fontSize: 26, marginBottom: 10 }}>{p.icon}</div>
            <div style={{ fontSize: 14, fontWeight: 600, color: "#1a1a2e", marginBottom: 4, fontFamily: "sans-serif" }}>{p.name}</div>
            <div style={{ fontSize: 12, color: "#888", lineHeight: 1.6, marginBottom: 10, fontWeight: 300, fontFamily: "sans-serif" }}>{p.desc}</div>
            <div style={{ fontSize: 12, color: COLORS.purple, fontWeight: 700, fontFamily: "sans-serif" }}>{p.earn}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section id="contact" style={{ background: COLORS.purple, padding: "6rem 4rem", textAlign: "center", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)", fontFamily: "'Playfair Display',Georgia,serif", fontSize: 220, color: "rgba(255,255,255,0.06)", fontWeight: 700, whiteSpace: "nowrap", pointerEvents: "none", letterSpacing: "0.1em", userSelect: "none" }}>OBSID</div>
      <div style={{ position: "relative", zIndex: 2 }}>
        <img src={LIGHT_LOGO} alt="Obsid Works" style={{ height: 80, width: "auto", marginBottom: "2rem", display: "block", marginLeft: "auto", marginRight: "auto", opacity: 0.95 }} />
        <h2 style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(32px,4vw,54px)", color: "#fff", fontWeight: 400, lineHeight: 1.1, marginBottom: "1rem" }}>Ready to create something<br /><em style={{ fontStyle: "italic" }}>unforgettable?</em></h2>
        <p style={{ fontSize: 16, color: "rgba(255,255,255,0.75)", marginBottom: "2.5rem", fontWeight: 300, fontFamily: "sans-serif" }}>WhatsApp us your event details and we'll get started today.</p>
        <a href="https://wa.me/27717251040" target="_blank" rel="noopener noreferrer" style={{ background: "#fff", color: COLORS.purple, padding: "14px 32px", borderRadius: 2, fontSize: 14, fontWeight: 700, textDecoration: "none", letterSpacing: "0.06em", display: "inline-block", marginRight: 12 }}>WhatsApp Us Now</a>
        <a href="#packages" style={{ background: "transparent", color: "#fff", padding: "14px 32px", borderRadius: 2, fontSize: 14, fontWeight: 400, textDecoration: "none", letterSpacing: "0.06em", display: "inline-block", border: "1px solid rgba(255,255,255,0.4)" }}>View Packages</a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{ background: "#050505", padding: "4rem 4rem 2rem", borderTop: "1px solid rgba(107,92,231,0.15)" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1.8fr 1fr 1fr 1fr", gap: "3rem", marginBottom: "3rem" }}>
        <div>
          <img src={DARK_LOGO} alt="Obsid Works" style={{ height: 60, width: "auto", marginBottom: "0.75rem", display: "block" }} />
          <div style={{ fontSize: 7, letterSpacing: "0.3em", color: "rgba(255,255,255,0.2)", marginBottom: "1.25rem", textTransform: "uppercase", fontFamily: "sans-serif" }}>Powered by Precision · Johannesburg, SA</div>
          <div style={{ fontSize: 13, color: "rgba(255,255,255,0.28)", lineHeight: 1.7, maxWidth: 200, fontWeight: 300, fontFamily: "sans-serif" }}>Premium web invitations and animated video invites for every South African event. Rare by design. Remembered forever.</div>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: "1.25rem" }}>
            {["WhatsApp","Facebook","TikTok","Instagram"].map(s => (
              <a key={s} href="#" style={{ background: "rgba(107,92,231,0.1)", border: "1px solid rgba(107,92,231,0.2)", color: COLORS.purpleLt, fontSize: 11, padding: "5px 11px", borderRadius: 2, textDecoration: "none", fontWeight: 500, letterSpacing: "0.05em", fontFamily: "sans-serif" }}>{s}</a>
            ))}
          </div>
        </div>
        {[
          { h: "Quick Links", links: ["Home","All Events","Packages & Pricing","How to Order","Add-ons","Earn R100","Partner with Us"] },
          { h: "Our Services", links: ["Web Invitations","Animated Videos","Funeral Packages","Zulu Ceremonies","Wedding Invites","21st Birthdays","All Add-ons"] },
          { h: "Contact Us", links: ["📞 071 725 1040","✉️ obsidworks@gmail.com","📍 Johannesburg, Gauteng","🌍 Serving all of SA","⏰ Mon–Sat 8am–8pm","💳 EFT · SnapScan · Capitec"] },
        ].map(col => (
          <div key={col.h}>
            <div style={{ fontSize: 10, letterSpacing: "0.2em", color: COLORS.purpleLt, fontWeight: 700, marginBottom: "1.1rem", textTransform: "uppercase", fontFamily: "sans-serif" }}>{col.h}</div>
            {col.links.map(l => {
              const href = l.includes("071 725 1040") ? "tel:0717251040" : l.includes("obsidworks@gmail.com") ? "mailto:obsidworks@gmail.com" : "#";
              return <a key={l} href={href} style={{ display: "block", fontSize: 13, color: "rgba(255,255,255,0.28)", textDecoration: "none", marginBottom: 9, fontWeight: 300, fontFamily: "sans-serif" }}>{l}</a>;
            })}
          </div>
        ))}
      </div>
      {/* Stats bar */}
      <div style={{ display: "flex", gap: "3rem", flexWrap: "wrap", padding: "1.5rem 0", borderTop: "1px solid rgba(255,255,255,0.05)", borderBottom: "1px solid rgba(255,255,255,0.05)", marginBottom: "2rem" }}>
        {[["50+","Event Types"],["3hr","Rush Delivery"],["R100","Referral Reward"],["48hr","Standard Delivery"],["100%","SA Owned"]].map(([n, l]) => (
          <div key={l}>
            <div style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: 22, color: COLORS.purpleLt, fontWeight: 400, lineHeight: 1 }}>{n}</div>
            <div style={{ fontSize: 9, letterSpacing: "0.12em", color: "rgba(255,255,255,0.2)", marginTop: 2, textTransform: "uppercase", fontFamily: "sans-serif" }}>{l}</div>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
        <div style={{ fontSize: 12, color: "rgba(255,255,255,0.15)", fontFamily: "sans-serif" }}>© 2025 Obsid Works · Johannesburg, South Africa · All rights reserved</div>
        <div style={{ display: "flex", gap: "1.5rem" }}>
          {["Terms & Conditions","Privacy Policy","Refund Policy"].map(l => <a key={l} href="#" style={{ fontSize: 12, color: "rgba(255,255,255,0.2)", textDecoration: "none", fontFamily: "sans-serif" }}>{l}</a>)}
        </div>
        <div style={{ fontSize: 12, color: "rgba(107,92,231,0.5)", fontStyle: "italic", fontFamily: "'Playfair Display',Georgia,serif" }}>Powered by Precision.</div>
      </div>
    </footer>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────
export default function App() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="app">
      <Nav scrolled={scrolled} />
      <Hero />
      <Marquee />
      <Events />
      <Packages />
      <FuneralBand />
      <HowItWorks />
      <Addons />
      <Referral />
      <Partners />
      <CTA />
      <Footer />
    </div>
  );
}
