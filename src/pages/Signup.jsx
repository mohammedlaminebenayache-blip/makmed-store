import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../services/supabaseClient';
import { ThemeContext } from '../context/ThemeContext';
import { LanguageContext } from '../context/LanguageContext';

export default function Signup() {
  const { darkMode } = useContext(ThemeContext) || { darkMode: false };
  const { t } = useContext(LanguageContext);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ full_name: '', email: '', password: '', phone: '', message: '' });
  const [selectedCategories, setSelectedCategories] = useState(['معدات طبية']); // افتراضي

  const categories = ['معدات طبية', 'مشاريع طبية', 'المواد الاستهلاكية', 'معدات مكتبية', 'أخرى (تذكر في الملاحظات)'];

  const toggleCategory = (cat) => {
    if (selectedCategories.includes(cat)) setSelectedCategories(selectedCategories.filter(c => c !== cat));
    else setSelectedCategories([...selectedCategories, cat]);
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);
    const { email, password, full_name, phone, message } = formData;
    const categoriesString = selectedCategories.join(', ');
    const fullMessage = `${categoriesString}. ${message}`;

    try {
      const { data: { user }, error: signUpError } = await supabase.auth.signUp({
        email, password, options: { data: { full_name, phone } }
      });
      if (signUpError) throw signUpError;
      await supabase.from('orders').insert([{ customer_name: full_name, email, phone, message: fullMessage, status: 'pending_request' }]);
      alert('تم إنشاء الحساب وطلب عرض السعر بنجاح! يمكنك الدخول الآن.');
      navigate('/login');
    } catch (error) {
      alert('حدث خطأ: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const containerStyle = { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px', background: darkMode ? '#121212' : '#f4f7f6' };
  const cardStyle = { background: darkMode ? '#1e1e1e' : 'white', width: '100%', maxWidth: '600px', padding: '40px', borderRadius: '20px', boxShadow: darkMode ? 'none' : '0 10px 30px rgba(0,0,0,0.1)' };
  const inputStyle = { width: '100%', padding: '12px', marginBottom: '15px', border: `1px solid ${darkMode ? '#333' : '#ddd'}`, borderRadius: '8px', background: darkMode ? '#2c2c2c' : '#f9f9f9', color: darkMode ? 'white' : '#333', outline: 'none' };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h2 style={{ textAlign: 'center', color: '#0056b3', marginBottom: '10px' }}>{t('signup_page')}</h2>
        <p style={{ textAlign: 'center', color: '#666', marginBottom: '30px', fontSize: '0.9rem' }}>
            إنشاء حساب جديد وطلب عرض أسعار فوري للمواد التي تحتاجها.
        </p>

        <form onSubmit={handleSignup}>
          <input type="text" required placeholder={t('signup_name')} value={formData.full_name} onChange={e => setFormData({...formData, full_name: e.target.value})} style={inputStyle} />
          <input type="email" required placeholder={t('signup_email')} value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} style={inputStyle} />
          <input type="password" required placeholder={t('signup_pass')} value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} style={inputStyle} />
          <input type="tel" required placeholder={t('signup_phone')} value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} style={inputStyle} />
          <textarea required placeholder={t('signup_notes')} value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} style={{ ...inputStyle, height: '80px' }}></textarea>
          
          <div style={{ background: darkMode ? '#2c2c2c' : '#f9f9f9', padding: '15px', borderRadius: '8px', marginBottom: '30px' }}>
            <label style={{ display: 'block', marginBottom: '10px', fontWeight: 'bold', color: darkMode ? '#fff' : '#333' }}>{t('signup_materials')}</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {categories.map(cat => (
                <label key={cat} style={{ display: 'flex', alignItems: 'center', cursor: 'pointer', padding: '10px', border: `1px solid ${darkMode ? '#333' : '#ddd'}`, borderRadius: '6px', background: selectedCategories.includes(cat) ? '#0056b3' : 'transparent', color: selectedCategories.includes(cat) ? '#fff' : (darkMode ? '#ccc' : '#333'), flex: '1', justifyContent: 'center' }}>
                  <input type="checkbox" checked={selectedCategories.includes(cat)} onChange={() => toggleCategory(cat)} style={{ marginRight: '8px' }} /> {cat}
                </label>
              ))}
            </div>
          </div>

          <button type="submit" disabled={loading} style={{ width: '100%', padding: '15px', background: '#0056b3', color: 'white', border: 'none', borderRadius: '10px', cursor: 'pointer', fontSize: '1.1rem', fontWeight: 'bold', marginBottom: '20px' }}>
            {loading ? '...' : t('signup_btn')}
          </button>
        </form>

        <div style={{ textAlign: 'center', borderTop: `1px solid ${darkMode ? '#333' : '#eee'}`, paddingTop: '20px', fontSize: '0.9rem' }}>
          <span style={{ color: darkMode ? '#ccc' : '#666' }}>{t('signup_login')} </span>
          <Link to="/login" style={{ color: '#0056b3', fontWeight: 'bold', marginLeft: '5px' }}>{t('nav_login')}</Link>
        </div>
      </div>
    </div>
  );
}