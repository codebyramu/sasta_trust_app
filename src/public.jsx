import { pageLayers } from './page-layers';
import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Download,
  HandHeart,
  MapPin,
  Phone,
  Mail,
  ReceiptText,
  Users,
  Utensils,
  Landmark,
  Footprints,
  HeartHandshake,
  X,
  Expand,
  Heart,
  Droplets,
} from 'lucide-react';
import {
  allEvents,
  allMedia,
  displayDate,
  sendMail,
  localDate,
  plainText,
} from './data';
import {
  More,
  Page,
  RecordState,
  office,
  trustBoard,
  programmes,
  useRecords,
} from './shared';

const HERO_PHOTO = '/videos/anna-prasadam-volunteers-poster.jpg';
const ABOUT_PHOTO = '/videos/anna-prasadam-serving-poster.jpg';
const serviceIcons = [Utensils, Landmark, Footprints, HeartHandshake];
const visitorLinks = [
  [
    HandHeart,
    'Make a contribution',
    'Support meals, pilgrim assistance, and temple care along the route.',
    '/donations',
    'Donate via UPI',
  ],
  [
    ReceiptText,
    'Find a receipt',
    'Look up official contribution receipts issued against your email.',
    '/receipts',
    'View my receipts',
  ],
  [
    Users,
    'Volunteer with us',
    'Get in touch with the trust office about helping at the seva camp.',
    '/contact?subject=Volunteering',
    'Enquire now',
  ],
];

export function Home() {
  const events = useRecords(allEvents);
  const next = (events.data || [])
    .filter((item) => item.date >= localDate())
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 3);
  return pageLayers(
    'Home',
    <>
      <section className="intro">
        <div className="wrap intro-grid">
          <div className="intro-text">
            <div className="intro-headline">
              <p className="eyeline">
                <i
                  className="eyeline-rule"
                  aria-label="Accent line"
                  aria-hidden="true"
                />
                Sabarimala pilgrim services
              </p>
              <h1>
                Pilgrim care at
                <br />
                Azhudha River
              </h1>
            </div>
            <div className="intro-summary">
              <p>
                Free meals, clean drinking water, and on-ground assistance for
                pilgrims travelling the Sabarimala route in Kerala.
              </p>
              <div className="intro-actions">
                <Link className="btn" to="/services">
                  Explore our services <ArrowRight size={16} />
                </Link>
                <Link className="btn secondary" to="/donations">
                  <Heart size={15} /> Make a donation
                </Link>
              </div>
            </div>
            <ul className="intro-pillars" aria-label="Core camp services">
              <li>
                <Utensils size={15} />
                <span>Anna Prasadam</span>
              </li>
              <li>
                <Droplets size={15} />
                <span>Drinking water</span>
              </li>
              <li>
                <MapPin size={15} />
                <span>Azhudha River, Kerala</span>
              </li>
            </ul>
          </div>
          <figure className="lead-photo">
            <img
              src={HERO_PHOTO}
              fetchpriority="high"
              alt="Volunteers serving food to pilgrims at the camp"
            />
            <figcaption>
              <MapPin size={14} /> Azhudha River Seva Camp, Kerala
            </figcaption>
          </figure>
        </div>
      </section>
      <section className="wrap visitor">
        <div className="section-title">
          <div>
            <p className="section-kicker">How we can help</p>
            <h2>Visitor services</h2>
          </div>
          <More to="/services">All seva programmes</More>
        </div>
        <div className="visitor-grid">
          {visitorLinks.map(([Icon, title, desc, path, cta]) => (
            <Link className="service-card" key={path} to={path}>
              <div className="card-body">
                <div className="card-icons">
                  <span>
                    <Icon size={21} strokeWidth={1.7} />
                  </span>
                </div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
              <div className="card-foot">
                <span>{cta}</span>
                <ArrowRight size={15} />
              </div>
            </Link>
          ))}
        </div>
      </section>
      <div className="information">
        <div className="wrap info-grid">
          <section className="info-panel">
            <div className="section-title">
              <h2>Upcoming events</h2>
              <More to="/events">Event calendar</More>
            </div>
            <RecordState records={events}>
              {next.length ? (
                <div className="event-stack">
                  {next.map((item) => (
                    <Link
                      key={item.id}
                      to={'/occasion/' + item.id}
                      className="event-line"
                    >
                      <span className="event-icon">
                        <CalendarDays size={18} />
                      </span>
                      <span className="event-copy">
                        <small>
                          {displayDate(item.date)}
                          {item.category ? ' · ' + item.category : ''}
                        </small>
                        <b>{item.name}</b>
                        {item.description && (
                          <em>{plainText(item.description).slice(0, 95)}</em>
                        )}
                      </span>
                      <ChevronRight size={16} />
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="status status-empty">
                  <p>
                    No upcoming occasions are scheduled yet. Events published in
                    the trust calendar will appear here.
                  </p>
                  <More to="/events">Browse past occasions</More>
                </div>
              )}
            </RecordState>
          </section>
          <section className="info-panel info-about">
            <div className="section-title">
              <h2>About the trust</h2>
            </div>
            <Link to="/about" className="founder-badge-preview">
              <img
                src="/founder.jpg"
                alt="Late Sri M S Subramaniam Guru Swamy (Mani Mama)"
                className="founder-avatar"
              />
              <div className="founder-badge-text">
                <small>Guiding inspiration · Late Sri M S Subramaniam (Guru Swamy)</small>
                <strong>Fondly called as Mani Mama</strong>
                <span>Founded in 2024 by Mrs. S Jayalakshmi &amp; Disciples</span>
              </div>
            </Link>
            <p className="about-lead">
              Continuing the sacred vision of Late Sri M S Subramaniam (Guru Swamy / Mani Mama),
              Sasta Trust was founded in 2024 by Mrs. S Jayalakshmi along with disciples Venu Swamy,
              Raja Swamy, and CKS Swamy to serve pilgrims with Anna Prasadam and care along the traditional
              Sabarimala route at Azhudha River.
            </p>
            <div className="about-meta">
              <div>
                <small>Camp location</small>
                <strong>Azhudha River, Kerala</strong>
              </div>
              <div>
                <small>Trust helpline</small>
                <strong>{office.phone}</strong>
              </div>
            </div>
            <More to="/about">Read about our work</More>
          </section>
        </div>
      </div>
    </>
  );
}

export function About() {
  return pageLayers(
    'About',
    <Page
      title="The trust"
      intro="Sasta Trust brings people together in service along the Sabarimala pilgrimage route."
    >
      <section className="founder-spotlight">
        <div className="founder-card">
          <figure className="founder-portrait">
            <img
              src="/founder.jpg"
              alt="Late Sri M S Subramaniam (Guru Swamy fondly called as Mani Mama)"
            />
            <figcaption>
              <strong>Late M Subramaniam (Guru Swamy)</strong>
              <small>Guiding Spiritual Inspiration</small>
              <span className="founder-subline">
                Founder: Mrs. S Jayalakshmi
              </span>
            </figcaption>
          </figure>
          <div className="founder-copy">
            <p className="eyeline">
              <i className="eyeline-rule" aria-hidden="true" />
              Founding Inspiration &amp; Heritage
            </p>
            <h2>The Heart Behind Sasta Trust</h2>
            <p>
              Sasta Trust was born from the profound spiritual dedication and seva
              of our revered <strong>Late Sri M S Subramaniam (Guru Swamy fondly called as mani mama)</strong>.
              Having walked the arduous pilgrimage paths of Sabarimala over many years,
              he resolved that no devotee should traverse the forest trails thirsty,
              exhausted, or hungry. Under his guidance, the sacred Annadhanam was
              started in a small way by carrying rice, Dhall &amp; jaggery in our own
              irumudi on the banks of Azhudha River enroute traditional trekking path
              to Sabarimala.
            </p>
            <p>
              After the demise of our guruswamy, continuing his sacred vision,
              the disciples <strong>Venu Swamy, Raja Swamy and CKS Swamy</strong> along with{' '}
              <strong>Mrs. S Jayalakshmi</strong> (W/o Late M Subramaniam Guru Swamy)
              founded Sasta Trust in the year 2024 to ensure this charitable mission
              endures, inspiring dozens of volunteer sevaks and families to serve
              pilgrims year after year.
            </p>
            <blockquote>
              "Annadhanam is the purest form of seva — when we feed a walking
              pilgrim, we serve the Divine directly."
            </blockquote>
          </div>
        </div>
      </section>

      <section className="trust-board-section">
        <div className="section-title">
          <div>
            <p className="section-kicker">Leadership &amp; Governance</p>
            <h2>Board of Trustees</h2>
          </div>
          <div className="reg-badge-group">
            <span className="reg-badge">Regd. No. {office.regNo}</span>
            <span className="reg-badge pan-badge">PAN: {office.pan}</span>
            <a className="reg-badge contact-badge" href={office.tel}>
              <Phone size={12} /> {office.phone}
            </a>
            <a className="reg-badge contact-badge" href={'mailto:' + office.email}>
              <Mail size={12} /> {office.email}
            </a>
          </div>
        </div>
        <div className="trust-board-layout">
          <div className="trustee-founder-banner">
            <div className="founder-badge-col">
              <span className="trustee-role">Founder</span>
              <h3>{trustBoard.founder.name}</h3>
              <p>{trustBoard.founder.relation}</p>
            </div>
            <div className="founder-quote-col">
              <span className="reg-badge">Sasta Trust (HYD) · Regd. No. {office.regNo}</span>
            </div>
          </div>
          <div className="trustees-group-label">
            <span>Trustees</span>
          </div>
          <div className="trust-board-grid">
            {trustBoard.trustees.map((t) => (
              <div className="trustee-card" key={t.role + t.name}>
                <span className="trustee-role">{t.role}</span>
                <h3>{t.name}</h3>
                {t.phone ? (
                  <a className="trustee-phone" href={t.tel || 'tel:' + t.phone}>
                    <Phone size={12} style={{ display: 'inline', marginRight: 4 }} />
                    {t.phone}
                  </a>
                ) : (
                  <span className="trustee-phone trustee-phone-muted">Board Trustee</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="split">
        <article className="paper prose">
          <h2>Service at Azhudha River</h2>
          <p>
            Started in a humble way by carrying rice, dhall, and jaggery in personal
            irumudis, the seva has grown into a dedicated camp on the banks of
            Azhudha River along the traditional trekking route to Sabarimala in
            Kerala, serving hot meals and pure drinking water to passing pilgrims.
          </p>
          <h2>Community participation</h2>
          <p>
            Contributions help provide food and supplies, care for heritage
            shrines, and support local families. The trust office connects
            people who want to volunteer with the work at the camp.
          </p>
          <More to="/contact?subject=Volunteering">
            Enquire about volunteering
          </More>
        </article>
        <figure className="page-photo">
          <img
            src={ABOUT_PHOTO}
            alt="Volunteers serving a freshly prepared meal"
          />
          <figcaption>Volunteers serving a freshly prepared meal</figcaption>
        </figure>
      </div>
    </Page>
  );
}

export function Services() {
  return pageLayers(
    'Services',
    <Page
      title="Our services"
      intro="The trust supports pilgrims and local communities through four areas of seva."
    >
      <div className="programme-grid">
        {programmes.map(([title, desc], i) => {
          const Icon = serviceIcons[i];
          return (
            <article
              id={'seva-' + (i + 1)}
              className="paper programme"
              key={title}
            >
              <Icon size={25} />
              <h2>{title}</h2>
              <p>{desc}</p>
              <More to="/donations">Support this service</More>
            </article>
          );
        })}
      </div>
    </Page>
  );
}

function validMediaUrl(source) {
  if (!source) return null;
  try {
    const parsed = new URL(source, window.location.origin);
    return ['http:', 'https:'].includes(parsed.protocol) ? parsed.href : null;
  } catch {
    return null;
  }
}

export function Gallery() {
  const records = useRecords(allMedia);
  const [selected, setSelected] = useState(0);
  const ref = useRef(null);
  const items = (records.data || [])
    .map((row) => {
      const url = validMediaUrl(row.url);
      if (!url || /\.(mp4|webm|mov)$/i.test(new URL(url).pathname)) return null;
      const caption = row.occasions?.name
        ? `${row.occasions.name}${row.occasions.date ? ' · ' + displayDate(row.occasions.date) : ''}`
        : 'Camp photograph';
      return { id: row.id, url, caption, occasionId: row.occasion_id };
    })
    .filter(Boolean);
  const active = items[selected] || items[0];
  function step(by) {
    if (!items.length) return;
    setSelected((i) => (i + by + items.length) % items.length);
  }
  return pageLayers(
    'Gallery',
    <Page
      title="Camp gallery"
      intro="Photographs published from trust occasions and camp seva."
    >
      <RecordState records={records}>
        {items.length ? (
          <>
            <div className="photo-grid">
              {items.map((item, i) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setSelected(i);
                    ref.current.showModal();
                  }}
                >
                  <img src={item.url} alt={item.caption} loading="lazy" />
                  <span>
                    {item.caption}
                    <Expand size={15} />
                  </span>
                </button>
              ))}
            </div>
            <dialog
              ref={ref}
              aria-label="Enlarged camp photograph"
              onKeyDown={(e) => {
                if (e.key === 'ArrowLeft') step(-1);
                if (e.key === 'ArrowRight') step(1);
              }}
            >
              <button
                className="close"
                onClick={() => ref.current.close()}
                aria-label="Close photograph"
              >
                <X />
              </button>
              {active && (
                <>
                  <img src={active.url} alt={active.caption} />
                  <div className="viewer-bar">
                    <button
                      aria-label="Previous photograph"
                      onClick={() => step(-1)}
                    >
                      <ChevronLeft />
                    </button>
                    <span aria-live="polite">{active.caption}</span>
                    <button
                      aria-label="Next photograph"
                      onClick={() => step(1)}
                    >
                      <ChevronRight />
                    </button>
                  </div>
                </>
              )}
            </dialog>
          </>
        ) : (
          <div className="status status-empty">
            <p>
              No camp photographs are published yet. Media uploaded to events in
              the trust database will appear here automatically.
            </p>
            <More to="/events">View event calendar</More>
          </div>
        )}
      </RecordState>
    </Page>
  );
}

export function Giving() {
  return pageLayers(
    'Giving',
    <Page
      title="Make a donation"
      intro="Contribute to the trust’s pilgrim welfare and community services."
    >
      <div className="split">
        <article className="paper prose">
          <h2>Contribute by UPI</h2>
          <ol className="steps">
            <li>
              Scan the trust’s QR code using your UPI app, or download the image
              and open it in the app.
            </li>
            <li>
              Check the recipient name, enter your contribution, and confirm the
              payment.
            </li>
            <li>
              Share your name, email, and transaction reference with the trust
              office to request a receipt.
            </li>
          </ol>
          <More to="/contact?subject=Donation%20receipt">
            Request a donation receipt
          </More>
          <hr />
          <h3>Already received a receipt?</h3>
          <p>
            Sign in with the email address you shared when the contribution was
            recorded.
          </p>
          <More to="/receipts">Find my receipts</More>
        </article>
        <section className="paper qr">
          <h2>Trust payment QR</h2>
          <img src="/QRcode/QRCode.png" alt="Sasta Trust UPI payment QR code" />
          <a
            className="btn secondary"
            href="/QRcode/QRCode.png"
            download="Sasta-Trust-UPI.png"
          >
            <Download size={15} />
            Download QR code
          </a>
        </section>
      </div>
    </Page>
  );
}

export function Contact() {
  const subject =
    new URLSearchParams(window.location.search).get('subject') ||
    'General enquiry';
  const [busy, setBusy] = useState(false),
    [notice, setNotice] = useState('');
  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    setBusy(true);
    setNotice('');
    try {
      await sendMail({
        ...values,
        message: values.subject + '\n\n' + values.message,
        seva_interest: values.subject,
      });
      setNotice('Your enquiry has been sent to the trust office.');
      form.reset();
    } catch {
      setNotice(
        'Your enquiry could not be sent. Please use the office email or telephone number below.'
      );
    } finally {
      setBusy(false);
    }
  }
  return pageLayers(
    'Contact',
    <Page
      title="Contact the trust"
      intro="Ask about the camp, volunteering, or a contribution."
    >
      <div className="split">
        <form className="paper form" onSubmit={submit}>
          <h2>Send an enquiry</h2>
          <label>
            Your name
            <input name="from_name" autoComplete="name" required />
          </label>
          <label>
            Email address
            <input
              name="from_email"
              type="email"
              autoComplete="email"
              required
            />
          </label>
          <label>
            Subject
            <select name="subject" defaultValue={subject}>
              {[
                'General enquiry',
                'Volunteering',
                'Donation receipt',
                'Pilgrim services',
              ].map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
          <label>
            Message
            <textarea name="message" rows="4" required />
          </label>
          <button className="btn" type="submit" disabled={busy}>
            {busy ? 'Sending…' : 'Send enquiry'}
            <ArrowRight size={16} />
          </button>
          {notice && <p role="status">{notice}</p>}
        </form>
        <aside className="paper contacts">
          <h2>Registered office</h2>
          <address className="contact-address">
            <strong>{office.name}</strong>
            <span>G-04, Sai Nilayam Apartments,</span>
            <span>Seetharam Nagar, RK Puram Post,</span>
            <span>Hyderabad - 500 056, Telangana.</span>
          </address>
          <div className="contact-badges">
            <span className="badge-pill">Regd. No. {office.regNo}</span>
            <span className="badge-pill">PAN: {office.pan}</span>
          </div>

          <h2>Direct communication</h2>
          <a href={'mailto:' + office.email}>
            <Mail size={17} />
            {office.email}
          </a>
          <a href={office.tel}>
            <Phone size={17} />
            {office.phone}
          </a>

          <h2>Pilgrim seva camp</h2>
          <span>
            <MapPin size={17} />
            {office.campAddress}
          </span>
        </aside>
      </div>
    </Page>
  );
}
