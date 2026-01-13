import React, { useContext } from 'react';
import { LanguageContext } from '../context/LanguageContext';
import { ThemeContext } from '../context/ThemeContext';

export default function Support() {
  const { t } = useContext(LanguageContext);
  const { darkMode } = useContext(ThemeContext) || { darkMode: false };

  const containerStyle = { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px', background: darkMode ? '#121212' : '#f4f7f6' };
  const cardStyle = { background: darkMode ? '#1e1e1e' : 'white', padding: '40px', borderRadius: '20px', width: '100%', maxWidth: '600px', boxShadow: darkMode ? 'none' : '0 10px 30px rgba(0,0,0,0.1)' };
  const inputStyle = { width: '100%', padding: '12px', marginBottom: '15px', border: `1px solid ${darkMode ? '#333' : '#ddd'}`, borderRadius: '8px', background: darkMode ? '#2c2c2c' : '#f9f9f9', color: darkMode ? 'white' : '#333', outline: 'none' };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h2 style={{ textAlign: 'center', color: '#0056b3', marginBottom: '10px' }}>{t('support_title')}</h2>
        <p style={{ textAlign: 'center', color: '#666', marginBottom: '30px' }}>{t('support_desc')}</p>
        
        <form onSubmit={(e) => { e.preventDefault(); alert('تم إرسال تذكرك الدعم! سنقوم بالرد عليك قريباً.'); }}>
          <input type="text" required placeholder="الموضوع (Subject)" style={inputStyle} />
          <input type="email" required placeholder="بريدك الإلكتروني (Email)" style={inputStyle} />
          <textarea required placeholder="اكتب مشكلتك هنا (Describe your issue)..." style={{ ...inputStyle, height: '120px' }}></textarea>
          <button type="submit" style={{ width: '100%', padding: '15px', background: '#0056b3', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '1.1rem', fontWeight: 'bold' }}>إرسال التذكير (Send Ticket)</button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '20px', fontSize: '0.9rem' }}>
          <Link to="/faq" style={{ color: '#0056b3', textDecoration: 'underline' }}>الذهاب للأسئلة الشائعة (FAQ)</Link>
        </div>
      </div>
    </div>
  );
}