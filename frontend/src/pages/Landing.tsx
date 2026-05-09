import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const dishes = [
  { name: 'Classic Beef Burger', tag: 'Bestseller', emoji: '🍔', img: 'https://images.unsplash.com/photo-1549611016-3a70d82b5040?q=80&w=1130&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', color: '#e85d04' },
  { name: 'Pepperoni Pizza', tag: 'Fan Favourite', emoji: '🍕', img: 'https://media.istockphoto.com/id/938742222/photo/cheesy-pepperoni-pizza.webp?a=1&b=1&s=612x612&w=0&k=20&c=Y_A9zcMlkA1A4q3yer6P2ZrRlek8il9-P0uxQUY6WSA=', color: '#d62828' },
  { name: 'Chocolate Lava Cake', tag: 'Must Try', emoji: '🍫', img: 'https://media.istockphoto.com/id/1346128287/photo/chocolate-fondant-cake-molten-lava-cake.webp?a=1&b=1&s=612x612&w=0&k=20&c=FFvrgxvI0RfEG8-OEb0P8mQRK5log2TEOqSsztBzxZY=', color: '#6d4c41' },
  { name: 'Seafood Fried Rice', tag: "Chef's Special", emoji: '🍤', img: 'https://media.istockphoto.com/id/1303183673/photo/thai-food-fried-rice-with-shrimp-on-plate.webp?a=1&b=1&s=612x612&w=0&k=20&c=hBPKY2Ey_PR5zqICCek9qHhWF1IGuTvL-2F_CrWi7r4=', color: '#2a9d8f' },
  { name: 'Double Smash Burger', tag: 'New Arrival', emoji: '🍔', img: 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', color: '#f4a261' },
];

const stats = [
  { number: '50+', label: 'Menu Items' },
  { number: '20min', label: 'Avg Delivery' },
  { number: '4.9★', label: 'Rating' },
  { number: '10k+', label: 'Happy Customers' },
];

const steps = [
  { icon: '🔍', title: 'Browse Menu', desc: 'Explore hundreds of dishes from local kitchens' },
  { icon: '🛒', title: 'Add to Cart', desc: 'Pick your favourites with one tap' },
  { icon: '🚀', title: 'Fast Delivery', desc: 'Get it delivered hot to your door' },
];

export default function Landing() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [activeSlide, setActiveSlide] = useState(0);
  const [visible, setVisible] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  useEffect(() => {
    setTimeout(() => setVisible(true), 100);
    const interval = setInterval(() => setActiveSlide(p => (p + 1) % dishes.length), 3500);
    return () => clearInterval(interval);
  }, []);

  const handleOrder = () => navigate(user ? '/menu' : '/signup');

  return (
    <div style={s.page}>
      {/* Navbar */}
      <nav style={s.nav}>
        <div style={s.navBrand}>
          <span style={s.brandIcon}>🍔</span>
          <span style={s.brandName}>TastyRush</span>
        </div>
        <div style={s.navLinks}>
          <a href="#how" style={s.navLink}>How it works</a>
          <a href="#menu" style={s.navLink}>Menu</a>
          {user ? (
            <button style={s.navCta} onClick={() => navigate('/menu')}>Order Now</button>
          ) : (
            <>
              <button style={s.navSignIn} onClick={() => navigate('/signin')}>Sign In</button>
              <button style={s.navCta} onClick={() => navigate('/signup')}>Get Started</button>
            </>
          )}
        </div>
      </nav>

      {/* Hero */}
      <section style={s.hero}>
        <div style={s.heroDecorCircle1} />
        <div style={s.heroDecorCircle2} />

        <div style={{ ...s.heroContent, opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(40px)', transition: 'all 0.9s ease' }}>
          <div style={s.heroBadge}>🔥 Free delivery on first order</div>
          <h1 style={s.heroTitle}>
            Food that makes<br />
            <span style={s.heroAccent}>you smile</span>
          </h1>
          <p style={s.heroSub}>Hot, fresh meals from the best local restaurants delivered straight to your door. Order in minutes.</p>
          <div style={s.heroBtns}>
            <button style={s.heroCtaBtn} onClick={handleOrder}>Order Now →</button>
            <button style={s.heroGhostBtn} onClick={() => document.getElementById('how')?.scrollIntoView({ behavior: 'smooth' })}>
              See how it works
            </button>
          </div>
          <div style={s.statsRow}>
            {stats.map(st => (
              <div key={st.label} style={s.statItem}>
                <span style={s.statNum}>{st.number}</span>
                <span style={s.statLabel}>{st.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Carousel */}
        <div style={{ ...s.heroVisual, opacity: visible ? 1 : 0, transform: visible ? 'translateX(0)' : 'translateX(60px)', transition: 'all 1.1s ease 0.25s' }}>
          <div style={s.carouselWrap}>
            {dishes.map((dish, i) => {
              const isActive = i === activeSlide;
              const isNext = i === (activeSlide + 1) % dishes.length;
              return (
                <div key={dish.name} style={{
                  ...s.dishCard,
                  opacity: isActive ? 1 : isNext ? 0.45 : 0,
                  transform: isActive ? 'scale(1) translateY(0) rotate(-1deg)' : isNext ? 'scale(0.86) translateY(50px) rotate(2deg)' : 'scale(0.75) translateY(90px)',
                  zIndex: isActive ? 3 : isNext ? 2 : 1,
                  transition: 'all 0.65s cubic-bezier(0.4,0,0.2,1)',
                  position: 'absolute',
                  boxShadow: isActive ? '0 40px 100px rgba(0,0,0,0.18), 0 10px 30px rgba(0,0,0,0.1)' : 'none',
                }}>
                  <img src={dish.img} alt={dish.name} style={s.dishImg} />
                  <div style={s.dishOverlay}>
                    <span style={{ ...s.dishTagBadge, background: dish.color }}>{dish.tag}</span>
                    <h3 style={s.dishName}>{dish.emoji} {dish.name}</h3>
                  </div>
                </div>
              );
            })}
          </div>
          <div style={s.dots}>
            {dishes.map((_, i) => (
              <button key={i} onClick={() => setActiveSlide(i)}
                style={{ ...s.dot, width: i === activeSlide ? '28px' : '8px', background: i === activeSlide ? '#e85d04' : '#d4d4d4', borderRadius: '4px' }} />
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" style={s.howSection}>
        <div style={s.sectionInner}>
          <p style={s.eyebrow}>Simple process</p>
          <h2 style={s.sectionTitle}>Order in 3 easy steps</h2>
          <div style={s.stepsRow}>
            {steps.map((step, i) => (
              <div key={step.title} style={s.stepCard}>
                <div style={s.stepNumBadge}>{i + 1}</div>
                <div style={s.stepIcon}>{step.icon}</div>
                <h3 style={s.stepTitle}>{step.title}</h3>
                <p style={s.stepDesc}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured dishes */}
      <section id="menu" style={s.menuSection}>
        <div style={s.sectionInner}>
          <p style={s.eyebrow}>Today's picks</p>
          <h2 style={s.sectionTitle}>Our featured dishes</h2>
          <div style={s.dishGrid}>
            {dishes.map((dish, i) => (
              <div key={dish.name} style={{
                ...s.featuredCard,
                transform: hoveredCard === i ? 'translateY(-8px)' : 'translateY(0)',
                boxShadow: hoveredCard === i ? '0 24px 60px rgba(0,0,0,0.14)' : '0 4px 20px rgba(0,0,0,0.07)',
                transition: 'all 0.3s ease',
              }}
                onClick={handleOrder}
                onMouseEnter={() => setHoveredCard(i)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div style={s.featuredImgWrap}>
                  <img src={dish.img} alt={dish.name} style={{
                    ...s.featuredImg,
                    transform: hoveredCard === i ? 'scale(1.07)' : 'scale(1)',
                    transition: 'transform 0.4s ease',
                  }} />
                  <div style={{ ...s.featuredTagBadge, background: dish.color }}>{dish.tag}</div>
                </div>
                <div style={s.featuredInfo}>
                  <span style={s.featuredEmoji}>{dish.emoji}</span>
                  <h3 style={s.featuredName}>{dish.name}</h3>
                  <span style={s.featuredOrderLink}>Order →</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={s.ctaBanner}>
        <div style={s.ctaInner}>
          <h2 style={s.ctaTitle}>Hungry? Let's fix that.</h2>
          <p style={s.ctaSub}>Join thousands of happy customers ordering every day</p>
          <button style={s.ctaBtn} onClick={handleOrder}>Start Your Order</button>
        </div>
      </section>

      {/* Footer */}
      <footer style={s.footer}>
        <span style={s.footerBrand}>🍔 TastyRush</span>
        <span style={s.footerCopy}>© 2026 TastyRush. All rights reserved.</span>
      </footer>
    </div>
  );
}

const s: Record<string, React.CSSProperties> = {
  page: { minHeight: '100vh', background: '#fafaf8', color: '#1a1a1a', fontFamily: "'Georgia', 'Times New Roman', serif", overflowX: 'hidden' },

  // Nav
  nav: { position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 3rem', background: 'rgba(250,250,248,0.92)', backdropFilter: 'blur(20px)', borderBottom: '1px solid #ebebeb', },
  navBrand: { display: 'flex', alignItems: 'center', gap: '0.5rem' },
  brandIcon: { fontSize: '1.6rem' },
  brandName: { fontSize: '1.4rem', fontWeight: 700, letterSpacing: '-0.02em', color: '#1a1a1a' },
  navLinks: { display: 'flex', alignItems: 'center', gap: '1.5rem' },
  navLink: { color: '#666', textDecoration: 'none', fontSize: '0.9rem', fontFamily: 'system-ui, sans-serif', letterSpacing: '0.01em' },
  navSignIn: { background: 'none', border: '1.5px solid #ddd', color: '#333', padding: '0.5rem 1.3rem', borderRadius: '8px', cursor: 'pointer', fontSize: '0.9rem', fontFamily: 'system-ui, sans-serif' },
  navCta: { background: '#e85d04', color: 'white', border: 'none', padding: '0.55rem 1.4rem', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, fontSize: '0.9rem', fontFamily: 'system-ui, sans-serif' },

  // Hero
  hero: { minHeight: '100vh', display: 'grid', gridTemplateColumns: '1fr 1.1fr', alignItems: 'center', padding: '7rem 5rem 4rem', gap: '3rem', position: 'relative', overflow: 'hidden', background: 'linear-gradient(160deg, #fff8f4 0%, #fafaf8 60%, #f0f7f5 100%)' },
  heroDecorCircle1: { position: 'absolute', top: '-100px', right: '-100px', width: '500px', height: '500px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(232,93,4,0.1) 0%, transparent 70%)', pointerEvents: 'none' },
  heroDecorCircle2: { position: 'absolute', bottom: '-80px', left: '40%', width: '350px', height: '350px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(42,157,143,0.08) 0%, transparent 70%)', pointerEvents: 'none' },
  heroContent: { zIndex: 1 },
  heroBadge: { display: 'inline-block', background: '#fff3ec', border: '1.5px solid #fcd5b8', color: '#e85d04', padding: '0.4rem 1rem', borderRadius: '20px', fontSize: '0.85rem', marginBottom: '1.5rem', letterSpacing: '0.02em', fontFamily: 'system-ui, sans-serif' },
  heroTitle: { fontSize: 'clamp(2.5rem, 5vw, 4.2rem)', fontWeight: 800, lineHeight: 1.08, margin: '0 0 1.2rem', letterSpacing: '-0.03em', color: '#111' },
  heroAccent: { color: '#e85d04' },
  heroSub: { fontSize: '1.1rem', color: '#666', lineHeight: 1.75, maxWidth: '470px', marginBottom: '2.2rem', fontFamily: 'system-ui, sans-serif', fontWeight: 400 },
  heroBtns: { display: 'flex', gap: '1rem', marginBottom: '3rem', flexWrap: 'wrap' },
  heroCtaBtn: { background: '#e85d04', color: 'white', border: 'none', padding: '1rem 2.4rem', borderRadius: '12px', fontSize: '1rem', fontWeight: 700, cursor: 'pointer', fontFamily: 'system-ui, sans-serif', boxShadow: '0 8px 24px rgba(232,93,4,0.3)' },
  heroGhostBtn: { background: 'white', color: '#444', border: '1.5px solid #ddd', padding: '1rem 2rem', borderRadius: '12px', fontSize: '1rem', cursor: 'pointer', fontFamily: 'system-ui, sans-serif' },
  statsRow: { display: 'flex', gap: '2.5rem', flexWrap: 'wrap' },
  statItem: { display: 'flex', flexDirection: 'column' },
  statNum: { fontSize: '1.7rem', fontWeight: 800, color: '#e85d04', letterSpacing: '-0.02em' },
  statLabel: { fontSize: '0.75rem', color: '#999', marginTop: '0.1rem', fontFamily: 'system-ui, sans-serif', letterSpacing: '0.06em', textTransform: 'uppercase' },

  // Carousel
  heroVisual: { position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 1 },
  carouselWrap: { position: 'relative', width: '460px', height: '540px' },
  dishCard: { width: '430px', height: '500px', borderRadius: '28px', overflow: 'hidden', position: 'absolute', top: '20px', left: '15px', cursor: 'pointer' },
  dishImg: { width: '100%', height: '100%', objectFit: 'cover' },
  dishOverlay: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: '2rem 1.75rem 1.75rem', background: 'linear-gradient(transparent, rgba(0,0,0,0.78))' },
  dishTagBadge: { fontSize: '0.7rem', padding: '0.25rem 0.8rem', borderRadius: '12px', color: 'white', fontWeight: 700, letterSpacing: '0.07em', textTransform: 'uppercase', fontFamily: 'system-ui, sans-serif', display: 'inline-block', marginBottom: '0.5rem' },
  dishName: { fontSize: '1.5rem', fontWeight: 700, margin: 0, color: 'white', letterSpacing: '-0.02em' },
  dots: { display: 'flex', gap: '0.4rem', marginTop: '1.5rem', alignItems: 'center' },
  dot: { height: '8px', border: 'none', cursor: 'pointer', transition: 'all 0.3s ease', padding: 0 },

  // How it works
  howSection: { padding: '7rem 3rem', background: '#fff' },
  sectionInner: { maxWidth: '1150px', margin: '0 auto' },
  eyebrow: { color: '#e85d04', fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.6rem', fontFamily: 'system-ui, sans-serif' },
  sectionTitle: { fontSize: 'clamp(1.8rem, 3vw, 2.6rem)', fontWeight: 800, marginBottom: '3rem', letterSpacing: '-0.025em', color: '#111' },
  stepsRow: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' },
  stepCard: { background: '#fafaf8', border: '1.5px solid #efefef', borderRadius: '20px', padding: '2.2rem', position: 'relative' },
  stepNumBadge: { position: 'absolute', top: '1.5rem', right: '1.5rem', width: '32px', height: '32px', borderRadius: '50%', background: '#fff3ec', color: '#e85d04', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '0.85rem', fontFamily: 'system-ui, sans-serif' },
  stepIcon: { fontSize: '2.8rem', marginBottom: '1.1rem' },
  stepTitle: { fontSize: '1.15rem', fontWeight: 700, marginBottom: '0.5rem', letterSpacing: '-0.01em', color: '#111' },
  stepDesc: { color: '#777', lineHeight: 1.65, fontSize: '0.92rem', fontFamily: 'system-ui, sans-serif' },

  // Featured dishes
  menuSection: { padding: '7rem 3rem', background: '#fafaf8' },
  dishGrid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.75rem' },
  featuredCard: { borderRadius: '22px', overflow: 'hidden', background: 'white', border: '1.5px solid #efefef', cursor: 'pointer' },
  featuredImgWrap: { position: 'relative', height: '260px', overflow: 'hidden' },
  featuredImg: { width: '100%', height: '100%', objectFit: 'cover' },
  featuredTagBadge: { position: 'absolute', top: '1rem', left: '1rem', fontSize: '0.68rem', padding: '0.25rem 0.8rem', borderRadius: '12px', color: 'white', fontWeight: 700, letterSpacing: '0.07em', textTransform: 'uppercase', fontFamily: 'system-ui, sans-serif' },
  featuredInfo: { padding: '1.1rem 1.4rem', display: 'flex', alignItems: 'center', gap: '0.75rem' },
  featuredEmoji: { fontSize: '1.6rem' },
  featuredName: { flex: 1, fontSize: '1rem', fontWeight: 700, margin: 0, color: '#111', letterSpacing: '-0.01em' },
  featuredOrderLink: { color: '#e85d04', fontSize: '0.85rem', fontWeight: 600, fontFamily: 'system-ui, sans-serif' },

  // CTA
  ctaBanner: { padding: '0 3rem 7rem', background: '#fafaf8' },
  ctaInner: { maxWidth: '1150px', margin: '0 auto', background: 'linear-gradient(135deg, #e85d04, #f4845f)', borderRadius: '28px', padding: '5rem 4rem', textAlign: 'center' },
  ctaTitle: { fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, marginBottom: '1rem', letterSpacing: '-0.03em', color: 'white' },
  ctaSub: { color: 'rgba(255,255,255,0.8)', marginBottom: '2.5rem', fontSize: '1.05rem', fontFamily: 'system-ui, sans-serif' },
  ctaBtn: { background: 'white', color: '#e85d04', border: 'none', padding: '1rem 3rem', borderRadius: '14px', fontSize: '1.05rem', fontWeight: 700, cursor: 'pointer', fontFamily: 'system-ui, sans-serif', boxShadow: '0 8px 24px rgba(0,0,0,0.15)' },

  // Footer
  footer: { padding: '1.75rem 3rem', borderTop: '1.5px solid #ebebeb', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'white' },
  footerBrand: { fontSize: '1.1rem', fontWeight: 700, color: '#1a1a1a', fontFamily: 'Georgia, serif' },
  footerCopy: { color: '#aaa', fontSize: '0.85rem', fontFamily: 'system-ui, sans-serif' },
};
