import React, { useState, useEffect } from 'react';
import './App.css';

// Типы для TypeScript
interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
  description: string;
  specs: string[];
}

interface Message {
  text: string;
  isUser: boolean;
}

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [cart, setCart] = useState<Product[]>([]);

  // Загружаем товары при запуске
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch('http://localhost:8000/products');
      const data = await response.json();
      setProducts(data);
    } catch (error) {
      console.error('Ошибка загрузки товаров:', error);
    }
  };

  // Функция для отправки вопроса к AI
  const sendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = { text: inputMessage, isUser: true };
    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setLoading(true);

    try {
      const response = await fetch('http://localhost:8000/ask', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ question: inputMessage }),
      });

      if (!response.ok) throw new Error('Ошибка сервера');

      const data = await response.json();
      const aiMessage: Message = { text: data.answer, isUser: false };
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error('Ошибка:', error);
      const errorMessage: Message = { 
        text: 'Извините, произошла ошибка. Попробуйте позже.', 
        isUser: false 
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  // Функция для добавления товара в корзину
  const addToCart = (product: Product) => {
    setCart(prev => [...prev, product]);
    alert(`🎉 Товар "${product.name}" добавлен в корзину!`);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage();
  };

  return (
    <div className="App">
      {/* Шапка сайта */}
      <header className="app-header">
        <h1>🛍️ Магазин электроники</h1>
        <div className="cart-info">
          🛒 Корзина: {cart.length} товаров
        </div>
      </header>

      <main className="main-content">
        {/* Секция с товарами */}
        <section className="products-section">
          <h2>📱 Наши товары</h2>
          <div className="products-grid">
            {products.map(product => (
              <div key={product.id} className="product-card">
                <img src={product.image} alt={product.name} className="product-image" />
                <div className="product-info">
                  <h3>{product.name}</h3>
                  <p className="product-category">{product.category}</p>
                  <p className="product-description">{product.description}</p>
                  <div className="product-specs">
                    {product.specs.map((spec, index) => (
                      <span key={index} className="spec-tag">{spec}</span>
                    ))}
                  </div>
                  <div className="product-footer">
                    <span className="product-price">{product.price.toLocaleString()} ₽</span>
                    <button 
                      className="buy-button"
                      onClick={() => addToCart(product)}
                    >
                      Купить
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* AI Чат-помощник */}
        <section className="chat-section">
          <h2>🤖 AI-помощник</h2>
          <div className="chat-container">
            <div className="messages">
              {messages.map((message, index) => (
                <div 
                  key={index} 
                  className={`message ${message.isUser ? 'user-message' : 'ai-message'}`}
                >
                  {message.text}
                </div>
              ))}
              {loading && (
                <div className="message ai-message typing">
                  AI печатает...
                </div>
              )}
            </div>
            <form onSubmit={handleSubmit} className="input-form">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Задайте вопрос о технике..."
                disabled={loading}
                className="chat-input"
              />
              <button 
                type="submit" 
                disabled={loading}
                className="send-button"
              >
                Отправить
              </button>
            </form>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;