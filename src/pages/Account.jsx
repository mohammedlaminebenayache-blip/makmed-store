import React, { useState, useEffect, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom'; // تأكد من وجود Link هنا
import { supabase } from '../services/supabaseClient';
import { LanguageContext } from '../context/LanguageContext';

export default function Account() {
  const { t } = useContext(LanguageContext);
  const navigate = useNavigate();
  
  // الحالات
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null); // للدخول في صفحة إعادة الطلب
  const [view, setView] = useState('history'); // history, reorder, settings
  const [templates, setTemplates] = useState([]);
  const [remindersEnabled, setRemindersEnabled] = useState(false);

  useEffect(() => {
    checkUser();
    loadTemplates();
    if (localStorage.getItem('makmed_reminder') === 'true') setRemindersEnabled(true);
  }, []);

  const checkUser = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    setUser(session?.user);
    if (session?.user) fetchOrders(session.user.email);
  };

  // --- تصحيح مهم: تغيير customer_email إلى email لأن هذا هو اسم العمود في قاعدة البيانات ---
  const fetchOrders = async (email) => {
    const { data, error } = await supabase.from('orders').select('*').eq('email', email).order('created_at', { ascending: false });
    
    if (error) {
      console.error("Error fetching orders:", error);
      setOrders([]);
    } else if (data) {
      // تجميع الطلبات حسب التاريخ
      const grouped = data.reduce((acc, item) => {
        if (!item.created_at) return acc;
        const date = new Date(item.created_at).toLocaleDateString();
        if (!acc[date]) acc[date] = [];
        acc[date].push(item);
        return acc;
      }, {});
      setOrders(grouped);
    }
    setLoading(false);
  };
  // ---------------------------------------------------------------------

  // وظائف القوالب والطباعة
  const loadTemplates = () => {
    const saved = JSON.parse(localStorage.getItem('makmed_templates') || '[]');
    setTemplates(saved);
  };

  const saveAsTemplate = (orderItems, date) => {
    // تنظيف الكائنات الدورية الزائدة من localStorage (الـ refs)
    const cleanItems = orderItems.map(({ tempQty, ...rest }) => rest);
    
    const name = prompt(t('cart_btn_submit') + ": " + date);
    if (!name) return;
    const newTemplates = [...templates, { id: Date.now(), name: name, items: cleanItems }];
    setTemplates(newTemplates);
    localStorage.setItem('makmed_templates', JSON.stringify(newTemplates));
    alert("تم حفظ الطلب كقالب بنجاح!");
  };

  const handlePrint = () => {
    window.print();
  };

  const handleAddToHome = async () => {
      if (window.navigator.share) {
        try {
          await navigator.share({ title: 'MakMed App', url: window.location.href });
        } catch (err) { console.log('Share failed', err); }
      } else {
        alert("لإضافة الموقع للشاشة، اضغط على أيقونة المتصفح ثم 'أضف للشاشة الرئيسية'.");
      }
  };

  // وظائف التذكير
  const toggleReminder = () => {
    const newVal = !remindersEnabled;
    setRemindersEnabled(newVal);
    localStorage.setItem('makmed_reminder', newVal ? 'true' : 'false');
    if (newVal) alert("تم تفعيل التذكير.");
    else alert("تم إلغاء التذكير.");
  };

  // وظائف إعادة الطلب
  const openReorder = (date, items) => {
    const orderToEdit = items.map(item => ({ ...item, tempQty: 1 }));
    setSelectedOrder({ date, items: orderToEdit });
    setView('reorder');
  };

  const updateQtyInReorder = (index, qty) => {
    const updatedItems = [...selectedOrder.items];
    updatedItems[index].tempQty = qty;
    setSelectedOrder({ ...selectedOrder, items: updatedItems });
  };

  const addToCartFromReorder = () => {
    const cleanItems = selectedOrder.items.map(({ tempQty, ...rest }) => rest);
    localStorage.setItem('makmed_import_cart', JSON.stringify(cleanItems));
    navigate('/cart');
    alert("تمت إضافة المنتجات للسلة.");
  };

  // رسالة تفقدية إذا لم يكن هناك طلبات
  const renderNoOrders = () => {
    return (
      <div style={{ textAlign: 'center', padding: '50px', background: 'white', borderRadius: '10px', marginTop: '30px' }}>
        <i className="fas fa-box-open" style={{ fontSize: '3rem', marginBottom: '20px', color: '#ccc' }}></i>
        <h3 style={{ color: '#333', marginBottom: '10px' }}>لا توجد طلبات سابقة</h3>
        <p style={{ color: '#666', marginBottom: '20px' }}>لم تقم بإضافة أي طلبات حتى الآن.</p>
        <Link to="/products" style={{ color: '#0056b3', fontSize: '1.1rem', textDecoration: 'underline' }}>تصفح المنتجات</Link>
      </div>
    );
  };

  // حالة التحميل
  if (loading) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '50px' }}>
        <i className="fas fa-spinner fa-spin" style={{ fontSize: '3rem', color: '#0056b3' }}></i>
        <p style={{ marginTop: '20px', fontSize: '1.2rem' }}>جاري تحميل بيانات الحساب...</p>
      </div>
    );
  }

  // حالة عدم تسجيل الدخول
  if (!user) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '50px', background: 'white', borderRadius: '10px', marginTop: '50px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
        <h2 style={{ color: '#0056b3', marginBottom: '20px' }}>مرحباً بك</h2>
        <p style={{ marginBottom: '30px', color: '#666' }}>يجب عليك تسجيل الدخول للاطلاع على طلباتك وحساباتك.</p>
        <button onClick={() => navigate('/login')} style={{ padding: '10px 30px', background: '#0056b3', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '1rem' }}>تسجيل الدخول</button>
      </div>
    );
  }

  // واجهة الحساب الرئيسية
  return (
    <div className="container" style={{ padding: '40px 20px', maxWidth: '1000px', margin: '0 auto' }}>
      <h2 style={{ color: '#0056b3', marginBottom: '30px', borderBottom: '2px solid #eee', paddingBottom: '10px' }}>حسابي وإعدادات الطلبات</h2>
      
      {/* تبويبات التنقل */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '30px', flexWrap: 'wrap' }}>
        <button onClick={() => setView('history')} style={{ background: view === 'history' ? '#0056b3' : '#eee', color: view === 'history' ? 'white' : '#333', border: 'none', padding: '10px 25px', borderRadius: '8px', cursor: 'pointer', fontSize: '1rem', fontWeight: 'bold' }}>سجل الطلبات</button>
        <button onClick={() => { setView('reorder'); setSelectedOrder(null); }} style={{ background: view === 'reorder' ? '#0056b3' : '#eee', color: view === 'reorder' ? 'white' : '#333', border: 'none', padding: '10px 25px', borderRadius: '8px', cursor: 'pointer', fontSize: '1rem', fontWeight: 'bold' }}>إعادة طلب سريع</button>
        <button onClick={() => setView('settings')} style={{ background: view === 'settings' ? '#0056b3' : '#eee', color: view === 'settings' ? 'white' : '#333', border: 'none', padding: '10px 25px', borderRadius: '8px', cursor: 'pointer', fontSize: '1rem', fontWeight: 'bold' }}>الإعدادات</button>
      </div>

      {/* العرض 1: سجل الطلبات */}
      {view === 'history' && (
        <div>
          <div style={{ display: 'flex', gap: '20px', marginBottom: '30px' }}>
            <button onClick={handleAddToHome} style={{ padding: '10px 20px', background: '#f0f0f0', border: '1px solid #ddd', borderRadius: '5px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <i className="fas fa-plus-square"></i> إضافة للشاشة الرئيسية
            </button>
          </div>
          
          {Object.keys(orders).length === 0 ? renderNoOrders() : (
            Object.keys(orders).map(date => (
              <div key={date} style={{ background: 'white', padding: '20px', marginBottom: '25px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #eee', paddingBottom: '10px', marginBottom: '15px' }}>
                  <h3 style={{ margin: 0, color: '#333' }}>تاريخ الطلب: {date}</h3>
                  <span style={{ background: '#e9ecef', padding: '5px 10px', borderRadius: '15px', fontSize: '0.8rem', color: '#666' }}>ID: {orders[date][0].id}</span>
                </div>
                
                <div style={{ marginTop: '15px' }}>
                  {orders[date].map((order, idx) => (
                    <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', borderBottom: '1px solid #f9f9f9', alignItems: 'center' }}>
                      <div style={{ flex: 1 }}>
                        <span style={{ fontWeight: 'bold', color: '#333' }}>{order.message ? order.message.substring(0, 50) + '...' : 'طلب بدون تفاصيل'}</span>
                        <br/>
                        <small style={{ color: '#666' }}>{new Date(order.created_at).toLocaleTimeString()}</small>
                      </div>
                      <span style={{ background: '#e3f2fd', color: '#0056b3', padding: '2px 8px', borderRadius: '10px', fontSize: '0.85rem' }}>Qty: 1</span>
                    </div>
                  ))}
                </div>

                {/* أزرار التحكم في الطلب */}
                <div style={{ marginTop: '25px', display: 'flex', gap: '15px', flexWrap: 'wrap', paddingTop: '15px', borderTop: '1px dashed #eee' }}>
                  <button onClick={() => openReorder(date, orders[date])} style={{ background: '#28a745', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <i className="fas fa-redo"></i> إعادة الطلب الآن
                  </button>
                  <button onClick={handlePrint} style={{ background: '#17a2b8', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <i className="fas fa-print"></i> طباعة الفاتورة
                  </button>
                  <button onClick={() => saveAsTemplate(orders[date], date)} style={{ background: '#ffc107', color: '#333', border: 'none', padding: '10px 20px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <i className="fas fa-save"></i> حفظ كقالب
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* العرض 2: صفحة إعادة الطلب */}
      {view === 'reorder' && (
        <div style={{ background: 'white', padding: '30px', borderRadius: '15px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', border: '1px solid #e1e4e8' }}>
          <h3 style={{ marginBottom: '20px', color: '#333', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <i className="fas fa-shopping-cart" style={{ color: '#0056b3' }}></i>
            تخصيص الطلب السابق {selectedOrder && `(${selectedOrder.date})`}
          </h3>
          
          {selectedOrder ? (
            <>
              <div style={{ maxHeight: '450px', overflowY: 'auto', marginBottom: '25px', border: '1px solid #f0f0f0', padding: '10px', borderRadius: '8px' }}>
                {selectedOrder.items.map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', borderBottom: '1px solid #eee', flexWrap: 'wrap' }}>
                    <div style={{ flex: '1', minWidth: '200px' }}>
                        <strong style={{ color: '#333', display: 'block' }}>منتج ID: {item.product_id}</strong>
                        <span style={{ color: '#666', fontSize: '0.9rem' }}>{item.message}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <button onClick={() => navigate(`/product/${item.product_id}`)} style={{ padding: '6px 12px', fontSize: '0.85rem', border: '1px solid #0056b3', color: '#0056b3', borderRadius: '4px', background: 'white', cursor: 'pointer' }}>عرض المنتج</button>
                        <label style={{ fontSize: '0.9rem', color: '#333' }}>الكمية:</label>
                        <input 
                            type="number" 
                            value={item.tempQty} 
                            min="0"
                            onChange={(e) => updateQtyInReorder(idx, parseInt(e.target.value))}
                            style={{ width: '70px', padding: '6px', border: '1px solid #ccc', borderRadius: '4px' }}
                        />
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ textAlign: 'center', marginTop: '30px' }}>
                <button onClick={addToCartFromReorder} style={{ background: '#0056b3', color: 'white', border: 'none', padding: '15px 40px', borderRadius: '8px', cursor: 'pointer', fontSize: '1.1rem', fontWeight: 'bold', boxShadow: '0 2px 5px rgba(0,0,0,0.2)' }}>
                  <i className="fas fa-bolt"></i> شراء سريع / تأكيد الطلب
                </button>
              </div>
            </>
          ) : (
            <div style={{ textAlign: 'center', padding: '20px', color: '#999' }}>
              <i className="fas fa-history" style={{ fontSize: '2rem', marginBottom: '15px' }}></i>
              <p>اختر طلباً من السجل، أو اختر قالباً محفوظاً.</p>
            </div>
          )}
          
          <hr style={{ margin: '40px 0' }} />
          
          <h4 style={{ marginTop: '20px', marginBottom: '15px', color: '#333' }}>القوالب المحفوظة (الطلبات الشهرية/الأسبوعية)</h4>
          {templates.length === 0 && <div style={{ textAlign: 'center', padding: '15px', background: '#f9f9f9', borderRadius: '8px', color: '#666' }}>لا توجد قوالب محفوظة.</div>}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '15px' }}>
            {templates.map(tmpl => (
              <div key={tmpl.id} style={{ background: '#f8f9fa', padding: '15px', borderRadius: '8px', border: '1px solid #eee', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                      <strong style={{ color: '#333', display: 'block' }}>{tmpl.name}</strong>
                      <small style={{ color: '#666' }}>{tmpl.items.length} منتجات</small>
                  </div>
                  <div style={{ display: 'flex', gap: '5px' }}>
                      <button onClick={() => setSelectedOrder({ date: 'قالب', items: tmpl.items.map(i => ({...i, tempQty: 1})) })} style={{ padding: '5px 10px', background: '#0056b3', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>استيراد</button>
                      <button onClick={() => { const t = templates.filter(x => x.id !== tmpl.id); setTemplates(t); localStorage.setItem('makmed_templates', JSON.stringify(t)); }} style={{ color: '#dc3545', background: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem' }}><i className="fas fa-trash"></i></button>
                  </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* العرض 3: الإعدادات */}
      {view === 'settings' && (
        <div style={{ background: 'white', padding: '40px', borderRadius: '15px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', maxWidth: '600px', margin: '0 auto' }}>
          <h3 style={{ marginBottom: '30px', color: '#333', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <i className="fas fa-cog" style={{ color: '#0056b3' }}></i>
            الإعدادات العامة
          </h3>
          
          <div style={{ padding: '20px', background: '#f9f9f9', borderRadius: '10px', border: '1px solid #eee', marginBottom: '20px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '15px', fontSize: '1.1rem', cursor: 'pointer', color: '#333' }}>
              <input type="checkbox" checked={remindersEnabled} onChange={toggleReminder} style={{ transform: 'scale(1.5)' }} />
              <strong>تفعيل تنبيهات الطلبات</strong>
            </label>
            {remindersEnabled && (
                <div style={{ marginTop: '15px', padding: '15px', background: '#e8f5e9', borderRadius: '8px', borderLeft: '4px solid #28a745' }}>
                  <p style={{ margin: 0, color: '#155724', fontSize: '0.95rem' }}>
                    <i className="fas fa-bell"></i> التذكير مفعل. سنقوم بتنبيهك عند تقديم طلباتك المتكررة (شهرياً/أسبوعياً).
                  </p>
                </div>
            )}
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
             <button onClick={toggleReminder} style={{ padding: '10px 20px', background: remindersEnabled ? '#dc3545' : '#28a745', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
                {remindersEnabled ? 'إلغاء التذكير' : 'تفعيل التذكير'}
             </button>
          </div>
        </div>
      )}
    </div>
  );
}