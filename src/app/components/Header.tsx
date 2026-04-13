import { Link, useNavigate } from 'react-router';
import { ShoppingCart, User, LogOut, LayoutDashboard, Store, Shield } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import logoImage from '../../imports/pharmTy_logo.jpg';

export function Header() {
  const { user, logout } = useAuth();
  const { items } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getDashboardLink = () => {
    if (!user) return null;
    switch (user.role) {
      case 'customer':
        return '/dashboard';
      case 'pharmacy':
        return '/pharmacy/dashboard';
      case 'admin':
        return '/admin/dashboard';
      default:
        return null;
    }
  };

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="border-b bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-3">
            <img src={logoImage} alt="PharmTy" className="h-10" />
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-gray-700 hover:text-blue-600 transition-colors">
              Medicines
            </Link>
            <Link to="/pharmacy/register" className="text-gray-700 hover:text-blue-600 transition-colors">
              Sell on PharmTy
            </Link>
            <Link to="/about" className="text-gray-700 hover:text-blue-600 transition-colors">
              About
            </Link>
            <Link to="/contact" className="text-gray-700 hover:text-blue-600 transition-colors">
              Contact
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            {user ? (
              <>
                {getDashboardLink() && (
                  <Link
                    to={getDashboardLink()!}
                    className="flex items-center gap-2 text-gray-700 hover:text-blue-600 transition-colors"
                  >
                    {user.role === 'admin' ? (
                      <Shield className="w-5 h-5" />
                    ) : user.role === 'pharmacy' ? (
                      <Store className="w-5 h-5" />
                    ) : (
                      <LayoutDashboard className="w-5 h-5" />
                    )}
                    <span className="hidden sm:inline">Dashboard</span>
                  </Link>
                )}
                {user.role === 'customer' && (
                  <Link to="/cart" className="relative">
                    <ShoppingCart className="w-6 h-6 text-gray-700 hover:text-blue-600 transition-colors" />
                    {itemCount > 0 && (
                      <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                        {itemCount}
                      </span>
                    )}
                  </Link>
                )}
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 text-gray-700 hover:text-red-600 transition-colors"
                >
                  <LogOut className="w-5 h-5" />
                  <span className="hidden sm:inline">Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="flex items-center gap-2 text-gray-700 hover:text-blue-600 transition-colors"
                >
                  <User className="w-5 h-5" />
                  <span>Login</span>
                </Link>
                <Link
                  to="/signup"
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
