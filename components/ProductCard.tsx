'use client';

import { Heart, ShoppingBag, Tag, Check } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/contexts/CartContext';

interface ProductCardProps {
  product: {
    id: number;
    name: string;
    description: string;
    price: number;
    originalPrice: number;
    category: string;
    tags: string[];
    imageUrl: string;
  };
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { addToCart, isInCart } = useCart();
  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
  const inCart = isInCart(product.id);
  
  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      imageUrl: product.imageUrl,
    });
  };

  return (
      <div className="group bg-primary-light rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-border">
      {/* Product Image */}
      <div className="relative h-48 w-full overflow-hidden">
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        
        {/* Discount badge */}
        {discount > 0 && (
          <div className="absolute top-4 left-4 bg-primary-dark text-white px-3 py-1 rounded-full text-sm font-medium">
            -{discount}%
          </div>
        )}
        
        {/* Favorite button */}
        <button className="absolute top-4 right-4 p-2 bg-white/90 rounded-full hover:bg-white transition-colors">
          <Heart className="w-5 h-5 text-text-light hover:text-primary-dark" />
        </button>
      </div>

      {/* Product Info */}
      <div className="p-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-primary-dark font-medium">{product.category}</span>
          <div className="flex items-center">
            {product.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs bg-primary-light text-primary-dark px-2 py-1 rounded mr-1"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
        
        <h3 className="font-serif text-xl font-semibold text-text-dark mb-2 group-hover:text-primary-dark transition-colors">
          {product.name}
        </h3>
        
        <p className="text-text-light text-sm mb-4 line-clamp-2">
          {product.description}
        </p>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="font-bold text-2xl text-text-dark">¥{product.price}</span>
            {product.originalPrice > product.price && (
              <span className="text-text-light line-through text-sm">¥{product.originalPrice}</span>
            )}
          </div>
          
          <button
            onClick={handleAddToCart}
            disabled={inCart}
            className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-colors group/button ${
              inCart
                ? 'bg-green-100 text-green-700 cursor-not-allowed'
                : 'bg-primary-light text-primary-dark hover:bg-primary'
            }`}
          >
            {inCart ? (
              <>
                <Check className="w-4 h-4 group-hover/button:scale-110 transition-transform" />
                <span className="text-sm font-medium">已添加</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4 group-hover/button:scale-110 transition-transform" />
                <span className="text-sm font-medium">加入购物车</span>
              </>
            )}
          </button>
        </div>
        
        <Link
          href={`/products/${product.id}`}
          className="mt-4 text-center block text-primary-dark hover:text-primary-dark/80 text-sm font-medium pt-4 border-t border-border"
        >
          查看详情
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;