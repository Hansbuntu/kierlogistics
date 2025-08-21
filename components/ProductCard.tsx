'use client';

import { useState } from 'react';
import { GoldProduct } from '@/types';
import { ShoppingCart, Star, Package } from 'lucide-react';

interface ProductCardProps {
  product: GoldProduct;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
    }).format(price);
  };

  const formatWeight = (weight: number) => {
    if (weight >= 1000) {
      return `${(weight / 1000).toFixed(1)} kg`;
    }
    return `${weight} g`;
  };

  const getCategoryIcon = () => {
    switch (product.category) {
      case 'coins':
        return <Star className="w-4 h-4" />;
      case 'bars':
        return <Package className="w-4 h-4" />;
      case 'jewelry':
        return <Star className="w-4 h-4" />;
      default:
        return <Package className="w-4 h-4" />;
    }
  };

  const getCategoryLabel = () => {
    return product.category.charAt(0).toUpperCase() + product.category.slice(1);
  };

  return (
    <div
      className={`card-hover cursor-pointer transition-all duration-200 ${
        isHovered ? 'transform -translate-y-1' : ''
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Product Image */}
      <div className="relative mb-4">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover rounded-lg"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = '/placeholder-gold.jpg';
          }}
        />
        
        {/* Stock Status */}
        <div className="absolute top-2 right-2">
          {product.inStock ? (
            <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full">
              In Stock
            </span>
          ) : (
            <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
              Out of Stock
            </span>
          )}
        </div>

        {/* Category Badge */}
        <div className="absolute top-2 left-2">
          <span className="bg-gold-500 text-white text-xs px-2 py-1 rounded-full flex items-center space-x-1">
            {getCategoryIcon()}
            <span>{getCategoryLabel()}</span>
          </span>
        </div>
      </div>

      {/* Product Info */}
      <div className="space-y-3">
        <h3 className="font-semibold text-gray-900 text-lg line-clamp-2">
          {product.name}
        </h3>
        
        <p className="text-gray-600 text-sm line-clamp-2">
          {product.description}
        </p>

        {/* Product Details */}
        <div className="flex items-center justify-between text-sm text-gray-600">
          <span>Weight: {formatWeight(product.weight)}</span>
          <span>Purity: {product.purity}%</span>
        </div>

        {/* Price */}
        <div className="flex items-center justify-between">
          <div>
            <div className="text-2xl font-bold text-gray-900">
              {formatPrice(product.price)}
            </div>
            {product.premium > 0 && (
              <div className="text-sm text-gray-600">
                Premium: +{product.premium}%
              </div>
            )}
          </div>
        </div>

        {/* Buy Button */}
        <button
          className={`w-full py-3 px-4 rounded-lg font-medium transition-colors duration-200 ${
            product.inStock
              ? 'bg-gold-600 hover:bg-gold-700 text-white'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
          disabled={!product.inStock}
        >
          <div className="flex items-center justify-center space-x-2">
            <ShoppingCart className="w-5 h-5" />
            <span>{product.inStock ? 'Add to Cart' : 'Out of Stock'}</span>
          </div>
        </button>
      </div>
    </div>
  );
} 