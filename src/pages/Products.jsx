import React, { useEffect, useState } from 'react';
import { supabase } from '../services/supabaseClient';
import ProductCard from '../components/ProductCard'; // استدعاء المكون الجديد

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    const { data } = await supabase.from('products').select('*');
    if (data) {
      setProducts(data);
    }
    setLoading(false);
  };

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h2 style={{ textAlign: 'center', color: '#0056b3', marginBottom: '30px' }}>جميع المنتجات</h2>
      
      {loading ? (
        <p style={{ textAlign: 'center' }}>جاري تحميل المنتجات...</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '30px' }}>
          {products.map(product => (
            // استخدام المكون الجديد ProductCard
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}