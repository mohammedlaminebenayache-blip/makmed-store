import React, { useState, useEffect, useRef } from 'react';

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: 'bot', text: 'مرحباً بك في MakMed! 🏥 كيف يمكنني مساعدتك؟' }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  // قائمة الردود الذكية (يمكنك تعديلها)
  const getBotResponse = (text) => {
    const lowerText = text.toLowerCase();

    if (lowerText.includes('سعر') || lowerText.includes('كلفة') || lowerText.includes('كم')) {
      return "نقوم بتوفير عروض أسعار حسب الكمية والمواصفات. يمكنك إضافة المنتجات للسلة وإرسال طلب عرض سعر واتساب.";
    } else if (lowerText.includes('عنوان') || lowerText.includes('موقع') || lowerText.includes('أين')) {
      return "مقرنا في: Projet 50 logement, 08 locaux, BT:01 Redjas Centre, Mila, Algéria.";
    } else if (lowerText.includes('ساعات') || lowerText.includes('وقت')) {
      return "نحن نعمل من الأحد إلى الخميس من الساعة 8:00 صباحاً حتى 5:00 مساءً.";
    } else if (lowerText.includes('هاتف') || lowerText.includes('اتصال') || lowerText.includes('رقم')) {
      return "يمكنك الاتصال بنا على الرقم: 0551677045";
    } else if (lowerText.includes('شحن') || lowerText.includes('توصيل')) {
      return "نقوم بالتوصيل لجميع ولايات الجزائر. يتم الاتفاق على مصاريف الشحن بعد الطلب.";
    } else if (lowerText.includes('مرحبا') || lowerText.includes('سلام')) {
      return "أهلاً وسهلاً! أنا مساعدك الذكي، كيف يمكنني مساعدتك اليوم؟";
    } else {
      return "عذراً، أنا بوت تعليمي بسيط. يمكنك التواصل معنا عبر صفحة 'اتصل بنا' أو واتساب للحصول على معلومات أكثر دقة.";
    }
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = { sender: 'user', text: input };
    setMessages([...messages, userMessage]);
    setInput('');

    // محاكاة تفكير البوت
    setTimeout(() => {
      const botResponseText = getBotResponse(input);
      const botMessage = { sender: 'bot', text: botResponseText };
      setMessages(prev => [...prev, botMessage]);
    }, 1000);
  };

  return (
    <>
      {/* الزر العائم لفتح الشات */}
      <button 
        onClick={() => setIsOpen(!isOpen)} 
        style={{
          position: 'fixed',
          bottom: '20px',
          right: '20px',
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          background: '#0056b3',
          color: 'white',
          border: 'none',
          boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
          cursor: 'pointer',
          zIndex: 2000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '1.5rem'
        }}
      >
        {isOpen ? <i className="fas fa-times"></i> : <i className="fas fa-comments"></i>}
      </button>

      {/* نافذة الشات */}
      {isOpen && (
        <div style={{
          position: 'fixed',
          bottom: '90px',
          right: '20px',
          width: '350px',
          height: '450px',
          background: 'white',
          borderRadius: '15px',
          boxShadow: '0 5px 20px rgba(0,0,0,0.2)',
          zIndex: 2000,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          border: '1px solid #eee'
        }}>
          {/* رأس الشات */}
          <div style={{
            background: '#0056b3',
            color: 'white',
            padding: '15px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
          }}>
            <i className="fas fa-robot" style={{ fontSize: '1.2rem' }}></i>
            <div>
              <h4 style={{ margin: 0, fontSize: '1rem' }}>مساعد MakMed</h4>
              <p style={{ margin: 0, fontSize: '0.7rem', opacity: 0.8 }}>متصل الآن</p>
            </div>
          </div>

          {/* منطقة الرسائل */}
          <div style={{
            flex: 1,
            padding: '15px',
            overflowY: 'auto',
            background: '#f9f9f9'
          }}>
            {messages.map((msg, index) => (
              <div 
                key={index} 
                style={{
                  display: 'flex',
                  justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                  marginBottom: '10px'
                }}
              >
                <div style={{
                  background: msg.sender === 'user' ? '#0056b3' : '#e9ecef',
                  color: msg.sender === 'user' ? 'white' : 'black',
                  padding: '10px 15px',
                  borderRadius: '15px',
                  maxWidth: '80%',
                  fontSize: '0.9rem'
                }}>
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* منطقة الإدخال */}
          <div style={{ padding: '10px', borderTop: '1px solid #eee', display: 'flex', gap: '5px' }}>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="اكتب رسالتك..."
              style={{
                flex: 1,
                padding: '10px',
                border: '1px solid #ddd',
                borderRadius: '20px',
                outline: 'none'
              }}
            />
            <button 
              onClick={handleSend}
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: '#0056b3',
                color: 'white',
                border: 'none',
                cursor: 'pointer'
              }}
            >
              <i className="fas fa-paper-plane"></i>
            </button>
          </div>
        </div>
      )}
    </>
  );
}