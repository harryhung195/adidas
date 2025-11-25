import React, { useState } from 'react';
import { Heart } from 'lucide-react';

const ProductCard = ({ product }) => {
  const [isFavorite, setIsFavorite] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="group cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative overflow-hidden bg-gray-100 mb-3">
        {/* Product Image */}
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-80 object-cover transform transition-transform duration-500 group-hover:scale-105"
        />

        {/* Tag */}
        {product.tag && (
          <div className="absolute top-4 left-4 bg-white text-black px-3 py-1 text-xs font-bold">
            {product.tag}
          </div>
        )}

        {/* Favorite Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsFavorite(!isFavorite);
          }}
          className={`absolute top-4 right-4 p-2 rounded-full transition-all ${
            isFavorite ? 'bg-black text-white' : 'bg-white text-black hover:bg-gray-200'
          }`}
        >
          <Heart size={18} fill={isFavorite ? 'currentColor' : 'none'} />
        </button>

        {/* Quick Add Button - Shows on hover */}
        <div
          className={`absolute bottom-0 left-0 right-0 transform transition-all duration-300 ${
            isHovered ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
          }`}
        >
          <button className="w-full bg-black text-white py-3 font-bold hover:bg-gray-900 transition-colors">
            ADD TO BAG
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="space-y-1">
        <p className="text-xs text-gray-600">{product.category}</p>
        <h3 className="font-bold text-sm">{product.name}</h3>
        <p className="text-xs text-gray-600">{product.colors.length} colours</p>
        <div className="flex items-center space-x-2">
          {product.originalPrice && (
            <span className="text-sm text-gray-400 line-through">
              ${product.originalPrice}
            </span>
          )}
          <span className="text-sm font-bold">${product.price}</span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;