import React, { useState, useEffect } from 'react';
import { 
  Menu, ShoppingCart, Search, Home, 
  LayoutGrid, User, Bell, 
  BedDouble, Utensils, Bath, Sofa, ChevronRight,
  Heart, Settings, Package, HelpCircle, ArrowLeft,
  Plus, Minus, Trash2, X, Star
} from 'lucide-react';
import './index.css';

const PRODUCTS = [
  { id: 1, name: 'Plumón Sherpa 2 Plazas', price: 29990, oldPrice: 42990, discount: '-30%', img: '/images/dormitorio.jpg', rating: 4.8, category: 'Dormitorio' },
  { id: 2, name: 'Set de Ollas Malaga 8 Pzas', price: 31992, oldPrice: 63984, discount: '-50%', img: '/images/cocina.jpg', rating: 4.5, category: 'Cocina' },
  { id: 3, name: 'Juego de Toallas Premium', price: 15990, oldPrice: null, discount: null, img: '/images/bano.jpg', rating: 4.9, category: 'Baño' },
  { id: 4, name: 'Manta Polar Soft Velvet', price: 9990, oldPrice: null, discount: null, img: '/images/manta.jpg', rating: 4.2, category: 'Dormitorio' }
];

const CATEGORIES = [
  { name: 'Dormitorio', count: '120 items', img: '/images/dormitorio.jpg' },
  { name: 'Cocina', count: '85 items', img: '/images/cocina.jpg' },
  { name: 'Baño', count: '45 items', img: '/images/bano.jpg' },
  { name: 'Living', count: '60 items', img: '/images/living.jpg' },
  { name: 'Infantil', count: '30 items', img: '/images/infantil.jpg' },
  { name: 'Muebles', count: '15 items', img: '/images/muebles.jpg' },
];

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [cart, setCart] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);
  const [isSearching, setIsSearching] = useState(false);

  // Helper to format currency
  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP' }).format(price);
  };

  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 2500);
  };

  const addToCart = (product) => {
    setCart([...cart, product]);
    showToast(`${product.name} agregado al carro`);
  };

  const removeFromCart = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  const openProduct = (product) => {
    setSelectedProduct(product);
  };

  const closeProduct = () => {
    setSelectedProduct(null);
  };

  const handleCheckout = () => {
    showToast('Simulando redirección a pago...');
    setTimeout(() => {
      setCart([]);
      setActiveTab('home');
      showToast('¡Compra realizada con éxito!');
    }, 2500);
  };

  const renderContent = () => {
    if (selectedProduct) {
      return (
        <div className="product-detail-view fade-in">
          <button className="back-btn" onClick={closeProduct}>
            <ArrowLeft size={24} />
          </button>
          <div className="detail-image">
            <img src={selectedProduct.img} alt={selectedProduct.name} />
          </div>
          <div className="detail-info">
            <div className="detail-category">{selectedProduct.category}</div>
            <h2 className="detail-title">{selectedProduct.name}</h2>
            <div className="detail-rating">
              <Star size={16} fill="#FFB800" color="#FFB800" />
              <span>{selectedProduct.rating} (124 reseñas)</span>
            </div>
            <div className="detail-price-row">
              <span className="detail-price">{formatPrice(selectedProduct.price)}</span>
              {selectedProduct.oldPrice && <span className="detail-old-price">{formatPrice(selectedProduct.oldPrice)}</span>}
              {selectedProduct.discount && <span className="detail-discount">{selectedProduct.discount}</span>}
            </div>
            <div className="detail-description">
              <h4>Descripción del Producto</h4>
              <p>Este increíble producto de BUALE está diseñado con materiales de la más alta calidad para brindarte durabilidad y estilo. Renueva tus espacios con nuestra línea exclusiva, cumpliendo siempre con nuestra promesa: Bueno, Bonito y Barato.</p>
            </div>
          </div>
          <div className="detail-bottom-bar">
            <button className="add-to-cart-btn-large" onClick={() => { addToCart(selectedProduct); closeProduct(); }}>
              <ShoppingCart size={20} />
              Agregar al Carro
            </button>
          </div>
        </div>
      );
    }

    if (activeTab === 'cart') {
      const total = cart.reduce((sum, item) => sum + item.price, 0);
      return (
        <div className="page-container fade-in" style={{ paddingBottom: '120px' }}>
          <h2 className="page-title" style={{ padding: '0 20px' }}>Tu Carrito</h2>
          {cart.length === 0 ? (
            <div className="empty-cart">
              <div className="empty-icon-wrapper">
                <ShoppingCart size={48} color="var(--primary-dark)" />
              </div>
              <h3>Tu carrito está vacío</h3>
              <p>¡Agrega algunos productos de nuestra tienda!</p>
              <button className="banner-btn" onClick={() => setActiveTab('home')} style={{marginTop: 20}}>Explorar Productos</button>
            </div>
          ) : (
            <>
              <div className="cart-items">
                {cart.map((item, i) => (
                  <div key={i} className="cart-item">
                    <img src={item.img} alt={item.name} />
                    <div className="cart-item-info">
                      <h4>{item.name}</h4>
                      <span className="cart-item-price">{formatPrice(item.price)}</span>
                    </div>
                    <button className="remove-btn" onClick={() => removeFromCart(i)}>
                      <Trash2 size={20} />
                    </button>
                  </div>
                ))}
              </div>
              <div className="cart-summary">
                <div className="cart-total-row">
                  <span>Subtotal</span>
                  <span>{formatPrice(total)}</span>
                </div>
                <div className="cart-total-row total">
                  <span>Total a Pagar</span>
                  <span>{formatPrice(total)}</span>
                </div>
                <button className="checkout-btn" onClick={handleCheckout}>
                  Ir a Pagar
                </button>
              </div>
            </>
          )}
        </div>
      );
    }

    switch(activeTab) {
      case 'home':
        return (
          <div className="fade-in" style={{ padding: '0 20px 20px' }}>
            <div className="banner" style={{ backgroundImage: 'url(/images/bodegazo.jpg)' }} onClick={() => showToast('Abriendo ofertas del Bodegazo...')}>
              <div className="banner-content">
                <h2>¡El Gran Bodegazo!</h2>
                <p>Hasta 50% de descuento en vestuario de cama y más.</p>
                <button className="banner-btn">Comprar Ahora</button>
              </div>
            </div>

            <div className="section-title">
              Categorías Rápidas
              <span onClick={() => setActiveTab('categories')}>Ver todo</span>
            </div>
            <div className="categories-grid">
              {[
                { icon: BedDouble, name: 'Dormitorio' },
                { icon: Utensils, name: 'Cocina' },
                { icon: Bath, name: 'Baño' },
                { icon: Sofa, name: 'Living' }
              ].map((cat, i) => (
                <div key={i} className="category-item" onClick={() => setActiveTab('categories')}>
                  <div className="category-icon-wrapper">
                    <cat.icon size={28} />
                  </div>
                  <span>{cat.name}</span>
                </div>
              ))}
            </div>

            <div className="section-title" style={{ marginTop: 10 }}>
              Recién Llegados
            </div>
            <div className="products-scroll">
              {PRODUCTS.map((item) => (
                <div key={item.id} className="product-card">
                  <div className="product-image" onClick={() => openProduct(item)}>
                    {item.discount && <div className="discount-badge">{item.discount}</div>}
                    <img src={item.img} alt={item.name} />
                  </div>
                  <h3 onClick={() => openProduct(item)}>{item.name}</h3>
                  <div className="product-price">{formatPrice(item.price)}</div>
                  <button className="add-to-cart-btn" onClick={() => addToCart(item)}>
                    Agregar
                  </button>
                </div>
              ))}
            </div>
          </div>
        );
      case 'categories':
        return (
          <div className="page-container fade-in" style={{ padding: '0 20px 20px' }}>
            <h2 className="page-title">Explorar Categorías</h2>
            <div className="category-grid-page">
              {CATEGORIES.map((cat, i) => (
                <div key={i} className="category-card-lg" onClick={() => showToast(`Navegando a ${cat.name}...`)}>
                  <img src={cat.img} alt={cat.name} />
                  <div className="cat-overlay">
                    <h4>{cat.name}</h4>
                    <span>{cat.count}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'notifications':
        return (
          <div className="page-container fade-in" style={{ padding: '0 20px 20px' }}>
            <h2 className="page-title">Tus Avisos</h2>
            <div className="notification-list">
              <div className="notification-card unread" onClick={() => showToast('Abriendo detalles del pedido...')}>
                <div className="notif-icon"><Package size={20} /></div>
                <div className="notif-content">
                  <h4>Tu pedido va en camino</h4>
                  <p>El pedido #10423 ha sido despachado y está en tránsito hacia tu dirección.</p>
                  <span>Hace 2 horas</span>
                </div>
              </div>
              <div className="notification-card" onClick={() => setActiveTab('home')}>
                <div className="notif-icon" style={{background: 'var(--accent)', color: 'white'}}><Bell size={20} /></div>
                <div className="notif-content">
                  <h4>¡Bodegazo activo!</h4>
                  <p>Aprovecha hasta 50% de descuento en todo cama y baño solo por hoy.</p>
                  <span>Hace 1 día</span>
                </div>
              </div>
              <div className="notification-card" onClick={() => showToast('Abriendo promoción...')}>
                <div className="notif-icon" style={{background: 'var(--primary)', color: 'var(--secondary)'}}><Heart size={20} /></div>
                <div className="notif-content">
                  <h4>Día de la Madre</h4>
                  <p>Regalonea a mamá con nuestras colecciones especiales.</p>
                  <span>Hace 1 semana</span>
                </div>
              </div>
            </div>
          </div>
        );
      case 'profile':
        return (
          <div className="page-container fade-in" style={{ padding: '0 20px 20px' }}>
            <div className="profile-header">
              <div className="avatar">
                <User size={40} color="var(--secondary)" />
              </div>
              <div className="profile-info">
                <h2>Juan Pérez</h2>
                <p>juan@ejemplo.com</p>
              </div>
            </div>
            <div className="profile-menu">
              <div className="profile-menu-item" onClick={() => showToast('Abriendo Mis Pedidos...')}>
                <Package size={20} color="var(--secondary)" /> <span>Mis Pedidos</span>
                <ChevronRight size={20} color="var(--text-muted)" />
              </div>
              <div className="profile-menu-item" onClick={() => showToast('Abriendo Lista de Deseos...')}>
                <Heart size={20} color="var(--secondary)" /> <span>Lista de Deseos</span>
                <ChevronRight size={20} color="var(--text-muted)" />
              </div>
              <div className="profile-menu-item" onClick={() => showToast('Abriendo Ajustes...')}>
                <Settings size={20} color="var(--secondary)" /> <span>Ajustes de Cuenta</span>
                <ChevronRight size={20} color="var(--text-muted)" />
              </div>
              <div className="profile-menu-item" onClick={() => showToast('Conectando a Soporte...')}>
                <HelpCircle size={20} color="var(--secondary)" /> <span>Ayuda y Soporte</span>
                <ChevronRight size={20} color="var(--text-muted)" />
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="app-container">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="toast-container fade-in-up">
          <div className="toast">
            {toastMessage}
          </div>
        </div>
      )}

      {/* Header hides completely when product detail is open */}
      {!selectedProduct && (
        <header className="header">
          <div className="header-top">
            <button className="icon-btn" onClick={() => showToast('Abriendo menú...')}>
              <Menu size={20} />
            </button>
            <div className="logo-container" style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', cursor: 'pointer' }} onClick={() => setActiveTab('home')}>
              <img 
                src="/images/logo.png" 
                alt="BUALE" 
                style={{ height: '35px', objectFit: 'contain', marginBottom: '2px' }} 
              />
              <span style={{ fontSize: '9px', fontWeight: '800', color: 'var(--secondary)' }}>BUENO, BONITO Y BARATO</span>
            </div>
            <button className="icon-btn" style={{ position: 'relative' }} onClick={() => setActiveTab('cart')}>
              <ShoppingCart size={20} />
              {cart.length > 0 && (
                <span className="cart-badge">{cart.length}</span>
              )}
            </button>
          </div>
          
          <div className={`search-bar ${isSearching ? 'searching' : ''}`} onClick={() => setIsSearching(true)}>
            <Search className="search-icon" size={18} />
            <input 
              type="text" 
              placeholder="Buscar productos..." 
              onBlur={() => setTimeout(() => setIsSearching(false), 200)}
            />
            {isSearching && (
              <X size={18} color="var(--text-muted)" style={{marginRight: 5, cursor: 'pointer'}} onClick={(e) => {e.stopPropagation(); setIsSearching(false)}} />
            )}
          </div>
        </header>
      )}

      <main className="content" style={{ padding: selectedProduct ? 0 : '20px 0' }}>
        {renderContent()}
      </main>

      {/* Bottom Nav hides when product detail is open */}
      {!selectedProduct && (
        <nav className="bottom-nav">
          <div className={`nav-item ${activeTab === 'home' ? 'active' : ''}`} onClick={() => setActiveTab('home')}>
            <Home size={24} />
            <span>Inicio</span>
          </div>
          <div className={`nav-item ${activeTab === 'categories' ? 'active' : ''}`} onClick={() => setActiveTab('categories')}>
            <LayoutGrid size={24} />
            <span>Categorías</span>
          </div>
          <div className={`nav-item ${activeTab === 'cart' ? 'active' : ''}`} onClick={() => setActiveTab('cart')}>
            <div style={{position: 'relative'}}>
               <ShoppingCart size={24} />
               {cart.length > 0 && <span style={{position:'absolute', top: -3, right:-3, width:10, height:10, background:'var(--accent)', borderRadius:'50%'}}></span>}
            </div>
            <span>Carro</span>
          </div>
          <div className={`nav-item ${activeTab === 'notifications' ? 'active' : ''}`} onClick={() => setActiveTab('notifications')}>
            <Bell size={24} />
            <span>Avisos</span>
          </div>
          <div className={`nav-item ${activeTab === 'profile' ? 'active' : ''}`} onClick={() => setActiveTab('profile')}>
            <User size={24} />
            <span>Perfil</span>
          </div>
        </nav>
      )}
    </div>
  );
}

export default App;
