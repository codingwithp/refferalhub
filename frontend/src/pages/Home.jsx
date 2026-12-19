import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaArrowDown,
  FaArrowRight,
  FaArrowUpRightFromSquare,
  FaBars,
  FaCalendarDays,
  FaClock,
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaLocationDot,
  FaWhatsapp,
  FaXmark,
  FaXTwitter,
} from "react-icons/fa6";
import { A11y, Keyboard, Navigation, Scrollbar } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/scrollbar";
import "swiper/css/navigation";
import "../PHome.css";

const storyUrl =
  "https://www.canva.com/design/DAE38ucESNo/TWCbEXipw3qf5v7Ie8H8mw/view?website=&utm_source=canva&utm_medium=website&utm_campaign=weightloss#4:prasanna-acharya";
const emailUser = "prasannawlf";
const emailDomain = "weightlossfactory.com";
const email = `${emailUser}@${emailDomain}`;
const location = "Gubbalala, Bangalore";
const socialLinks = [
  {
    label: "Facebook",
    url: "https://www.facebook.com/prasannac.acharya/",
    Icon: FaFacebookF,
  },
  {
    label: "Instagram",
    url: "https://www.instagram.com/health_fit_weight_loss_coach/",
    Icon: FaInstagram,
  },
  { label: "X", url: "https://x.com/fitness4ucoach", Icon: FaXTwitter },
  {
    label: "WhatsApp",
    url: "https://api.whatsapp.com/send/?phone=917892545499&text=Hi&type=phone_number&app_absent=0",
    Icon: FaWhatsapp,
  },
  {
    label: "Find the Nutrition Club on Google Maps",
    url: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location)}`,
    Icon: FaLocationDot,
  },
];

function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="home-page" id="home">
      <header className="wlf-header">
        <nav className="wlf-container wlf-nav" aria-label="Main navigation">
          <a className="wlf-brand" href="#home" onClick={closeMenu}>
            <img src="/logo.jpeg" alt="" width="48" height="48" />
            <span>
              <strong>Weight Loss Factory</strong>
              <small>Nutrition &amp; wellness</small>
            </span>
          </a>
          <button
            className="wlf-menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="home-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <FaXmark aria-hidden="true" /> : <FaBars aria-hidden="true" />}
          </button>
          <div
            className="wlf-nav-links"
            id="home-navigation"
            data-open={menuOpen}
            onKeyDown={(event) => {
              if (event.key === "Escape") closeMenu();
            }}
          >
            <a href="#gallery" onClick={closeMenu}>Success Stories</a>
            <Link to="/career" onClick={closeMenu}>Career &amp; Franchise</Link>
            <Link to="/referral" onClick={closeMenu}>Refer &amp; Earn</Link>
            <a className="wlf-nav-contact" href="#contact" onClick={closeMenu}>Contact Us</a>
          </div>
        </nav>
      </header>

      <main>
        <section className="wlf-container wlf-hero" aria-labelledby="hero-title">
          <div className="wlf-hero-copy">
            <p className="wlf-eyebrow">Personalized nutrition &amp; wellness</p>
            <h1 id="hero-title">Transform your life, <em>naturally.</em></h1>
            <p className="wlf-intro">
              Build healthier habits with personalized nutrition guidance,
              regular follow-ups, and ongoing support.
            </p>
            <div className="wlf-hero-actions">
              <a className="wlf-button" href="#gallery">
                Explore Success Stories <FaArrowDown aria-hidden="true" />
              </a>
              <a className="wlf-text-link" href="#contact">
                Get in touch <FaArrowRight aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="wlf-hero-art">
            <img src="/logo.jpeg" alt="Weight Loss Factory — Best Version of You" width="600" height="600" />
          </div>
        </section>

        <section className="wlf-stories" id="gallery" aria-labelledby="stories-title">
          <div className="wlf-container">
            <div className="wlf-section-heading">
              <h2 id="stories-title">Success Stories</h2>
              <p>Real transformations from the Weight Loss Factory community.</p>
            </div>
            <Swiper
              className="wlf-gallery"
              aria-label="Transformation photos"
              modules={[A11y, Keyboard, Navigation, Scrollbar]}
              slidesPerView={1.12}
              spaceBetween={12}
              breakpoints={{
                560: { slidesPerView: 2, spaceBetween: 16 },
                880: { slidesPerView: 3, spaceBetween: 20 },
              }}
              keyboard={{ enabled: true }}
              navigation
              scrollbar={{ draggable: true }}
            >
              {Array.from({ length: 9 }, (_, index) => index + 1).map((photo) => (
                <SwiperSlide key={photo}>
                  <div className="wlf-gallery-photo">
                    <img
                      src={`/i${photo}.jpeg`}
                      alt={`Before-and-after transformation photo ${photo}`}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
            <div className="wlf-featured">
              <div>
                <p className="wlf-eyebrow">Featured success story</p>
                <h3>Prasanna Acharya</h3>
              </div>
              <div className="wlf-featured-actions">
                <a className="wlf-button" href={storyUrl} target="_blank" rel="noopener noreferrer">
                  View Prasanna’s story <FaArrowUpRightFromSquare aria-hidden="true" />
                </a>
                <a className="wlf-text-link" href="https://canva.link/z02syh3fs3o2y8v" target="_blank" rel="noopener noreferrer">
                  Watch more stories <FaArrowUpRightFromSquare aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="wlf-container wlf-contact" id="contact" aria-labelledby="contact-title">
          <div className="wlf-section-heading">
            <h2 id="contact-title">Contact Us</h2>
            <p>Connect with the Nutrition Club or join a virtual session.</p>
          </div>
          <div className="wlf-contact-grid">
            <article className="wlf-contact-card">
              <FaCalendarDays aria-hidden="true" />
              <h3>Virtual Consultation</h3>
              <p>Monday–Saturday<br />7:30 AM–8:30 AM</p>
            </article>
            <article className="wlf-contact-card">
              <FaClock aria-hidden="true" />
              <h3>Information Session</h3>
              <p>6:00 PM–6:30 PM<br />Special appointments available</p>
            </article>
            <article className="wlf-contact-card">
              <FaLocationDot aria-hidden="true" />
              <h3>Nutrition Club</h3>
              <p>{location}<br />Virtual sessions on Zoom</p>
            </article>
            <article className="wlf-contact-card">
              <FaEnvelope aria-hidden="true" />
              <h3>Prasanna Acharya</h3>
              <p>
                <a href="tel:+917892545499">+91 78925 45499</a><br />
                <a href={`mailto:${email}`}>{emailUser}@<wbr />{emailDomain}</a>
              </p>
            </article>
          </div>
        </section>
      </main>

      <footer className="wlf-footer">
        <div className="wlf-container wlf-footer-inner">
          <div>
            <strong>Weight Loss Factory</strong>
            <p>© 2026 Weight Loss Factory</p>
          </div>
          <div className="wlf-socials">
            {socialLinks.map(({ label, url, Icon }) => (
              <a key={label} href={url} aria-label={label} target="_blank" rel="noopener noreferrer">
                <Icon aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;
