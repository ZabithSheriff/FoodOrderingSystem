import { useState, useEffect } from 'react';
import { getMyOrders, processPayment, clearMyOrders } from '../api/orders';

const statusColors: Record<string, string> = {
  PLACED: '#2196f3', PREPARING: '#ff9800', DELIVERED: '#4caf50', CANCELLED: '#f44336'
};

export default function Orders() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [clearing, setClearing] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const fetchOrders = () =>
    getMyOrders().then(res => setOrders(Array.isArray(res.data) ? res.data : []))
      .catch(console.error).finally(() => setLoading(false));

  useEffect(() => { fetchOrders(); }, []);

  const handlePay = async (orderId: number) => {
    try { await processPayment(orderId); fetchOrders(); }
    catch (err) { console.error(err); }
  };

  const handleClearHistory = async () => {
    setClearing(true);
    try {
      await clearMyOrders();
      setOrders([]);
      setShowConfirm(false);
    } catch (err) { console.error(err); }
    finally { setClearing(false); }
  };

  if (loading) return <div style={styles.center}>Loading orders...</div>;

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.header}>
          <h1 style={styles.title}>My Orders</h1>
          {orders.length > 0 && (
            <button style={styles.clearBtn} onClick={() => setShowConfirm(true)}>
              🗑️ Clear History
            </button>
          )}
        </div>

        {/* Confirm Dialog */}
        {showConfirm && (
          <div style={styles.overlay}>
            <div style={styles.dialog}>
              <h3 style={styles.dialogTitle}>Clear Order History?</h3>
              <p style={styles.dialogText}>This will permanently delete all your past orders. This cannot be undone.</p>
              <div style={styles.dialogBtns}>
                <button style={styles.dialogCancel} onClick={() => setShowConfirm(false)}>Cancel</button>
                <button style={styles.dialogConfirm} onClick={handleClearHistory} disabled={clearing}>
                  {clearing ? 'Clearing...' : 'Yes, Clear All'}
                </button>
              </div>
            </div>
          </div>
        )}

        {orders.length === 0 ? (
          <div style={styles.empty}>
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>📋</div>
            <h2 style={{ margin: '0 0 0.5rem' }}>No orders yet</h2>
            <p style={{ color: '#888', fontFamily: 'system-ui, sans-serif' }}>Your order history will appear here</p>
          </div>
        ) : (
          [...orders].sort((a, b) => b.id - a.id).map((order: any) => (
            <div key={order.id} style={styles.card}>
              <div style={styles.cardHeader}>
                <div>
                  <span style={styles.orderId}>Order #{order.id}</span>
                  <span style={styles.date}>{new Date(order.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                </div>
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                  <span style={{ ...styles.statusBadge, background: statusColors[order.status] || '#999' }}>{order.status}</span>
                  {order.payment && (
                    <span style={{ ...styles.statusBadge, background: order.payment.status === 'COMPLETED' ? '#4caf50' : order.payment.status === 'FAILED' ? '#f44336' : '#ff9800' }}>
                      💳 {order.payment.status}
                    </span>
                  )}
                </div>
              </div>
              <div style={styles.items}>
                {order.orderItems?.map((item: any) => (
                  <div key={item.id} style={styles.item}>
                    <span style={styles.itemName}>{item.foodItem?.name} × {item.quantity}</span>
                    <span style={styles.itemPrice}>Rs. {(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div style={styles.cardFooter}>
                <div>
                  <div style={styles.address}>📍 {order.deliveryAddress}</div>
                  <div style={styles.total}>Total: Rs. {Number(order.totalAmount).toFixed(2)}</div>
                </div>
                {order.payment?.status === 'PENDING' && (
                  <button style={styles.payBtn} onClick={() => handlePay(order.id)}>Pay Now</button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: { minHeight: '100vh', background: '#f8f9fa', padding: '2rem' },
  container: { maxWidth: '800px', margin: '0 auto' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' },
  title: { fontSize: '1.8rem', fontWeight: 700, margin: 0 },
  clearBtn: { background: 'white', color: '#e53935', border: '1.5px solid #e53935', padding: '0.55rem 1.2rem', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, fontSize: '0.875rem', fontFamily: 'system-ui, sans-serif' },

  // Confirm dialog
  overlay: { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.45)', zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center' },
  dialog: { background: 'white', borderRadius: '16px', padding: '2rem', maxWidth: '400px', width: '90%', boxShadow: '0 20px 60px rgba(0,0,0,0.2)' },
  dialogTitle: { fontSize: '1.2rem', fontWeight: 700, margin: '0 0 0.75rem', color: '#111' },
  dialogText: { color: '#666', fontSize: '0.92rem', lineHeight: 1.6, margin: '0 0 1.75rem', fontFamily: 'system-ui, sans-serif' },
  dialogBtns: { display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' },
  dialogCancel: { padding: '0.6rem 1.4rem', border: '1.5px solid #ddd', background: 'white', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, fontSize: '0.9rem', fontFamily: 'system-ui, sans-serif' },
  dialogConfirm: { padding: '0.6rem 1.4rem', border: 'none', background: '#e53935', color: 'white', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, fontSize: '0.9rem', fontFamily: 'system-ui, sans-serif' },

  card: { background: 'white', borderRadius: '12px', padding: '1.5rem', marginBottom: '1rem', boxShadow: '0 2px 10px rgba(0,0,0,0.07)' },
  cardHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' },
  orderId: { fontWeight: 700, fontSize: '1.05rem', marginRight: '0.75rem' },
  date: { color: '#888', fontSize: '0.85rem', fontFamily: 'system-ui, sans-serif' },
  statusBadge: { color: 'white', padding: '0.3rem 0.8rem', borderRadius: '20px', fontSize: '0.78rem', fontWeight: 600, fontFamily: 'system-ui, sans-serif' },
  items: { borderTop: '1px solid #f0f0f0', paddingTop: '0.85rem', marginBottom: '0.85rem' },
  item: { display: 'flex', justifyContent: 'space-between', padding: '0.3rem 0', fontFamily: 'system-ui, sans-serif' },
  itemName: { color: '#444', fontSize: '0.92rem' },
  itemPrice: { color: '#333', fontSize: '0.92rem', fontWeight: 600 },
  cardFooter: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderTop: '1px solid #f0f0f0', paddingTop: '1rem' },
  address: { color: '#666', fontSize: '0.85rem', marginBottom: '0.3rem', fontFamily: 'system-ui, sans-serif' },
  total: { fontWeight: 700, fontSize: '1.1rem', color: '#ff6b35' },
  payBtn: { background: '#4caf50', color: 'white', border: 'none', padding: '0.6rem 1.2rem', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, fontFamily: 'system-ui, sans-serif' },
  center: { textAlign: 'center', padding: '6rem 2rem', fontFamily: 'system-ui, sans-serif' },
  empty: { textAlign: 'center', padding: '5rem 2rem' },
};
