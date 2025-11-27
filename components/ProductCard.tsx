import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { ShoppingBag, Star } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <Link to={`/product/${product.id}`} className="group block">
      <div className="relative overflow-hidden rounded-2xl bg-gray-100 aspect-[4/5] mb-4">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Quick action button overlay */}
        <div className="absolute bottom-4 right-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <div className="bg-white p-3 rounded-full shadow-lg text-gray-900 hover:bg-black hover:text-white transition-colors">
            <ShoppingBag size={20} />
          </div>
        </div>
      </div>
      
      <div className="space-y-1">
        <div className="flex justify-between items-start">
          <h3 className="text-base font-medium text-gray-900 group-hover:text-gray-600 transition-colors">
            {product.name}
          </h3>
          <p className="text-sm font-semibold text-gray-900">€{product.price.toFixed(2)}</p>
        </div>
        <p className="text-sm text-gray-500">{product.category}</p>
        <div className="flex items-center gap-1 text-xs text-yellow-500">
           <Star size={12} fill="currentColor" />
           <span className="text-gray-400">({product.reviews})</span>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;