import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout, isAdmin, cartCount } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.brand}>
        <span style={styles.brandIcon}>🍔</span>
        <span style={styles.brandName}>TastyRush</span>
      </Link>
      <div style={styles.links}>
        <Link to="/menu" style={styles.link}>Menu</Link>
        {user && !isAdmin() && (
          <Link to="/cart" style={styles.cartLink}>
            <span>🛒 Cart</span>
            {cartCount > 0 && (
              <span style={styles.cartBadge}>{cartCount > 99 ? '99+' : cartCount}</span>
            )}
          </Link>
        )}
        {user && !isAdmin() && <Link to="/orders" style={styles.link}>My Orders</Link>}
        {isAdmin() && <Link to="/admin" style={styles.link}>Admin</Link>}
        {user ? (
          <div style={styles.userInfo}>
            <span style={styles.name}>👤 {user.name}</span>
            <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
          </div>
        ) : (
          <>
            <Link to="/signin" style={styles.link}>Sign In</Link>
            <Link to="/signup" style={{ ...styles.link, ...styles.signupBtn }}>Sign Up</Link>
          </>
        )}
      </div>
    </nav>
  );
}

const styles: Record<string, React.CSSProperties> = {
  nav: { background: '#0a0a12', color: 'white', padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'sticky', top: 0, zIndex: 100, boxShadow: '0 2px 20px rgba(0,0,0,0.4)', borderBottom: '1px solid rgba(255,255,255,0.06)' },
  brand: { color: 'white', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' },
  brandIcon: { fontSize: '1.5rem' },
  brandName: { fontSize: '1.3rem', fontWeight: 700, letterSpacing: '-0.02em', fontFamily: 'Georgia, serif' },
  links: { display: 'flex', gap: '1rem', alignItems: 'center' },
  link: { color: 'rgba(255,255,255,0.65)', textDecoration: 'none', padding: '0.4rem 0.75rem', borderRadius: '6px', fontSize: '0.9rem', fontFamily: 'system-ui, sans-serif' },
  cartLink: { color: 'rgba(255,255,255,0.65)', textDecoration: 'none', padding: '0.4rem 0.75rem', borderRadius: '6px', fontSize: '0.9rem', fontFamily: 'system-ui, sans-serif', display: 'flex', alignItems: 'center', gap: '0.4rem', position: 'relative' },
  cartBadge: { background: '#ff6b35', color: 'white', fontSize: '0.7rem', fontWeight: 700, minWidth: '18px', height: '18px', borderRadius: '9px', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 4px', fontFamily: 'system-ui, sans-serif', lineHeight: 1 },
  userInfo: { display: 'flex', alignItems: 'center', gap: '0.75rem' },
  name: { color: '#ff6b35', fontWeight: 600, fontSize: '0.9rem', fontFamily: 'system-ui, sans-serif' },
  logoutBtn: { background: '#ff6b35', color: 'white', border: 'none', padding: '0.4rem 0.9rem', borderRadius: '6px', cursor: 'pointer', fontWeight: 600, fontSize: '0.85rem', fontFamily: 'system-ui, sans-serif' },
  signupBtn: { background: '#ff6b35', color: 'white' },
};
