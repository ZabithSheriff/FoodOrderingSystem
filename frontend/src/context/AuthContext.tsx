import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { getCart } from '../api/cart';

export interface AuthUser {
  token: string;
  email: string;
  name: string;
  role: string;
}

interface AuthContextType {
  user: AuthUser | null;
  cartCount: number;
  login: (data: AuthUser) => void;
  logout: () => void;
  isAdmin: () => boolean;
  refreshCart: () => void;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<AuthUser | null>(() => {
    try {
      const stored = localStorage.getItem('user');
      return stored ? JSON.parse(stored) : null;
    } catch { return null; }
  });
  const [cartCount, setCartCount] = useState(0);

  const fetchCartCount = async () => {
    try {
      const stored = localStorage.getItem('user');
      const u = stored ? JSON.parse(stored) : null;
      if (!u || u.role === 'ADMIN') { setCartCount(0); return; }
      const res = await getCart();
      const items = res.data?.cartItems || [];
      const total = items.reduce((sum: number, item: any) => sum + item.quantity, 0);
      setCartCount(total);
    } catch { setCartCount(0); }
  };

  useEffect(() => {
    if (user && user.role !== 'ADMIN') fetchCartCount();
    else setCartCount(0);
  }, [user]);

  const login = (data: AuthUser) => {
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data));
    setUser(data);
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setCartCount(0);
  };

  const isAdmin = () => user?.role === 'ADMIN';

  const refreshCart = () => fetchCartCount();

  return (
    <AuthContext.Provider value={{ user, cartCount, login, logout, isAdmin, refreshCart }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
