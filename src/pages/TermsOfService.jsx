import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { LanguageContext } from '../context/LanguageContext';
import { ThemeContext } from '../context/ThemeContext';

export default function TermsOfService() {
  const { t } = useContext(LanguageContext);
  const { darkMode } = useContext(ThemeContext) || { darkMode: false };

  const containerStyle = { padding: '60px 20px', maxWidth: '900px', margin: '0 auto', background: darkMode ? '#121212' : '#f4f7f6', color: darkMode ? '#ddd' : '#333' };
  const paperStyle = { background: darkMode ? '#1e1e1e' : 'white', padding: '50px', borderRadius: '15px', boxShadow: darkMode ? 'none' : '0 5px 20px rgba(0,0,0,0.05)', border: darkMode ? '1px solid #333' : 'none' };

  return (
    <div style={containerStyle}>
      <div style={paperStyle}>
        <h1 style={{ color: '#0056b3', marginBottom: '30px' }}>{t('terms_title')}</h1>
        
        <p style={{ marginBottom: '20px', fontWeight: 'bold', fontSize: '1.1rem' }}>{t('terms_intro')}</p>

        <h3 style={{ color: '#333', marginBottom: '10px' }}>1. {t('terms_use')}</h3>
        <p style={{ marginBottom: '20px' }}>يجب عليك استخدام الموقع MakMed لأغراض قانونية ومشروعة فقط.</p>

        <h3 style={{ color: '#333', marginBottom: '10px' }}>2. {t('terms_orders')}</h3>
        <p style={{ marginBottom: '20px' }}>جميع الطلبات تعتمد على توفر المواد الفعلية.</p>

        <h3 style={{ color: '#333', marginBottom: '10px' }}>3. {t('terms_intellectual')}</h3>
        <p>جميع المحتويات (الصور، النصوص، التصاميم) محفوظة لشركة MakMed.</p>
        
        <div style={{ marginTop: '50px', textAlign: 'center' }}>
          <Link to="/" style={{ color: '#0056b3', fontWeight: 'bold' }}>العودة للرئيسية</Link>
        </div>
      </div>
    </div>
  );
}