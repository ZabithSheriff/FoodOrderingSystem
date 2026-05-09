import React, { useState, useEffect, useMemo } from 'react';
import { getAllFoodItems, createFoodItem, updateFoodItem, deleteFoodItem } from '../api/food';
import { getAllCategories, createCategory } from '../api/categories';
import { getAllOrders, updateOrderStatus, clearAllOrders, clearUserOrdersById } from '../api/orders';

type Tab = 'orders' | 'food' | 'categories';
type ConfirmType = 'all' | 'user' | null;

export default function Admin() {
  const [tab, setTab] = useState<Tab>('orders');
  const [orders, setOrders] = useState<any[]>([]);
  const [foodItems, setFoodItems] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [newFood, setNewFood] = useState({ name: '', description: '', price: '', imageUrl: '', categoryId: '', status: 'AVAILABLE' });
  const [newCat, setNewCat] = useState({ name: '', description: '' });
  const [editingFood, setEditingFood] = useState<any>(null);
  const [message, setMessage] = useState('');
  const [confirmType, setConfirmType] = useState<ConfirmType>(null);
  const [selectedUserId, setSelectedUserId] = useState<number | null>(null);
  const [selectedUserName, setSelectedUserName] = useState('');
  const [clearing, setClearing] = useState(false);

  const [filterOrderId, setFilterOrderId] = useState('');
  const [filterStatus, setFilterStatus] = useState('ALL');

  const fetchAll = async () => {
    try {
      const [o, f, c] = await Promise.all([getAllOrders(), getAllFoodItems(), getAllCategories()]);
      setOrders(Array.isArray(o.data) ? o.data : []);
      setFoodItems(Array.isArray(f.data) ? f.data : []);
      setCategories(Array.isArray(c.data) ? c.data : []);
    } catch (err) { console.error('Failed to load admin data:', err); }
  };

  useEffect(() => { fetchAll(); }, []);

  const showMsg = (msg: string) => { setMessage(msg); setTimeout(() => setMessage(''), 3000); };

  const filteredOrders = useMemo(() => {
    return [...orders]
      .sort((a, b) => b.id - a.id)
      .filter(order => {
        const matchId = filterOrderId === '' || String(order.id).includes(filterOrderId.trim());
        const matchStatus = filterStatus === 'ALL' || order.status === filterStatus;
        return matchId && matchStatus;
      });
  }, [orders, filterOrderId, filterStatus]);

  const userGroups = useMemo(() => orders.reduce((acc: Record<string, any>, order: any) => {
    const uid = order.user?.id;
    if (!uid) return acc;
    if (!acc[uid]) acc[uid] = { id: uid, name: order.user?.name, email: order.user?.email, count: 0 };
    acc[uid].count++;
    return acc;
  }, {}), [orders]);

  const handleStatusUpdate = async (id: number, status: string) => {
    await updateOrderStatus(id, status); fetchAll(); showMsg('Order status updated');
  };

  const handleClearAll = async () => {
    setClearing(true);
    try { await clearAllOrders(); setOrders([]); setConfirmType(null); showMsg('Admin order view cleared'); }
    catch { showMsg('Failed to clear orders'); }
    finally { setClearing(false); }
  };

  const handleClearUser = async () => {
    if (!selectedUserId) return;
    setClearing(true);
    try { await clearUserOrdersById(selectedUserId); fetchAll(); setConfirmType(null); showMsg(`Cleared orders for ${selectedUserName} from admin view`); }
    catch { showMsg('Failed to clear user orders'); }
    finally { setClearing(false); }
  };

  const handleCreateFood = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = { ...newFood, price: parseFloat(newFood.price), categoryId: parseInt(newFood.categoryId) };
      if (editingFood) { await updateFoodItem(editingFood.id, payload); setEditingFood(null); showMsg('Food item updated'); }
      else { await createFoodItem(payload); showMsg('Food item created'); }
      setNewFood({ name: '', description: '', price: '', imageUrl: '', categoryId: '', status: 'AVAILABLE' });
      fetchAll();
    } catch (err: any) { showMsg(err.response?.data?.error || 'Error saving item'); }
  };

  const startEdit = (item: any) => {
    setEditingFood(item);
    setNewFood({ name: item.name, description: item.description || '', price: String(item.price), imageUrl: item.imageUrl || '', categoryId: String(item.category.id), status: item.status });
    setTab('food');
  };

  const handleCreateCat = async (e: React.FormEvent) => {
    e.preventDefault();
    try { await createCategory(newCat); setNewCat({ name: '', description: '' }); fetchAll(); showMsg('Category created'); }
    catch (err: any) { showMsg(err.response?.data?.error || 'Error'); }
  };

  const statusOptions = ['PLACED', 'PREPARING', 'DELIVERED', 'CANCELLED'];
  const statusColors: Record<string, string> = { PLACED: '#2196f3', PREPARING: '#ff9800', DELIVERED: '#4caf50', CANCELLED: '#f44336' };
  const isFiltered = filterOrderId !== '' || filterStatus !== 'ALL';

  return (
    <div style={styles.page}>
      {message && <div style={styles.toast}>{message}</div>}

      {confirmType && (
        <div style={styles.overlay}>
          <div style={styles.dialog}>
            <h3 style={styles.dialogTitle}>
              {confirmType === 'all' ? 'Clear Admin Order View?' : `Clear Orders for ${selectedUserName}?`}
            </h3>
            <p style={styles.dialogText}>
              {confirmType === 'all'
                ? 'This will hide all orders from your admin view. Customers will still be able to see their own order history.'
                : `This will hide ${selectedUserName}'s orders from your admin view. They will still see their own order history.`}
            </p>
            <div style={styles.dialogBtns}>
              <button style={styles.dialogCancel} onClick={() => setConfirmType(null)}>Cancel</button>
              <button style={styles.dialogConfirm} disabled={clearing}
                onClick={confirmType === 'all' ? handleClearAll : handleClearUser}>
                {clearing ? 'Clearing...' : 'Yes, Clear from View'}
              </button>
            </div>
          </div>
        </div>
      )}

      <div style={styles.container}>
        <h1 style={styles.title}>Admin Dashboard</h1>
        <div style={styles.tabs}>
          {(['orders', 'food', 'categories'] as Tab[]).map(t => (
            <button key={t} style={tab === t ? styles.tabActive : styles.tab} onClick={() => setTab(t)}>
              {t === 'orders' ? '📋 Orders' : t === 'food' ? '🍔 Food Items' : '📂 Categories'}
            </button>
          ))}
        </div>

        {tab === 'orders' && (
          <div>
            <div style={styles.ordersHeader}>
              <h2 style={styles.sectionTitle}>
                Orders ({filteredOrders.length}{isFiltered ? ` of ${orders.length}` : ''})
              </h2>
              <div style={styles.clearActions}>
                {Object.values(userGroups).length > 0 && (
                  <div style={styles.clearUserWrap}>
                    <select style={styles.userSelect} defaultValue=""
                      onChange={e => {
                        const uid = parseInt(e.target.value);
                        const u = userGroups[uid];
                        setSelectedUserId(uid);
                        setSelectedUserName(u?.name || '');
                      }}>
                      <option value="" disabled>Clear by user...</option>
                      {Object.values(userGroups).map((u: any) => (
                        <option key={u.id} value={u.id}>{u.name} ({u.count} orders)</option>
                      ))}
                    </select>
                    <button style={styles.clearUserBtn} disabled={!selectedUserId}
                      onClick={() => selectedUserId && setConfirmType('user')}>Clear</button>
                  </div>
                )}
                {orders.length > 0 && (
                  <button style={styles.clearAllBtn} onClick={() => setConfirmType('all')}>🗑️ Clear View</button>
                )}
              </div>
            </div>

            {/* Filter bar — Order ID + Status only */}
            <div style={styles.filterBar}>
              <div style={styles.filterGroup}>
                <label style={styles.filterLabel}>Order #</label>
                <input style={styles.filterInput} placeholder="e.g. 12"
                  value={filterOrderId} onChange={e => setFilterOrderId(e.target.value)} />
              </div>
              <div style={styles.filterGroup}>
                <label style={styles.filterLabel}>Status</label>
                <div style={styles.statusPills}>
                  {['ALL', ...statusOptions].map(s => (
                    <button key={s}
                      style={{
                        ...styles.pill,
                        background: filterStatus === s
                          ? s === 'ALL' ? '#333' : statusColors[s]
                          : 'white',
                        color: filterStatus === s ? 'white' : '#555',
                        border: filterStatus === s ? 'none' : '1.5px solid #e0e0e0',
                      }}
                      onClick={() => setFilterStatus(s)}>
                      {s === 'ALL' ? 'All' : s}
                    </button>
                  ))}
                </div>
              </div>
              {isFiltered && (
                <button style={styles.resetBtn}
                  onClick={() => { setFilterOrderId(''); setFilterStatus('ALL'); }}>
                  ✕ Reset
                </button>
              )}
            </div>

            {filteredOrders.length === 0 ? (
              <div style={styles.empty}>
                <div style={{ fontSize: '3rem', marginBottom: '0.75rem' }}>🔍</div>
                <p style={{ color: '#888', fontFamily: 'system-ui, sans-serif' }}>
                  {orders.length === 0 ? 'No orders yet' : 'No orders match your filters'}
                </p>
              </div>
            ) : (
              filteredOrders.map((order: any) => (
                <div key={order.id} style={styles.card}>
                  <div style={styles.cardHead}>
                    <div style={{ fontFamily: 'system-ui, sans-serif' }}>
                      <span style={styles.orderIdBadge}>#{order.id}</span>
                      <strong style={{ marginLeft: '0.5rem' }}>{order.user?.name}</strong>
                      <span style={styles.email}> ({order.user?.email})</span>
                      <span style={styles.dateSmall}>
                        {new Date(order.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <span style={{ ...styles.badge, background: statusColors[order.status] }}>{order.status}</span>
                      <select style={styles.select} value={order.status}
                        onChange={e => handleStatusUpdate(order.id, e.target.value)}>
                        {statusOptions.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                  </div>
                  <div style={styles.orderInfo}>
                    <span style={{ color: '#666', fontFamily: 'system-ui, sans-serif', fontSize: '0.875rem' }}>📍 {order.deliveryAddress}</span>
                    <span style={styles.amt}>Rs. {Number(order.totalAmount).toFixed(2)}</span>
                  </div>
                  <div style={styles.orderItemsRow}>
                    {order.orderItems?.map((oi: any) => (
                      <span key={oi.id} style={styles.orderItem}>{oi.foodItem?.name} ×{oi.quantity}</span>
                    ))}
                  </div>
                  {order.payment && (
                    <div style={{ marginTop: '0.6rem' }}>
                      <span style={{ ...styles.badge, background: order.payment.status === 'COMPLETED' ? '#4caf50' : order.payment.status === 'FAILED' ? '#f44336' : '#ff9800', fontSize: '0.75rem' }}>
                        💳 {order.payment.status} — {order.payment.paymentMethod}
                      </span>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {tab === 'food' && (
          <div style={styles.twoCol}>
            <div>
              <h2 style={styles.sectionTitle}>{editingFood ? 'Edit Food Item' : 'Add Food Item'}</h2>
              <form onSubmit={handleCreateFood} style={styles.form}>
                {([['name', 'Name'], ['description', 'Description'], ['price', 'Price'], ['imageUrl', 'Image URL']] as [string, string][]).map(([k, l]) => (
                  <div key={k} style={styles.field}>
                    <label style={styles.label}>{l}</label>
                    <input style={styles.input} value={(newFood as any)[k]}
                      onChange={e => setNewFood({ ...newFood, [k]: e.target.value })}
                      required={k === 'name' || k === 'price'} />
                  </div>
                ))}
                <div style={styles.field}>
                  <label style={styles.label}>Category</label>
                  <select style={styles.input} value={newFood.categoryId} onChange={e => setNewFood({ ...newFood, categoryId: e.target.value })} required>
                    <option value="">Select category</option>
                    {categories.map((c: any) => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>
                <div style={styles.field}>
                  <label style={styles.label}>Status</label>
                  <select style={styles.input} value={newFood.status} onChange={e => setNewFood({ ...newFood, status: e.target.value })}>
                    <option value="AVAILABLE">Available</option>
                    <option value="OUT_OF_STOCK">Out of Stock</option>
                  </select>
                </div>
                <button style={styles.submitBtn} type="submit">{editingFood ? 'Update Item' : 'Create Item'}</button>
                {editingFood && (
                  <button type="button" style={styles.cancelBtn}
                    onClick={() => { setEditingFood(null); setNewFood({ name: '', description: '', price: '', imageUrl: '', categoryId: '', status: 'AVAILABLE' }); }}>
                    Cancel
                  </button>
                )}
              </form>
            </div>
            <div>
              <h2 style={styles.sectionTitle}>Food Items ({foodItems.length})</h2>
              {foodItems.map((item: any) => (
                <div key={item.id} style={styles.listItem}>
                  <div>
                    <strong>{item.name}</strong>
                    <span style={styles.catLabel}>{item.category?.name}</span>
                    <span style={{ color: item.status === 'AVAILABLE' ? '#4caf50' : '#f44336', fontSize: '0.8rem', marginLeft: '0.5rem', fontFamily: 'system-ui, sans-serif' }}>{item.status}</span>
                    <div style={{ color: '#888', fontSize: '0.875rem', marginTop: '0.2rem', fontFamily: 'system-ui, sans-serif' }}>Rs. {Number(item.price).toFixed(2)}</div>
                  </div>
                  <div style={styles.actions}>
                    <button style={styles.editBtn} onClick={() => startEdit(item)}>Edit</button>
                    <button style={styles.deleteBtn} onClick={async () => {
                      if (confirm('Delete this item?')) { await deleteFoodItem(item.id); fetchAll(); showMsg('Deleted'); }
                    }}>Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'categories' && (
          <div style={styles.twoCol}>
            <div>
              <h2 style={styles.sectionTitle}>Add Category</h2>
              <form onSubmit={handleCreateCat} style={styles.form}>
                <div style={styles.field}>
                  <label style={styles.label}>Name</label>
                  <input style={styles.input} value={newCat.name} onChange={e => setNewCat({ ...newCat, name: e.target.value })} required />
                </div>
                <div style={styles.field}>
                  <label style={styles.label}>Description</label>
                  <input style={styles.input} value={newCat.description} onChange={e => setNewCat({ ...newCat, description: e.target.value })} />
                </div>
                <button style={styles.submitBtn} type="submit">Create Category</button>
              </form>
            </div>
            <div>
              <h2 style={styles.sectionTitle}>Categories ({categories.length})</h2>
              {categories.map((cat: any) => (
                <div key={cat.id} style={styles.listItem}>
                  <div>
                    <strong>{cat.name}</strong>
                    <div style={{ color: '#888', fontSize: '0.85rem', fontFamily: 'system-ui, sans-serif' }}>{cat.description}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: { minHeight: '100vh', background: '#f8f9fa', padding: '2rem' },
  container: { maxWidth: '1200px', margin: '0 auto' },
  title: { fontSize: '1.8rem', fontWeight: 700, marginBottom: '1.5rem' },
  toast: { position: 'fixed', bottom: '2rem', right: '2rem', background: '#333', color: 'white', padding: '1rem 1.5rem', borderRadius: '10px', zIndex: 999, fontWeight: 600, fontFamily: 'system-ui, sans-serif' },
  tabs: { display: 'flex', gap: '0.75rem', marginBottom: '2rem' },
  tab: { padding: '0.6rem 1.5rem', border: '2px solid #ddd', background: 'white', borderRadius: '8px', cursor: 'pointer', fontWeight: 500, fontFamily: 'system-ui, sans-serif' },
  tabActive: { padding: '0.6rem 1.5rem', border: '2px solid #ff6b35', background: '#ff6b35', color: 'white', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, fontFamily: 'system-ui, sans-serif' },
  ordersHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '1rem' },
  sectionTitle: { fontSize: '1.2rem', fontWeight: 700, margin: 0, color: '#333' },
  clearActions: { display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' },
  clearUserWrap: { display: 'flex', gap: '0.5rem', alignItems: 'center' },
  userSelect: { padding: '0.45rem 0.75rem', border: '1.5px solid #ddd', borderRadius: '8px', fontSize: '0.85rem', fontFamily: 'system-ui, sans-serif', background: 'white', cursor: 'pointer' },
  clearUserBtn: { padding: '0.45rem 1rem', border: '1.5px solid #e53935', background: 'white', color: '#e53935', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, fontSize: '0.85rem', fontFamily: 'system-ui, sans-serif' },
  clearAllBtn: { background: 'white', color: '#e53935', border: '1.5px solid #e53935', padding: '0.45rem 1.1rem', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, fontSize: '0.85rem', fontFamily: 'system-ui, sans-serif' },
  filterBar: { display: 'flex', gap: '1.25rem', alignItems: 'flex-end', background: 'white', padding: '1rem 1.25rem', borderRadius: '12px', marginBottom: '1.25rem', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', flexWrap: 'wrap' },
  filterGroup: { display: 'flex', flexDirection: 'column', gap: '0.4rem' },
  filterLabel: { fontSize: '0.72rem', fontWeight: 700, color: '#aaa', textTransform: 'uppercase', letterSpacing: '0.08em', fontFamily: 'system-ui, sans-serif' },
  filterInput: { padding: '0.5rem 0.75rem', border: '1.5px solid #e5e5e5', borderRadius: '8px', fontSize: '0.9rem', fontFamily: 'system-ui, sans-serif', width: '100px' },
  statusPills: { display: 'flex', gap: '0.4rem', flexWrap: 'wrap' },
  pill: { padding: '0.4rem 0.9rem', borderRadius: '20px', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 600, fontFamily: 'system-ui, sans-serif', transition: 'all 0.15s ease' },
  resetBtn: { padding: '0.5rem 1rem', border: '1.5px solid #ddd', background: 'white', color: '#666', borderRadius: '8px', cursor: 'pointer', fontSize: '0.85rem', fontFamily: 'system-ui, sans-serif', alignSelf: 'flex-end' },
  overlay: { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.45)', zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center' },
  dialog: { background: 'white', borderRadius: '16px', padding: '2rem', maxWidth: '440px', width: '90%', boxShadow: '0 20px 60px rgba(0,0,0,0.2)' },
  dialogTitle: { fontSize: '1.15rem', fontWeight: 700, margin: '0 0 0.75rem', color: '#111' },
  dialogText: { color: '#666', fontSize: '0.9rem', lineHeight: 1.65, margin: '0 0 1.75rem', fontFamily: 'system-ui, sans-serif' },
  dialogBtns: { display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' },
  dialogCancel: { padding: '0.6rem 1.4rem', border: '1.5px solid #ddd', background: 'white', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, fontFamily: 'system-ui, sans-serif' },
  dialogConfirm: { padding: '0.6rem 1.4rem', border: 'none', background: '#e53935', color: 'white', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, fontFamily: 'system-ui, sans-serif' },
  empty: { textAlign: 'center', padding: '4rem 2rem' },
  card: { background: 'white', borderRadius: '10px', padding: '1.25rem', marginBottom: '0.75rem', boxShadow: '0 2px 8px rgba(0,0,0,0.07)' },
  cardHead: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem', flexWrap: 'wrap', gap: '0.5rem' },
  orderIdBadge: { background: '#f0f0f0', color: '#333', padding: '0.15rem 0.6rem', borderRadius: '6px', fontWeight: 700, fontSize: '0.85rem', fontFamily: 'monospace' },
  email: { color: '#888', fontSize: '0.875rem' },
  dateSmall: { color: '#aaa', fontSize: '0.8rem', marginLeft: '0.75rem', fontFamily: 'system-ui, sans-serif' },
  badge: { color: 'white', padding: '0.25rem 0.7rem', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 600, fontFamily: 'system-ui, sans-serif' },
  select: { padding: '0.3rem 0.5rem', border: '1px solid #ddd', borderRadius: '6px', fontSize: '0.875rem', fontFamily: 'system-ui, sans-serif' },
  orderInfo: { display: 'flex', justifyContent: 'space-between', margin: '0.4rem 0' },
  amt: { fontWeight: 700, color: '#ff6b35', fontFamily: 'system-ui, sans-serif' },
  orderItemsRow: { display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '0.5rem' },
  orderItem: { background: '#f5f5f5', padding: '0.2rem 0.6rem', borderRadius: '15px', fontSize: '0.8rem', color: '#555', fontFamily: 'system-ui, sans-serif' },
  twoCol: { display: 'grid', gridTemplateColumns: '380px 1fr', gap: '2rem' },
  form: { background: 'white', padding: '1.5rem', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.07)' },
  field: { marginBottom: '1rem' },
  label: { display: 'block', fontWeight: 600, marginBottom: '0.3rem', fontSize: '0.875rem', color: '#555', fontFamily: 'system-ui, sans-serif' },
  input: { width: '100%', padding: '0.7rem', border: '1px solid #ddd', borderRadius: '8px', fontSize: '0.95rem', boxSizing: 'border-box', fontFamily: 'system-ui, sans-serif' },
  submitBtn: { width: '100%', padding: '0.8rem', background: '#ff6b35', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 700, cursor: 'pointer', marginBottom: '0.5rem', fontFamily: 'system-ui, sans-serif' },
  cancelBtn: { width: '100%', padding: '0.6rem', background: 'white', border: '1px solid #ddd', borderRadius: '8px', cursor: 'pointer', color: '#666', fontFamily: 'system-ui, sans-serif' },
  listItem: { background: 'white', borderRadius: '10px', padding: '1rem 1.25rem', marginBottom: '0.6rem', boxShadow: '0 2px 6px rgba(0,0,0,0.06)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  catLabel: { fontSize: '0.75rem', background: '#fff0ea', color: '#ff6b35', padding: '0.15rem 0.5rem', borderRadius: '15px', marginLeft: '0.5rem', fontWeight: 600, fontFamily: 'system-ui, sans-serif' },
  actions: { display: 'flex', gap: '0.5rem' },
  editBtn: { padding: '0.35rem 0.8rem', background: '#2196f3', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '0.85rem', fontFamily: 'system-ui, sans-serif' },
  deleteBtn: { padding: '0.35rem 0.8rem', background: '#f44336', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '0.85rem', fontFamily: 'system-ui, sans-serif' },
};
