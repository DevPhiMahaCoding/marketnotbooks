'use client';

export default function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="container">
        <div className="hero-content">
          {/* Decorative Elements */}
          <div className="decorative-elements">
            <div className="cloud cloud-1 animate-float"></div>
            <div className="cloud cloud-2 animate-float delay-1"></div>
            <div className="cloud cloud-3 animate-float delay-2"></div>
            <div className="butterfly butterfly-1"></div>
            <div className="butterfly butterfly-2"></div>
          </div>

          {/* Main Logo Badge */}
          <div className="logo-badge animate-pulse">
            <div className="badge-circle">
              <span className="badge-text">PHIJA</span>
            </div>
          </div>

          {/* Brand Name */}
          <h1 className="brand-name animate-fade-in">
            <span className="brand-web"> WEB</span>
            <span className="brand-print"> HIJA</span>
            <span className="brand-ext"> MARKETING NOTBOOKS ONLINE</span>
          </h1>

          {/* Service Tags */}
          <div className="service-tags font-semibold">
            <div className="tag-bubble tag-1 animate-slide-in-left">Source</div>
            <div className="tag-bubble tag-2 animate-slide-in-right delay-1">Galerie</div>
            <div className="tag-bubble tag-3 animate-slide-in-left delay-2">Design</div>
            <div className="tag-bubble tag-4 animate-slide-in-right delay-3">Multimedia</div>
            <div className="tag-bubble tag-5 animate-slide-in-left delay-4">Printing</div>
            <div className="tag-bubble tag-7 animate-slide-in-left delay-6">Hosting</div>
          </div>

          {/* Sketch Elements */}
          <div className="sketch-elements">
            <div className="sketch sketch-1">✏️</div>
            <div className="sketch sketch-2">📐</div>
            <div className="sketch sketch-3">🎨</div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .hero-section {
          position: relative;
          background: linear-gradient(180deg, #B0E0E6 0%, #87CEEB 50%, #6BB6D6 100%);
          min-height: 70vh;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          padding: 4rem 0;
        }

        .hero-content {
          position: relative;
          text-align: center;
          z-index: 2;
        }

        /* Decorative Clouds */
        .decorative-elements {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
        }

        .cloud {
          position: absolute;
          background: rgba(255, 255, 255, 0.6);
          border-radius: 100px;
          opacity: 0.7;
        }

        .cloud::before,
        .cloud::after {
          content: '';
          position: absolute;
          background: rgba(255, 255, 255, 0.6);
          border-radius: 100px;
        }

        .cloud-1 {
          width: 100px;
          height: 40px;
          top: 10%;
          left: 10%;
        }

        .cloud-1::before {
          width: 50px;
          height: 50px;
          top: -25px;
          left: 10px;
        }

        .cloud-1::after {
          width: 60px;
          height: 40px;
          top: -20px;
          right: 10px;
        }

        .cloud-2 {
          width: 120px;
          height: 45px;
          top: 20%;
          right: 15%;
        }

        .cloud-2::before {
          width: 55px;
          height: 55px;
          top: -28px;
          left: 15px;
        }

        .cloud-2::after {
          width: 65px;
          height: 45px;
          top: -22px;
          right: 15px;
        }

        .cloud-3 {
          width: 90px;
          height: 35px;
          bottom: 20%;
          left: 20%;
        }

        .cloud-3::before {
          width: 45px;
          height: 45px;
          top: -22px;
          left: 12px;
        }

        .cloud-3::after {
          width: 50px;
          height: 35px;
          top: -18px;
          right: 12px;
        }

        /* Butterflies */
        .butterfly {
          position: absolute;
          font-size: 2rem;
          animation: float 4s ease-in-out infinite;
        }

        .butterfly-1 {
          top: 15%;
          right: 25%;
          animation-delay: 0.5s;
        }

        .butterfly-1::before {
          content: '🦋';
        }

        .butterfly-2 {
          bottom: 25%;
          right: 10%;
          animation-delay: 1.5s;
        }

        .butterfly-2::before {
          content: '🦋';
        }

        /* Logo Badge */
        .logo-badge {
          margin: 0 auto 2rem;
          display: inline-block;
        }

        .badge-circle {
          width: 120px;
          height: 120px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--brand-maroon) 0%, var(--brand-maroon-dark) 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: var(--shadow-xl);
          border: 4px solid var(--white);
        }

        .badge-text {
          font-family: var(--font-display);
          font-size: 2.5rem;
          font-weight: 700;
          color: var(--white);
        }

        /* Brand Name */
        .brand-name {
          font-family: var(--font-display);
          font-size: clamp(3rem, 8vw, 5rem);
          font-weight: 700;
          margin-bottom: 3rem;
          text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);
        }

        .brand-web,
        .brand-print {
          background: linear-gradient(135deg, var(--brand-orange) 0%, var(--brand-orange-light) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .brand-ext {
          color: var(--brand-maroon);
        }

        /* Service Tags */
        .service-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 1rem;
          justify-content: center;
          align-items: center;
          max-width: 800px;
          margin: 0 auto;
          position: relative;
        }

        .tag-bubble {
          background: var(--white);
          padding: 0.5rem 1.25rem;
          border-radius: var(--radius-full);
          font-size: 0.9375rem;
          font-weight: 600;
          color: var(--gray-dark);
          box-shadow: var(--shadow-md);
          position: relative;
          transition: all var(--transition-normal);
        }

        .tag-bubble:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-lg);
        }

        .tag-bubble::before {
          content: '';
          position: absolute;
          bottom: -8px;
          left: 20px;
          width: 0;
          height: 0;
          border-left: 8px solid transparent;
          border-right: 8px solid transparent;
          border-top: 8px solid var(--white);
        }

        /* Sketch Elements */
        .sketch-elements {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
        }

        .sketch {
          position: absolute;
          font-size: 2rem;
          opacity: 0.3;
          animation: float 5s ease-in-out infinite;
        }

        .sketch-1 {
          top: 30%;
          left: 5%;
        }

        .sketch-2 {
          top: 60%;
          right: 8%;
          animation-delay: 1s;
        }

        .sketch-3 {
          bottom: 15%;
          left: 15%;
          animation-delay: 2s;
        }

        @media (max-width: 768px) {
          .hero-section {
            min-height: 60vh;
            padding: 3rem 0;
          }

          .badge-circle {
            width: 90px;
            height: 90px;
          }

          .badge-text {
            font-size: 2rem;
          }

          .brand-name {
            font-size: 2.5rem;
            margin-bottom: 2rem;
          }

          .service-tags {
            gap: 0.75rem;
          }

          .tag-bubble {
            font-size: 0.875rem;
            padding: 0.4rem 1rem;
          }

          .cloud,
          .butterfly,
          .sketch {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}
