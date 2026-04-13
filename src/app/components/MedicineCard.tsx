import { Link } from 'react-router';
import { ShoppingCart, FileText } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';

interface MedicineCardProps {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  inStock: boolean;
  requiresPrescription: boolean;
  pharmacy?: string;
}

export function MedicineCard({
  id,
  name,
  category,
  price,
  image,
  inStock,
  requiresPrescription,
  pharmacy,
}: MedicineCardProps) {
  const { addToCart } = useCart();
  const { user } = useAuth();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    if (user?.role === 'customer') {
      addToCart({ id, name, price, image, requiresPrescription }, 1);
    }
  };

  return (
    <Link to={`/product/${id}`} className="group">
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
        <div className="relative aspect-square overflow-hidden bg-gray-100">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {!inStock && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <span className="bg-white text-gray-900 px-4 py-2 rounded-lg">
                Out of Stock
              </span>
            </div>
          )}
          {requiresPrescription && (
            <div className="absolute top-2 right-2 bg-amber-500 text-white px-2 py-1 rounded text-xs flex items-center gap-1">
              <FileText className="w-3 h-3" />
              Rx Required
            </div>
          )}
        </div>
        <div className="p-4">
          <p className="text-sm text-gray-500 mb-1">{category}</p>
          <h3 className="mb-2 line-clamp-1">{name}</h3>
          {pharmacy && (
            <p className="text-xs text-gray-500 mb-2 flex items-center gap-1">
              <span className="inline-block w-1 h-1 bg-green-500 rounded-full"></span>
              {pharmacy}
            </p>
          )}
          <div className="flex items-center justify-between">
            <span className="text-blue-600">₦{price.toFixed(2)}</span>
            {user?.role === 'customer' && inStock && (
              <button
                onClick={handleAddToCart}
                className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                <ShoppingCart className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
