import React, { useState, useEffect, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../services/supabaseClient';
import { ThemeContext } from '../context/ThemeContext';
import { LanguageContext } from '../context/LanguageContext';
import { CartContext } from '../context/CartContext';

export default function Login() {
  // تعريف الحالات (States)
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const navigate = useNavigate();
  
  // استيراد السياقات
  const { darkMode } = useContext(ThemeContext) || { darkMode: false };
  const { t } = useContext(LanguageContext);
  // const { clearCart } = useContext(CartContext); // للاستخدام المستقبلي

  // تأكد من الجلسة عند فتح الصفحة
  useEffect(() => {
    const checkSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session) {
        navigate('/'); // إذا كان مسجلاً، وجهه للرئيسية
      }
    };
    checkSession();
  }, [navigate]);

  // دالة تسجيل الدخول
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        alert('خطأ في تسجيل الدخول: ' + error.message);
      } else {
        alert('تم تسجيل الدخول بنجاح!');
        navigate('/'); // التوجيه للرئيسية بعد الدخول
      }
    } catch (error) {
      console.error(error);
      alert('حدث خطأ غير متوقع، يرجى المحاولة لاحقاً.');
    } finally {
      setLoading(false);
    }
  };

  // تعريف الأنماط (Styles) لتجنب تعقيد JSX
  const containerStyle = {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: darkMode ? '#121212' : '#f4f7f6', // خلفية داكنة/فاتحة
    padding: '20px'
  };

  const cardStyle = {
    background: darkMode ? '#1e1e1e' : 'white',
    padding: '50px',
    borderRadius: '20px',
    boxShadow: darkMode ? 'none' : '0 15px 35px rgba(0,0,0,0.1)',
    width: '100%',
    maxWidth: '450px',
    border: darkMode ? '1px solid #333' : 'none'
  };

  const labelStyle = {
    display: 'block',
    marginBottom: '8px', 
    color: darkMode ? '#e0e0e0' : '#333', 
    fontWeight: 'bold', 
    fontSize: '0.95rem'
  };

  const inputStyle = {
    width: '100%',
    padding: '14px',
    marginBottom: '20px',
    border: `1px solid ${darkMode ? '#333' : '#ddd'}`,
    borderRadius: '8px',
    background: darkMode ? '#2c2c2c' : '#f9f9f9',
    color: darkMode ? '#fff' : '#333',
    fontSize: '1rem',
    outline: 'none',
    transition: 'border-color 0.3s'
  };

  const buttonStyle = {
    width: '100%',
    padding: '15px',
    background: '#0056b3',
    color: 'white',
    border: 'none',
    borderRadius: '10px',
    fontSize: '1.1rem',
    fontWeight: 'bold',
    cursor: loading ? 'not-allowed' : 'pointer',
    marginTop: '10px',
    transition: 'background 0.3s'
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        
        {/* العنوان */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h2 style={{ color: '#0056b3', marginBottom: '10px', fontSize: '1.8rem' }}>{t('nav_login')}</h2>
          <p style={{ color: darkMode ? '#aaa' : '#666', fontSize: '0.95rem' }}>أهلاً بك مجدداً في MakMed</p>
        </div>

        {/* نموذج الدخول */}
        <form onSubmit={handleLogin}>
          
          {/* حقل البريد الإلكتروني */}
          <div>
            <label style={labelStyle}>
              البريد الإلكتروني
            </label>
            <input
              type="email"
              required
              placeholder="example@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={inputStyle}
            />
          </div>

          {/* حقل كلمة المرور */}
          <div>
            <label style={labelStyle}>
              كلمة المرور
            </label>
            <input
              type="password"
              required
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={inputStyle}
            />
          </div>

          {/* زر تسجيل الدخول */}
          <button type="submit" disabled={loading} style={buttonStyle}>
            {loading ? 'جاري التحميل...' : 'تسجيل الدخول'}
          </button>
        </form>

        {/* رابط إنشاء حساب جديد */}
        <div style={{ textAlign: 'center', marginTop: '30px', fontSize: '0.9rem', borderTop: darkMode ? '1px solid #333' : '1px solid #eee', paddingTop: '20px' }}>
          <span style={{ color: darkMode ? '#ccc' : '#666' }}>
            ليس لديك حساب؟{' '}
            <Link to="/signup" style={{ color: '#0056b3', fontWeight: 'bold', textDecoration: 'none', fontSize: '1rem' }}>
              إنشاء حساب جديد
            </Link>
          </span>
        </div>

      </div>
    </div>
  );
}