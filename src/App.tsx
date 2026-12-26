
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Menu,
  X,
  Camera,
  Video,
  Image,
  Film,
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  Check,
  Sparkles,
} from "lucide-react";
import "./App.css";

const photoPackages = [
  {
    name: "Basic",
    price: "₦50,000",
    description: "A beautiful introduction to professional photography.",
    features: [
      "1 outfit",
      "5 professionally edited pictures",
      "1 location",
      "Professional lighting and camera setup",
      "High-resolution delivery",
    ],
  },
  {
    name: "Standard",
    price: "₦80,000",
    description: "More variety and creative direction for your portraits.",
    features: [
      "2 outfits",
      "10 edited pictures",
      "1–2 locations",
      "Advanced skin retouching",
      "Creative posing direction",
      "High-resolution delivery",
    ],
  },
  {
    name: "Premium",
    price: "₦120,000",
    description: "Our signature experience for standout portraits.",
    featured: true,
    features: [
      "3 outfits",
      "15 edited pictures",
      "Up to 2 locations",
      "Premium retouching",
      "Creative art direction",
      "Professional lighting",
      "Priority delivery",
    ],
  },
  {
    name: "Ultra",
    price: "₦180,000",
    description: "An exclusive luxury photography experience.",
    features: [
      "4 outfits",
      "25 edited pictures",
      "Up to 3 locations",
      "Luxury skin retouching",
      "Exclusive concepts",
      "Full creative direction",
      "All selected unedited images",
      "Priority delivery",
    ],
  },
];

const weddingPackages = [
  {
    name: "Classic",
    price: "₦250,000",
    description: "Essential wedding memories, beautifully preserved.",
    features: [
      "1 photographer",
      "Coverage of one event",
      "Couple and family portraits",
      "100+ edited photographs",
      "Digital delivery",
      "Online gallery",
    ],
  },
  {
    name: "Standard",
    price: "₦400,000",
    description: "Comprehensive coverage of your special day.",
    features: [
      "2 photographers",
      "Full-day coverage",
      "Bridal and groom preparations",
      "Ceremony and reception",
      "Couple portraits",
      "200+ edited photographs",
      "Online gallery",
    ],
  },
  {
    name: "Premium",
    price: "₦650,000",
    description: "A premium team for your unforgettable celebration.",
    featured: true,
    features: [
      "3 photographers",
      "Full-day coverage",
      "Preparations",
      "Traditional wedding and ceremony highlights",
      "Reception and after-party",
      "250+ edited photographs",
      "Premium retouching",
      "Luxury gallery",
    ],
  },
  {
    name: "Ultra",
    price: "₦950,000",
    description: "Our most complete wedding photography experience.",
    features: [
      "4 photographers and 1 assistant",
      "Comprehensive day coverage",
      "Preparations, ceremony and reception",
      "After-party coverage",
      "Couple portraits",
      "300+ edited photographs",
      "Premium retouching",
      "Luxury album",
      "Private gallery",
      "Priority delivery",
    ],
  },
];

const skills = [
  "Photography",
  "Videography",
  "Video Editing",
  "Creative Media Production",
  "Visual Storytelling",
  "Creative Direction",
  "Cinematography",
  "Photo Editing and Retouching",
  "Media Content Creation",
  "Visual Communication",
  "Event Coverage and Documentation",
  "Creative Concept Development",
];

const photoAddons = [
  ["Extra outfit", "₦10,000"],
  ["Extra edited picture", "₦3,000"],
  ["Extra location", "₦15,000"],
  ["Express delivery", "₦20,000"],
  ["Prints and frames", "Custom pricing"],
];

const weddingAddons = [
  ["Traditional wedding coverage", "₦200,000"],
  ["Pre-wedding session", "₦150,000"],
  ["Engagement coverage", "₦100,000"],
  ["Extra photographer", "₦100,000"],
  ["Luxury album", "From ₦100,000"],
  ["Same-day highlights", "₦75,000"],
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  // BUSINESS CONTACT DETAILS
  const whatsappNumber = "2348102311528";
  const email = "chefolastudio@gmail.com";

  // GENERAL WHATSAPP ENQUIRY
  const bookingMessage = encodeURIComponent(
    "Hello Chef_Ola_Studio, I would like to make an enquiry about your services."
  );

  const bookingLink = `https://wa.me/${whatsappNumber}?text=${bookingMessage}`;

  // INDIVIDUAL PACKAGE WHATSAPP ENQUIRY
  const getBookingLink = (
    category: string,
    pkg: {
      name: string;
      price: string;
      description: string;
      features: string[];
    }
  ) => {
    const message = `
Hello Chef_Ola_Studio,

I am interested in booking a package.

SERVICE: ${category}

PACKAGE: ${pkg.name}

PRICE: ${pkg.price}

DESCRIPTION:
${pkg.description}

PACKAGE INCLUDES:
${pkg.features.map((feature) => `- ${feature}`).join("\n")}

Please let me know the availability and booking process.

Thank you.
    `;

    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  };

  return (
    <div className="site-wrapper">
      {/* NAVIGATION */}
      <nav className="navbar">
        <a href="#home" className="logo" onClick={closeMenu}>
          CHEF<span>_OLA</span> STUDIO
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <div className={`nav-links ${menuOpen ? "active" : ""}`}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#portfolio" onClick={closeMenu}>Portfolio</a>
          <a href="#packages" onClick={closeMenu}>Packages</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>

          <a
            href={bookingLink}
            target="_blank"
            rel="noreferrer"
            className="nav-book"
          >
            Book a Session <ArrowUpRight size={15} />
          </a>
        </div>
      </nav>

      <main>
        {/* HERO */}
        <section className="hero" id="home">
          <div className="hero-overlay" />

          <div className="hero-content">
            <motion.p
              className="eyebrow"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              THE ART OF VISUAL STORYTELLING
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9 }}
            >
              Capturing Moments.
              <br />
              <span>Creating Legacies.</span>
            </motion.h1>

            <motion.p
              className="hero-description"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              We transform moments into timeless visual stories through
              photography, cinematography and creative media production.
            </motion.p>

            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              <a href="#portfolio" className="btn btn-gold">
                Explore Our Work <ArrowUpRight size={17} />
              </a>

              <a href="#about" className="btn btn-outline">
                Discover Our Story
              </a>
            </motion.div>
          </div>

          <div className="hero-bottom">
            <span>PHOTOGRAPHY</span>
            <span>VIDEOGRAPHY</span>
            <span>CREATIVE MEDIA</span>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="intro section-padding">
          <div className="intro-label">01 / OUR PHILOSOPHY</div>

          <div className="intro-content">
            <h2>
              Every moment has a story.
              <span> We make it unforgettable.</span>
            </h2>

            <p>
              At Chef_Ola_Studio, we believe that every frame should mean
              something. We combine creativity, technical excellence and
              intentional storytelling to preserve moments that matter.
            </p>
          </div>
        </section>

        {/* ABOUT */}
        <section className="about section-padding" id="about">
          <div className="section-heading">
            <p className="eyebrow">02 / THE CREATIVE BEHIND THE LENS</p>
            <h2>Meet the <span>Founder.</span></h2>
          </div>

          <div className="about-grid">
            <div className="about-image">
              <img
                src="/images/olamilekan-founder.jpeg"
                alt="Daniel Hamzat Temitayo, founder of Chef Ola Studio"
              />

              <div className="image-caption">
                THE VISION BEHIND THE FRAME
              </div>
            </div>

            <div className="about-text">
              <p className="gold-label">DANIEL HAMZAT TEMITAYO</p>

              <h3>Olamielkan Photography</h3>

              <p>
                Daniel Hamzat Temitayo, creatively known as Olamielkan
                Photography, is a creative professional, visual storyteller
                and the founder of Chef_Ola_Studio.
              </p>

              <p>
                With multidisciplinary experience in photography,
                videography, video editing and creative media production,
                Daniel is passionate about communicating ideas, preserving
                memories and expressing God's message through visual art.
              </p>

              <p>
                His creative journey includes projects and collaborations
                with organisations such as Zohar Fruits and Pro Family Care
                Foundation, as well as creative productions including
                CONFLUENCE 2.0 and His Listening Party 5.0.
              </p>

              <p>
                His approach is built on professionalism, decency, modesty,
                purpose and excellence. Every project is an opportunity to
                create something meaningful and lasting.
              </p>

              <div className="signature">Olamielkan.</div>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="services section-padding" id="services">
          <div className="section-heading centered">
            <p className="eyebrow">03 / WHAT WE DO</p>
            <h2>Our Creative <span>Services.</span></h2>

            <p className="section-description">
              Thoughtfully crafted visual experiences for individuals,
              brands and unforgettable occasions.
            </p>
          </div>

          <div className="services-grid">
            <div className="service-card">
              <Camera size={32} />
              <h3>Photography</h3>

              <p>
                Portraits, events, weddings and creative photography
                designed to preserve your most important moments.
              </p>

              <a href="#packages">
                Explore Packages <ArrowUpRight size={15} />
              </a>
            </div>

            <div className="service-card">
              <Video size={32} />
              <h3>Videography</h3>

              <p>
                Professional video coverage and cinematic visuals that
                communicate your story with emotion and clarity.
              </p>

              <a href="#contact">
                Make an Enquiry <ArrowUpRight size={15} />
              </a>
            </div>

            <div className="service-card">
              <Film size={32} />
              <h3>Video Editing</h3>

              <p>
                Creative editing, colour grading and post-production
                that transform raw footage into polished content.
              </p>

              <a href="#contact">
                Make an Enquiry <ArrowUpRight size={15} />
              </a>
            </div>

            <div className="service-card">
              <Image size={32} />
              <h3>Creative Media</h3>

              <p>
                Visual concepts, creative direction and media content
                that help brands and individuals communicate effectively.
              </p>

              <a href="#contact">
                Make an Enquiry <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </section>

        {/* PORTFOLIO */}
        <section className="portfolio section-padding" id="portfolio">
          <div className="section-heading">
            <p className="eyebrow">04 / SELECTED VISUALS</p>
            <h2>Stories Through <span>Our Lens.</span></h2>

            <p className="section-description">
              A glimpse into the creative world of Chef_Ola_Studio.
            </p>
          </div>

          <div className="portfolio-grid">

            {/* ACTUAL PHOTOGRAPHY WORK */}
            <div className="portfolio-item portfolio-large">
              <img
                src="/images/portrait-work.jpeg"
                alt="Portrait photograph captured by Chef_Ola_Studio"
              />

              <div className="portfolio-overlay">
                <span>01 / PORTRAIT PHOTOGRAPHY</span>
                <h3>Portraits That Tell Stories</h3>
              </div>
            </div>

            {/* OWNER VIDEO */}
            <div className="portfolio-item portfolio-tall portfolio-video">
              <video
                controls
                playsInline
                preload="metadata"
                poster="/images/olamilekan-camera.jpeg"
              >
                <source
                  src="/videos/olamilekan-behind-the-lens.mp4"
                  type="video/mp4"
                />

                Your browser does not support video playback.
              </video>

              <div className="portfolio-video-caption">
                <span>02 / BEHIND THE LENS</span>
                <h3>The Creative Behind the Camera</h3>
              </div>
            </div>

            {/* FOUNDER IMAGE */}
            <div className="portfolio-item">
              <img
                src="/images/olamilekan-founder.jpeg"
                alt="Founder of Chef_Ola_Studio"
              />

              <div className="portfolio-overlay">
                <span>03 / THE VISION</span>
                <h3>The Creative Mind</h3>
              </div>
            </div>

          </div>

          <p className="portfolio-note">
            Every frame tells a story. Every project is an opportunity
            to create something timeless.
          </p>
        </section>

        {/* SKILLS */}
        <section className="skills section-padding">
          <div className="section-heading centered">
            <p className="eyebrow">05 / OUR EXPERTISE</p>
            <h2>Creative Skills & <span>Capabilities.</span></h2>
          </div>

          <div className="skills-list">
            {skills.map((skill) => (
              <div className="skill-item" key={skill}>
                <Check size={15} />
                {skill}
              </div>
            ))}
          </div>
        </section>

        {/* PHOTOGRAPHY PACKAGES */}
        <section className="packages section-padding" id="packages">
          <div className="section-heading centered">
            <p className="eyebrow">06 / INVEST IN YOUR MEMORIES</p>
            <h2>Photography <span>Packages.</span></h2>

            <p className="section-description">
              Choose the experience that best captures your vision.
            </p>
          </div>

          <div className="package-grid">
            {photoPackages.map((pkg) => (
              <div
                className={`package-card ${pkg.featured ? "featured" : ""}`}
                key={pkg.name}
              >
                {pkg.featured && (
                  <div className="popular-label">
                    <Sparkles size={13} />
                    SIGNATURE EXPERIENCE
                  </div>
                )}

                <p className="package-category">
                  LUXURY CAMERA PHOTOGRAPHY
                </p>

                <h3>{pkg.name}</h3>
                <div className="package-price">{pkg.price}</div>

                <p className="package-description">{pkg.description}</p>

                <div className="package-divider" />

                <ul>
                  {pkg.features.map((feature) => (
                    <li key={feature}>
                      <Check size={15} />
                      {feature}
                    </li>
                  ))}
                </ul>

                <a
                  href={getBookingLink("Photography", pkg)}
                  target="_blank"
                  rel="noreferrer"
                  className="package-button"
                >
                  Book This Package <ArrowUpRight size={16} />
                </a>
              </div>
            ))}
          </div>

          <div className="addons">
            <div>
              <p className="eyebrow">OPTIONAL EXTRAS</p>
              <h3>Photography Add-ons</h3>
            </div>

            <div className="addon-list">
              {photoAddons.map(([name, price]) => (
                <div className="addon-row" key={name}>
                  <span>{name}</span>
                  <strong>{price}</strong>
                </div>
              ))}
            </div>
          </div>

          <div className="booking-policy">
            <h3>Photography Booking Policy</h3>

            <ul>
              <li>70% booking deposit is required to secure your session.</li>
              <li>Transportation outside Ibadan is charged separately.</li>
              <li>Prints and frames are available at custom prices.</li>
            </ul>
          </div>
        </section>

        {/* WEDDING PACKAGES */}
        <section className="weddings section-padding">
          <div className="section-heading centered">
            <p className="eyebrow">07 / YOUR DAY. YOUR STORY.</p>
            <h2>Wedding Photography <span>Packages.</span></h2>

            <p className="section-description">
              Because your special day deserves to be remembered beautifully.
            </p>
          </div>

          <div className="package-grid">
            {weddingPackages.map((pkg) => (
              <div
                className={`package-card ${pkg.featured ? "featured" : ""}`}
                key={pkg.name}
              >
                {pkg.featured && (
                  <div className="popular-label">
                    <Sparkles size={13} />
                    RECOMMENDED
                  </div>
                )}

                <p className="package-category">WEDDING PHOTOGRAPHY</p>

                <h3>{pkg.name}</h3>
                <div className="package-price">{pkg.price}</div>

                <p className="package-description">{pkg.description}</p>

                <div className="package-divider" />

                <ul>
                  {pkg.features.map((feature) => (
                    <li key={feature}>
                      <Check size={15} />
                      {feature}
                    </li>
                  ))}
                </ul>

                <a
                  href={getBookingLink("Wedding Photography", pkg)}
                  target="_blank"
                  rel="noreferrer"
                  className="package-button"
                >
                  Enquire About This Package <ArrowUpRight size={16} />
                </a>
              </div>
            ))}
          </div>

          <div className="addons">
            <div>
              <p className="eyebrow">MAKE IT EXTRA SPECIAL</p>
              <h3>Wedding Add-ons</h3>
            </div>

            <div className="addon-list">
              {weddingAddons.map(([name, price]) => (
                <div className="addon-row" key={name}>
                  <span>{name}</span>
                  <strong>{price}</strong>
                </div>
              ))}
            </div>
          </div>

          <div className="booking-policy">
            <h3>Wedding Booking Policy</h3>

            <ul>
              <li>70% deposit is required to secure your wedding date.</li>
              <li>Balance must be paid before the event.</li>
              <li>
                Transportation and accommodation outside Ibadan are charged
                separately.
              </li>
              <li>Final delivery timeline will be stated in the contract.</li>
              <li>Customized packages are available on request.</li>
            </ul>
          </div>
        </section>

        {/* QUOTE */}
        <section className="quote-section">
          <div className="quote-content">
            <p className="eyebrow">THE CHEF_OLA EXPERIENCE</p>

            <h2>
              Not just photographs.
              <br />
              <span>Memories that live forever.</span>
            </h2>

            <a href="#contact" className="btn btn-gold">
              Let's Create Something Beautiful <ArrowUpRight size={17} />
            </a>
          </div>
        </section>

        {/* CONTACT */}
        <section className="contact section-padding" id="contact">
          <div className="section-heading">
            <p className="eyebrow">08 / LET'S CONNECT</p>
            <h2>Let's Tell Your <span>Story.</span></h2>

            <p className="section-description">
              Have a project, event or creative idea? We would love to hear
              from you.
            </p>
          </div>

          <div className="contact-grid">
            <div className="contact-info">
              <div className="contact-item">
                <div className="contact-icon">
                  <Phone />
                </div>

                <div>
                  <span>PHONE / WHATSAPP</span>
                  <a
                    href={bookingLink}
                    target="_blank"
                    rel="noreferrer"
                    className="contact-email"
                  >
                    Chat with us on WhatsApp
                  </a>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">
                  <Mail />
                </div>

                <div>
                  <span>EMAIL</span>
                  <a
                    href={`mailto:${email}`}
                    className="contact-email"
                  >
                    {email}
                  </a>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">
                  <MapPin />
                </div>

                <div>
                  <span>LOCATION</span>
                  <p>Ibadan, Nigeria</p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">
                  <span className="instagram-symbol">@</span>
                </div>

                <div>
                  <span>INSTAGRAM</span>
                  <p>Follow our creative journey</p>
                </div>
              </div>
            </div>

            <div className="contact-card">
              <p className="eyebrow">START A CONVERSATION</p>

              <h3>Ready to create something timeless?</h3>

              <p>
                Reach out to discuss your photography, videography or
                creative media project.
              </p>

              <a
                href={bookingLink}
                target="_blank"
                rel="noreferrer"
                className="btn btn-gold"
              >
                Enquire on WhatsApp <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="logo">
          CHEF<span>_OLA</span> STUDIO
        </a>

        <p>Capturing Moments. Creating Legacies.</p>

        <a
          href={`mailto:${email}`}
          className="contact-email"
        >
          {email}
        </a>

        <div className="footer-line" />

        <p className="copyright">
          © {new Date().getFullYear()} Chef_Ola_Studio. All rights reserved.
        </p>

        <a href="#home" className="back-top">
          BACK TO TOP ↑
        </a>
      </footer>
    </div>
  );
}

export default App;
