'use client';

import { useState } from 'react';

export default function QuoteForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setStatus('success');
    setTimeout(() => {
      setStatus('idle');
      setFormData({ name: '', email: '', projectType: '', message: '' });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section className="quote-section" id="price">
      <div className="container">
        <div className="quote-wrapper">
          <div className="quote-header">
            <div className="email-icon">✉️</div>
            <h2 className="quote-title">Request a <span className="highlight">QUOTE</span></h2>
            <p className="quote-subtitle">Get a free estimate for your project</p>
          </div>

          <form className="quote-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Ohphja Dev"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="ohphjaAdmin@example.com"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="projectType">Project Type</label>
              <select
                id="projectType"
                name="projectType"
                value={formData.projectType}
                onChange={handleChange}
                required
              >
                <option value="">Select a service</option>
                <option value="web-design">Web Design</option>
                <option value="mobile-design">Mobile Design</option>
                <option value="ecommerce">E-commerce</option>
                <option value="cms">CMS Development</option>
                <option value="seo">PHIJA Optimization</option>
                <option value="hosting">Web Hosting</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="message">Project Details</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us about your project..."
                rows={5}
                required
              ></textarea>
            </div>

            <button type="submit" className="btn btn-primary submit-btn">
              {status === 'success' ? '✓ Request Sent!' : 'Get Quote'}
            </button>

            {status === 'success' && (
              <div className="success-message">
                Thank you For Your Request! We&apos;ll get back to you within 24 hours.
              </div>
            )}
          </form>
        </div>
      </div>

      <style jsx>{`
        .quote-section {
          background: linear-gradient(180deg, #FFFFFF 0%, #F8F9FA 100%);
          padding: 5rem 0;
        }

        .quote-wrapper {
          max-width: 700px;
          margin: 0 auto;
          background: var(--white);
          border-radius: var(--radius-xl);
          padding: 3rem;
          box-shadow: var(--shadow-xl);
        }

        .quote-header {
          text-align: center;
          margin-bottom: 3rem;
        }

        .email-icon {
          font-size: 4rem;
          margin-bottom: 1rem;
          animation: pulse 2s ease-in-out infinite;
        }

        .quote-title {
          font-family: var(--font-display);
          font-size: clamp(2rem, 4vw, 2.5rem);
          color: var(--gray-dark);
          margin-bottom: 0.5rem;
        }

        .highlight {
          background: linear-gradient(135deg, var(--brand-orange) 0%, var(--brand-orange-light) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .quote-subtitle {
          color: var(--gray-medium);
          font-size: 1.125rem;
        }

        .quote-form {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .form-group label {
          font-weight: 600;
          color: var(--gray-dark);
          font-size: 0.9375rem;
        }

        .form-group input,
        .form-group select,
        .form-group textarea {
          padding: 0.875rem 1rem;
          border: 2px solid var(--gray-light);
          border-radius: var(--radius-md);
          font-family: var(--font-sans);
          font-size: 1rem;
          color: var(--gray-dark);
          transition: all var(--transition-fast);
          background: var(--white);
        }

        .form-group input:focus,
        .form-group select:focus,
        .form-group textarea:focus {
          outline: none;
          border-color: var(--brand-orange);
          box-shadow: 0 0 0 3px rgba(255, 140, 0, 0.1);
        }

        .form-group textarea {
          resize: vertical;
          min-height: 120px;
        }

        .submit-btn {
          margin-top: 1rem;
          padding: 1rem 2rem;
          font-size: 1.125rem;
          width: 100%;
        }

        .success-message {
          background: var(--success);
          color: var(--white);
          padding: 1rem;
          border-radius: var(--radius-md);
          text-align: center;
          font-weight: 600;
          animation: fadeIn 0.5s ease-out;
        }

        @media (max-width: 768px) {
          .quote-wrapper {
            padding: 2rem 1.5rem;
          }

          .form-row {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }

          .quote-title {
            font-size: 1.75rem;
          }

          .email-icon {
            font-size: 3rem;
          }
        }
      `}</style>
    </section>
  );
}
