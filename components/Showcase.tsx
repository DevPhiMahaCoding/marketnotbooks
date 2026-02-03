'use client';

export default function Showcase() {
  return (
    <section className="showcase-section" id="services">
      <div className="container">
        <div className="showcase-grid">
          {/* Desktop Mockup */}
          <div className="mockup-container desktop-mockup animate-slide-in-left">
            <div className="monitor">
              <div className="monitor-screen">
                <div className="screen-content">
                  <div className="browser-bar">
                    <div className="browser-dots">
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                  </div>
                  <div className="website-preview">
                    <div className="preview-header"></div>
                    <div className="preview-hero"></div>
                    <div className="preview-content">
                      <div className="preview-card"></div>
                      <div className="preview-card"></div>
                      <div className="preview-card"></div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="monitor-stand"></div>
              <div className="monitor-base"></div>
            </div>
          </div>

          {/* Content */}
          <div className="showcase-content animate-fade-in">
            <h2 className="showcase-title">
              <span className="title-highlight">desktop & mobile</span>
              <br />
              <span className="title-main">web design</span>
            </h2>
            <p className="showcase-subtitle">PSD + CSS / HTML</p>
            <p className="showcase-description">
              and programming, search engine optimization, CMS
            </p>
          </div>

          {/* Mobile Mockups */}
          <div className="mockup-container mobile-mockups animate-slide-in-right">
            <div className="phone phone-1">
              <div className="phone-notch"></div>
              <div className="phone-screen">
                <div className="mobile-preview">
                  <div className="mobile-header"></div>
                  <div className="mobile-content">
                    <div className="mobile-card"></div>
                    <div className="mobile-card"></div>
                  </div>
                </div>
              </div>
            </div>
            <div className="phone phone-2">
              <div className="phone-notch"></div>
              <div className="phone-screen">
                <div className="mobile-preview">
                  <div className="mobile-header"></div>
                  <div className="mobile-content">
                    <div className="mobile-card"></div>
                    <div className="mobile-card"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .showcase-section {
          background: linear-gradient(180deg, #E8F4F8 0%, #FFFFFF 100%);
          padding: 5rem 0;
          position: relative;
        }

        .showcase-grid {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 3rem;
          align-items: center;
          max-width: 1200px;
          margin: 0 auto;
        }

        .mockup-container {
          display: flex;
          justify-content: center;
          align-items: center;
        }

        /* Desktop Monitor */
        .monitor {
          position: relative;
          width: 100%;
          max-width: 350px;
        }

        .monitor-screen {
          background: linear-gradient(135deg, #2C3E50 0%, #34495E 100%);
          border-radius: 12px;
          padding: 12px;
          box-shadow: 
            0 20px 40px rgba(0, 0, 0, 0.2),
            0 0 0 2px rgba(255, 255, 255, 0.1);
          transition: transform var(--transition-normal);
        }

        .monitor:hover .monitor-screen {
          transform: translateY(-8px);
        }

        .screen-content {
          background: var(--white);
          border-radius: 6px;
          overflow: hidden;
          aspect-ratio: 16 / 10;
        }

        .browser-bar {
          background: #E0E0E0;
          padding: 8px 12px;
          border-bottom: 1px solid #CCC;
        }

        .browser-dots {
          display: flex;
          gap: 6px;
        }

        .browser-dots span {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: #FF5F56;
        }

        .browser-dots span:nth-child(2) {
          background: #FFBD2E;
        }

        .browser-dots span:nth-child(3) {
          background: #27C93F;
        }

        .website-preview {
          padding: 1rem;
          background: #F5F5F5;
        }

        .preview-header {
          height: 40px;
          background: linear-gradient(135deg, var(--brand-orange) 0%, var(--brand-orange-light) 100%);
          border-radius: 6px;
          margin-bottom: 1rem;
        }

        .preview-hero {
          height: 80px;
          background: linear-gradient(180deg, var(--sky-light) 0%, var(--sky-medium) 100%);
          border-radius: 6px;
          margin-bottom: 1rem;
        }

        .preview-content {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 0.75rem;
        }

        .preview-card {
          height: 60px;
          background: var(--white);
          border-radius: 4px;
          box-shadow: var(--shadow-sm);
        }

        .monitor-stand {
          width: 60px;
          height: 40px;
          background: linear-gradient(135deg, #7F8C8D 0%, #95A5A6 100%);
          margin: 0 auto;
          border-radius: 0 0 8px 8px;
        }

        .monitor-base {
          width: 120px;
          height: 12px;
          background: linear-gradient(135deg, #7F8C8D 0%, #95A5A6 100%);
          margin: 0 auto;
          border-radius: 20px;
        }

        /* Showcase Content */
        .showcase-content {
          text-align: center;
          padding: 2rem 1rem;
        }

        .showcase-title {
          font-family: var(--font-display);
          margin-bottom: 1rem;
        }

        .title-highlight {
          color: var(--brand-orange);
          font-size: clamp(1.5rem, 3vw, 2rem);
          font-weight: 600;
        }

        .title-main {
          color: var(--gray-dark);
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: 700;
        }

        .showcase-subtitle {
          color: var(--gray-medium);
          font-size: clamp(1rem, 2vw, 1.25rem);
          font-weight: 600;
          margin-bottom: 0.5rem;
        }

        .showcase-description {
          color: var(--gray-medium);
          font-size: 0.9375rem;
          max-width: 300px;
          margin: 0 auto;
        }

        /* Mobile Phones */
        .mobile-mockups {
          display: flex;
          gap: 1.5rem;
          justify-content: center;
        }

        .phone {
          width: 140px;
          background: linear-gradient(135deg, #2C3E50 0%, #1A1A1A 100%);
          border-radius: 24px;
          padding: 8px;
          box-shadow: 
            0 20px 40px rgba(0, 0, 0, 0.3),
            0 0 0 2px rgba(255, 255, 255, 0.1);
          transition: transform var(--transition-normal);
          position: relative;
        }

        .phone:hover {
          transform: translateY(-8px);
        }

        .phone-2 {
          margin-top: 2rem;
        }

        .phone-notch {
          position: absolute;
          top: 12px;
          left: 50%;
          transform: translateX(-50%);
          width: 60px;
          height: 20px;
          background: #1A1A1A;
          border-radius: 0 0 12px 12px;
          z-index: 10;
        }

        .phone-screen {
          background: var(--white);
          border-radius: 18px;
          overflow: hidden;
          aspect-ratio: 9 / 19.5;
        }

        .mobile-preview {
          padding: 1.5rem 0.75rem 0.75rem;
          background: #F5F5F5;
          height: 100%;
        }

        .mobile-header {
          height: 30px;
          background: linear-gradient(135deg, var(--brand-orange) 0%, var(--brand-orange-light) 100%);
          border-radius: 4px;
          margin-bottom: 0.75rem;
        }

        .mobile-content {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .mobile-card {
          height: 50px;
          background: var(--white);
          border-radius: 4px;
          box-shadow: var(--shadow-sm);
        }

        @media (max-width: 1024px) {
          .showcase-grid {
            grid-template-columns: 1fr;
            gap: 3rem;
          }

          .desktop-mockup {
            order: 1;
          }

          .showcase-content {
            order: 2;
          }

          .mobile-mockups {
            order: 3;
          }
        }

        @media (max-width: 768px) {
          .showcase-section {
            padding: 3rem 0;
          }

          .monitor {
            max-width: 280px;
          }

          .phone {
            width: 120px;
          }

          .mobile-mockups {
            gap: 1rem;
          }

          .phone-2 {
            margin-top: 1.5rem;
          }
        }
      `}</style>
    </section>
  );
}
