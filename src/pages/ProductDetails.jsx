import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '../services/supabaseClient';

export default function ProductDetails() {
  const { id } = useParams(); // جلب الـ id من الرابط
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [orderSuccess, setOrderSuccess] = useState(false);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      console.error('Error fetching product:', error);
    } else {
      setProduct(data);
    }
    setLoading(false);
  };

  const handleQuoteRequest = async (e) => {
    e.preventDefault();
    setOrderSuccess(false);

    const formData = new FormData(e.target);
    
    // حفظ الطلب في جدول orders
    const { error } = await supabase.from('orders').insert([
      {
        product_id: id,
        customer_name: formData.get('name'),
        organization: formData.get('org'),
        phone: formData.get('phone'),
        email: formData.get('email'),
        message: formData.get('message'),
      },
    ]);

    if (error) {
      alert('حدث خطأ أثناء إرسال الطلب: ' + error.message);
    } else {
      setOrderSuccess(true);
      e.target.reset();
    }
  };

  if (loading) return <div style={{ textAlign: 'center', marginTop: '50px' }}>جاري تحميل البيانات...</div>;
  if (!product) return <div style={{ textAlign: 'center', marginTop: '50px' }}>المنتج غير موجود</div>;

  return (
    <div style={{ padding: '20px', maxWidth: '1000px', margin: '0 auto' }}>
      <Link to="/products" style={{ display: 'inline-block', marginBottom: '20px', color: '#0056b3' }}>
        &larr; العودة للمنتجات
      </Link>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px', background: 'white', padding: '30px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
        
        {/* قسم الصور والملفات */}
        <div style={{ flex: '1', minWidth: '300px' }}>
          <img 
            src={product.image_url || 'https://via.placeholder.com/500x400'} 
            alt={product.name} 
            style={{ width: '100%', borderRadius: '10px', marginBottom: '20px' }} 
          />
          {product.pdf_url && (
            <a 
              href={product.pdf_url} 
              target="_blank" 
              rel="noopener noreferrer"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', color: '#dc3545', fontWeight: 'bold', textDecoration: 'none' }}
            >
              <i className="fas fa-file-pdf"></i> تحميل كاتالوج المنتج (PDF)
            </a>
          )}
        </div>

        {/* قسم المعلومات */}
        <div style={{ flex: '1.5', minWidth: '300px' }}>
          <h1 style={{ color: '#0056b3' }}>{product.name}</h1>
          <p style={{ color: '#666', marginBottom: '20px' }}>
            {product.available ? <span style={{ color: 'green' }}>● متوفر</span> : <span style={{ color: 'red' }}>● غير متوفر حالياً</span>}
          </p>

          <h3>الوصف</h3>
          <p style={{ lineHeight: '1.8' }}>{product.description}</p>

          <h3 style={{ marginTop: '20px' }}>المواصفات التقنية</h3>
          <p style={{ whiteSpace: 'pre-line', background: '#f9f9f9', padding: '15px', borderRadius: '5px' }}>
            {product.specifications || 'لا توجد مواصفات مضافة'}
          </p>

          {/* نموذج طلب عرض السعر */}
          <div style={{ marginTop: '40px', borderTop: '1px solid #eee', paddingTop: '20px' }}>
            <h3>طلب عرض سعر لهذا المنتج</h3>
            {orderSuccess && <p style={{ color: 'green', fontWeight: 'bold' }}>تم إرسال طلبك بنجاح! سنتواصل معك قريباً.</p>}
            
            <form onSubmit={handleQuoteRequest}>
              <div style={{ display: 'grid', gap: '10px', marginBottom: '10px' }}>
                <input name="name" type="text" placeholder="الاسم الكامل *" required style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '5px', width: '100%' }} />
                <input name="org" type="text" placeholder="اسم المؤسسة / الهيئة" style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '5px', width: '100%' }} />
                <div style={{ display: 'flex', gap: '10px' }}>
                  <input name="phone" type="tel" placeholder="رقم الهاتف *" required style={{ flex: 1, padding: '10px', border: '1px solid #ccc', borderRadius: '5px' }} />
                  <input name="email" type="email" placeholder="البريد الإلكتروني *" required style={{ flex: 1, padding: '10px', border: '1px solid #ccc', borderRadius: '5px' }} />
                </div>
                <textarea name="message" rows="3" placeholder="أي تفاصيل إضافية..." style={{ width: '100%', padding: '10px', border: '1px solid #ccc', borderRadius: '5px' }}></textarea>
                <button type="submit" style={{ background: '#0056b3', color: 'white', border: 'none', padding: '12px', borderRadius: '5px', cursor: 'pointer', width: '100%' }}>
                  إرسال الطلب
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}