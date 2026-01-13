import React, { useContext } from 'react';
import { LanguageContext } from '../context/LanguageContext';

export default function Footer() {
  const { t } = useContext(LanguageContext);
  const iconStyle = { color: 'white', margin: '0 10px', fontSize: '1.8rem', transition: 'transform 0.3s', textDecoration: 'none' };

  return (
    <footer style={{ background: '#002a4d', color: 'white', padding: '40px 0 20px', marginTop: 'auto' }}>
      <div className="container" style={{ width: '90%', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px', marginBottom: '30px' }}>
          <div>
            <h4 style={{ color: '#00a8cc', marginBottom: '20px', borderBottom: '2px solid #00a8cc', display: 'inline-block', paddingBottom: '5px' }}>{t('footer_about')}</h4>
            <p style={{ color: '#ccc', marginBottom: '10px' }}>{t('footer_desc')}</p>
          </div>
          <div>
            <h4 style={{ color: '#00a8cc', marginBottom: '20px', borderBottom: '2px solid #00a8cc', display: 'inline-block', paddingBottom: '5px' }}>{t('footer_contact')}</h4>
            <p style={{ color: '#ccc', marginBottom: '10px' }}>{t('contact_map_addr')}</p>
            <p style={{ color: '#ccc', marginBottom: '10px' }}>📞 0551677045</p>
            <p style={{ color: '#ccc', marginBottom: '10px' }}>✉️ eurlmakmed@gmail.com</p>
          </div>
          <div>
            <h4 style={{ color: '#00a8cc', marginBottom: '20px', borderBottom: '2px solid #00a8cc', display: 'inline-block', paddingBottom: '5px' }}>{t('footer_social')}</h4>
            <div style={{ marginTop: '10px' }}>
              <a href="https://facebook.com/225878923943917" target="_blank" style={iconStyle}><i className="fab fa-facebook"></i></a>
              <a href="https://www.instagram.com/makmedinternational" target="_blank" style={iconStyle}><i className="fab fa-instagram"></i></a>
              <a href="https://www.tiktok.com/@makmed.internatio" target="_blank" style={iconStyle}><i className="fab fa-tiktok"></i></a>
            </div>
          </div>
        </div>
        <div style={{ textAlign: 'center', padding: '20px 0 0', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <p style={{ fontSize: '0.8rem', color: '#888', margin: 0 }}>{t('footer_rights')}</p>
        </div>
      </div>
    </footer>
  );
}