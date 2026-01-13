import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { LanguageContext } from '../context/LanguageContext';
import { ThemeContext } from '../context/ThemeContext';

export default function KnowledgeCenter() {
  const { t } = useContext(LanguageContext);
  const { darkMode } = useContext(ThemeContext) || { darkMode: false };

  const containerStyle = { padding: '60px 20px', maxWidth: '1200px', margin: '0 auto', background: darkMode ? '#121212' : '#f4f7f6' };
  const cardStyle = { background: darkMode ? '#1e1e1e' : 'white', padding: '40px', borderRadius: '15px', boxShadow: darkMode ? 'none' : '0 5px 20px rgba(0,0,0,0.05)', transition: 'transform 0.3s', cursor: 'default', border: darkMode ? '1px solid #333' : 'none' };

  return (
    <div style={containerStyle}>
      <h2 style={{ textAlign: 'center', color: '#0056b3', marginBottom: '50px', fontSize: '2rem' }}>{t('knowledge_title')}</h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
        
        {/* دليل التشغيل */}
        <div style={cardStyle} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-10px)'} onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
          <i className="fas fa-book-reader" style={{ fontSize: '4rem', color: '#0056b3', marginBottom: '20px' }}></i>
          <h3 style={{ color: '#333', marginBottom: '10px' }}>{t('knowledge_cat1')}</h3>
          <p style={{ color: '#666' }}>دليل استخدام المعدات الطبية، النماذج، والمواصفات.</p>
        </div>

        {/* الكتالوجات الرقمية */}
        <div style={cardStyle} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-10px)'} onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
          <i className="fas fa-file-pdf" style={{ fontSize: '4rem', color: '#0056b3', marginBottom: '20px' }}></i>
          <h3 style={{ color: '#333', marginBottom: '10px' }}>{t('knowledge_cat3')}</h3>
          <p style={{ color: '#666' }}>تحميل أحدث الكتالوجات الرقمية والبروشورات.</p>
        </div>

        {/* الأسئلة الشائعة */}
        <Link to="/faq" style={{ ...cardStyle, textDecoration: 'none' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-10px)'} onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
          <i className="fas fa-question-circle" style={{ fontSize: '4rem', color: '#0056b3', marginBottom: '20px' }}></i>
          <h3 style={{ color: '#333', marginBottom: '10px' }}>{t('knowledge_cat2')}</h3>
          <p style={{ color: '#666' }}>أسئلة وإجابات حول الشحن، الدفع، والتقنيات.</p>
        </Link>

      </div>
    </div>
  );
}