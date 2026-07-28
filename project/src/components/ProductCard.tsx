import React from 'react';
import { ShoppingCart, Plus, Minus } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  quantity?: number;
  onUpdateQuantity?: (id: string, quantity: number) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToCart,
  quantity = 0,
  onUpdateQuantity,
}) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h3 className="text-lg font-semibold">{product.name}</h3>
        <p className="text-gray-600">₹{product.price.toFixed(2)}</p>
        <p className="text-sm text-gray-500 mt-2">{product.description}</p>
        
        {quantity > 0 ? (
          <div className="flex items-center mt-4">
            <button
              onClick={() => onUpdateQuantity?.(product.id, quantity - 1)}
              className="p-2 bg-gray-100 rounded-l"
            >
              <Minus size={16} />
            </button>
            <span className="px-4 py-2 bg-gray-100">{quantity}</span>
            <button
              onClick={() => onUpdateQuantity?.(product.id, quantity + 1)}
              className="p-2 bg-gray-100 rounded-r"
            >
              <Plus size={16} />
            </button>
          </div>
        ) : (
          <button
            onClick={() => onAddToCart(product)}
            className="mt-4 flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors"
          >
            <ShoppingCart size={16} />
            Add to Cart
          </button>
        )}
      </div>
    </div>
  );
};