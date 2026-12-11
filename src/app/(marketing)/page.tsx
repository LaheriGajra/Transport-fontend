import Link from "@/components/ui/Link";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { motion } from "framer-motion";
import {
  ArrowRight, ArrowUpRight, BadgeCheck, Check, ChevronRight, CircleHelp,
  ClipboardCheck, FileText, MapPin, Navigation, PackageCheck, ReceiptText,
  Route, ShieldCheck, Truck, Wallet,
} from "lucide-react";

const steps = [
  { n: "01", icon: FileText, title: "Create the LR", copy: "Record the load, parties, freight and vehicle details once. Print a clean bilty whenever you need it." },
  { n: "02", icon: Navigation, title: "Move with clarity", copy: "Give your team one place to check the trip, driver, route and latest movement update." },
  { n: "03", icon: PackageCheck, title: "Close the delivery", copy: "Mark delivery, keep proof close to the trip and move straight into freight billing." },
];

function RouteCanvas() {
  return <div className="route-canvas" aria-label="Illustrated live route from Mumbai to Pune">
    <div className="route-map-label"><span className="route-live-dot" /> LIVE FLEET VIEW <span className="route-date">TODAY · 12:40 PM</span></div>
    <svg viewBox="0 0 680 390" preserveAspectRatio="none" className="route-svg" aria-hidden="true">
      <path d="M-20 100 C90 68 96 164 196 152 S300 75 382 123 467 233 550 210 624 168 710 196" className="road-line" />
      <path d="M-20 100 C90 68 96 164 196 152 S300 75 382 123 467 233 550 210 624 168 710 196" className="route-line" />
      <path d="M58 317 C141 258 177 270 247 231 S371 247 425 303 516 315 690 275" className="road-line" />
      <path d="M58 317 C141 258 177 270 247 231 S371 247 425 303 516 315 690 275" className="road-dash" />
      <circle cx="108" cy="123" r="10" className="route-origin" /><circle cx="550" cy="210" r="10" className="route-destination" />
      <circle cx="108" cy="123" r="20" className="route-halo" /><circle cx="550" cy="210" r="20" className="route-halo teal" />
    </svg>
    <div className="route-city origin"><small>ORIGIN</small><b>Mumbai</b></div>
    <div className="route-city destination"><small>DESTINATION</small><b>Pune</b></div>
    <motion.div className="route-truck" animate={{ x: [0, 7, 0], y: [0, -4, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}><Truck size={18} /></motion.div>
    <div className="route-distance"><Route size={14} /> 148 km route</div>
    <div className="route-inset"><div className="inset-icon"><Navigation size={15} /></div><div><b>MH 12 AB 4421</b><small>On route · 62 km/h</small></div><span className="inset-status">ON TIME</span></div>
  </div>;
}

function ProductPreview() {
  return <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, delay: .12 }} className="product-preview">
    <div className="preview-topbar"><div className="preview-brand"><span><Truck size={16} /></span><b>transweb</b><i>/ Operations desk</i></div><div className="preview-top-right"><span className="preview-dot" /> All systems active <span className="preview-avatar">AS</span></div></div>
    <div className="preview-body">
      <aside className="preview-nav"><div className="nav-kicker">WORKSPACE</div><div className="nav-item active"><Route size={15} /> Overview</div><div className="nav-item"><FileText size={15} /> Lorry receipts</div><div className="nav-item"><Truck size={15} /> Trips & fleet</div><div className="nav-item"><Wallet size={15} /> Billing</div><div className="preview-nav-bottom"><ShieldCheck size={15} /> Your data stays yours</div></aside>
      <div className="preview-content"><div className="preview-heading"><div><small>TODAY’S OPERATIONS</small><h3>Good afternoon, Anita <span>✳</span></h3><p>Here’s what’s moving across your desk today.</p></div><button type="button" className="preview-action"><span>＋</span> New LR</button></div>
        <div className="metric-row"><div className="metric-card"><span>Active trips</span><b>24</b><small><span className="metric-up">↗ 12%</span> vs last week</small><div className="metric-icon blue"><Truck size={15} /></div></div><div className="metric-card"><span>Deliveries today</span><b>18 <em>/ 22</em></b><small>4 still on the road</small><div className="metric-icon green"><PackageCheck size={15} /></div></div><div className="metric-card"><span>Freight pending</span><b>₹2.4L</b><small>Across 12 invoices</small><div className="metric-icon amber"><ReceiptText size={15} /></div></div></div>
        <div className="preview-lower"><div className="movement-card"><div className="card-heading"><div><b>Live movements</b><small>Keep every trip in view</small></div><span>View all <ChevronRight size={13} /></span></div><RouteCanvas /></div><div className="dispatch-card"><div className="card-heading"><div><b>Today’s dispatch</b><small>Next up from your desk</small></div><span className="trip-count">3</span></div><div className="dispatch-row"><div className="dispatch-icon"><ClipboardCheck size={15} /></div><div><b>LR-24081</b><small>Mumbai <i>→</i> Pune</small></div><span className="dispatch-state moving">In transit</span></div><div className="dispatch-row"><div className="dispatch-icon done"><Check size={15} /></div><div><b>LR-24080</b><small>Surat <i>→</i> Vadodara</small></div><span className="dispatch-state delivered">Delivered</span></div><div className="dispatch-row"><div className="dispatch-icon loading"><ClipboardCheck size={15} /></div><div><b>LR-24079</b><small>Jaipur <i>→</i> Delhi</small></div><span className="dispatch-state preparing">Loading</span></div><div className="dispatch-foot"><BadgeCheck size={14} /> Dispatch is up to date</div></div></div>
      </div>
    </div>
  </motion.div>;
}

export default function HomePage() {
  return <div className="transweb-home">
    <section className="home-hero"><div className="hero-wash" /><div className="hero-grid" />
      <div className="home-hero-inner"><div className="hero-copy">
        <div className="eyebrow"><span className="eyebrow-icon"><Route size={14} /></span> TRANSPORT OPERATIONS, MADE CLEAR</div>
        <h1>Good journeys start with a <span>clear desk.</span></h1>
        <p className="hero-intro">The everyday workspace for Indian transport teams. Create LRs, coordinate trips, follow deliveries and keep freight records together.</p>
        <div className="hero-actions"><Link href="/register"><Button variant="accent" size="lg" className="hero-primary">Set up your transport desk <ArrowUpRight size={17} /></Button></Link><a className="hero-secondary" href="#how-it-works">See how it works <ArrowRight size={16} /></a></div>
        <div className="hero-reassurance"><span><Check size={14} /> Made for Indian transport workflows</span><span><Check size={14} /> Easy to start, easy to follow</span></div>
        <div className="hero-mini-proof"><div className="proof-avatars"><i>A</i><i>R</i><i>M</i></div><div><b>A calmer day at the transport desk</b><small>From first booking to final delivery</small></div></div>
      </div><div className="hero-product"><ProductPreview /><div className="preview-float-note"><span><PackageCheck size={17} /></span><div><b>Delivery confirmed</b><small>Proof saved with the trip</small></div></div></div></div>
      <div className="hero-bottom-line"><span>ONE CONNECTED WORKSPACE</span><div /><span>BOOKING <b>→</b> DISPATCH <b>→</b> DELIVERY <b>→</b> BILLING</span></div>
    </section>

    <section className="home-capabilities" id="features"><div className="capability-inner"><div className="capability-lead"><span className="section-overline">BUILT AROUND YOUR WORK</span><b>Every detail has a place.</b></div><div className="capability-item"><span className="cap-icon"><FileText size={17} /></span><div><b>Transport documents</b><small>LR · Bilty · POD</small></div></div><div className="capability-item"><span className="cap-icon"><Navigation size={17} /></span><div><b>Movement visibility</b><small>Dispatch · Trips · Fleet</small></div></div><div className="capability-item"><span className="cap-icon"><ReceiptText size={17} /></span><div><b>Office control</b><small>Billing · Parties · Ledgers</small></div></div></div></section>

    <section id="how-it-works" className="home-workflow"><div className="home-section-inner"><Reveal className="section-heading"><span className="section-overline">A SIMPLE, CONNECTED FLOW</span><h2>From booking to delivery.<br /><span>Nothing gets lost in between.</span></h2><p>Bring the important details into one rhythm, so your office and the road stay on the same page.</p></Reveal><div className="workflow-grid">{steps.map(({ n, icon: Icon, title, copy }) => <Reveal key={n}><article className="workflow-card"><div className="workflow-card-top"><span className="workflow-icon"><Icon size={19} /></span><small>{n} / 03</small></div><h3>{title}</h3><p>{copy}</p><div className="workflow-rule" /><span className="workflow-tag">{n === "01" ? "BOOK WITH CONFIDENCE" : n === "02" ? "KNOW WHAT’S MOVING" : "CLOSE THE LOOP"}</span></article></Reveal>)}</div></div></section>

    <section className="home-benefits"><div className="benefits-inner"><div className="benefits-copy"><span className="section-overline">MADE FOR THE REAL WORK</span><h2>Less chasing.<br /><span>More moving.</span></h2><p>When the office is busy, the right detail should be easy to find. Transweb keeps each trip’s paperwork, people and progress close together.</p><Link href="/features" className="text-link">Explore the transport desk <ArrowRight size={16} /></Link></div><div className="benefits-list"><article><span><FileText size={18} /></span><div><b>Find any LR in a moment</b><small>Search and reprint without digging through files.</small></div><ChevronRight size={17} /></article><article><span><MapPin size={18} /></span><div><b>Know what needs attention</b><small>See trip status and delivery updates in context.</small></div><ChevronRight size={17} /></article><article><span><Wallet size={18} /></span><div><b>Keep freight records connected</b><small>Carry details from the load through billing.</small></div><ChevronRight size={17} /></article><article><span><CircleHelp size={18} /></span><div><b>Get started without the guesswork</b><small>A straightforward workspace for your team.</small></div><ChevronRight size={17} /></article></div></div></section>

    <section className="home-cta"><div className="cta-card"><div className="cta-glow" /><div className="cta-content"><span className="section-overline">YOUR NEXT TRIP STARTS HERE</span><h2>Make room for a<br className="desktop-break" /> better-run day.</h2><p>Set up your transport desk and bring the work into one clear view.</p></div><Link href="/register"><Button variant="accent" size="lg" className="cta-button">Create your desk <ArrowUpRight size={17} /></Button></Link></div></section>
  </div>;
}
