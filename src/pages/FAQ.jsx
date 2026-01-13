import React, { useState, useContext } from 'react';
import { LanguageContext } from '../context/LanguageContext';
import { ThemeContext } from '../context/ThemeContext';

export default function FAQ() {
  const { t } = useContext(LanguageContext);
  const { darkMode } = useContext(ThemeContext) || { darkMode: false };
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i);

  const containerStyle = { padding: '60px 20px', maxWidth: '900px', margin: '0 auto', background: darkMode ? '#121212' : '#f4f7f6' };
  const itemStyle = { background: darkMode ? '#1e1e1e' : 'white', marginBottom: '15px', borderRadius: '10px', padding: '20px', boxShadow: darkMode ? 'none' : '0 2px 5px rgba(0,0,0,0.05)' };
  const questionStyle = { display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', fontSize: '1.1rem', fontWeight: 'bold', color: '#333', marginBottom: '10px' };

  // يمكنك إضافة المزيد من الأسئلة هنا
  const faqs = [
    { q: t('faq_q1'), a: t('faq_a1') },
    { q: t('faq_q2'), a: t('faq_a2') },
    { q: "هل تقبلون الدفع عند الاستلام؟", a: "نعم، لطلبات المؤسسات نتمكن من تقديم فواتير ودفع عند الاستلام في بعض الحالات." }
  ];

  return (
    <div style={containerStyle}>
      <h2 style={{ textAlign: 'center', color: '#0056b3', marginBottom: '40px', fontSize: '2rem' }}>{t('faq_title')}</h2>
      <div>
        {faqs.map((item, i) => (
          <div key={i} style={itemStyle}>
            <div onClick={() => toggle(i)} style={questionStyle}>
              {item.q} <span style={{ fontSize: '1.5rem', color: '#0056b3' }}>{openIndex === i ? '-' : '+'}</span>
            </div>
            {openIndex === i && <p style={{ marginTop: '15px', color: '#666', lineHeight: '1.6', borderTop: `1px solid ${darkMode ? '#333' : '#eee'}`, paddingTop: '15px' }}>{item.a}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}