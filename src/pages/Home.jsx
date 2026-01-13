import React from 'react';
import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { LanguageContext } from '../context/LanguageContext';

export default function Home() {
  const { t } = useContext(LanguageContext);

  return (
    <div style={{ width: '100%', maxWidth: '1000px', margin: '0 auto', padding: '50px 20px', textAlign: 'center' }}>
      
      {/* قسم اللوغو */}
      <div style={{ marginBottom: '40px' }}>
        <img 
          src="/logo.jpg" 
          alt="MakMed Logo" 
          style={{ maxWidth: '180px', height: 'auto' }} 
          onError={(e) => { e.target.style.display = 'none'; document.getElementById('home-fallback').style.display = 'block'; }}
        />
        <h1 id="home-fallback" style={{ display: 'none', fontSize: '2.5rem', color: '#0056b3' }}>MakMed</h1>
      </div>

      {/* قسم العنوان والوصف */}
      <h2 style={{ color: '#0056b3', fontSize: '2.2rem', marginBottom: '20px', fontWeight: '700' }}>
        {t('hero_title')}
      </h2>
      <p style={{ fontSize: '1.1rem', color: '#555', marginBottom: '40px', lineHeight: '1.6', maxWidth: '800px', margin: '0 auto 40px auto' }}>
        {t('hero_desc')}
      </p>

      {/* الأزرار العلوية */}
      <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', marginBottom: '60px', flexWrap: 'wrap' }}>
        <Link to="/products">
          <button 
            style={{ 
              padding: '12px 35px', 
              background: '#0056b3', 
              color: 'white', 
              border: 'none', 
              borderRadius: '25px', 
              fontSize: '1.1rem', 
              cursor: 'pointer', 
              fontWeight: 'bold', 
              transition: 'all 0.3s ease' 
            }} 
            onMouseOver={(e) => e.target.style.background = '#004494'} 
            onMouseOut={(e) => e.target.style.background = '#0056b3'}
          >
            {t('btn_shop')}
          </button>
        </Link>

        {/* زر إضافة للشاشة الرئيسية */}
        <button 
          onClick={async () => {
            if (window.navigator.share) {
              try {
                await navigator.share({
                  title: 'MakMed App',
                  text: 'قم بتثبيت تطبيق MakMed للتجربة الأفضل',
                  url: window.location.href,
                });
              } catch (err) {
                console.log('Share failed', err);
              }
            } else {
              alert("لاستخدام هذه الميزة، استخدم المتصفح في وضع 'تطبيق ويب' أو أضف الصفحة للشاشة الرئيسية من إعدادات المتصفح.");
            }
          }}
          style={{ 
            padding: '10px 20px', 
            background: '#6c757d', 
            color: 'white', 
            border: 'none', 
            borderRadius: '5px', 
            cursor: 'pointer',
            fontWeight: 'bold',
            transition: 'background 0.3s'
          }} 
          onMouseOver={(e) => e.target.style.background = '#5a6268'} 
          onMouseOut={(e) => e.target.style.background = '#6c757d'}
        >
          ⚡ إضافة للشاشة الرئيسية
        </button>
      </div>
      
      {/* عنوان الخدمات */}
      <h3 style={{marginBottom:'30px'}}>{t('services_title')}</h3>
      
      {/* شبكة الخدمات */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '30px', marginTop: '50px' }}>
        
        {/* خدمة 1 */}
        <div 
          style={{ 
            background: 'white', 
            padding: '30px', 
            borderRadius: '12px', 
            boxShadow: '0 4px 15px rgba(0,0,0,0.05)', 
            width: '100%', 
            maxWidth: '300px', 
            transition: 'transform 0.3s',
            cursor: 'default'
          }} 
          onMouseOver={(e) => e.target.style.transform = 'translateY(-5px)'} 
          onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
        >
          <i className="fas fa-procedures" style={{ fontSize: '3rem', color: '#00a8cc', marginBottom: '20px' }}></i>
          <h3 style={{ margin: '0 0 15px 0', color: '#333' }}>{t('service_1_title')}</h3>
          <p style={{ color: '#666', fontSize: '0.95rem', margin: 0 }}>{t('service_1_desc')}</p>
        </div>

        {/* خدمة 2 */}
        <div 
          style={{ 
            background: 'white', 
            padding: '30px', 
            borderRadius: '12px', 
            boxShadow: '0 4px 15px rgba(0,0,0,0.05)', 
            width: '100%', 
            maxWidth: '300px', 
            transition: 'transform 0.3s',
            cursor: 'default'
          }} 
          onMouseOver={(e) => e.target.style.transform = 'translateY(-5px)'} 
          onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
        >
          <i className="fas fa-hospital-alt" style={{ fontSize: '3rem', color: '#00a8cc', marginBottom: '20px' }}></i>
          <h3 style={{ margin: '0 0 15px 0', color: '#333' }}>{t('service_2_title')}</h3>
          <p style={{ color: '#666', fontSize: '0.95rem', margin: 0 }}>{t('service_2_desc')}</p>
        </div>

        {/* خدمة 3 */}
        <div 
          style={{ 
            background: 'white', 
            padding: '30px', 
            borderRadius: '12px', 
            boxShadow: '0 4px 15px rgba(0,0,0,0.05)', 
            width: '100%', 
            maxWidth: '300px', 
            transition: 'transform 0.3s',
            cursor: 'default'
          }} 
          onMouseOver={(e) => e.target.style.transform = 'translateY(-5px)'} 
          onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
        >
          <i className="fas fa-print" style={{ fontSize: '3rem', color: '#00a8cc', marginBottom: '20px' }}></i>
          <h3 style={{ margin: '0 0 15px 0', color: '#333' }}>{t('service_3_title')}</h3>
          <p style={{ color: '#666', fontSize: '0.95rem', margin: 0 }}>{t('service_3_desc')}</p>
        </div>

      </div>
    </div>
  );
}