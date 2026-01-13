import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { LanguageContext } from '../context/LanguageContext';
import { ThemeContext } from '../context/ThemeContext';

export default function PrivacyPolicy() {
  const { t } = useContext(LanguageContext);
  const { darkMode } = useContext(ThemeContext) || { darkMode: false };

  const containerStyle = {
    padding: '60px 20px',
    maxWidth: '900px',
    margin: '0 auto',
    background: darkMode ? '#121212' : '#f4f7f6',
    color: darkMode ? '#ddd' : '#333',
    lineHeight: '1.8'
  };

  const paperStyle = {
    background: darkMode ? '#1e1e1e' : 'white',
    padding: '50px',
    borderRadius: '15px',
    boxShadow: darkMode ? 'none' : '0 5px 20px rgba(0,0,0,0.05)',
    border: darkMode ? '1px solid #333' : 'none'
  };

  return (
    <div style={containerStyle}>
      <div style={paperStyle}>
        <h1 style={{ color: '#0056b3', marginBottom: '20px', borderBottom: '1px solid #eee', paddingBottom: '10px' }}>{t('privacy_title')}</h1>
        <p style={{ fontSize: '0.9rem', color: '#666', marginBottom: '40px' }}>{t('privacy_last_updated')}</p>
        
        <h3 style={{ color: '#333', marginBottom: '10px' }}>1. {t('privacy_text_1')}</h3>
        <p style={{ marginBottom: '20px' }}>{t('privacy_text_2')}</p>

        <h3 style={{ color: '#333', marginBottom: '10px' }}>2. {t('privacy_text_3')}</h3>
        <p style={{ marginBottom: '20px' }}>{t('privacy_rights')}</p>

        <div style={{ marginTop: '50px', textAlign: 'center' }}>
          <Link to="/" style={{ color: '#0056b3', fontWeight: 'bold', textDecoration: 'underline' }}>العودة للرئيسية</Link>
        </div>
      </div>
    </div>
  );
}