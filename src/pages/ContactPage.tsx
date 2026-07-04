import ContactForm from '../components/ContactForm';
import FlightPathStrip from '../components/FlightPathStrip';
import { siteInfo } from '../config/siteData';

export default function ContactPage() {
  return (
    <main>
      <div className="page-header">
        <div className="container">
          <h1 className="page-header-title">お問い合わせ</h1>
          <p className="page-header-desc">
            路線情報、機内体験、取材・掲載のご依頼など、お気軽にお問い合わせください。
          </p>
        </div>
      </div>

      <FlightPathStrip />

      <section className="section">
        <div className="container">
          <div className="contact-layout">
            <ContactForm />

            <div className="contact-info">
              <div className="contact-info-item">
                <div className="contact-info-icon" aria-hidden="true">✉️</div>
                <div>
                  <div className="contact-info-label">メールアドレス</div>
                  <div className="contact-info-value">{siteInfo.email}</div>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-info-icon" aria-hidden="true">🏢</div>
                <div>
                  <div className="contact-info-label">所在地</div>
                  <div className="contact-info-value">{siteInfo.address}</div>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-info-icon" aria-hidden="true">🕐</div>
                <div>
                  <div className="contact-info-label">営業時間</div>
                  <div className="contact-info-value">{siteInfo.businessHours}</div>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-info-icon" aria-hidden="true">📷</div>
                <div>
                  <div className="contact-info-label">Instagram</div>
                  <a
                    href={siteInfo.instagram}
                    className="contact-info-value"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: 'var(--signal-cyan)' }}
                  >
                    @sorauta.air
                  </a>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-info-icon" aria-hidden="true">🏷️</div>
                <div>
                  <div className="contact-info-label">運営</div>
                  <div className="contact-info-value">{siteInfo.companyName}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
