import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { LanguageContext } from '../context/LanguageContext';

export default function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);
  const { t } = useContext(LanguageContext);

  return (
    <div style={{ background: 'white', borderRadius: '10px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ height: '200px', overflow: 'hidden' }}>
        <img src={product.image_url || 'https://via.placeholder.com/400x300?text=MakMed'} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>
      <div style={{ padding: '15px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <h3 style={{ fontSize: '1.1rem', marginBottom: '10px', color: '#333' }}>{product.name}</h3>
        <p style={{ color: '#666', fontSize: '0.9rem', marginBottom: '15px', flexGrow: 1 }}>{product.description ? product.description.substring(0, 70) + '...' : 'لا يوجد وصف'}</p>
        
        <div style={{ marginTop: 'auto' }}>
          <Link to={`/product/${product.id}`} style={{ display: 'block', textAlign: 'center', textDecoration: 'none', background: '#f0f0f0', color: '#333', padding: '10px', borderRadius: '5px', marginBottom: '10px' }}>{t('card_details')}</Link>
          
          <button 
            onClick={() => { addToCart(product); alert('تمت الإضافة للسلة'); }}
            style={{ width: '100%', background: '#0056b3', color: 'white', border: 'none', padding: '10px', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}
          >
            {t('btn_add_to_cart')}
          </button>
        </div>
      </div>
    </div>
  );
}