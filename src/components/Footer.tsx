import { Link } from '../router/SimpleRouter';
import { siteInfo, footerLinks, aviationDisclaimer } from '../config/siteData';

export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        <div className="footer-grid">
          {/* Brand */}
          <div>
            <div className="footer-brand-name">
              <span style={{
                background: 'var(--signal-cyan)',
                color: 'var(--runway-navy)',
                padding: '2px 6px',
                borderRadius: '3px',
                fontSize: '0.7rem',
                fontFamily: 'var(--font-mono)',
                fontWeight: 700,
              }}>SA</span>
              {siteInfo.name}
            </div>
            <p className="footer-brand-tagline">{siteInfo.tagline}</p>
            <p className="footer-brand-tagline" style={{ fontSize: '0.78rem' }}>
              {siteInfo.companyName}<br />
              {siteInfo.address}
            </p>
          </div>

          {/* Company Links */}
          <div>
            <div className="footer-col-title">COMPANY</div>
            {footerLinks.company.map((link) => (
              <Link key={link.href} to={link.href} className="footer-link">{link.label}</Link>
            ))}
          </div>

          {/* Service Links */}
          <div>
            <div className="footer-col-title">SERVICE</div>
            {footerLinks.service.map((link) => (
              <Link key={link.href} to={link.href} className="footer-link">{link.label}</Link>
            ))}
          </div>

          {/* Legal Links */}
          <div>
            <div className="footer-col-title">LEGAL</div>
            {footerLinks.legal.map((link) => (
              <Link key={link.href} to={link.href} className="footer-link">{link.label}</Link>
            ))}
            <a href={siteInfo.instagram} className="footer-link" target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span className="footer-copyright">
            © {new Date().getFullYear()} {siteInfo.companyName}. All rights reserved.
          </span>
          <p className="footer-disclaimer">{aviationDisclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
