import { useState } from 'react';
import { siteInfo, inquiryTypes } from '../config/siteData';

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="contact-form" style={{ textAlign: 'center', padding: '3rem 0' }}>
        <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>✈</div>
        <h3 style={{ fontSize: '1.2rem', fontWeight: 600, color: 'var(--runway-navy)', marginBottom: '0.5rem' }}>
          お問い合わせを受け付けました
        </h3>
        <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
          内容を確認の上、営業日3日以内にご連絡いたします。
        </p>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="form-group">
        <label htmlFor="contact-name" className="form-label">お名前</label>
        <input
          type="text"
          id="contact-name"
          name="name"
          className="form-input"
          placeholder="山田 太郎"
          required
          autoComplete="name"
        />
      </div>

      <div className="form-group">
        <label htmlFor="contact-email" className="form-label">メールアドレス</label>
        <input
          type="email"
          id="contact-email"
          name="email"
          className="form-input"
          placeholder="example@email.com"
          required
          autoComplete="email"
        />
      </div>

      <div className="form-group">
        <label htmlFor="contact-type" className="form-label">お問い合わせ種別</label>
        <select id="contact-type" name="type" className="form-select" required>
          <option value="">選択してください</option>
          {inquiryTypes.map((type) => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="contact-message" className="form-label">メッセージ</label>
        <textarea
          id="contact-message"
          name="message"
          className="form-textarea"
          placeholder="お問い合わせ内容をご記入ください"
          required
        />
      </div>

      <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>
        送信する
      </button>

      <p className="form-privacy-note">
        送信いただいた情報は、お問い合わせへの回答のためのみに使用いたします。
        詳しくは<a href="/privacy" style={{ color: 'var(--signal-cyan)', textDecoration: 'underline' }}>プライバシーポリシー</a>をご確認ください。
        <br />
        {siteInfo.companyName}
      </p>
    </form>
  );
}
