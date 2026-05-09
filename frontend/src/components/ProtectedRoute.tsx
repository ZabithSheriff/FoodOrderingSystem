import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

interface Props {
  children: JSX.Element;
  adminOnly?: boolean;
}

export default function ProtectedRoute({ children, adminOnly }: Props) {
  const { user, isAdmin } = useAuth();
  if (!user) return <Navigate to="/signin" />;
  if (adminOnly && !isAdmin()) return <Navigate to="/" />;
  return children;
}
