import React, { useState, createContext, useContext } from 'react';
// put this once, before any axios call
import axios from 'axios';
axios.defaults.baseURL = process.env.REACT_APP_API_URL || '';


// ============================================
// MOCK DATA - Restaurant list with images
// ============================================
const MOCK_RESTAURANTS = [
  {
    _id: '1',
    name: 'Burger Palace',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop',
    menu: [
      { name: 'Classic Burger', price: 8.99 },
      { name: 'Cheese Burger', price: 9.99 },
      { name: 'Bacon Burger', price: 11.99 },
      { name: 'Veggie Burger', price: 7.99 }
    ]
  },
  {
    _id: '2',
    name: 'Pizza House',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop',
    menu: [
      { name: 'Margherita', price: 12.99 },
      { name: 'Pepperoni', price: 14.99 },
      { name: 'BBQ Chicken', price: 15.99 },
      { name: 'Veggie Supreme', price: 13.99 }
    ]
  },
  {
    _id: '3',
    name: 'Sushi Bar',
    image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=300&fit=crop',
    menu: [
      { name: 'California Roll', price: 10.99 },
      { name: 'Salmon Nigiri', price: 12.99 },
      { name: 'Tuna Sashimi', price: 15.99 },
      { name: 'Dragon Roll', price: 16.99 }
    ]
  },
  {
    _id: '4',
    name: 'Taco Fiesta',
    image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&h=300&fit=crop',
    menu: [
      { name: 'Beef Tacos', price: 9.99 },
      { name: 'Chicken Tacos', price: 8.99 },
      { name: 'Fish Tacos', price: 11.99 },
      { name: 'Veggie Tacos', price: 7.99 }
    ]
  },
  {
    _id: '5',
    name: 'Pasta Paradise',
    image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=300&fit=crop',
    menu: [
      { name: 'Spaghetti Carbonara', price: 13.99 },
      { name: 'Fettuccine Alfredo', price: 12.99 },
      { name: 'Penne Arrabbiata', price: 11.99 },
      { name: 'Lasagna', price: 14.99 }
    ]
  },
  {
    _id: '6',
    name: 'BBQ Grill',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop',
    menu: [
      { name: 'Ribeye Steak', price: 24.99 },
      { name: 'BBQ Ribs', price: 19.99 },
      { name: 'Grilled Chicken', price: 15.99 },
      { name: 'Pulled Pork', price: 13.99 }
    ]
  },
  {
    _id: '7',
    name: 'Indian Spice',
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&h=300&fit=crop',
    menu: [
      { name: 'Butter Chicken', price: 14.99 },
      { name: 'Biryani', price: 13.99 },
      { name: 'Paneer Tikka', price: 12.99 },
      { name: 'Dal Makhani', price: 10.99 }
    ]
  },
  {
    _id: '8',
    name: 'Noodle Bowl',
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=300&fit=crop',
    menu: [
      { name: 'Pad Thai', price: 11.99 },
      { name: 'Ramen', price: 13.99 },
      { name: 'Lo Mein', price: 10.99 },
      { name: 'Udon', price: 12.99 }
    ]
  }
];

// ============================================
// CONTEXT - Cart state management
// ============================================
const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  return <CartContext.Provider value={{ cart, setCart }}>{children}</CartContext.Provider>;
};

export const useCart = () => useContext(CartContext);

// ============================================
// STYLES OBJECT - All inline styles defined here
// ============================================
const styles = {
  app: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
  },
  navbar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    background: 'rgba(255, 255, 255, 0.95)',
    backdropFilter: 'blur(10px)',
    padding: '16px 32px',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'
  },
  logo: {
    fontSize: '24px',
    fontWeight: 'bold',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    cursor: 'pointer'
  },
  navRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px'
  },
  userName: {
    fontSize: '16px',
    fontWeight: '500',
    color: '#333'
  },
  cartButton: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    border: 'none',
    padding: '10px 20px',
    borderRadius: '25px',
    cursor: 'pointer',
    fontWeight: '600',
    fontSize: '14px',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)'
  },
  logoutButton: {
    background: '#ff4757',
    color: 'white',
    border: 'none',
    padding: '10px 20px',
    borderRadius: '25px',
    cursor: 'pointer',
    fontWeight: '600',
    fontSize: '14px',
    transition: 'all 0.3s ease'
  },
  restaurantGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '24px',
    padding: '32px',
    maxWidth: '1400px',
    margin: '0 auto'
  },
  restaurantCard: {
    background: 'white',
    borderRadius: '16px',
    overflow: 'hidden',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
    transform: 'translateY(0)'
  },
  restaurantCardSelected: {
    transform: 'translateY(-8px)',
    boxShadow: '0 12px 30px rgba(102, 126, 234, 0.4)',
    border: '3px solid #667eea'
  },
  restaurantImage: {
    width: '100%',
    height: '200px',
    objectFit: 'cover'
  },
  restaurantName: {
    padding: '16px',
    fontSize: '18px',
    fontWeight: '600',
    textAlign: 'center',
    color: '#333'
  },
  noSelection: {
    textAlign: 'center',
    padding: '80px 20px',
    color: 'white',
    fontSize: '24px'
  },
  menuContainer: {
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '0 32px 32px'
  },
  menuTitle: {
    color: 'white',
    fontSize: '32px',
    marginBottom: '24px',
    textAlign: 'center',
    textShadow: '0 2px 4px rgba(0, 0, 0, 0.2)'
  },
  menuGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '16px'
  },
  menuItem: {
    background: 'white',
    borderRadius: '12px',
    padding: '20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
    transition: 'all 0.3s ease'
  },
  menuItemInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px'
  },
  menuItemName: {
    fontSize: '18px',
    fontWeight: '600',
    color: '#333'
  },
  menuItemPrice: {
    fontSize: '16px',
    color: '#667eea',
    fontWeight: '700'
  },
  addButton: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    border: 'none',
    padding: '10px 24px',
    borderRadius: '20px',
    cursor: 'pointer',
    fontWeight: '600',
    fontSize: '14px',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)'
  },
  cartPanel: {
    position: 'fixed',
    top: '90px',
    right: '32px',
    width: '380px',
    maxHeight: '600px',
    background: 'white',
    borderRadius: '16px',
    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)',
    zIndex: 1001,
    display: 'flex',
    flexDirection: 'column'
  },
  cartHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '20px',
    borderBottom: '2px solid #f0f0f0'
  },
  cartTitle: {
    fontSize: '20px',
    fontWeight: '700',
    color: '#333'
  },
  closeButton: {
    background: 'transparent',
    border: 'none',
    fontSize: '24px',
    cursor: 'pointer',
    color: '#999',
    transition: 'color 0.2s'
  },
  emptyCart: {
    padding: '40px 20px',
    textAlign: 'center',
    color: '#999',
    fontSize: '16px'
  },
  cartItems: {
    flex: 1,
    overflowY: 'auto',
    padding: '16px'
  },
  cartItem: {
    marginBottom: '16px',
    padding: '12px',
    background: '#f9f9f9',
    borderRadius: '8px'
  },
  cartItemInfo: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '8px'
  },
  cartItemName: {
    fontSize: '16px',
    fontWeight: '600',
    color: '#333'
  },
  cartItemPrice: {
    fontSize: '16px',
    fontWeight: '700',
    color: '#667eea'
  },
  cartItemControls: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  },
  qtyButton: {
    background: '#667eea',
    color: 'white',
    border: 'none',
    width: '28px',
    height: '28px',
    borderRadius: '50%',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: 'bold'
  },
  quantity: {
    fontSize: '16px',
    fontWeight: '600',
    minWidth: '30px',
    textAlign: 'center'
  },
  removeButton: {
    background: 'transparent',
    border: 'none',
    cursor: 'pointer',
    fontSize: '18px',
    marginLeft: 'auto'
  },
  cartFooter: {
    padding: '20px',
    borderTop: '2px solid #f0f0f0'
  },
  total: {
    fontSize: '20px',
    fontWeight: '700',
    color: '#333',
    marginBottom: '12px',
    textAlign: 'center'
  },
  placeOrderButton: {
    width: '100%',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    border: 'none',
    padding: '14px',
    borderRadius: '12px',
    cursor: 'pointer',
    fontWeight: '700',
    fontSize: '16px',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)'
  },
  loginContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white'
  },
  loginButton: {
    background: 'white',
    color: '#667eea',
    border: 'none',
    padding: '12px 32px',
    borderRadius: '25px',
    cursor: 'pointer',
    fontWeight: '700',
    fontSize: '16px',
    marginTop: '20px'
  },
  input: {
    padding: '10px',
    borderRadius: '8px',
    margin: '8px 0',
    width: '250px',
    border: 'none',
    fontSize: '14px'
  }
};

// ============================================
// COMPONENTS - UI Components
// ============================================
const Navbar = ({ user, logout, toggleCart, cartCount }) => (
  <div style={styles.navbar}>
    <span style={styles.logo}>🍔 Mini Zomato</span>
    <div style={styles.navRight}>
      <span style={styles.userName}>Hey, {user.name}!</span>
      <button style={styles.cartButton} onClick={toggleCart}>
        🛒 Cart ({cartCount})
      </button>
      <button style={styles.logoutButton} onClick={logout}>
        Logout
      </button>
    </div>
  </div>
);

const RestaurantsGrid = ({ restaurants, selectRestaurant, selectedId }) => (
  <div style={styles.restaurantGrid}>
    {restaurants.map(r => (
      <div
        key={r._id}
        style={{
          ...styles.restaurantCard,
          ...(selectedId === r._id ? styles.restaurantCardSelected : {})
        }}
        onClick={() => selectRestaurant(r)}
      >
        <img src={r.image} alt={r.name} style={styles.restaurantImage} />
        <div style={styles.restaurantName}>{r.name}</div>
      </div>
    ))}
  </div>
);

const MenuGrid = ({ restaurant }) => {
  const { cart, setCart } = useCart();
  
  if (!restaurant) {
    return (
      <div style={styles.noSelection}>
        <h2>👆 Select a restaurant to view menu</h2>
      </div>
    );
  }

  const addToCart = (item) => {
    setCart(prev => {
      const exists = prev.find(c => c.name === item.name);
      if (exists) {
        return prev.map(c => c.name === item.name ? { ...c, quantity: c.quantity + 1 } : c);
      } else {
        return [...prev, { ...item, quantity: 1 }];
      }
    });
  };

  return (
    <div style={styles.menuContainer}>
      <h2 style={styles.menuTitle}>🍽️ {restaurant.name} Menu</h2>
      <div style={styles.menuGrid}>
        {restaurant.menu.map((m, i) => (
          <div key={i} style={styles.menuItem}>
            <div style={styles.menuItemInfo}>
              <span style={styles.menuItemName}>{m.name}</span>
              <span style={styles.menuItemPrice}>${m.price.toFixed(2)}</span>
            </div>
            <button
              style={styles.addButton}
              onClick={() => addToCart(m)}
            >
              + Add
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

const CartPanel = ({ user, visible, close }) => {
  const { cart, setCart } = useCart();
  const total = cart.reduce((a, c) => a + c.price * c.quantity, 0);

  const removeItem = (name) => {
    setCart(prev => prev.filter(c => c.name !== name));
  };

  const updateQuantity = (name, delta) => {
    setCart(prev => prev.map(c => {
      if (c.name === name) {
        const newQty = c.quantity + delta;
        return newQty > 0 ? { ...c, quantity: newQty } : c;
      }
      return c;
    }).filter(c => c.quantity > 0));
  };

  const placeOrder = () => {
    alert('Order placed successfully! 🎉');
    setCart([]);
    close();
  };

  if (!visible) return null;

  return (
    <div style={styles.cartPanel}>
      <div style={styles.cartHeader}>
        <span style={styles.cartTitle}>🛒 Your Cart</span>
        <button style={styles.closeButton} onClick={close}>✕</button>
      </div>
      
      {cart.length === 0 ? (
        <div style={styles.emptyCart}>Cart is empty</div>
      ) : (
        <>
          <div style={styles.cartItems}>
            {cart.map((c, i) => (
              <div key={i} style={styles.cartItem}>
                <div style={styles.cartItemInfo}>
                  <span style={styles.cartItemName}>{c.name}</span>
                  <span style={styles.cartItemPrice}>${(c.price * c.quantity).toFixed(2)}</span>
                </div>
                <div style={styles.cartItemControls}>
                  <button style={styles.qtyButton} onClick={() => updateQuantity(c.name, -1)}>−</button>
                  <span style={styles.quantity}>{c.quantity}</span>
                  <button style={styles.qtyButton} onClick={() => updateQuantity(c.name, 1)}>+</button>
                  <button style={styles.removeButton} onClick={() => removeItem(c.name)}>🗑️</button>
                </div>
              </div>
            ))}
          </div>
          
          <div style={styles.cartFooter}>
            <div style={styles.total}>Total: ${total.toFixed(2)}</div>
            <button style={styles.placeOrderButton} onClick={placeOrder}>
              Place Order 🚀
            </button>
          </div>
        </>
      )}
    </div>
  );
};

// ============================================
// MAIN APP COMPONENT
// ============================================
const App = () => {
  const [user, setUser] = useState(null);
  const [restaurants] = useState(MOCK_RESTAURANTS);
  const [selected, setSelected] = useState(null);
  const [cartVisible, setCartVisible] = useState(false);
  const { cart } = useCart();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const logout = () => {
    setUser(null);
    setSelected(null);
  };

  const handleLogin = async () => {
    setError('');
    try {
      const res = await fetch('http://localhost:5000/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      
      if (res.ok) {
        setUser({ name: data.user.name, token: data.token, email: data.user.email });
      } else {
        setError(data.msg || 'Login failed');
      }
    } catch (err) {
      console.error(err);
      setError('Cannot connect to server. Is your backend running on port 5000?');
    }
  };

  if (!user) {
    return (
      <div style={styles.loginContainer}>
        <h2>Login to continue</h2>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          style={styles.input}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          style={styles.input}
        />
        {error && <p style={{color: '#ff4757', marginTop: '10px'}}>{error}</p>}
        <button style={styles.loginButton} onClick={handleLogin}>
          Login
        </button>
      </div>
    );
  }

  return (
    <div style={styles.app}>
      <Navbar
        user={user}
        logout={logout}
        toggleCart={() => setCartVisible(!cartVisible)}
        cartCount={cartCount}
      />
      <CartPanel user={user} visible={cartVisible} close={() => setCartVisible(false)} />
      <RestaurantsGrid
        restaurants={restaurants}
        selectRestaurant={setSelected}
        selectedId={selected?._id}
      />
      <MenuGrid restaurant={selected} />
    </div>
  );
};

// ============================================
// APP WRAPPER - Wraps App with CartProvider
// ============================================
const AppWrapper = () => (
  <CartProvider>
    <App />
  </CartProvider>
);

export default AppWrapper;