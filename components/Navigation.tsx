'use client';

import { useState } from 'react';
import Link from 'next/link';

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Services', href: '#services' },
  { label: 'About Advocacy', href: '#about' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Download', href: '#download' },
  { label: 'Price Estimate', href: '#price' },
];

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="nav-container">
      <div className="container">
        <div className="nav-wrapper">
          {/* Logo */}
          <Link href="#home" className="nav-logo">
            <span className="logo-text font-bold from-white to-orange-500 bg-clip-text text-transparent">PHIJA</span>
            <span className="logo-ext font-bold from-white to-blue-500 bg-clip-text text-transparent"> MARKETING NOTBOOKS IT
            </span>
          </Link>

          {/* Desktop Menu */}
          <ul className="nav-menu desktop-menu font-bold text-xl">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className="nav-link">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Mobile Menu Button */}
          <button
            className="mobile-menu-btn"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <span className={`hamburger ${isMenuOpen ? 'open' : ''}`}>
              <span></span>
              <span></span>
              <span></span>
            </span>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <ul className="nav-menu mobile-menu">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="nav-link"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>

      <style jsx>{`
        .nav-container {
          position: sticky;
          top: 0;
          z-index: var(--z-sticky);
          background: rgba(128, 0, 32, 0.95);
          backdrop-filter: blur(10px);
          box-shadow: var(--shadow-md);
          padding: 0.75rem 0;
        }

        .nav-wrapper {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .nav-logo {
          font-family: var(--font-display);
          font-size: 1.5rem;
          font-weight: 700;
          text-decoration: none;
          display: flex;
          align-items: center;
          gap: 0.25rem;
        }

        .logo-text {
          color: var(--white);
        }

        .logo-ext {
          color: var(--brand-orange);
        }

        .nav-menu {
          list-style: none;
          display: flex;
          gap: 2rem;
          margin: 0;
          padding: 0;
        }

        .desktop-menu {
          display: none;
        }

        .nav-link {
          color: var(--white);
          font-weight: 500;
          font-size: 0.9375rem;
          text-decoration: none;
          transition: color var(--transition-fast);
          position: relative;
        }

        .nav-link:hover {
          color: var(--brand-orange-light);
        }

        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 0;
          height: 2px;
          background: var(--brand-orange);
          transition: width var(--transition-normal);
        }

        .nav-link:hover::after {
          width: 100%;
        }

        .mobile-menu-btn {
          display: block;
          background: none;
          border: none;
          cursor: pointer;
          padding: 0.5rem;
        }

        .hamburger {
          display: flex;
          flex-direction: column;
          gap: 4px;
          width: 24px;
        }

        .hamburger span {
          display: block;
          width: 100%;
          height: 2px;
          background: var(--white);
          transition: all var(--transition-normal);
        }

        .hamburger.open span:nth-child(1) {
          transform: rotate(45deg) translate(6px, 6px);
        }

        .hamburger.open span:nth-child(2) {
          opacity: 0;
        }

        .hamburger.open span:nth-child(3) {
          transform: rotate(-45deg) translate(6px, -6px);
        }

        .mobile-menu {
          flex-direction: column;
          gap: 1rem;
          padding: 1.5rem 0;
          animation: fadeIn 0.3s ease-out;
        }

        @media (min-width: 769px) {
          .desktop-menu {
            display: flex;
          }

          .mobile-menu-btn {
            display: none;
          }

          .mobile-menu {
            display: none;
          }
        }

        @media (max-width: 768px) {
          .nav-link {
            font-size: 1rem;
          }
        }
      `}</style>
    </nav>
  );
}
