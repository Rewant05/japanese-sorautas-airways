import { useState, useEffect, useRef } from 'react';
import { Link, usePathname } from '../router/SimpleRouter';
import { siteInfo, navLinks, navCta } from '../config/criticalData';

export default function AirlineNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const scrolledRef = useRef(false);
  const pathname = usePathname();

  useEffect(() => {
    let frameId: number | null = null;

    const updateScrolled = () => {
      frameId = null;
      const nextScrolled = window.scrollY > 10;

      if (scrolledRef.current !== nextScrolled) {
        scrolledRef.current = nextScrolled;
        setScrolled(nextScrolled);
      }
    };

    const handleScroll = () => {
      if (frameId === null) {
        frameId = window.requestAnimationFrame(updateScrolled);
      }
    };

    updateScrolled();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) return;

    const scrollY = window.scrollY;
    const bodyStyle = document.body.style;
    const htmlStyle = document.documentElement.style;
    const previousStyles = {
      bodyLeft: bodyStyle.left,
      bodyOverflow: bodyStyle.overflow,
      bodyPosition: bodyStyle.position,
      bodyRight: bodyStyle.right,
      bodyTop: bodyStyle.top,
      bodyWidth: bodyStyle.width,
      htmlOverflow: htmlStyle.overflow,
    };

    document.documentElement.classList.add('nav-lock');
    document.body.classList.add('nav-lock');
    htmlStyle.overflow = 'hidden';
    bodyStyle.overflow = 'hidden';
    bodyStyle.position = 'fixed';
    bodyStyle.top = `-${scrollY}px`;
    bodyStyle.left = '0';
    bodyStyle.right = '0';
    bodyStyle.width = '100%';

    return () => {
      document.documentElement.classList.remove('nav-lock');
      document.body.classList.remove('nav-lock');
      htmlStyle.overflow = previousStyles.htmlOverflow;
      bodyStyle.overflow = previousStyles.bodyOverflow;
      bodyStyle.position = previousStyles.bodyPosition;
      bodyStyle.top = previousStyles.bodyTop;
      bodyStyle.left = previousStyles.bodyLeft;
      bodyStyle.right = previousStyles.bodyRight;
      bodyStyle.width = previousStyles.bodyWidth;
      window.scrollTo(0, scrollY);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);
  const toggleMenu = () => setIsOpen((current) => !current);

  return (
    <>
      <nav
        className={`navbar${scrolled ? ' navbar-scrolled' : ''}`}
        role="navigation"
        aria-label="メインナビゲーション"
      >
        <div className="container">
          <Link to="/" className="navbar-logo" aria-label={`${siteInfo.name} トップページ`}>
            <span className="navbar-logo-icon" aria-hidden="true">SA</span>
            <span>{siteInfo.name}</span>
          </Link>

          <div className="navbar-links">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`navbar-link${pathname === link.href ? ' active' : ''}`}
              >
                {link.label}
              </Link>
            ))}
            <Link to={navCta.href} className="btn-gate navbar-cta">
              {navCta.label}
            </Link>
          </div>

          <button
            type="button"
            className={`navbar-mobile-toggle${isOpen ? ' open' : ''}`}
            onClick={toggleMenu}
            aria-label={isOpen ? 'メニューを閉じる' : 'メニューを開く'}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        className={`mobile-menu${isOpen ? ' open' : ''}`}
        role="dialog"
        aria-label="モバイルメニュー"
        aria-modal={isOpen}
        aria-hidden={!isOpen}
      >
        {navLinks.map((link) => (
          <Link key={link.href} to={link.href} className="mobile-menu-link" onClick={closeMenu}>
            {link.label}
          </Link>
        ))}
        <Link
          to={navCta.href}
          className="btn-gate"
          style={{ alignSelf: 'flex-start', marginTop: '0.5rem' }}
          onClick={closeMenu}
        >
          {navCta.label}
        </Link>
      </div>
    </>
  );
}
