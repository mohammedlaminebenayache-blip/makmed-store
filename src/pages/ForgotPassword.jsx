import React, { useState } from 'react';
import { supabase } from '../services/supabaseClient';
import { ThemeContext } from '../context/ThemeContext';
import { LanguageContext } from '../context/LanguageContext';

export default function ForgotPassword() {
  const { darkMode } = useContext(ThemeContext) || { darkMode: false };
  const { t } = useContext(LanguageContext);
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleReset = async (e) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.auth.resetPasswordForEmail(email);
    if (error) alert('Error: ' + error.message);
    else { setSent(true); }
    setLoading(false);
  };

  const containerStyle = { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px', background: darkMode ? '#121212' : '#f4f7f6' };
  const cardStyle = { background: darkMode ? '#1e1e1e' : 'white', padding: '50px', borderRadius: '20px', textAlign: 'center', width: '100%', maxWidth: '400px', boxShadow: darkMode ? 'none' : '0 10px 30px rgba(0,0,0,0.1)' };
  const inputStyle = { width: '100%', padding: '12px', marginBottom: '20px', border: `1px solid ${darkMode ? '#333' : '#ddd'}`, borderRadius: '8px', background: darkMode ? '#2c2c2c' : '#f9f9f9', color: darkMode ? 'white' : '#333', outline: 'none' };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        {sent ? (
          <div>
            <i className="fas fa-envelope-open-text" style={{ fontSize: '4rem', color: '#25D366', marginBottom: '20px' }}></i>
            <h3 style={{ color: '#333' }}>تحقق من بريدك الإلكتروني!</h3>
            <p style={{ color: '#666' }}>تم إرسال رابط إعادة تعيين كلمة المرور إلى {email}.</p>
          </div>
        ) : (
          <>
            <i className="fas fa-key" style={{ fontSize: '4rem', color: '#0056b3', marginBottom: '20px' }}></i>
            <h2 style={{ color: '#0056b3', marginBottom: '10px' }}>{t('forgot_title')}</h2>
            <p style={{ color: '#666', marginBottom: '30px' }}>{t('forgot_desc')}</p>
            <form onSubmit={handleReset}>
              <input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="name@company.com" style={inputStyle} />
              <button type="submit" disabled={loading} style={{ width: '100%', padding: '12px', background: '#0056b3', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '1rem' }}>{loading ? '...' : 'إرسال رابط إعادة التعيين'}</button>
            </form>
            <div style={{ marginTop: '20px', fontSize: '0.9rem' }}>
              <Link to="/login" style={{ color: '#0056b3', fontWeight: 'bold' }}>عودة للدخول</Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}