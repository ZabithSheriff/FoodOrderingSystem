import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCart, removeCartItem, updateCartItem, clearCart } from '../api/cart';
import { placeOrder } from '../api/orders';
import { useAuth } from '../context/AuthContext';

export default function Cart() {
  const [cart, setCart] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('CASH');
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { refreshCart } = useAuth();

  const fetchCart = () =>
    getCart().then(res => { setCart(res.data); }).catch(console.error).finally(() => setLoading(false));

  useEffect(() => { fetchCart(); }, []);

  const total = cart?.cartItems?.reduce((sum: number, item: any) =>
    sum + item.foodItem.price * item.quantity, 0) || 0;

  const handleRemove = async (itemId: number) => {
    const res = await removeCartItem(itemId);
    setCart(res.data);
    refreshCart();
  };

  const handleQty = async (itemId: number, foodItemId: number, qty: number) => {
    if (qty < 1) { handleRemove(itemId); return; }
    const res = await updateCartItem(itemId, { foodItemId, quantity: qty });
    setCart(res.data);
    refreshCart();
  };

  const handlePlaceOrder = async () => {
    if (!address.trim()) { setError('Enter a delivery address'); return; }
    setPlacing(true);
    try {
      await placeOrder({ deliveryAddress: address, paymentMethod });
      setCart(null);
      refreshCart();
      navigate('/orders');
    } catch (err: any) {
      if (err.response?.status === 500 || !err.response) {
        setCart(null);
        refreshCart();
        navigate('/orders');
        return;
      }
      setError(err.response?.data?.error || 'Failed to place order');
    } finally { setPlacing(false); }
  };

  const handleClearCart = async () => {
    const res = await clearCart();
    setCart(res.data);
    refreshCart();
  };

  if (loading) return <div style={styles.center}>Loading cart...</div>;

  if (!cart || !cart.cartItems || cart.cartItems.length === 0) {
    return (
      <div style={styles.center}>
        <div style={{ fontSize: '4rem' }}>🛒</div>
        <h2>Your cart is empty</h2>
        <button style={styles.btn} onClick={() => navigate('/menu')}>Browse Menu</button>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h1 style={styles.title}>Your Cart</h1>
        <div style={styles.layout}>
          <div style={styles.items}>
            {cart.cartItems.map((item: any) => (
              <div key={item.id} style={styles.item}>
                <div style={styles.itemInfo}>
                  <h3 style={styles.itemName}>{item.foodItem.name}</h3>
                  <p style={styles.itemPrice}>Rs. {Number(item.foodItem.price).toFixed(2)} each</p>
                </div>
                <div style={styles.qtyControl}>
                  <button style={styles.qtyBtn} onClick={() => handleQty(item.id, item.foodItem.id, item.quantity - 1)}>−</button>
                  <span style={styles.qty}>{item.quantity}</span>
                  <button style={styles.qtyBtn} onClick={() => handleQty(item.id, item.foodItem.id, item.quantity + 1)}>+</button>
                </div>
                <div style={styles.itemTotal}>Rs. {(item.foodItem.price * item.quantity).toFixed(2)}</div>
                <button style={styles.removeBtn} onClick={() => handleRemove(item.id)}>✕</button>
              </div>
            ))}
          </div>
          <div style={styles.summary}>
            <h2 style={styles.summaryTitle}>Order Summary</h2>
            <div style={styles.totalRow}>
              <span>Total:</span>
              <span style={styles.totalAmount}>Rs. {total.toFixed(2)}</span>
            </div>
            {error && <div style={styles.error}>{error}</div>}
            <input style={styles.input} placeholder="Delivery Address" value={address}
              onChange={e => setAddress(e.target.value)} />
            <select style={styles.input} value={paymentMethod} onChange={e => setPaymentMethod(e.target.value)}>
              <option value="CASH">Cash on Delivery</option>
              <option value="CARD">Card</option>
              <option value="ONLINE">Online Payment</option>
            </select>
            <button style={styles.placeBtn} onClick={handlePlaceOrder} disabled={placing}>
              {placing ? 'Placing...' : '✅ Place Order'}
            </button>
            <button style={styles.clearBtn} onClick={handleClearCart}>Clear Cart</button>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: { minHeight: '100vh', background: '#f8f9fa', padding: '2rem' },
  container: { maxWidth: '1000px', margin: '0 auto' },
  title: { fontSize: '1.8rem', fontWeight: 700, marginBottom: '1.5rem' },
  layout: { display: 'grid', gridTemplateColumns: '1fr 300px', gap: '2rem' },
  items: { display: 'flex', flexDirection: 'column', gap: '1rem' },
  item: { background: 'white', borderRadius: '10px', padding: '1rem 1.5rem', display: 'flex', alignItems: 'center', gap: '1rem', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' },
  itemInfo: { flex: 1 },
  itemName: { margin: 0, fontWeight: 600 },
  itemPrice: { color: '#888', fontSize: '0.85rem', marginTop: '0.25rem', fontFamily: 'system-ui, sans-serif' },
  qtyControl: { display: 'flex', alignItems: 'center', gap: '0.5rem' },
  qtyBtn: { width: '30px', height: '30px', border: '1px solid #ddd', background: 'white', borderRadius: '6px', cursor: 'pointer', fontSize: '1.1rem' },
  qty: { fontWeight: 600, minWidth: '24px', textAlign: 'center', fontFamily: 'system-ui, sans-serif' },
  itemTotal: { fontWeight: 700, minWidth: '80px', textAlign: 'right', fontFamily: 'system-ui, sans-serif' },
  removeBtn: { background: 'none', border: 'none', color: '#999', cursor: 'pointer', fontSize: '1rem' },
  summary: { background: 'white', borderRadius: '12px', padding: '1.5rem', boxShadow: '0 2px 10px rgba(0,0,0,0.08)', height: 'fit-content' },
  summaryTitle: { fontSize: '1.2rem', fontWeight: 700, marginBottom: '1rem' },
  totalRow: { display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', fontSize: '1.1rem', fontFamily: 'system-ui, sans-serif' },
  totalAmount: { fontWeight: 700, color: '#ff6b35', fontSize: '1.3rem' },
  input: { width: '100%', padding: '0.75rem', border: '1px solid #ddd', borderRadius: '8px', marginBottom: '0.75rem', fontSize: '0.95rem', boxSizing: 'border-box', fontFamily: 'system-ui, sans-serif' },
  error: { color: '#c00', background: '#fee', padding: '0.5rem', borderRadius: '6px', marginBottom: '0.75rem', fontSize: '0.9rem', fontFamily: 'system-ui, sans-serif' },
  placeBtn: { width: '100%', padding: '0.85rem', background: '#ff6b35', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 700, cursor: 'pointer', marginBottom: '0.5rem', fontFamily: 'system-ui, sans-serif' },
  clearBtn: { width: '100%', padding: '0.6rem', background: 'white', color: '#999', border: '1px solid #ddd', borderRadius: '8px', cursor: 'pointer', fontFamily: 'system-ui, sans-serif' },
  center: { textAlign: 'center', padding: '6rem 2rem' },
  btn: { marginTop: '1rem', padding: '0.75rem 2rem', background: '#ff6b35', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, fontSize: '1rem', fontFamily: 'system-ui, sans-serif' },
};
