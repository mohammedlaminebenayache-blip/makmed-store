import React, { useEffect, useState } from 'react';
import { supabase } from '../services/supabaseClient';

export default function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  
  // حالة إضافة منتج جديد
  const [newProduct, setNewProduct] = useState({
    name: '', category_id: 1, description: '', specifications: '',
    image_url: '', pdf_url: '', available: true
  });
  
  // حالة الصور
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [uploadingImage, setUploadingImage] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    const { data } = await supabase.from('products').select('*').order('created_at', { ascending: false });
    if (data) setProducts(data);
    setLoading(false);
  };

  // دالة حذف منتج
  const handleDelete = async (id) => {
    if (!window.confirm('هل أنت متأكد من حذف هذا المنتج؟')) return;
    
    const { error } = await supabase.from('products').delete().eq('id', id);
    if (error) alert('فشل الحذف: ' + error.message);
    else {
      fetchProducts();
      // حذف الصورة من التخزين (اختياري لتفادي تكدس الملفات القديمة)
      // const product = products.find(p => p.id === id);
      // if(product && product.image_url) { ... logic to delete from storage ... }
    }
  };

  // دالة التعامل مع اختيار الصورة من الكمبيوتر
  const handleImageSelect = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);
      // إنشاء رابط مؤقت للمعاينة الفورية
      setImagePreview(URL.createObjectURL(file));
    }
  };

  // دالة رفع الصورة إلى Supabase Storage
    const uploadImageToSupabase = async () => {
    if (!imageFile) return;
    setUploadingImage(true);

    // --- الحل الجذري: أخذ الامتداد فقط وجعل الاسم رقمي ---
    const ext = imageFile.name.split('.').pop(); // مثلاً: jpg
    const fileName = `${Date.now()}.${ext}`; // يصبح الاسم: 169023456.jpg
    // -------------------------------------------------

    try {
      console.log("جاري رفع الصورة باسم جديد:", fileName);

      const { data, error } = await supabase.storage
        .from('products')
        .upload(fileName, imageFile);

      if (error) {
        console.error("تفاصيل الخطأ:", error);
        throw error;
      }

      const { data: { publicUrl } } = supabase.storage
        .from('products')
        .getPublicUrl(fileName);

      setNewProduct({ ...newProduct, image_url: publicUrl });
      alert('تم رفع الصورة بنجاح! يمكنك الآن حفظ المنتج.');
    } catch (error) {
      console.error('Upload Error:', error);
      alert('حدث خطأ أثناء رفع الصورة: ' + error.message);
    } finally {
      setUploadingImage(false);
    }
  };
  // دالة حفظ المنتج النهائي في قاعدة البيانات
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!newProduct.image_url) {
      alert('يرجى رفع صورة للمنتج أولاً');
      return;
    }

    setLoading(true);

    const { error } = await supabase.from('products').insert([newProduct]);

    if (error) {
      alert('فشل الإضافة: ' + error.message);
    } else {
      alert('تمت إضافة المنتج بنجاح');
      setShowForm(false);
      resetForm();
      fetchProducts();
    }
    setLoading(false);
  };

  const resetForm = () => {
    setNewProduct({
      name: '', category_id: 1, description: '', specifications: '',
      image_url: '', pdf_url: '', available: true
    });
    setImageFile(null);
    setImagePreview(null);
  };

  return (
    <div style={{ padding: '40px 20px', maxWidth: '1200px', margin: '0 auto', background: '#f4f7f6', minHeight: '100vh' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <div>
          <h2 style={{ color: '#0056b3', margin: 0 }}>إدارة المنتجات</h2>
          <p style={{ color: '#666', margin: '5px 0 0 0' }}>التحكم في المخزون والأسعار</p>
        </div>
        <button 
          onClick={() => setShowForm(!showForm)} 
          style={{ 
            background: '#0056b3', 
            color: 'white', 
            border: 'none', 
            padding: '12px 25px', 
            borderRadius: '8px', 
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            fontWeight: 'bold',
            fontSize: '1rem'
          }}
        >
          {showForm ? <i className="fas fa-times"></i> : <i className="fas fa-plus"></i>}
          {showForm ? 'إلغاء' : 'إضافة منتج جديد'}
        </button>
      </div>

      {/* نموذج إضافة منتج (يظهر عند الضغط على الزر) */}
      {showForm && (
        <div style={{ 
            background: 'white', 
            padding: '30px', 
            borderRadius: '12px', 
            marginBottom: '40px', 
            boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
            border: '1px solid #e1e4e8'
          }}>
          <h3 style={{ borderBottom: '2px solid #f0f0f0', paddingBottom: '10px', marginBottom: '20px', color: '#333' }}>
            إدخال بيانات المنتج
          </h3>
          
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
              
              {/* البيانات الأساسية */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <div>
                  <label style={{ fontWeight: '600', display: 'block', marginBottom: '5px' }}>اسم المنتج</label>
                  <input 
                    required placeholder="مثال: سرير طبي كهربائي" 
                    value={newProduct.name} 
                    onChange={e => setNewProduct({...newProduct, name: e.target.value})} 
                    style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '6px' }}
                  />
                </div>
                <div>
                  <label style={{ fontWeight: '600', display: 'block', marginBottom: '5px' }}>الفئة</label>
                  <select 
                    value={newProduct.category_id}
                    onChange={e => setNewProduct({...newProduct, category_id: parseInt(e.target.value)})}
                    style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '6px' }}
                  >
                    <option value={1}>معدات طبية</option>
                    <option value={2}>مشاريع طبية</option>
                    <option value={3}>المواد الاستهلاكية</option>
                    <option value={4}>معدات مكتبية</option>
                  </select>
                </div>
                <div>
                  <label style={{ fontWeight: '600', display: 'block', marginBottom: '5px' }}>حالة التوفر</label>
                  <select 
                    value={newProduct.available}
                    onChange={e => setNewProduct({...newProduct, available: e.target.value === 'true'})}
                    style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '6px' }}
                  >
                    <option value="true">متوفر</option>
                    <option value="false">نفذت الكمية</option>
                  </select>
                </div>
              </div>

              {/* الوصف والمواصفات */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <div>
                  <label style={{ fontWeight: '600', display: 'block', marginBottom: '5px' }}>الوصف</label>
                  <textarea 
                    required placeholder="وصف مختصر للمنتج..."
                    value={newProduct.description}
                    onChange={e => setNewProduct({...newProduct, description: e.target.value})}
                    style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '6px', height: '80px' }}
                  ></textarea>
                </div>
                <div>
                  <label style={{ fontWeight: '600', display: 'block', marginBottom: '5px' }}>المواصفات التقنية</label>
                  <textarea 
                    placeholder="التفاصيل الدقيقة..."
                    value={newProduct.specifications}
                    onChange={e => setNewProduct({...newProduct, specifications: e.target.value})}
                    style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '6px', height: '80px' }}
                  ></textarea>
                </div>
                <div>
                  <label style={{ fontWeight: '600', display: 'block', marginBottom: '5px' }}>رابط ملف PDF (اختياري)</label>
                  <input 
                    placeholder="https://..." 
                    value={newProduct.pdf_url}
                    onChange={e => setNewProduct({...newProduct, pdf_url: e.target.value})}
                    style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '6px' }}
                  />
                </div>
              </div>
            </div>

            {/* قسم رفع الصورة */}
            <div style={{ marginTop: '20px', padding: '20px', background: '#f9f9f9', borderRadius: '8px' }}>
              <h4 style={{ margin: '0 0 15px 0' }}>صورة المنتج</h4>
              
              {/* عرض المعاينة */}
              {imagePreview && (
                <div style={{ marginBottom: '15px' }}>
                  <img src={imagePreview} alt="Preview" style={{ maxWidth: '150px', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.2)' }} />
                  <p style={{ color: 'green', fontSize: '0.9rem' }}>✓ الصورة جاهزة للحفظ</p>
                </div>
              )}

              <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
                <input 
                  type="file" 
                  accept="image/*"
                  onChange={handleImageSelect}
                  style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '5px' }}
                />
                
                <button 
                  type="button" // مهم جداً أن يكون button وليس submit
                  onClick={uploadImageToSupabase}
                  disabled={!imageFile || uploadingImage}
                  style={{ 
                    background: uploadingImage ? '#999' : '#28a745', 
                    color: 'white', 
                    border: 'none', 
                    padding: '10px 20px', 
                    borderRadius: '5px', 
                    cursor: 'pointer'
                  }}
                >
                  {uploadingImage ? 'جاري الرفع...' : 'رفع الصورة'}
                </button>
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading || !newProduct.image_url} 
              style={{ 
                marginTop: '20px',
                width: '100%', 
                background: '#0056b3', 
                color: 'white', 
                border: 'none', 
                padding: '15px', 
                borderRadius: '8px', 
                cursor: loading ? 'not-allowed' : 'pointer',
                fontSize: '1.1rem',
                fontWeight: 'bold'
              }}
            >
              {loading ? 'جاري حفظ المنتج...' : 'حفظ المنتج في المتجر'}
            </button>
          </form>
        </div>
      )}

      {/* جدول المنتجات */}
      <div style={{ overflowX: 'auto', background: 'white', borderRadius: '12px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
        {loading && !showForm ? <p style={{ textAlign: 'center', padding: '20px' }}>جاري تحميل البيانات...</p> : null}
        
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '700px' }}>
          <thead style={{ background: '#0056b3', color: 'white' }}>
            <tr>
              <th style={{ padding: '15px', textAlign: 'right' }}>الصورة</th>
              <th style={{ padding: '15px', textAlign: 'right' }}>الاسم</th>
              <th style={{ padding: '15px', textAlign: 'right' }}>الفئة</th>
              <th style={{ padding: '15px', textAlign: 'right' }}>الحالة</th>
              <th style={{ padding: '15px', textAlign: 'right' }}>إجراءات</th>
            </tr>
          </thead>
          <tbody>
            {products.map(product => (
              <tr key={product.id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '10px' }}>
                  <img 
                    src={product.image_url || 'https://via.placeholder.com/50'} 
                    alt="" 
                    style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '5px' }} 
                  />
                </td>
                <td style={{ padding: '15px', fontWeight: '500' }}>{product.name}</td>
                <td style={{ padding: '15px', color: '#666' }}>{product.category_id}</td>
                <td style={{ padding: '15px' }}>
                  <span style={{ 
                    background: product.available ? '#d4edda' : '#f8d7da', 
                    color: product.available ? '#155724' : '#721c24', 
                    padding: '5px 12px', 
                    borderRadius: '20px', 
                    fontSize: '0.85rem',
                    fontWeight: 'bold'
                  }}>
                    {product.available ? 'متوفر' : 'نفذت الكمية'}
                  </span>
                </td>
                <td style={{ padding: '15px' }}>
                  <button 
                    onClick={() => handleDelete(product.id)} 
                    style={{ 
                      background: '#dc3545', 
                      color: 'white', 
                      border: 'none', 
                      padding: '8px 15px', 
                      borderRadius: '5px', 
                      cursor: 'pointer',
                      transition: 'background 0.2s'
                    }}
                    onMouseOver={(e) => e.target.style.background = '#c82333'}
                    onMouseOut={(e) => e.target.style.background = '#dc3545'}
                  >
                    <i className="fas fa-trash-alt"></i> حذف
                  </button>
                </td>
              </tr>
            ))}
            {products.length === 0 && !loading && (
              <tr>
                <td colSpan="5" style={{ textAlign: 'center', padding: '30px', color: '#999' }}>
                  لا توجد منتجات حالياً. قم بإضافة منتج جديد.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}