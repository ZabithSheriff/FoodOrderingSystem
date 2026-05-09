import { useState, useEffect } from 'react';
import { getAllFoodItems } from '../api/food';
import { getAllCategories } from '../api/categories';
import { addToCart } from '../api/cart';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const [foodItems, setFoodItems] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const { user, isAdmin, refreshCart } = useAuth();

  useEffect(() => {
    Promise.all([getAllFoodItems(), getAllCategories()])
      .then(([foodRes, catRes]) => {
        setFoodItems(Array.isArray(foodRes.data) ? foodRes.data : []);
        setCategories(Array.isArray(catRes.data) ? catRes.data : []);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filtered = selectedCategory
    ? foodItems.filter((f: any) => f.category.id === selectedCategory)
    : foodItems;

  const handleAddToCart = async (foodItemId: number) => {
    try {
      await addToCart({ foodItemId, quantity: 1 });
      refreshCart();
      setMessage('Added to cart!');
      setTimeout(() => setMessage(''), 2000);
    } catch {
      setMessage('Could not add to cart. Please sign in.');
      setTimeout(() => setMessage(''), 2000);
    }
  };

  if (loading) return <div style={styles.center}>Loading menu...</div>;

  return (
    <div style={styles.page}>
      <div style={styles.hero}>
        <h1 style={styles.heroTitle}>Order Delicious Food</h1>
        <p style={styles.heroSub}>Fresh meals delivered to your door</p>
      </div>

      {message && <div style={styles.toast}>{message}</div>}

      <div style={styles.container}>
        <div style={styles.categories}>
          <button style={selectedCategory === null ? styles.catBtnActive : styles.catBtn}
            onClick={() => setSelectedCategory(null)}>All</button>
          {categories.map((cat: any) => (
            <button key={cat.id}
              style={selectedCategory === cat.id ? styles.catBtnActive : styles.catBtn}
              onClick={() => setSelectedCategory(cat.id)}>{cat.name}</button>
          ))}
        </div>

        <div style={styles.grid}>
          {filtered.map((item: any) => (
            <div key={item.id} style={styles.card}>
              <div style={styles.imgBox}>
                {item.imageUrl ? (
                  <img src={item.imageUrl} alt={item.name} style={styles.img}
                    onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
                ) : (
                  <div style={styles.imgPlaceholder}>🍽️</div>
                )}
              </div>
              <div style={styles.cardBody}>
                <span style={styles.catTag}>{item.category?.name}</span>
                <h3 style={styles.itemName}>{item.name}</h3>
                <p style={styles.itemDesc}>{item.description}</p>
                <div style={styles.cardFooter}>
                  <span style={styles.price}>Rs. {Number(item.price).toFixed(2)}</span>
                  {item.status === 'AVAILABLE' ? (
                    user && !isAdmin() ? (
                      <button style={styles.addBtn} onClick={() => handleAddToCart(item.id)}>Add to Cart</button>
                    ) : (
                      <span style={styles.available}>Available</span>
                    )
                  ) : (
                    <span style={styles.outOfStock}>Out of Stock</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
        {filtered.length === 0 && <div style={styles.empty}>No items found</div>}
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: { minHeight: '100vh', background: '#f8f9fa' },
  hero: { background: 'linear-gradient(135deg, #1a1a2e, #16213e)', color: 'white', padding: '3rem 2rem', textAlign: 'center' },
  heroTitle: { fontSize: '2.5rem', fontWeight: 700, marginBottom: '0.5rem' },
  heroSub: { fontSize: '1.1rem', color: '#aaa' },
  container: { maxWidth: '1200px', margin: '0 auto', padding: '2rem' },
  categories: { display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '2rem' },
  catBtn: { padding: '0.5rem 1.2rem', border: '2px solid #ddd', background: 'white', borderRadius: '25px', cursor: 'pointer', fontWeight: 500, fontFamily: 'system-ui, sans-serif' },
  catBtnActive: { padding: '0.5rem 1.2rem', border: '2px solid #ff6b35', background: '#ff6b35', color: 'white', borderRadius: '25px', cursor: 'pointer', fontWeight: 500, fontFamily: 'system-ui, sans-serif' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' },
  card: { background: 'white', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 2px 10px rgba(0,0,0,0.08)' },
  imgBox: { height: '180px', overflow: 'hidden', background: '#f0f0f0' },
  img: { width: '100%', height: '100%', objectFit: 'cover' },
  imgPlaceholder: { height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem' },
  cardBody: { padding: '1rem' },
  catTag: { fontSize: '0.75rem', background: '#fff0ea', color: '#ff6b35', padding: '0.2rem 0.6rem', borderRadius: '20px', fontWeight: 600, fontFamily: 'system-ui, sans-serif' },
  itemName: { margin: '0.5rem 0 0.3rem', fontSize: '1.1rem', fontWeight: 700 },
  itemDesc: { color: '#666', fontSize: '0.875rem', margin: '0 0 1rem', lineHeight: 1.4, fontFamily: 'system-ui, sans-serif' },
  cardFooter: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  price: { fontWeight: 700, fontSize: '1.1rem', color: '#1a1a2e' },
  addBtn: { background: '#ff6b35', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, fontFamily: 'system-ui, sans-serif' },
  available: { color: 'green', fontSize: '0.85rem', fontWeight: 600, fontFamily: 'system-ui, sans-serif' },
  outOfStock: { color: '#999', fontSize: '0.85rem', fontWeight: 600, fontFamily: 'system-ui, sans-serif' },
  center: { textAlign: 'center', padding: '4rem', fontSize: '1.2rem', color: '#666' },
  empty: { textAlign: 'center', padding: '3rem', color: '#999', fontSize: '1.1rem' },
  toast: { position: 'fixed', bottom: '2rem', right: '2rem', background: '#333', color: 'white', padding: '1rem 1.5rem', borderRadius: '10px', zIndex: 999, fontWeight: 600, fontFamily: 'system-ui, sans-serif' },
};
