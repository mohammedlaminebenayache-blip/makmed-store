import React, { useContext } from 'react';
import { LanguageContext } from '../context/LanguageContext';
import { ThemeContext } from '../context/ThemeContext';

export default function Contact() {
  const { t } = useContext(LanguageContext);
  const { darkMode } = useContext(ThemeContext) || { darkMode: false };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '50px 20px', background: darkMode ? '#121212' : '#f4f7f6' }}>
      <div style={{ background: darkMode ? '#1e1e1e' : 'white', width: '100%', maxWidth: '700px', padding: '40px', borderRadius: '20px', boxShadow: darkMode ? 'none' : '0 5px 20px rgba(0,0,0,0.05)', border: darkMode ? '1px solid #333' : 'none', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        
        <h2 style={{ color: '#0056b3', marginBottom: '10px' }}>{t('contact_title')}</h2>
        <p style={{ color: '#666', marginBottom: '20px' }}>{t('contact_subtitle')}</p>

        {/* Social Icons (Smaller Size) */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', marginBottom: '30px', flexWrap: 'wrap' }}>
          <a href="https://facebook.com/225878923943917" target="_blank" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '45px', height: '45px', borderRadius: '50%', background: '#1877f2', color: 'white', textDecoration: 'none', fontSize: '1.5rem', transition: 'transform 0.2s' }} onMouseOver={(e) => e.target.style.transform = 'scale(1.1)'} onMouseOut={(e) => e.target.style.transform = 'scale(1)'}>
            <i className="fab fa-facebook-f"></i>
          </a>
          <a href="https://www.instagram.com/makmedinternational" target="_blank" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '45px', height: '45px', borderRadius: '50%', background: '#E1306C', color: 'white', textDecoration: 'none', fontSize: '1.5rem', transition: 'transform 0.2s' }} onMouseOver={(e) => e.target.style.transform = 'scale(1.1)'} onMouseOut={(e) => e.target.style.transform = 'scale(1)'}>
            <i className="fab fa-instagram"></i>
          </a>
          <a href="https://www.tiktok.com/@makmed.internatio" target="_blank" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '45px', height: '45px', borderRadius: '50%', background: '#000000', color: 'white', textDecoration: 'none', fontSize: '1.5rem', transition: 'transform 0.2s' }} onMouseOver={(e) => e.target.style.transform = 'scale(1.1)'} onMouseOut={(e) => e.target.style.transform = 'scale(1)'}>
            <i className="fab fa-tiktok"></i>
          </a>
          <a href="https://wa.me/213551677045" target="_blank" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '45px', height: '45px', borderRadius: '50%', background: '#25D366', color: 'white', textDecoration: 'none', fontSize: '1.5rem', transition: 'transform 0.2s' }} onMouseOver={(e) => e.target.style.transform = 'scale(1.1)'} onMouseOut={(e) => e.target.style.transform = 'scale(1)'}>
            <i className="fab fa-whatsapp"></i>
          </a>
        </div>

        {/* Form */}
        <form onSubmit={(e) => { e.preventDefault(); alert('Message Sent!'); }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '10px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', color: darkMode ? '#ccc' : '#333', fontWeight: 'bold' }}>{t('contact_name_label')}</label>
              <input required placeholder="..." style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '8px', background: darkMode ? '#2c2c2c' : '#f9f9f9', color: darkMode ? 'white' : '#333' }} />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', color: darkMode ? '#ccc' : '#333', fontWeight: 'bold' }}>{t('contact_email_label')}</label>
              <input required placeholder="..." style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '8px', background: darkMode ? '#2c2c2c' : '#f9f9f9', color: darkMode ? 'white' : '#333' }} />
            </div>
          </div>
          <div style={{ marginBottom: '10px' }}>
            <label style={{ display: 'block', marginBottom: '8px', color: darkMode ? '#ccc' : '#333', fontWeight: 'bold' }}>{t('contact_phone_label')}</label>
            <input required placeholder="..." style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '8px', background: darkMode ? '#2c2c2c' : '#f9f9f9', color: darkMode ? 'white' : '#333' }} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', color: darkMode ? '#ccc' : '#333', fontWeight: 'bold' }}>{t('contact_message_label')}</label>
            <textarea required rows="4" placeholder="..." style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '8px', background: darkMode ? '#2c2c2c' : '#f9f9f9', color: darkMode ? 'white' : '#333', marginBottom: '30px' }}></textarea>
          </div>
          <button type="submit" style={{ width: '100%', padding: '15px', background: '#0056b3', color: 'white', border: 'none', borderRadius: '10px', cursor: 'pointer', fontSize: '1.1rem', fontWeight: 'bold' }}>{t('btn_send_msg')}</button>
        </form>
      </div>
    </div>
  );
}