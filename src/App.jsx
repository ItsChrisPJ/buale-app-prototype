import React, { useState, useEffect } from 'react';
import { 
  Menu, ShoppingCart, Search, Home, 
  LayoutGrid, User, Bell, 
  BedDouble, Utensils, Bath, Sofa, ChevronRight, ChevronDown, ChevronUp,
  Heart, Settings, Package, HelpCircle, ArrowLeft,
  Plus, Minus, Trash2, X, Star, Loader2, CheckCircle2, MessageCircle,
  MapPin, Gift, LogOut, CreditCard, Percent, Smartphone, ShoppingBag, Tag,
  Snowflake, Warehouse, Zap, Blinds, Baby, Dog, Archive, ScanLine
} from 'lucide-react';
import './index.css';

const BASE_PRODUCTS = [
  { id: 1, name: 'Manta Plush Sherpa / Verde - Doral', priceOferta: 6990, priceMembresia: 6490, discount: null, img: '/images/manta.jpg', categoryPath: 'COLECCIÓN INVIERNO, MANTAS', description: 'Manta extra suave ideal para las noches frías. Material de alta calidad con textura plush sherpa.' },
  { id: 2, name: 'Frazada Softly 1.5 Plazas / Blanco - Doral', priceFinal: 6392, img: '/images/dormitorio.jpg', categoryPath: 'COLECCIÓN INVIERNO, FRAZADAS', description: 'Frazada ligera y abrigadora, perfecta para tu cama de 1.5 plazas. Color blanco que combina con todo.' },
  { id: 3, name: 'Manta Chiporro Jacquard Deluxe / Azul Piedra - Doral', priceOferta: 4990, priceMembresia: 3990, discount: null, img: '/images/bano.jpg', categoryPath: 'COLECCIÓN INVIERNO, MANTAS', description: 'Experimenta la máxima comodidad con nuestra manta de chiporro jacquard.' },
  { id: 4, name: 'Manta Chiporro Jacquard Deluxe / Beige - Doral', priceOferta: 4990, priceMembresia: 3990, discount: null, img: '/images/living.jpg', categoryPath: 'COLECCIÓN INVIERNO, MANTAS', description: 'Elegancia y calor en un solo producto. Tonalidad beige para cualquier ambiente.' },
  { id: 5, name: 'Cubrecama Plush Deluxe Sherpa 1.5 Plazas / Gris - Doral', priceFinal: 23093, discount: '-30%', img: '/images/dormitorio.jpg', categoryPath: 'COLECCIÓN INVIERNO, CUBRECAMAS', description: 'Cubrecama de lujo con reverso de sherpa. Mantente abrigado con el mejor estilo.' },
  { id: 6, name: 'Cubrecama Plush Deluxe Sherpa 1.5 Plazas / Menta - Doral', priceFinal: 23093, discount: '-30%', img: '/images/dormitorio.jpg', categoryPath: 'COLECCIÓN INVIERNO, CUBRECAMAS', description: 'Dale un toque fresco a tu habitación con este cubrecama color menta, ultra cálido.' },
];

const MEMBERSHIPS = [
  { id: 101, name: 'Membresía Golden – Precios Membresía y Acumulas el 2% de Pesos Buale', priceOferta: 49995, discount: '-50%', img: '/images/membresia_golden.jpg', categoryPath: 'MEMBRESÍAS BUALE', description: 'Obtén precios exclusivos y acumula el 2% en Pesos Buale.' },
  { id: 102, name: 'Membresía Silver – Precios Membresía y Acumulas el 1% de Pesos Buale', priceOferta: 29995, discount: '-50%', img: '/images/membresia_silver.jpg', categoryPath: 'MEMBRESÍAS BUALE', description: 'Obtén precios exclusivos y acumula el 1% en Pesos Buale.' }
];

const PRODUCTS = [
  ...BASE_PRODUCTS,
  ...BASE_PRODUCTS.map(p => ({ ...p, id: p.id + 10, name: p.name + ' (Variante)' }))
];

const CATEGORY_BANNERS = [
  { id: 1, title: 'Liquidación Invierno', icon: Snowflake, gradient: 'linear-gradient(135deg, #3b82f6, #1d4ed8)', img: 'https://images.unsplash.com/photo-1612225330812-01a9c6b355ec?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 2, title: 'Gran Bodegazo', icon: Warehouse, gradient: 'linear-gradient(135deg, #ef4444, #b91c1c)', img: 'https://images.unsplash.com/photo-1586528116311-ad8ed7c83a77?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 3, title: 'Especial Electro', icon: Zap, gradient: 'linear-gradient(135deg, #8b5cf6, #6d28d9)', img: 'https://images.unsplash.com/photo-1550009158-9effb64fda70?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 4, title: 'Gran Cortinazo', icon: Blinds, gradient: 'linear-gradient(135deg, #10b981, #047857)', img: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 5, title: 'Infantil', icon: Baby, gradient: 'linear-gradient(135deg, #f59e0b, #b45309)', img: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 6, title: 'Mascotas', icon: Dog, gradient: 'linear-gradient(135deg, #ec4899, #be185d)', img: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 7, title: 'Menaje', icon: Utensils, gradient: 'linear-gradient(135deg, #64748b, #334155)', img: 'https://images.unsplash.com/photo-1584285465223-38827e696238?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 8, title: 'Organización', icon: Archive, gradient: 'linear-gradient(135deg, #0ea5e9, #0369a1)', img: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' }
];

const ADS_BANNERS = [
  { id: 1, title: 'ENVÍO GRATIS', subtitle: 'En compras sobre $30.000', icon: Package, gradient: 'linear-gradient(135deg, rgba(16, 185, 129, 0.9), rgba(5, 150, 105, 0.9))', img: 'https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 2, title: 'HASTA 12 CUOTAS', subtitle: 'Sin interés en toda la tienda', icon: CreditCard, gradient: 'linear-gradient(135deg, rgba(59, 130, 246, 0.9), rgba(37, 99, 235, 0.9))', img: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' }
];

const SIDEBAR_MENU = [
  { 
    title: 'Tecnología', 
    subcategories: [
      { name: 'TV y Video', brands: ['Smart TV', 'OLED', 'QLED', 'Proyectores', 'Soportes TV'] },
      { name: 'Computación', brands: ['Notebooks', 'Gamers', 'Tablets', 'Monitores', 'Accesorios PC'] },
      { name: 'Celulares', brands: ['Smartphones', 'Smartwatches', 'Audífonos', 'Cargadores'] },
      { name: 'Smart Home', brands: ['Asistentes de Voz', 'Iluminación Inteligente', 'Cámaras'] }
    ]
  },
  { 
    title: 'Electrohogar', 
    subcategories: [
      { name: 'Climatización', brands: ['Estufas Eléctricas', 'Aire Acondicionado', 'Calefactores', 'Calefonts'] },
      { name: 'Refrigeración', brands: ['Refrigeradores', 'Freezers', 'Frigobares', 'Cavas'] },
      { name: 'Lavado y Secado', brands: ['Lavadoras', 'Secadoras', 'Lavadoras-Secadoras'] },
      { name: 'Electrodomésticos', brands: ['Microondas', 'Hornos', 'Licuadoras', 'Hervidores'] }
    ]
  },
  {
    title: 'Dormitorio',
    subcategories: [
      { name: 'Ropa de Cama', brands: ['Plumones', 'Cubrecamas', 'Frazadas', 'Sábanas', 'Mantas'] },
      { name: 'Muebles de Dormitorio', brands: ['Camas Elásticas', 'Respaldos', 'Veladores', 'Cómodas'] }
    ]
  },
  {
    title: 'Hogar',
    subcategories: [
      { name: 'Muebles', brands: ['Sofás', 'Comedores', 'Racks TV', 'Sitiales'] },
      { name: 'Menaje', brands: ['Baterías de Cocina', 'Vajilla', 'Vasos y Copas', 'Cubiertos'] }
    ]
  }
];

function App() {
  const [activeTab, setActiveTab] = useState('home'); // 'home', 'product', 'checkout', 'textPage'
  const [cart, setCart] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showStickyCart, setShowStickyCart] = useState(false);

  const vibrate = (pattern = [50]) => {
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(pattern);
    }
  };
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [checkoutState, setCheckoutState] = useState('idle');
  const [textPageTitle, setTextPageTitle] = useState('');
  
  // Toast State
  const [toastMessage, setToastMessage] = useState(null);
  const [isToastVisible, setIsToastVisible] = useState(false);

  // Search & Modals State
  const [isSearching, setIsSearching] = useState(false);
  const [isSideMenuOpen, setIsSideMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [activeSubcategoryIndex, setActiveSubcategoryIndex] = useState(null);

  const [showSplash, setShowSplash] = useState(true);
  const [showWelcomeModal, setShowWelcomeModal] = useState(false);
  const [showPush, setShowPush] = useState(false);
  const [activeBannerIndex, setActiveBannerIndex] = useState(0);

  const touchStartX = React.useRef(null);
  const touchEndX = React.useRef(null);
  const isDragging = React.useRef(false);
  const minSwipeDistance = 50;

  const onTouchStart = (e) => {
    isDragging.current = false;
    touchEndX.current = null;
    touchStartX.current = e.targetTouches ? e.targetTouches[0].clientX : e.clientX;
  };

  const onTouchMove = (e) => {
    if (touchStartX.current !== null) {
      touchEndX.current = e.targetTouches ? e.targetTouches[0].clientX : e.clientX;
      if (Math.abs(touchStartX.current - touchEndX.current) > 10) {
        isDragging.current = true;
      }
    }
  };

  const onTouchEndHandler = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const distance = touchStartX.current - touchEndX.current;
    if (distance > minSwipeDistance) {
      setActiveBannerIndex((prev) => (prev + 1) % CATEGORY_BANNERS.length);
    } else if (distance < -minSwipeDistance) {
      setActiveBannerIndex((prev) => (prev - 1 + CATEGORY_BANNERS.length) % CATEGORY_BANNERS.length);
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  useEffect(() => {
    const bannerInterval = setInterval(() => {
      setActiveBannerIndex((prev) => (prev + 1) % CATEGORY_BANNERS.length);
    }, 4000);
    return () => clearInterval(bannerInterval);
  }, []);

  useEffect(() => {
    const timer1 = setTimeout(() => setShowSplash(false), 2000);
    const timerWelcome = setTimeout(() => setShowWelcomeModal(true), 3500);
    const timer2 = setTimeout(() => { 
      setShowPush(true); 
      setTimeout(() => setShowPush(false), 8000); 
    }, 6000);
    return () => { clearTimeout(timer1); clearTimeout(timerWelcome); clearTimeout(timer2); };
  }, []);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP' }).format(price);
  };

  const showToast = (message) => {
    setToastMessage(message);
    setIsToastVisible(true);
    setTimeout(() => {
      setIsToastVisible(false);
      setTimeout(() => setToastMessage(null), 300);
    }, 2500);
  };

  const addToCart = (product, e) => {
    vibrate([50]);
    if (e) {
      const btn = e.currentTarget;
      btn.classList.add('animate-pop');
      setTimeout(() => btn.classList.remove('animate-pop'), 300);
    }
    const existing = cart.find(item => item.product.id === product.id);
    if (existing) {
      setCart(cart.map(item => item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item));
    } else {
      setCart([...cart, { product, quantity: 1 }]);
    }
    showToast(`${product.name} agregado al carro`);
    setIsCartOpen(true);
  };

  const updateQuantity = (index, delta) => {
    const newCart = [...cart];
    newCart[index].quantity += delta;
    if (newCart[index].quantity <= 0) {
      newCart.splice(index, 1);
    }
    setCart(newCart);
  };

  const removeFromCart = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  const toggleSubmenu = (index) => {
    // Si la abrimos, reseteamos el nivel 2.
    if (activeCategoryIndex === index) {
      setActiveCategoryIndex(null);
    } else {
      setActiveCategoryIndex(index);
      setActiveSubcategoryIndex(null);
    }
  };

  const toggleFavorite = (product, e) => {
    e.stopPropagation();
    vibrate([50]);
    const btn = e.currentTarget;
    btn.classList.add('animate-pop');
    setTimeout(() => btn.classList.remove('animate-pop'), 300);
    
    if (favorites.includes(product.id)) {
      setFavorites(favorites.filter(id => id !== product.id));
      showToast('Eliminado de favoritos 💔');
    } else {
      setFavorites([...favorites, product.id]);
      showToast('Agregado a tus favoritos ❤️');
    }
  };

  const navigateTo = (tab, data = null) => {
    setIsSideMenuOpen(false);
    setIsCartOpen(false);
    setIsSearching(false);
    window.scrollTo(0, 0);
    setShowStickyCart(false);
    
    // Simulate Skeleton Loader
    setIsLoading(true);
    setActiveTab(tab);
    if (tab === 'product' && data) setSelectedProduct(data);
    if (tab === 'textPage' && data) setTextPageTitle(data);
    
    setTimeout(() => {
      setIsLoading(false);
    }, 800);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigateTo('textPage', `Resultados para: ${searchQuery}`);
      setSearchQuery('');
    }
  };

  const startCheckout = () => {
    setIsCartOpen(false);
    navigateTo('checkout');
    setCheckoutState('loading');
    setTimeout(() => {
      setCheckoutState('success');
      setCart([]);
      setTimeout(() => {
        setCheckoutState('idle');
        navigateTo('home');
      }, 3000);
    }, 2500);
  };

  const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartTotal = cart.reduce((sum, item) => {
    const price = item.product.priceFinal || item.product.priceOferta || 0;
    return sum + (price * item.quantity);
  }, 0);

  const renderContent = () => {
    if (activeTab === 'checkout') {
      return (
        <div className="checkout-overlay fade-in">
          {checkoutState === 'loading' ? (
            <div className="loading-state flex-col-center">
              <Loader2 size={50} className="spinner" color="var(--primary-dark)" />
              <h3 style={{marginTop: 20}}>Procesando pago...</h3>
              <p>Conectando con Webpay Plus segura</p>
            </div>
          ) : (
            <div className="success-state flex-col-center pop-in">
              <div className="success-circle">
                <CheckCircle2 size={60} color="white" />
              </div>
              <h3 style={{marginTop: 20}}>¡Pago Exitoso!</h3>
              <p>Tu pedido ha sido confirmado. Recibirás un correo pronto.</p>
              <button className="web-add-cart-btn" style={{marginTop: 30, width: '200px', borderRadius: 8}} onClick={() => navigateTo('home')}>
                Volver a la tienda
              </button>
            </div>
          )}
        </div>
      );
    }

    if (activeTab === 'categories') {
      return (
        <div className="fade-in" style={{padding: '20px 15px', backgroundColor: 'var(--bg-color)', minHeight: '100vh'}}>
          <h2 style={{fontSize: 22, fontWeight: 700, marginBottom: 20, color: 'var(--text-dark)'}}>Todas las Categorías</h2>
          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 15}}>
            {SIDEBAR_MENU.map((cat, idx) => (
              <div key={idx} className="category-card" onClick={() => navigateTo('textPage', `Resultados para: ${cat.title}`)} style={{cursor: 'pointer'}}>
                <div style={{background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%)', borderRadius: 12, padding: 20, color: 'white', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: 120, boxShadow: '0 4px 15px rgba(0,0,0,0.1)', position: 'relative', overflow: 'hidden'}}>
                  {idx === 0 && <BedDouble size={40} style={{opacity: 0.8, marginBottom: 10}} />}
                  {idx === 1 && <Sofa size={40} style={{opacity: 0.8, marginBottom: 10}} />}
                  {idx === 2 && <Utensils size={40} style={{opacity: 0.8, marginBottom: 10}} />}
                  {idx === 3 && <Snowflake size={40} style={{opacity: 0.8, marginBottom: 10}} />}
                  {idx === 4 && <Smartphone size={40} style={{opacity: 0.8, marginBottom: 10}} />}
                  {idx === 5 && <Zap size={40} style={{opacity: 0.8, marginBottom: 10}} />}
                  {idx > 5 && <LayoutGrid size={40} style={{opacity: 0.8, marginBottom: 10}} />}
                  <span style={{fontWeight: 600, fontSize: 13, textAlign: 'center', zIndex: 1}}>{cat.title}</span>
                  <div style={{position: 'absolute', right: -20, bottom: -20, width: 80, height: 80, borderRadius: '50%', background: 'rgba(255,255,255,0.1)'}}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (isLoading) {
      return (
        <div className="fade-in" style={{padding: '20px 15px', backgroundColor: 'var(--bg-color)', flex: 1, minHeight: '100vh'}}>
           <div className="skeleton-box" style={{width: '60%', height: '24px', borderRadius: 8, margin: '15px 0 25px'}}></div>
           <div className="product-grid" style={{paddingTop: 10}}>
             {[1, 2, 3, 4].map(n => (
               <div key={n} className="web-product-card" style={{boxShadow: 'none', background: '#fcfcfc', border: '1px solid var(--border)'}}>
                 <div className="skeleton-box" style={{width: '100%', aspectRatio: '1', marginBottom: 10, borderRadius: '12px 12px 0 0'}}></div>
                 <div style={{padding: '12px', display: 'flex', flexDirection: 'column', gap: 8}}>
                    <div className="skeleton-box" style={{width: '100%', height: '14px', borderRadius: 4}}></div>
                    <div className="skeleton-box" style={{width: '70%', height: '14px', borderRadius: 4, marginBottom: 10}}></div>
                    <div className="skeleton-box" style={{width: '50%', height: '20px', borderRadius: 4, marginBottom: 5}}></div>
                    <div className="skeleton-box" style={{width: '100%', height: '36px', borderRadius: 8, marginTop: 'auto'}}></div>
                 </div>
               </div>
             ))}
           </div>
        </div>
      );
    }

    if (activeTab === 'textPage') {
      let pageContent = null;

      if (textPageTitle.includes('Membresía')) {
        pageContent = (
          <div>
            <div className="filters-bar" style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 20px', borderBottom: '1px solid var(--border)', fontSize: 13, color: 'var(--text-muted)', backgroundColor: 'var(--bg-color)' }}>
              <span>Orden predeterminado <ChevronDown size={14} style={{verticalAlign: 'middle', marginLeft: 5}}/></span>
              <span>Mostrando los 2 resultados</span>
            </div>
            <div className="product-grid" style={{paddingTop: 20}}>
              {MEMBERSHIPS.map((item) => (
                <div key={item.id} className="web-product-card" style={{ border: item.id === 101 ? '2px solid #D4AF37' : '2px solid #333' }}>
                  <div className="web-product-image" onClick={() => navigateTo('product', item)}>
                    {item.discount && <div className="web-discount-badge">{item.discount}</div>}
                    <img src={item.img} alt={item.name} />
                  </div>
                  <div className="web-product-info" style={{ textAlign: 'center' }}>
                    <p style={{ fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: 8, letterSpacing: 1 }}>MEMBRESÍAS BUALE</p>
                    <h3 className="web-product-name" style={{ fontSize: 13, minHeight: 40 }} onClick={() => navigateTo('product', item)}>{item.name}</h3>
                    <div className="web-product-prices" style={{ display: 'flex', justifyContent: 'center', marginBottom: 15 }} onClick={() => navigateTo('product', item)}>
                      <div className="price-oferta" style={{ color: 'red', fontSize: 14, fontWeight: 'bold' }}>Precio Oferta: {formatPrice(item.priceOferta)}</div>
                    </div>
                    <button className="web-add-cart-btn" style={{ backgroundColor: '#acc208' }} onClick={() => addToCart(item)}>Añadir al carrito</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      } else if (textPageTitle === 'Mi Cuenta') {
        pageContent = (
          <div style={{padding: '0', background: 'var(--bg-color)', minHeight: '100vh', marginTop: '-15px'}}>
            {/* Header Profile */}
            <div style={{background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%)', padding: '40px 20px 60px', color: 'white', textAlign: 'center'}}>
              <div style={{width: 80, height: 80, borderRadius: '50%', background: 'white', color: 'var(--primary)', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: 32, fontWeight: 'bold', margin: '0 auto 15px', boxShadow: '0 4px 15px rgba(0,0,0,0.2)'}}>
                CP
              </div>
              <h3 style={{fontSize: 22, fontWeight: 600, marginBottom: 5}}>Cliente Pruebas</h3>
              <p style={{fontSize: 14, opacity: 0.9}}>cliente@buale.cl</p>
              <div style={{display: 'inline-block', background: 'var(--secondary)', color: 'white', padding: '4px 12px', borderRadius: 20, fontSize: 11, fontWeight: 'bold', marginTop: 10, letterSpacing: 0.5}}>MIEMBRO GOLD</div>
            </div>

            {/* Quick Actions Grid */}
            <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 15, padding: '0 20px', marginTop: '-30px'}}>
              <div style={{background: 'white', padding: '20px', borderRadius: 12, boxShadow: '0 4px 15px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, cursor: 'pointer'}} onClick={() => navigateTo('textPage', 'Mis Compras')}>
                <Package size={28} color="var(--primary)" />
                <span style={{fontSize: 13, fontWeight: 600, color: 'var(--text-dark)'}}>Mis Compras</span>
              </div>
              <div style={{background: 'white', padding: '20px', borderRadius: 12, boxShadow: '0 4px 15px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, cursor: 'pointer'}} onClick={() => showToast('Abriendo favoritos...')}>
                <Heart size={28} color="var(--secondary)" />
                <span style={{fontSize: 13, fontWeight: 600, color: 'var(--text-dark)'}}>Favoritos</span>
              </div>
              <div style={{background: 'white', padding: '20px', borderRadius: 12, boxShadow: '0 4px 15px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, cursor: 'pointer'}} onClick={() => showToast('Sección en construcción')}>
                <CreditCard size={28} color="var(--primary)" />
                <span style={{fontSize: 13, fontWeight: 600, color: 'var(--text-dark)'}}>Mis Tarjetas</span>
              </div>
              <div style={{background: 'white', padding: '20px', borderRadius: 12, boxShadow: '0 4px 15px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, cursor: 'pointer'}} onClick={() => showToast('Sección en construcción')}>
                <MapPin size={28} color="var(--primary)" />
                <span style={{fontSize: 13, fontWeight: 600, color: 'var(--text-dark)'}}>Direcciones</span>
              </div>
            </div>

            {/* Menu List */}
            <div style={{background: 'white', margin: '20px', borderRadius: 12, boxShadow: '0 4px 15px rgba(0,0,0,0.05)', overflow: 'hidden'}}>
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px 20px', borderBottom: '1px solid var(--border)', cursor: 'pointer'}} onClick={() => showToast('Configuración de cuenta')}>
                <div style={{display: 'flex', alignItems: 'center', gap: 15, color: 'var(--text-dark)'}}><User size={20} color="var(--text-muted)" /><span style={{fontSize: 14, fontWeight: 500}}>Mis Datos Personales</span></div>
                <ChevronRight size={16} color="var(--text-muted)" />
              </div>
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px 20px', borderBottom: '1px solid var(--border)', cursor: 'pointer'}} onClick={() => showToast('Notificaciones')}>
                <div style={{display: 'flex', alignItems: 'center', gap: 15, color: 'var(--text-dark)'}}><Bell size={20} color="var(--text-muted)" /><span style={{fontSize: 14, fontWeight: 500}}>Centro de Notificaciones</span></div>
                <ChevronRight size={16} color="var(--text-muted)" />
              </div>
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px 20px', cursor: 'pointer'}} onClick={() => showToast('Centro de Ayuda')}>
                <div style={{display: 'flex', alignItems: 'center', gap: 15, color: 'var(--text-dark)'}}><HelpCircle size={20} color="var(--text-muted)" /><span style={{fontSize: 14, fontWeight: 500}}>Centro de Ayuda</span></div>
                <ChevronRight size={16} color="var(--text-muted)" />
              </div>
            </div>

            <button style={{width: 'calc(100% - 40px)', margin: '0 20px 30px', background: 'transparent', border: '1px solid #ff4444', color: '#ff4444', padding: '12px', borderRadius: 8, fontSize: 14, fontWeight: 'bold', cursor: 'pointer'}} onClick={() => showToast('Sesión cerrada')}>
              Cerrar Sesión
            </button>
          </div>
        );
      } else if (textPageTitle.includes('Compras')) {
        pageContent = (
          <div style={{padding: '20px'}}>
            <h4 style={{marginBottom: 15, color: 'var(--text-dark)', fontSize: 18}}>Mis últimos pedidos</h4>
            <div style={{border: '1px solid var(--border)', borderRadius: 8, padding: 15, marginBottom: 15}}>
              <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: 10}}>
                <strong style={{color: 'var(--text-dark)'}}>Orden #49281</strong>
                <span style={{color: 'var(--primary)', fontWeight: 'bold'}}>Entregado</span>
              </div>
              <p style={{fontSize: 12, color: 'var(--text-muted)'}}>Manta Plush Sherpa / Verde y 1 producto más...</p>
            </div>
            <div style={{border: '1px solid var(--border)', borderRadius: 8, padding: 15}}>
              <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: 10}}>
                <strong style={{color: 'var(--text-dark)'}}>Orden #48102</strong>
                <span style={{color: 'var(--secondary)', fontWeight: 'bold'}}>En tránsito</span>
              </div>
              <p style={{fontSize: 12, color: 'var(--text-muted)'}}>Cubrecama Plush Deluxe Sherpa 1.5 Plazas</p>
            </div>
          </div>
        );
      } else if (textPageTitle === 'Nuestras Tiendas') {
        pageContent = (
          <div className="fade-in" style={{padding: '20px', backgroundColor: 'var(--bg-color)', minHeight: '100vh'}}>
             <div style={{background: 'white', borderRadius: 12, padding: 15, marginBottom: 20, boxShadow: '0 4px 15px rgba(0,0,0,0.05)'}}>
               <div style={{background: '#e0e0e0', height: 200, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 15, position: 'relative', overflow: 'hidden'}}>
                 <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Mapa" style={{width: '100%', height: '100%', objectFit: 'cover', opacity: 0.6}} />
                 <MapPin size={40} color="var(--primary)" style={{position: 'absolute'}} />
               </div>
               <h3 style={{fontSize: 16, fontWeight: 700, color: 'var(--text-dark)', marginBottom: 5}}>Casa Matriz Santiago</h3>
               <p style={{fontSize: 13, color: 'var(--text-muted)', marginBottom: 10}}>Av. Providencia 1234, Santiago</p>
               <div style={{display: 'flex', gap: 10}}>
                 <button className="web-add-cart-btn" style={{flex: 1, padding: '8px', fontSize: 13, borderRadius: 8, background: 'var(--secondary)'}} onClick={() => showToast('Abriendo Mapas...')}>Cómo llegar</button>
                 <button className="web-add-cart-btn" style={{flex: 1, padding: '8px', fontSize: 13, borderRadius: 8, background: 'white', color: 'var(--primary)', border: '1px solid var(--primary)'}} onClick={() => showToast('Lunes a Viernes: 09:00 a 19:00')}>Horarios</button>
               </div>
             </div>
             
             <div style={{background: 'white', borderRadius: 12, padding: 15, boxShadow: '0 4px 15px rgba(0,0,0,0.05)'}}>
               <div style={{background: '#e0e0e0', height: 120, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 15, position: 'relative', overflow: 'hidden'}}>
                 <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Tienda interior" style={{width: '100%', height: '100%', objectFit: 'cover', opacity: 0.7}} />
                 <MapPin size={30} color="var(--primary)" style={{position: 'absolute'}} />
               </div>
               <h3 style={{fontSize: 16, fontWeight: 700, color: 'var(--text-dark)', marginBottom: 5}}>Sucursal Viña del Mar</h3>
               <p style={{fontSize: 13, color: 'var(--text-muted)', marginBottom: 10}}>Av. Libertad 567, Viña del Mar</p>
               <div style={{display: 'flex', gap: 10}}>
                 <button className="web-add-cart-btn" style={{flex: 1, padding: '8px', fontSize: 13, borderRadius: 8, background: 'var(--secondary)'}} onClick={() => showToast('Abriendo Mapas...')}>Cómo llegar</button>
                 <button className="web-add-cart-btn" style={{flex: 1, padding: '8px', fontSize: 13, borderRadius: 8, background: 'white', color: 'var(--primary)', border: '1px solid var(--primary)'}} onClick={() => showToast('Lunes a Viernes: 10:00 a 19:30')}>Horarios</button>
               </div>
             </div>
          </div>
        );
      } else if (textPageTitle.includes('Resultados') || textPageTitle.includes('Ofertas') || textPageTitle.includes('Tecno') || textPageTitle.includes('Seguros')) {
        const query = textPageTitle.replace('Resultados para: ', '').trim().toLowerCase();
        let filteredProducts = PRODUCTS;
        if (textPageTitle.includes('Resultados para:')) {
           filteredProducts = PRODUCTS.filter(p => p.name.toLowerCase().includes(query) || p.categoryPath.toLowerCase().includes(query));
        } else {
           filteredProducts = PRODUCTS.slice(0, 4);
        }
        
        if (filteredProducts.length === 0) {
          pageContent = (
            <div className="empty-state-container fade-in" style={{minHeight: '50vh'}}>
              <Search size={80} color="var(--text-muted)" className="empty-state-icon" />
              <h3 className="empty-state-title">No hay resultados</h3>
              <p className="empty-state-subtitle">No pudimos encontrar nada para "{query}". Prueba con otros términos o descubre nuestras sugerencias.</p>
              <button className="web-add-cart-btn" style={{marginTop: 10, width: 'auto', padding: '12px 25px', borderRadius: 25}} onClick={(e) => {
                const btn = e.currentTarget;
                btn.classList.add('animate-pop');
                setTimeout(() => {
                  btn.classList.remove('animate-pop');
                  navigateTo('home');
                }, 300);
              }}>
                Descubrir Ofertas
              </button>
            </div>
          );
        } else {
          pageContent = (
            <div>
              <div className="filters-bar">
                <span className="showing-text">Mostrando {filteredProducts.length} resultados para {textPageTitle.replace('Resultados para: ', '')}</span>
              </div>
              <div className="product-grid" style={{paddingTop: 10}}>
                {filteredProducts.map((item, i) => (
                  <div key={item.id} className="web-product-card">
                    <div className="web-product-image" onClick={() => navigateTo('product', item)}>
                      {item.discount && <div className="web-discount-badge">{item.discount}</div>}
                      <button className="favorite-btn" onClick={(e) => toggleFavorite(item, e)}>
                        <Heart size={14} fill={favorites.includes(item.id) ? "#ff4b4b" : "none"} color={favorites.includes(item.id) ? "#ff4b4b" : "currentColor"} />
                      </button>
                      <img src={item.img} alt={item.name} />
                    </div>
                    <div className="web-product-info">
                      <h3 className="web-product-name" onClick={() => navigateTo('product', item)}>{item.name}</h3>
                      <div className="web-product-prices" onClick={() => navigateTo('product', item)}>
                        {item.priceFinal && (
                          <div className="price-final">Normal: {formatPrice(item.priceFinal)}</div>
                        )}
                        {item.priceMembresia && (
                          <div className="price-membresia">{formatPrice(item.priceMembresia)} <span className="cmr-tag">BUALE</span></div>
                        )}
                      </div>
                      <button className="web-add-cart-btn" onClick={(e) => addToCart(item, e)}>Agregar al carro</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        }
      } else {
        pageContent = (
          <div style={{padding: '20px', color: 'var(--text-main)', lineHeight: 1.6}}>
            <p>¡Contenido próximamente disponible!</p>
            <p style={{marginTop: 15}}>En la versión final, aquí encontrarás toda la información sobre <strong>{textPageTitle}</strong>.</p>
          </div>
        );
      }

      if (textPageTitle === 'Mi Cuenta') {
        return (
          <div className="fade-in">
            {pageContent}
          </div>
        );
      }

      return (
        <div className="text-page-container fade-in">
          <div className="breadcrumb" onClick={() => navigateTo('home')} style={{cursor: 'pointer', background: 'white', borderBottom: '1px solid var(--border)', paddingBottom: 10}}>
            <ArrowLeft size={14} style={{verticalAlign: 'middle', marginRight: 5}}/> Volver al inicio
          </div>
          <h2 className="page-header-title" style={{marginTop: 5}}>{textPageTitle.replace('Resultados para: ', '')}</h2>
          {pageContent}
        </div>
      );
    }

    if (activeTab === 'product' && selectedProduct) {
      return (
        <div className="product-detail-view fade-in">
          <div className="breadcrumb" onClick={() => navigateTo('home')} style={{cursor: 'pointer'}}>
             <ArrowLeft size={14} style={{verticalAlign: 'middle', marginRight: 5}}/> Inicio / {selectedProduct.categoryPath}
          </div>
          <div className="detail-image-wrapper">
             {selectedProduct.discount && <div className="web-discount-badge">{selectedProduct.discount}</div>}
             <button className="favorite-btn" onClick={(e) => toggleFavorite(selectedProduct, e)} style={{top: 15, right: 15, width: 40, height: 40}}>
               <Heart size={20} fill={favorites.includes(selectedProduct.id) ? "#ff4b4b" : "none"} color={favorites.includes(selectedProduct.id) ? "#ff4b4b" : "currentColor"} />
             </button>
             <img src={selectedProduct.img} alt={selectedProduct.name} />
          </div>
          <div className="detail-info-wrapper">
             <h2 className="detail-title">{selectedProduct.name}</h2>
             <div className="detail-price-box">
                {selectedProduct.priceOferta && (
                  <div className="price-oferta-large">Precio Oferta: <span>{formatPrice(selectedProduct.priceOferta)}</span></div>
                )}
                {selectedProduct.priceFinal && (
                  <div className="price-final-large">Precio Final: <span>{formatPrice(selectedProduct.priceFinal)}</span></div>
                )}
                {selectedProduct.priceMembresia && (
                  <div className="price-membresia-large">Precio Membresía: {formatPrice(selectedProduct.priceMembresia)}</div>
                )}
             </div>
             <p className="detail-description-text">{selectedProduct.description}</p>
             
             <div className="detail-actions">
               <button className="web-add-cart-btn-large" onClick={(e) => addToCart(selectedProduct, e)}>
                  Añadir al carrito
               </button>
             </div>
          </div>

          {/* Sticky Bottom Add To Cart */}
          {showStickyCart && (
            <div className="fade-in" style={{
              position: 'fixed', bottom: 0, left: 0, width: '100%', 
              background: 'white', padding: '10px 20px', paddingBottom: 'calc(10px + env(safe-area-inset-bottom))',
              boxShadow: '0 -4px 15px rgba(0,0,0,0.1)', zIndex: 900,
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              borderTop: '1px solid var(--border)'
            }}>
              <div>
                <div style={{fontSize: 12, fontWeight: 500, color: 'var(--text-main)', maxWidth: 150, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap'}}>{selectedProduct.name}</div>
                <div style={{fontSize: 16, fontWeight: 800, color: 'var(--primary)'}}>{formatPrice(selectedProduct.priceMembresia || selectedProduct.priceFinal || selectedProduct.priceOferta)}</div>
              </div>
              <button className="web-add-cart-btn" style={{width: 'auto', padding: '10px 25px', borderRadius: 20}} onClick={(e) => addToCart(selectedProduct, e)}>
                Comprar
              </button>
            </div>
          )}
        </div>
      );
    }

    // Default 'home' view
    return (
      <div className="fade-in" style={{ backgroundColor: 'var(--bg-color)', paddingBottom: 20 }}>
        <div 
          className="home-banner" 
          onClick={(e) => { 
            if (isDragging.current) {
              e.preventDefault();
              e.stopPropagation();
              return;
            }
            navigateTo('textPage', CATEGORY_BANNERS[activeBannerIndex].title);
          }} 
          style={{cursor: 'pointer', overflow: 'hidden', userSelect: 'none', display: 'block', position: 'relative'}}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEndHandler}
          onMouseDown={onTouchStart}
          onMouseMove={onTouchMove}
          onMouseUp={onTouchEndHandler}
          onMouseLeave={onTouchEndHandler}
        >
          <div style={{
            display: 'flex', 
            width: `${CATEGORY_BANNERS.length * 100}%`,
            height: '100%',
            flexShrink: 0,
            transform: `translateX(-${(activeBannerIndex * 100) / CATEGORY_BANNERS.length}%)`,
            transition: 'transform 0.4s cubic-bezier(0.25, 1, 0.5, 1)'
          }}>
            {CATEGORY_BANNERS.map((banner, idx) => {
              const IconComp = banner.icon;
              return (
                <div key={idx} style={{ position: 'relative', width: `${100 / CATEGORY_BANNERS.length}%`, height: '100%', flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                  <div style={{position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', backgroundImage: `url(${banner.img})`, backgroundSize: 'cover', backgroundPosition: 'center', zIndex: 0}}></div>
                  <div style={{position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: banner.gradient, zIndex: 1, opacity: 0.8}}></div>
                  <div style={{position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', color: 'white'}}>
                    <IconComp size={42} style={{ marginBottom: 10, filter: 'drop-shadow(0px 4px 6px rgba(0,0,0,0.3))' }} />
                    <h2 style={{fontSize: 24, fontWeight: 900, fontStyle: 'italic', letterSpacing: 1, marginBottom: 5, textAlign: 'center', lineHeight: 1.1, textShadow: '0 2px 5px rgba(0,0,0,0.3)'}}>
                      {banner.title.toUpperCase()}
                    </h2>
                    <div style={{background: 'var(--secondary)', padding: '5px 20px', borderRadius: 20, fontWeight: 'bold', fontSize: 13, marginTop: 10, boxShadow: '0 4px 10px rgba(0, 0, 0, 0.3)'}}>
                      VER MÁS
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{ position: 'absolute', bottom: 10, left: 0, width: '100%', display: 'flex', justifyContent: 'center', gap: 6, zIndex: 3 }}>
            {CATEGORY_BANNERS.map((_, idx) => (
              <div 
                key={idx} 
                style={{
                  width: activeBannerIndex === idx ? 24 : 8,
                  height: 8,
                  borderRadius: 4,
                  backgroundColor: 'white',
                  opacity: activeBannerIndex === idx ? 1 : 0.4,
                  transition: 'all 0.3s ease'
                }}
              />
            ))}
          </div>
        </div>

        <div className="quick-access-scroll">
          <div className="quick-access-item" onClick={() => navigateTo('textPage', 'Tecnología')}>
            <div className="quick-access-circle"><Smartphone size={24} color="var(--primary)" /></div>
            <span className="quick-access-text">Tecno</span>
          </div>
          <div className="quick-access-item" onClick={() => navigateTo('textPage', 'Climatización')}>
            <div className="quick-access-circle"><HelpCircle size={24} color="var(--primary)" /></div>
            <span className="quick-access-text">Estufas</span>
          </div>
          <div className="quick-access-item" onClick={() => navigateTo('textPage', 'Ofertas Exclusivas')}>
            <div className="quick-access-circle"><Percent size={24} color="var(--primary)" /></div>
            <span className="quick-access-text">Ofertas</span>
          </div>
          <div className="quick-access-item" onClick={() => navigateTo('textPage', 'Membresía BUALE')}>
            <div className="quick-access-circle"><CreditCard size={24} color="var(--primary)" /></div>
            <span className="quick-access-text">Membresía</span>
          </div>
          <div className="quick-access-item" onClick={() => navigateTo('textPage', 'Mis Compras')}>
            <div className="quick-access-circle"><ShoppingBag size={24} color="var(--primary)" /></div>
            <span className="quick-access-text">Compras</span>
          </div>
        </div>

        <div style={{ padding: '0 15px', marginBottom: '20px', display: 'flex', flexDirection: 'column', gap: 12 }}>
          {ADS_BANNERS.map((ad) => {
            const AdIcon = ad.icon;
            return (
              <div 
                key={ad.id}
                onClick={() => navigateTo('textPage', ad.title)}
                style={{
                  backgroundImage: `url(${ad.img})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  borderRadius: 12,
                  color: 'white',
                  boxShadow: '0 4px 10px rgba(0,0,0,0.15)',
                  cursor: 'pointer',
                  position: 'relative',
                  overflow: 'hidden'
                }}
              >
                <div style={{position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: ad.gradient, zIndex: 0}}></div>
                <div style={{position: 'absolute', right: -10, top: -20, opacity: 0.15}}>
                  <AdIcon size={120} />
                </div>
                <div style={{ zIndex: 1, display: 'flex', alignItems: 'center', gap: 15, padding: '16px 20px', width: '100%', position: 'relative' }}>
                  <div style={{ background: 'rgba(255,255,255,0.2)', padding: 10, borderRadius: 12 }}>
                    <AdIcon size={28} color="white" />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontSize: 16, fontWeight: 900, fontStyle: 'italic', letterSpacing: 0.5 }}>{ad.title}</span>
                    <span style={{ fontSize: 13, fontWeight: 500, opacity: 0.9 }}>{ad.subtitle}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flash-sales-container" style={{background: 'linear-gradient(to right, #FF416C, #FF4B2B)', padding: '15px', marginBottom: '20px', color: 'white'}}>
           <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15}}>
             <h3 style={{fontSize: 16, fontWeight: 800, fontStyle: 'italic', letterSpacing: 0.5}}>OFERTAS RELÁMPAGO ⚡</h3>
             <div style={{background: 'rgba(0,0,0,0.3)', padding: '4px 8px', borderRadius: 12, fontSize: 11, fontWeight: 'bold'}}>04:23:59</div>
           </div>
           <div style={{display: 'flex', gap: 10, overflowX: 'auto', paddingBottom: 5, scrollbarWidth: 'none', WebkitOverflowScrolling: 'touch'}}>
             {PRODUCTS.slice(1, 6).map((item) => (
                <div key={item.id} style={{minWidth: 120, background: 'white', borderRadius: 8, padding: 8, color: 'black', boxShadow: '0 2px 5px rgba(0,0,0,0.2)'}} onClick={() => navigateTo('product', item)}>
                   <div style={{position: 'relative', aspectRatio: '1', margin: '0 auto 8px'}}>
                     <img src={item.img} style={{width: '100%', height: '100%', objectFit: 'cover', borderRadius: 4}} />
                     <div style={{position: 'absolute', top: -5, right: -5, background: 'var(--primary)', color: 'white', fontWeight: 'bold', fontSize: 10, padding: '3px 5px', borderRadius: 10, border: '2px solid white'}}>-50%</div>
                   </div>
                   <div style={{fontSize: 11, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', marginBottom: 5}}>{item.name}</div>
                   <div style={{color: 'var(--secondary)', fontWeight: 800, fontSize: 13}}>{formatPrice(item.priceOferta || item.priceFinal)}</div>
                </div>
             ))}
           </div>
        </div>

        <div style={{ margin: '20px 15px', borderRadius: 12, background: 'linear-gradient(135deg, #111, #333)', padding: '20px 15px', color: 'white', boxShadow: '0 5px 15px rgba(0,0,0,0.3)' }}>
           <h3 style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 5, textAlign: 'center', color: '#D4AF37' }}>ÚNETE AL CLUB BUALE</h3>
           <p style={{ fontSize: 13, textAlign: 'center', marginBottom: 20, color: '#ccc' }}>Adquiere tu membresía y obtén precios exclusivos de inmediato.</p>
           <div style={{ display: 'flex', gap: 15, overflowX: 'auto', paddingBottom: 10, scrollbarWidth: 'none', WebkitOverflowScrolling: 'touch' }}>
             {MEMBERSHIPS.map((item) => (
               <div key={item.id} style={{ minWidth: 260, background: 'white', borderRadius: 12, padding: 15, color: 'black', border: item.id === 101 ? '3px solid #D4AF37' : '3px solid #aaa', position: 'relative', boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }} onClick={() => navigateTo('product', item)}>
                 {item.discount && <div style={{ position: 'absolute', top: -10, right: -10, background: 'var(--primary)', color: 'white', padding: '4px 8px', borderRadius: 12, fontWeight: 'bold', fontSize: 11, border: '2px solid white', zIndex: 2 }}>{item.discount}</div>}
                 <div style={{ position: 'relative', height: 200, marginBottom: 15 }}>
                   <img src={item.img} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                 </div>
                 <h4 style={{ fontSize: 14, fontWeight: 'bold', marginBottom: 8, height: 40, lineHeight: '1.2' }}>{item.name}</h4>
                 <div style={{ color: 'red', fontWeight: 'bold', fontSize: 18, marginBottom: 15, textAlign: 'center' }}>{formatPrice(item.priceOferta)}</div>
                 <button className="web-add-cart-btn" style={{ backgroundColor: '#acc208', width: '100%' }} onClick={(e) => { e.stopPropagation(); addToCart(item); }}>Añadir al carrito</button>
               </div>
             ))}
           </div>
         </div>

        <h3 className="section-title">Recomendados para ti</h3>

        <div className="product-grid">
          {PRODUCTS.map((item, i) => (
            <div key={item.id} className="web-product-card">
              <div className="web-product-image" onClick={() => i < 10 ? navigateTo('product', item) : showToast('Esta página de producto no está disponible en la demo')}>
                {item.discount && <div className="web-discount-badge">{item.discount}</div>}
                <button className="favorite-btn" onClick={(e) => toggleFavorite(item, e)}>
                  <Heart size={14} fill={favorites.includes(item.id) ? "#ff4b4b" : "none"} color={favorites.includes(item.id) ? "#ff4b4b" : "currentColor"} />
                </button>
                <img src={item.img} alt={item.name} />
              </div>
              <div className="web-product-info">
                <h3 className="web-product-name" onClick={() => i < 10 ? navigateTo('product', item) : showToast('Esta página de producto no está disponible en la demo')}>{item.name}</h3>
                
                <div className="web-product-prices" onClick={() => i < 10 ? navigateTo('product', item) : showToast('Esta página de producto no está disponible en la demo')}>
                  {item.priceFinal && (
                    <div className="price-final">
                      Normal: {formatPrice(item.priceFinal)}
                    </div>
                  )}
                  {item.priceOferta && (
                    <div className="price-oferta">
                      Oferta: {formatPrice(item.priceOferta)}
                    </div>
                  )}
                  {item.priceMembresia && (
                    <div className="price-membresia">
                      {formatPrice(item.priceMembresia)} <span className="cmr-tag">BUALE</span>
                    </div>
                  )}
                </div>
                
                <button className="web-add-cart-btn" onClick={() => addToCart(item)}>
                  Agregar al carro
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  if (showSplash) {
    return (
      <div className="splash-screen">
        <h1 className="splash-logo">Buale</h1>
      </div>
    );
  }

  return (
    <div className="app-container" onScroll={(e) => {
      if (activeTab === 'product') {
        const scrollTop = e.target.scrollTop;
        setShowStickyCart(scrollTop > 400);
      }
    }}>


      {/* Toast Notification */}
      <div className={`toast-container ${isToastVisible ? 'visible' : ''}`}>
        <div className="toast" style={{display: 'flex', alignItems: 'center', gap: 8}}>
          <CheckCircle2 size={16} color="#38bdf8" />
          {toastMessage || '\u00A0'}
        </div>
      </div>

      {/* Side Menu Overlay */}
      <div 
        className={`side-menu-overlay ${isSideMenuOpen ? 'open' : ''}`} 
        onClick={() => setIsSideMenuOpen(false)}
      ></div>

      {/* Side Menu Drawer (Left) */}
      <div className={`side-menu ${isSideMenuOpen ? 'open' : ''}`}>
        <div className="side-menu-header">
          <button className="icon-btn-close" onClick={() => setIsSideMenuOpen(false)}>
            <X size={24} color="var(--text-dark)" />
          </button>
        </div>
        <div className="side-menu-content-scroll">
          {SIDEBAR_MENU.map((menu, i) => (
            <div key={i} className="menu-accordion">
              <div className="menu-accordion-header" onClick={() => toggleSubmenu(i)}>
                <span style={{fontWeight: activeCategoryIndex === i ? 'bold' : '500', color: activeCategoryIndex === i ? 'var(--primary)' : 'var(--text-dark)'}}>{menu.title}</span>
                {activeCategoryIndex === i ? <ChevronUp size={16} color="var(--primary)" /> : <ChevronDown size={16} color="var(--text-main)" />}
              </div>
              
              {activeCategoryIndex === i && (
                <div className="menu-accordion-body" style={{background: '#f9f9f9'}}>
                  {menu.subcategories.map((sub, j) => (
                    <div key={j} className="submenu-level-2">
                      <div className="submenu-item" style={{display: 'flex', justifyContent: 'space-between', fontWeight: 500, paddingLeft: 30}} 
                           onClick={() => activeSubcategoryIndex === j ? setActiveSubcategoryIndex(null) : setActiveSubcategoryIndex(j)}>
                        {sub.name}
                        {activeSubcategoryIndex === j ? <ChevronUp size={14} color="var(--primary)" /> : <ChevronDown size={14} color="var(--text-muted)" />}
                      </div>
                      
                      {activeSubcategoryIndex === j && (
                        <div className="submenu-level-3" style={{background: '#ffffff'}}>
                          {sub.brands.map((brand, k) => (
                            <div key={k} className="submenu-item" style={{paddingLeft: 45, fontSize: 13, color: 'var(--text-muted)'}}
                                 onClick={() => {
                                   navigateTo('textPage', brand);
                                   setActiveCategoryIndex(null);
                                   setActiveSubcategoryIndex(null);
                                 }}>
                              {brand}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
          
          <div style={{marginTop: '20px', padding: '15px 20px', borderTop: '1px solid var(--border)'}}>
             <div className="sidebar-link" onClick={() => navigateTo('textPage', 'Mi Cuenta')}><User size={18} style={{marginRight: 8, display: 'inline', verticalAlign: 'middle'}}/> <span style={{verticalAlign: 'middle'}}>Mi cuenta</span></div>
          </div>
        </div>
      </div>

      {/* Cart Drawer Overlay */}
      <div 
        className={`side-menu-overlay ${isCartOpen ? 'open' : ''}`} 
        onClick={() => setIsCartOpen(false)}
        style={{ zIndex: 300 }}
      ></div>

      {/* Cart Drawer (Right) */}
      <div className={`cart-drawer ${isCartOpen ? 'open' : ''}`}>
        <div className="cart-drawer-header" style={{ borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 600 }}>Tu Carrito</h3>
          <button className="icon-btn-close" onClick={() => setIsCartOpen(false)}>
            <X size={20} color="var(--text-dark)" />
          </button>
        </div>
        <div className="cart-drawer-content">
          {cart.length === 0 ? (
            <div className="empty-state-container fade-in">
              <ShoppingBag size={80} color="var(--text-muted)" className="empty-state-icon" />
              <h3 className="empty-state-title">Tu carrito está vacío</h3>
              <p className="empty-state-subtitle">Miles de ofertas te esperan en nuestra tienda. ¡No te las pierdas!</p>
              <button className="web-add-cart-btn" style={{marginTop: 10, width: 'auto', padding: '12px 25px', borderRadius: 25}} onClick={(e) => {
                const btn = e.currentTarget;
                btn.classList.add('animate-pop');
                setTimeout(() => {
                  btn.classList.remove('animate-pop');
                  setIsCartOpen(false);
                  navigateTo('home');
                }, 300);
              }}>
                Descubrir Ofertas
              </button>
            </div>
          ) : (
            <div className="cart-items-drawer" style={{ padding: '20px' }}>
               {cart.map((item, index) => {
                 const price = item.product.priceFinal || item.product.priceOferta;
                 return (
                 <div key={index} className="drawer-cart-item" style={{ display: 'flex', gap: '10px', marginBottom: '15px', borderBottom: '1px solid #eee', paddingBottom: '15px' }}>
                   <img src={item.product.img} alt={item.product.name} style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '8px' }} />
                   <div style={{ flex: 1 }}>
                     <div style={{ fontSize: '12px', fontWeight: 500, lineHeight: 1.3, marginBottom: '5px' }}>{item.product.name}</div>
                     <div style={{ color: 'var(--accent)', fontWeight: 'bold', fontSize: '13px', marginBottom: '8px' }}>{formatPrice(price)}</div>
                     <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                       <div className="drawer-qty-controls" style={{ display: 'flex', alignItems: 'center', border: '1px solid #ddd', borderRadius: '4px', width: 'fit-content' }}>
                         <button onClick={() => updateQuantity(index, -1)} style={{ background: 'none', border: 'none', padding: '5px', cursor: 'pointer' }}><Minus size={12}/></button>
                         <span style={{ fontSize: '12px', width: '20px', textAlign: 'center' }}>{item.quantity}</span>
                         <button onClick={() => updateQuantity(index, 1)} style={{ background: 'none', border: 'none', padding: '5px', cursor: 'pointer' }}><Plus size={12}/></button>
                       </div>
                       <button onClick={() => removeFromCart(index)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#999' }}>
                         <Trash2 size={16} />
                       </button>
                     </div>
                   </div>
                 </div>
               )})}
               
               <div className="drawer-cart-summary" style={{ marginTop: '20px' }}>
                 <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '16px', fontWeight: 'bold', marginBottom: '20px' }}>
                   <span>Total:</span>
                   <span>{formatPrice(cartTotal)}</span>
                 </div>
                 <button className="web-add-cart-btn" style={{ fontSize: '14px', padding: '15px', borderRadius: '8px' }} onClick={startCheckout}>
                   Finalizar Compra
                 </button>
               </div>
            </div>
          )}
        </div>
      </div>

      {/* Header */}
      {activeTab !== 'checkout' && (
        <header className="site-header">
          <div className="header-top-bar">
            <button className="header-icon-btn" onClick={() => setIsSideMenuOpen(true)}>
              <Menu size={26} color="white" />
            </button>
            
            <div className="header-search-bar" style={{position: 'relative'}}>
               <form onSubmit={handleSearchSubmit}>
                 <Search size={18} className="header-search-icon" />
                 <input 
                    type="text" 
                    placeholder="Buscar por nombre, SKU o código..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onFocus={() => setIsSearchFocused(true)}
                    onBlur={() => setTimeout(() => setIsSearchFocused(false), 250)}
                    style={{paddingRight: '40px'}}
                 />
                 <ScanLine size={18} color="var(--text-muted)" style={{position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', cursor: 'pointer'}} onClick={(e) => { e.preventDefault(); showToast('Abriendo cámara del dispositivo...'); }} />
               </form>
               
               {isSearchFocused && !searchQuery && (
                 <div className="fade-in" style={{position: 'absolute', top: '100%', left: 0, right: 0, background: 'white', borderRadius: 12, padding: '15px 20px', marginTop: 10, boxShadow: '0 10px 25px rgba(0,0,0,0.15)', zIndex: 1000}}>
                    <h4 style={{fontSize: 13, color: 'var(--text-muted)', marginBottom: 10}}>Búsquedas sugeridas</h4>
                    <div className="trending-tags">
                      <span className="trending-tag" onClick={() => { setSearchQuery('Estufas'); setTimeout(() => document.querySelector('form').requestSubmit(), 50); }}>🔥 Estufas</span>
                      <span className="trending-tag" onClick={() => { setSearchQuery('Mantas'); setTimeout(() => document.querySelector('form').requestSubmit(), 50); }}>❄️ Mantas</span>
                      <span className="trending-tag" onClick={() => { setSearchQuery('Tecnología'); setTimeout(() => document.querySelector('form').requestSubmit(), 50); }}>📱 Tecnología</span>
                      <span className="trending-tag" onClick={() => { setSearchQuery('Mascotas'); setTimeout(() => document.querySelector('form').requestSubmit(), 50); }}>🐶 Mascotas</span>
                    </div>
                 </div>
               )}
            </div>
            
            <div className="header-actions">
              <button className="header-icon-btn cart-btn-header" onClick={() => setIsCartOpen(true)}>
                <ShoppingCart size={24} color="white" />
                {cartItemCount > 0 && <span className="cart-count-badge">{cartItemCount}</span>}
              </button>
            </div>
          </div>
        </header>
      )}

      <main className="main-content">
        {renderContent()}
      </main>

      {/* Bottom Tab Bar */}
      {activeTab !== 'checkout' && (
        <div className="bottom-tab-bar">
          <div className={`bottom-tab-item ${activeTab === 'home' ? 'active' : ''}`} onClick={() => navigateTo('home')}>
            <Home size={22} />
            <span className="bottom-tab-text">Inicio</span>
          </div>
          <div className={`bottom-tab-item ${activeTab === 'categories' ? 'active' : ''}`} onClick={() => navigateTo('categories')}>
            <LayoutGrid size={22} />
            <span className="bottom-tab-text">Categorías</span>
          </div>
          <div className={`bottom-tab-item ${activeTab === 'textPage' && textPageTitle === 'Ofertas Exclusivas' ? 'active' : ''}`} onClick={() => navigateTo('textPage', 'Ofertas Exclusivas')}>
            <Tag size={22} />
            <span className="bottom-tab-text">Ofertas</span>
          </div>
          <div className={`bottom-tab-item ${activeTab === 'textPage' && textPageTitle === 'Membresía BUALE' ? 'active' : ''}`} onClick={() => navigateTo('textPage', 'Membresía BUALE')}>
            <CreditCard size={22} />
            <span className="bottom-tab-text">Membresía</span>
          </div>
          <div className={`bottom-tab-item ${activeTab === 'textPage' && textPageTitle === 'Mi Cuenta' ? 'active' : ''}`} onClick={() => navigateTo('textPage', 'Mi Cuenta')}>
            <User size={22} />
            <span className="bottom-tab-text">Mi cuenta</span>
          </div>
        </div>
      )}

      {activeTab !== 'checkout' && (
        <footer className="site-footer">
          <div className="footer-logo-container" onClick={() => navigateTo('home')} style={{cursor: 'pointer'}}>
             <h1 className="footer-giant-logo">Buale</h1>
          </div>
          
          <div className="footer-grid">
            <div className="footer-col">
              <h4>Menú</h4>
              <ul>
                <li onClick={() => navigateTo('textPage', 'Elige tu Membresía Buale')}>Elige tu Membresía Buale</li>
                <li onClick={() => navigateTo('categories')}>Categorías</li>
                <li onClick={() => navigateTo('textPage', 'Quienes Somos')}>Quienes Somos</li>
                <li onClick={() => navigateTo('textPage', 'Política de Envío')}>Política de Envío</li>
                <li onClick={() => navigateTo('textPage', 'Términos y Condiciones')}>Términos y Condiciones</li>
                <li onClick={() => navigateTo('textPage', 'Mi Cuenta')}>Mi Cuenta</li>
                <li onClick={() => navigateTo('textPage', 'Nuestras Tiendas')}>Nuestras Tiendas</li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Boletín</h4>
              <p className="newsletter-text">Suscríbete y recibe las últimas ofertas y novedades en tu correo electrónico.</p>
              <form className="newsletter-form" onSubmit={(e) => { e.preventDefault(); showToast('¡Gracias por suscribirte!'); }}>
                <input type="email" placeholder="Ingresa tu Correo" required />
                <button type="submit">Suscribir</button>
              </form>
            </div>
            <div className="footer-col">
              <h4>Consultas</h4>
              <ul>
                <li onClick={() => navigateTo('textPage', 'Servicio al Cliente')}>Servicio al Cliente</li>
                <li onClick={() => showToast('Abriendo WhatsApp...')}>Atención por Whatsapp</li>
              </ul>
            </div>
            <div className="footer-col payments-col">
              <h4>Medios de Pago</h4>
              <div className="payment-logos">
                <div className="payment-webpay" onClick={() => showToast('Pago 100% seguro con Webpay Plus')}>webpay plus</div>
                <div className="payment-cards">VISA MASTERCARD MAGNA</div>
                <div className="payment-redcompra">Red compra</div>
              </div>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p>© 2026 Todos los derechos reservados</p>
            <div className="social-icons">
               <div className="social-icon" onClick={() => showToast('Abriendo Instagram...')}><span>Ig</span></div>
               <div className="social-icon" onClick={() => showToast('Abriendo TikTok...')}><span>TikTok</span></div>
               <div className="social-icon" onClick={() => showToast('Abriendo WhatsApp...')}><MessageCircle size={18} color="black" /></div>
               <div className="social-icon" onClick={() => showToast('Abriendo Facebook...')}><span>Fb</span></div>
               <div className="social-icon" onClick={() => showToast('Abriendo YouTube...')}><span>Yt</span></div>
            </div>
          </div>
        </footer>
      )}

      {/* Floating Help Button */}
      {activeTab !== 'checkout' && (
        <div 
          className="floating-help-btn"
          onClick={(e) => {
             vibrate([50]);
             const btn = e.currentTarget;
             btn.classList.add('animate-pop');
             setTimeout(() => btn.classList.remove('animate-pop'), 300);
             showToast('Un asesor se conectará pronto 👩‍💻');
          }}
        >
          <HelpCircle size={28} />
        </div>
      )}

      {/* Welcome Modal */}
      {showWelcomeModal && (
        <div className="checkout-overlay fade-in" style={{zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px'}}>
          <div style={{background: 'white', borderRadius: 20, width: '100%', maxWidth: 400, overflow: 'hidden', position: 'relative', boxShadow: '0 20px 40px rgba(0,0,0,0.2)'}} className="pop-in">
            <button onClick={() => setShowWelcomeModal(false)} style={{position: 'absolute', top: 15, right: 15, background: 'rgba(0,0,0,0.1)', border: 'none', borderRadius: '50%', width: 30, height: 30, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 10, cursor: 'pointer'}}>
              <X size={18} color="white" />
            </button>
            <div style={{height: 180, background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'white', padding: 20, textAlign: 'center'}}>
              <Gift size={50} style={{marginBottom: 15}} />
              <h2 style={{fontSize: 22, fontWeight: 800, margin: 0}}>¡Bienvenido a Buale!</h2>
            </div>
            <div style={{padding: '30px 20px', textAlign: 'center'}}>
              <p style={{fontSize: 16, color: 'var(--text-dark)', marginBottom: 20, fontWeight: 500}}>Regístrate hoy en la <strong style={{color: 'var(--primary)'}}>Membresía Buale</strong> y obtén precios exclusivos de inmediato.</p>
              <button className="web-add-cart-btn" style={{width: '100%', padding: '15px', fontSize: 16, borderRadius: 12, marginBottom: 15}} onClick={() => { setShowWelcomeModal(false); navigateTo('textPage', 'Membresía BUALE'); }}>
                Ver Beneficios
              </button>
              <div style={{fontSize: 13, color: 'var(--text-muted)', cursor: 'pointer', textDecoration: 'underline'}} onClick={() => setShowWelcomeModal(false)}>
                Quizás más tarde
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
