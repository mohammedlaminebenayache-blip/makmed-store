import React, { useState, useEffect, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../services/supabaseClient';
import { CartContext } from '../context/CartContext';
import { LanguageContext } from '../context/LanguageContext';
import { ThemeContext } from '../context/ThemeContext';

export default function Navbar() {
  const [user, setUser] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  
  const { cartTotal } = useContext(CartContext);
  const { lang, setLang, t } = useContext(LanguageContext);
  const { darkMode, toggleTheme } = useContext(ThemeContext) || { darkMode: false, toggleTheme: () => {} };

  useEffect(() => {
    const getUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setUser(session?.user);
    };
    getUser();
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user);
    });
    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/login');
  };

  const changeLanguage = (l) => {
    setLang(l);
    setIsOpen(false);
  };

  return (
    <>
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 30px', height: '80px', background: darkMode ? '#1a1a1a' : 'white', boxShadow: '0 2px 8px rgba(0,0,0,0.08)', position: 'sticky', top: 0, zIndex: 1000, borderBottom: darkMode ? '1px solid #333' : 'none' }}>
        
        {/* 1. Left: Menu Button */}
        <div>
          <button onClick={() => setIsOpen(!isOpen)} style={{ background: 'transparent', border: 'none', color: darkMode ? '#fff' : '#333', fontSize: '1.5rem', cursor: 'pointer' }}>
            <i className="fas fa-bars"></i>
          </button>
        </div>

        {/* 2. Center: Logo */}
        <div style={{ flex: '0 0 auto', textAlign: 'center' }}>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
            <img src="/logo.jpg" alt="Logo" style={{ height: '60px', width: 'auto', objectFit: 'contain' }} onError={(e) => { e.target.style.display = 'none'; document.getElementById('nav-logo-text').style.display = 'block'; }} />
            <span id="nav-logo-text" style={{ display: 'none', fontSize: '1.5rem', fontWeight: 'bold', color: '#0056b3' }}>MakMed</span>
          </Link>
        </div>

        {/* 3. Right: Icons */}
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          
          {/* Cart */}
          <Link to="/cart" style={{ position: 'relative', color: darkMode ? '#fff' : '#333', fontSize: '1.3rem', textDecoration: 'none' }}>
            <i className="fas fa-shopping-cart"></i>
            {cartTotal > 0 && <span style={{ position: 'absolute', top: '-5px', right: '-8px', background: 'red', color: 'white', borderRadius: '50%', width: '18px', height: '18px', fontSize: '0.7rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{cartTotal}</span>}
          </Link>

          {/* User/Login */}
          <Link to={user ? '/account' : '/login'} style={{ color: '#0056b3', textDecoration: 'none', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.95rem' }}>
            <i className={user ? "fas fa-user-circle" : "fas fa-sign-in-alt"} style={{ fontSize: '1.2rem' }}></i>
            {user ? t('nav_account') : t('nav_login')}
          </Link>
        </div>
      </nav>

      {/* ========================== */}
      {/* Sidebar (القائمة الجانبية) */}
      {/* ========================== */}
      {isOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100vh', background: 'rgba(0,0,0,0.5)', zIndex: 9999 }} onClick={() => setIsOpen(false)}>
          <div style={{ position: 'absolute', top: 0, left: 0, width: '300px', height: '100vh', background: darkMode ? '#1e1e1e' : 'white', boxShadow: '5px 0 15px rgba(0,0,0,0.1)', display: 'flex', flexDirection: 'column', animation: 'slideIn 0.3s' }} onClick={(e) => e.stopPropagation()}>
            
            {/* Header */}
            <div style={{ padding: '20px', borderBottom: '1px solid #eee', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ margin: 0, color: '#0056b3' }}>القائمة</h3>
              <button onClick={() => setIsOpen(false)} style={{ background: 'none', border: 'none', fontSize: '1.5rem', color: '#999', cursor: 'pointer' }}>✕</button>
            </div>

            {/* Items */}
            <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '15px', flex: 1, overflowY: 'auto' }}>
              <Link to="/" onClick={() => setIsOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: '15px', textDecoration: 'none', color: '#333', fontSize: '1.1rem' }}><i className="fas fa-home" style={{ width: '25px', color: '#0056b3' }}></i> {t('nav_home')}</Link>
              <Link to="/products" onClick={() => setIsOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: '15px', textDecoration: 'none', color: '#333', fontSize: '1.1rem' }}><i className="fas fa-box-open" style={{ width: '25px', color: '#0056b3' }}></i> {t('nav_products')}</Link>
              <Link to="/contact" onClick={() => setIsOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: '15px', textDecoration: 'none', color: '#333', fontSize: '1.1rem' }}><i className="fas fa-envelope" style={{ width: '25px', color: '#0056b3' }}></i> {t('nav_contact')}</Link>

              <div style={{ height: '1px', background: '#eee', margin: '10px 0' }}></div>

              <Link to={user ? '/account' : '/login'} onClick={() => setIsOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: '15px', textDecoration: 'none', color: '#0056b3', fontWeight: 'bold', fontSize: '1.1rem' }}><i className={user ? "fas fa-user" : "fas fa-sign-in-alt"} style={{ width: '25px', color: '#0056b3' }}></i> {user ? t('nav_account') : t('nav_login')}</Link>
              
              {user && (
                <>
                  <Link to="/settings" onClick={() => setIsOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: '15px', textDecoration: 'none', color: '#333', fontSize: '1.1rem' }}><i className="fas fa-cog" style={{ width: '25px', color: '#0056b3' }}></i> {t('settings_title')}</Link>
                  <button onClick={handleLogout} style={{ display: 'flex', alignItems: 'center', gap: '15px', width: '100%', background: 'transparent', border: 'none', color: '#dc3545', fontSize: '1.1rem', cursor: 'pointer', textAlign: 'right', justifyContent: 'flex-end', marginTop: '10px' }}><i className="fas fa-sign-out-alt" style={{ width: '25px' }}></i> {t('nav_logout')}</button>
                </>
              )}

              <div style={{ height: '1px', background: '#eee', margin: '20px 0' }}></div>

              {/* Languages */}
              <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
                 <button onClick={() => changeLanguage('ar')} style={{ background: lang === 'ar' ? '#0056b3' : '#eee', color: lang === 'ar' ? '#fff' : '#333', border: 'none', padding: '8px 12px', borderRadius: '5px', cursor: 'pointer', flex: 1 }}>عربي</button>
                 <button onClick={() => changeLanguage('fr')} style={{ background: lang === 'fr' ? '#0056b3' : '#eee', color: lang === 'fr' ? '#fff' : '#333', border: 'none', padding: '8px 12px', borderRadius: '5px', cursor: 'pointer', flex: 1 }}>Fr</button>
                 <button onClick={() => changeLanguage('en')} style={{ background: lang === 'en' ? '#0056b3' : '#eee', color: lang === 'en' ? '#fff' : '#333', border: 'none', padding: '8px 12px', borderRadius: '5px', cursor: 'pointer', flex: 1 }}>En</button>
              </div>

              {/* Dark Mode Toggle */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px', background: darkMode ? '#333' : '#f9f9f9', borderRadius: '8px', marginTop: '15px' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#666', fontSize: '0.9rem' }}><i className={darkMode ? "fas fa-moon" : "fas fa-sun"} style={{ color: '#0056b3', fontSize: '1.2rem' }}></i> الوضع الليلي</span>
                <button onClick={() => { toggleTheme(); }} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.5rem', color: '#666' }}>{darkMode ? <i className="fas fa-toggle-on" style={{ color: '#0056b3' }}></i> : <i className="fas fa-toggle-off" style={{ color: '#ccc' }}></i>}</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}