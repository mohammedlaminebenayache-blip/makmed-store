import React, { useState, useEffect, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../services/supabaseClient';
import { LanguageContext } from '../context/LanguageContext';
import { ThemeContext } from '../context/ThemeContext';

export default function Settings() {
  const { t, lang, setLang } = useContext(LanguageContext);
  const { darkMode, toggleTheme } = useContext(ThemeContext) || { darkMode: false, toggleTheme: () => {} };
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [newPass, setNewPass] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const getUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setUser(session?.user);
    };
    getUser();
  }, []);

  const handleUpdatePassword = async () => {
    if (!newPass) return;
    setLoading(true);
    const { error } = await supabase.auth.updateUser({ password: newPass });
    if (error) alert('Error: ' + error.message);
    else { alert('Password updated successfully!'); setNewPass(''); }
    setLoading(false);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/login');
  };

  const containerStyle = { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px', background: darkMode ? '#121212' : '#f4f7f6' };
  const cardStyle = { background: darkMode ? '#1e1e1e' : 'white', width: '100%', maxWidth: '600px', padding: '40px', borderRadius: '20px', boxShadow: darkMode ? 'none' : '0 10px 30px rgba(0,0,0,0.1)' };
  const inputStyle = { width: '100%', padding: '12px', marginBottom: '15px', border: `1px solid ${darkMode ? '#333' : '#ddd'}`, borderRadius: '8px', background: darkMode ? '#2c2c2c' : '#f9f9f9', color: darkMode ? 'white' : '#333', outline: 'none' };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px', borderBottom: `1px solid ${darkMode ? '#333' : '#eee'}`, paddingBottom: '15px' }}>
          <h2 style={{ color: '#0056b3', margin: 0 }}>{t('settings_title')}</h2>
          <button onClick={handleLogout} style={{ color: '#dc3545', background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '1rem' }}>{t('settings_logout')}</button>
        </div>

        {/* قسم الحساب */}
        <h3 style={{ color: '#333', marginBottom: '15px', marginTop: '20px' }}>{t('settings_profile')}</h3>
        {user && (
          <>
            <p style={{ color: '#666', marginBottom: '10px' }}>{t('contact_email_label')}: <strong style={{ color: '#333' }}>{user.email}</strong></p>
            <p style={{ color: '#666', marginBottom: '30px' }}>{t('contact_name_label')}: <strong style={{ color: '#333' }}>{user.user_metadata?.full_name || 'User'}</strong></p>
          </>
        )}

        {/* قسم الأمان */}
        <h3 style={{ color: '#333', marginBottom: '15px' }}>{t('settings_security')}</h3>
        <div>
            <input type="password" value={newPass} onChange={(e) => setNewPass(e.target.value)} placeholder={t('signup_pass')} style={inputStyle} />
            <button onClick={handleUpdatePassword} disabled={loading} style={{ width: '100%', padding: '12px', background: '#0056b3', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '1rem', fontWeight: 'bold' }}>{loading ? '...' : 'تحديث كلمة المرور'}</button>
        </div>

        <div style={{ height: '1px', background: '#eee', margin: '40px 0' }}></div>

        {/* إعدادات العرض */}
        <h3 style={{ color: '#333', marginBottom: '15px' }}>{t('settings_theme')}</h3>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: darkMode ? '#2c2c2c' : '#f9f9f9', padding: '15px', borderRadius: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <i className={darkMode ? "fas fa-moon" : "fas fa-sun"} style={{ color: '#0056b3', fontSize: '1.2rem' }}></i>
              <span style={{ color: darkMode ? '#ccc' : '#666' }}>{darkMode ? 'الوضع الليلي (Dark Mode)' : 'الوضع النهاري (Light Mode)'}</span>
            </div>
            <button onClick={toggleTheme} style={{ background: darkMode ? '#0056b3' : '#ddd', border: 'none', color: darkMode ? '#fff' : '#333', padding: '10px 20px', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}>
                {darkMode ? 'تفعيل النهار' : 'تفعيل الليلي'}
            </button>
        </div>

        {/* رابط المركز المعرفي */}
        <div style={{ marginTop: '30px', textAlign: 'center', padding: '15px', background: darkMode ? '#2c2c2c' : '#f0f7ff', borderRadius: '8px' }}>
            <Link to="/knowledge-center" style={{ color: '#0056b3', fontWeight: 'bold', textDecoration: 'none', fontSize: '1rem' }}>
                <i className="fas fa-book-open" style={{ marginLeft: '5px' }}></i> الذهاب إلى {t('knowledge_title')}
            </Link>
        </div>
      </div>
    </div>
  );
}