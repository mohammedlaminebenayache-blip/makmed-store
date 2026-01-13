import React, { useContext, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { LanguageContext } from '../context/LanguageContext';
import { supabase } from '../services/supabaseClient';

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, clearCart, addToCart } = useContext(CartContext); // إضافة addToCart
  const { t } = useContext(LanguageContext);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const whatsappNumber = "213551677045"; 

  // استيراد سلة محفوظة (من صفحة إعادة الطلب)
  useEffect(() => {
      const importedCart = localStorage.getItem('makmed_import_cart');
      if (importedCart) {
          try {
              const items = JSON.parse(importedCart);
              items.forEach(item => addToCart(item));
              localStorage.removeItem('makmed_import_cart'); // تنظيف بعد الاستيراد
          } catch (e) {
              console.error("Failed to import cart", e);
          }
      }
  }, [addToCart]);

  // ... باقي الكود كالسابق (handleCheckout, etc) ...
  // للتوفير المساحة، سأضع جزء الزر الجديد فقط:
  /*
  const handleCheckout = ... // كود واتساب كما هو
  */

  const handleCheckout = async (e) => {
    e.preventDefault();
    if (cart.length === 0) return alert('السلة فارغة');
    setLoading(true);
    
    let whatsappMessage = `🆕 *${t('cart_checkout')} MakMed* 🛒\n\n`;
    whatsappMessage += `👤 *${t('contact_name_label')}:* ${formData.name}\n`;
    whatsappMessage += `📞 *${t('contact_phone_label')}:* ${formData.phone}\n`;
    whatsappMessage += `📧 *${t('contact_email_label')}:* ${formData.email}\n`;
    whatsappMessage += `📝 *${t('cart_form_notes')}:* ${formData.message}\n`;
    whatsappMessage += `-------------------------\n`;
    whatsappMessage += `📦 *${t('nav_products')}*:\n`;
    
    cart.forEach((item, index) => {
      whatsappMessage += `${index + 1}. ${item.name}\n`;
      whatsappMessage += `   📌 ${t('cart_total_items')}: ${item.quantity}\n`;
    });

    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

    try {
      for (const item of cart) {
        await supabase.from('orders').insert([{ product_id: item.id, customer_name: formData.name, email: formData.email, phone: formData.phone, message: `${formData.message} (${t('cart_total_items')}: ${item.quantity})` }]);
      }
      window.open(whatsappUrl, '_blank');
      alert(t('cart_btn_submit'));
      clearCart();
      setFormData({ name: '', email: '', phone: '', message: '' });
    } catch (error) {
      console.error(error);
      alert('Error sending request.');
      window.open(whatsappUrl, '_blank');
    }
    setLoading(false);
  };

  if (cart.length === 0) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '50px' }}>
        <h2>{t('cart_empty')}</h2>
        <p>{t('cart_no_items')}</p>
        <Link to="/products" style={{ color: '#0056b3', fontSize: '1.2rem' }}>{t('cart_btn_shop')}</Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '40px' }}>{t('cart_title')}</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px' }}>
        <div style={{ flex: 2, minWidth: '300px' }}>
          {cart.map((item) => (
            <div key={item.id} style={{ display: 'flex', background: 'white', padding: '15px', marginBottom: '15px', borderRadius: '10px', alignItems: 'center', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
              <img src={item.image_url} alt={item.name} style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '5px', marginLeft: '15px' }} />
              <div style={{ flex: 1 }}><h3 style={{ margin: '0 0 5px 0', fontSize: '1rem' }}>{item.name}</h3><p style={{ margin: 0, color: '#666', fontSize: '0.9rem' }}>{t('cart_total_items')}: {item.quantity}</p></div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <button onClick={() => updateQuantity(item.id, item.quantity - 1)} style={{ width: '30px', height: '30px', borderRadius: '50%', border: 'none', background: '#eee', cursor: 'pointer' }}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, item.quantity + 1)} style={{ width: '30px', height: '30px', borderRadius: '50%', border: 'none', background: '#0056b3', color: 'white', cursor: 'pointer' }}>+</button>
                <button onClick={() => removeFromCart(item.id)} style={{ marginRight: '10px', color: 'red', background: 'none', border: 'none', cursor: 'pointer' }}><i className="fas fa-trash"></i></button>
              </div>
            </div>
          ))}
        </div>
        <div style={{ flex: 1, minWidth: '300px' }}>
          <div style={{ background: 'white', padding: '30px', borderRadius: '10px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
            <h3>{t('cart_checkout')}</h3>
            <p style={{fontSize: '0.9rem', color: '#666'}}>{t('cart_checkout_desc')}</p>
            <hr style={{ margin: '20px 0' }} />
            <form onSubmit={handleCheckout}>
              <input type="text" placeholder={t('cart_form_name')} required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} style={{ width: '100%', padding: '10px', marginBottom: '10px', border: '1px solid #ddd', borderRadius: '5px' }} />
              <input type="email" placeholder={t('cart_form_email')} required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} style={{ width: '100%', padding: '10px', marginBottom: '10px', border: '1px solid #ddd', borderRadius: '5px' }} />
              <input type="tel" placeholder={t('cart_form_phone')} required value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} style={{ width: '100%', padding: '10px', marginBottom: '10px', border: '1px solid #ddd', borderRadius: '5px' }} />
              <textarea placeholder={t('cart_form_notes')} value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} style={{ width: '100%', padding: '10px', marginBottom: '10px', border: '1px solid #ddd', borderRadius: '5px' }} rows="3"></textarea>
              
              {/* زر الشراء السريع / تأكيد الطلب */}
              <button type="submit" disabled={loading} style={{ width: '100%', padding: '15px', background: '#28a745', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '1.1rem', marginTop: '10px' }}>
                {loading ? 'Processing...' : 'شراء سريع / تأكيد الطلب'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}