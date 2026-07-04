import { Link } from '../router/SimpleRouter';
import RouteCard from '../components/RouteCard';
import BoardingPassCard from '../components/BoardingPassCard';
import CabinExperienceCard from '../components/CabinExperienceCard';
import Faq from '../components/Faq';
import AviationDisclaimer from '../components/AviationDisclaimer';
import FlightPathStrip from '../components/FlightPathStrip';
import { siteInfo, routes, cabinServices, faqData } from '../config/siteData';

export default function HomeDeferredContent() {
  const featuredRoutes = routes.slice(0, 3);
  const featuredCabin = cabinServices.slice(0, 3);

  return (
    <>
      <section className="section" id="featured-routes">
        <div className="container">
          <div className="section-accent-line" />
          <h2 className="section-title">注目の地方路線</h2>
          <p className="section-subtitle">日本各地の小さな空港と地方都市をつなぐ、空詩航空のおすすめ路線をご紹介します。</p>
          <div className="routes-grid">
            {featuredRoutes.map((route) => (
              <RouteCard key={route.id} route={route} />
            ))}
          </div>
          <div style={{ marginTop: '2rem', textAlign: 'center' }}>
            <Link to="/routes" className="btn btn-secondary">
              すべての路線を見る →
            </Link>
          </div>
        </div>
      </section>

      <section className="route-finder" id="route-finder">
        <div className="container">
          <div className="section-accent-line" />
          <h2 className="section-title" style={{ color: 'var(--cloud-white)' }}>路線を探す</h2>
          <p className="section-subtitle" style={{ color: 'var(--soft-silver)' }}>
            出発地と目的地をタップして、路線の詳細をご確認ください。
          </p>
          <div className="route-finder-grid">
            {routes.map((route) => (
              <BoardingPassCard key={route.id} route={route} />
            ))}
          </div>
        </div>
      </section>

      <FlightPathStrip />

      <section className="section" id="cabin-experience">
        <div className="container">
          <div className="section-accent-line" />
          <h2 className="section-title">機内体験</h2>
          <p className="section-subtitle">短いフライトでも心地よく。空詩航空ならではの静かで穏やかな空の時間をお届けします。</p>
          <div className="cabin-grid">
            {featuredCabin.map((service) => (
              <CabinExperienceCard key={service.id} service={service} />
            ))}
          </div>
          <div style={{ marginTop: '2rem', textAlign: 'center' }}>
            <Link to="/cabin" className="btn btn-secondary">
              機内体験をもっと見る →
            </Link>
          </div>
        </div>
      </section>

      <section className="section safety-section" id="safety-comfort">
        <div className="container">
          <div className="section-accent-line" />
          <h2 className="section-title">安全と快適</h2>
          <p className="section-subtitle">すべてのお客様に安心してご搭乗いただくための取り組み。</p>
          <div className="safety-grid">
            <div className="safety-item">
              <div className="safety-icon" aria-hidden="true">🛡️</div>
              <h3 className="safety-title">安全運航の徹底</h3>
              <p className="safety-text">定期的な機材点検と厳格な運航基準を想定し、安全を最優先に考えています。</p>
            </div>
            <div className="safety-item">
              <div className="safety-icon" aria-hidden="true">♿</div>
              <h3 className="safety-title">バリアフリー対応</h3>
              <p className="safety-text">車椅子対応、優先搭乗、聴覚・視覚サポートなど多様なニーズに応えます。</p>
            </div>
            <div className="safety-item">
              <div className="safety-icon" aria-hidden="true">🧑‍⚕️</div>
              <h3 className="safety-title">健康への配慮</h3>
              <p className="safety-text">機内の換気・清掃を徹底し、安心してお過ごしいただける空間を提供します。</p>
            </div>
            <div className="safety-item">
              <div className="safety-icon" aria-hidden="true">📞</div>
              <h3 className="safety-title">24時間サポート</h3>
              <p className="safety-text">フライトに関するお困りごとは、いつでもお問い合わせいただけます。</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="airport-guide">
        <div className="container">
          <div className="section-accent-line" />
          <h2 className="section-title">地域空港ガイド</h2>
          <p className="section-subtitle">大きな空港にはない魅力が、地方の小さな空港にはあります。</p>
          <div className="airport-guide-grid">
            <div className="airport-guide-card">
              <div className="airport-guide-emoji" aria-hidden="true">🌸</div>
              <h3 className="airport-guide-name">函館空港</h3>
              <p className="airport-guide-desc">港町の潮風を感じる、北海道南部の玄関口。</p>
            </div>
            <div className="airport-guide-card">
              <div className="airport-guide-emoji" aria-hidden="true">🌋</div>
              <h3 className="airport-guide-name">鹿児島空港</h3>
              <p className="airport-guide-desc">桜島を望む空港。足湯も楽しめる南国の拠点。</p>
            </div>
            <div className="airport-guide-card">
              <div className="airport-guide-emoji" aria-hidden="true">🏖️</div>
              <h3 className="airport-guide-name">宮崎空港</h3>
              <p className="airport-guide-desc">愛称「ブーゲンビリア」。南国の花が迎える空港。</p>
            </div>
            <div className="airport-guide-card">
              <div className="airport-guide-emoji" aria-hidden="true">♨️</div>
              <h3 className="airport-guide-name">松山空港</h3>
              <p className="airport-guide-desc">道後温泉への入口。文学と歴史の街への最短ルート。</p>
            </div>
            <div className="airport-guide-card">
              <div className="airport-guide-emoji" aria-hidden="true">🦅</div>
              <h3 className="airport-guide-name">釧路空港</h3>
              <p className="airport-guide-desc">湿原とタンチョウの聖地。大自然への玄関口。</p>
            </div>
            <div className="airport-guide-card">
              <div className="airport-guide-emoji" aria-hidden="true">🐠</div>
              <h3 className="airport-guide-name">石垣空港</h3>
              <p className="airport-guide-desc">珊瑚の海と離島めぐりの拠点。南国の楽園へ。</p>
            </div>
          </div>
        </div>
      </section>

      <section className="tips-strip" id="travel-tips">
        <div className="container">
          <div className="section-accent-line" />
          <h2 className="section-title" style={{ color: 'var(--cloud-white)' }}>空の旅の準備</h2>
          <p className="section-subtitle" style={{ color: 'var(--soft-silver)' }}>快適なフライトのための簡単な準備ポイント。</p>
          <div className="tips-grid">
            <div className="tip-item">
              <div className="tip-number">TIP 01</div>
              <h3 className="tip-title">出発60分前に空港へ</h3>
              <p className="tip-text">地方空港はコンパクトですが、余裕を持った到着がおすすめです。</p>
            </div>
            <div className="tip-item">
              <div className="tip-number">TIP 02</div>
              <h3 className="tip-title">手荷物サイズを確認</h3>
              <p className="tip-text">小型機の場合、通常より小さいサイズ制限がある場合があります。</p>
            </div>
            <div className="tip-item">
              <div className="tip-number">TIP 03</div>
              <h3 className="tip-title">天気予報をチェック</h3>
              <p className="tip-text">地方路線は天候の影響を受けやすいため、事前確認が大切です。</p>
            </div>
            <div className="tip-item">
              <div className="tip-number">TIP 04</div>
              <h3 className="tip-title">窓側席をリクエスト</h3>
              <p className="tip-text">短い飛行でも、窓からの日本の風景は格別です。</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="faq">
        <div className="container">
          <div className="section-accent-line" />
          <h2 className="section-title">よくあるご質問</h2>
          <p className="section-subtitle">{siteInfo.name}に関するよくあるご質問とご回答です。</p>
          <Faq items={faqData} />
        </div>
      </section>

      <section className="newsletter-cta" id="contact-cta">
        <div className="container">
          <h2 className="newsletter-title">空の旅をはじめよう</h2>
          <p className="newsletter-text">
            路線情報や機内体験について気になることがあれば、お気軽にお問い合わせください。
          </p>
          <Link to="/contact" className="btn btn-primary" style={{ background: 'var(--runway-navy)', borderColor: 'var(--runway-navy)' }}>
            お問い合わせ →
          </Link>
        </div>
      </section>

      <div className="container" style={{ paddingBottom: '2rem' }}>
        <AviationDisclaimer />
      </div>
    </>
  );
}
