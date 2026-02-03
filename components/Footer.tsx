'use client';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Company Info */}
          <div className="footer-column">
            <h3 className="footer-logo">
              <span className="logo-text">DevPhija</span>
              <span className="logo-ext"> NotBooks</span>
            </h3>
            <p className="footer-description">
              Professional web design and development services. Creating stunning digital experiences for businesses worldwide.
            </p>
            <div className="social-links">
              <a href="#" className="social-link" aria-label="Facebook">📘</a>
              <a href="#" className="social-link" aria-label="Twitter">🐦</a>
              <a href="#" className="social-link" aria-label="Instagram">📷</a>
              <a href="#" className="social-link" aria-label="LinkedIn">💼</a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-column">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#home">E-Books</a></li>
              <li><a href="#portfolio">Portfolio</a></li>
              <li><a href="#services">Services</a></li>
            </ul>
          </div>

          {/* Services */}
          <div className="footer-column">
            <h4 className="footer-heading">Services</h4>
            <ul className="footer-links">
              <li><a href="#services">Web Design</a></li>
              <li><a href="#services">Mobile Design</a></li>
              <li><a href="#services">PHIJA Optimization</a></li>
              <li><a href="#services">Web Hosting</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-column">
            <h4 className="footer-heading">Contact</h4>
            <ul className="footer-contact">
              <li>📧 infoadmin@marketnotbooks.com</li>
              <li>facebook Page @OhphijaCoding</li>
              <li>📞 +1 (66) 488-7777</li>
              <li>📍 899 Market Street, Web City</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom font-bold text-2xl">
          <p className="copyright">
            © {currentYear} Welcome to  Phija Marketing Notbooks Shopping Online. All rights reserved.
          </p>
          <div className="footer-bottom-links">
            <a href="#privacy">Privacy Policy</a>
            <span className="separator">•</span>
            <a href="#terms">Terms of Service</a>
          </div>
        </div>
      </div>

      <style jsx>{`
        .footer {
          background: linear-gradient(135deg, var(--brand-maroon) 0%, var(--brand-maroon-dark) 100%);
          color: var(--white);
          padding: 4rem 0 2rem;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1fr;
          gap: 3rem;
          margin-bottom: 3rem;
        }

        .footer-column {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .footer-logo {
          font-family: var(--font-display);
          font-size: 1.75rem;
          font-weight: 700;
          margin-bottom: 0.5rem;
        }

        .logo-text {
          color: var(--white);
        }

        .logo-ext {
          color: var(--brand-orange);
        }

        .footer-description {
          color: rgba(255, 255, 255, 0.8);
          font-size: 0.9375rem;
          line-height: 1.6;
          margin-bottom: 1rem;
        }

        .social-links {
          display: flex;
          gap: 1rem;
        }

        .social-link {
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 50%;
          font-size: 1.25rem;
          transition: all var(--transition-normal);
          text-decoration: none;
        }

        .social-link:hover {
          background: var(--brand-orange);
          transform: translateY(-4px);
        }

        .footer-heading {
          font-family: var(--font-display);
          font-size: 1.125rem;
          font-weight: 700;
          color: var(--white);
          margin-bottom: 0.5rem;
        }

        .footer-links,
        .footer-contact {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .footer-links a,
        .footer-contact li {
          color: rgba(255, 255, 255, 0.8);
          text-decoration: none;
          font-size: 0.9375rem;
          transition: color var(--transition-fast);
        }

        .footer-links a:hover {
          color: var(--brand-orange-light);
          padding-left: 4px;
        }

        .footer-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 2rem;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
        }

        .copyright {
          color: rgba(255, 255, 255, 0.7);
          font-size: 0.875rem;
        }

        .footer-bottom-links {
          display: flex;
          gap: 1rem;
          align-items: center;
        }

        .footer-bottom-links a {
          color: rgba(255, 255, 255, 0.7);
          text-decoration: none;
          font-size: 0.875rem;
          transition: color var(--transition-fast);
        }

        .footer-bottom-links a:hover {
          color: var(--brand-orange-light);
        }

        .separator {
          color: rgba(255, 255, 255, 0.3);
        }

        @media (max-width: 1024px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr;
            gap: 2rem;
          }
        }

        @media (max-width: 768px) {
          .footer {
            padding: 3rem 0 1.5rem;
          }

          .footer-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
            margin-bottom: 2rem;
          }

          .footer-bottom {
            flex-direction: column;
            gap: 1rem;
            text-align: center;
          }
        }
      `}</style>
    </footer>
  );
}
