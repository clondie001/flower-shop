'use client';

import Link from 'next/link';
import { Flower2, Menu, X, ShoppingBag } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '@/contexts/CartContext';
import ThemeToggle from './ThemeToggle';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { getTotalItems } = useCart();
  const totalItems = getTotalItems();

  const navItems = [
    { name: '首页', href: '/' },
    { name: '产品展示', href: '/products' },
    { name: '花艺设计', href: '/design' },
    { name: '关于我们', href: '/about' },
    { name: '联系我们', href: '/contact' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-primary-light/90 backdrop-blur-md border-b border-border shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="p-2 bg-white rounded-full shadow-sm group-hover:shadow-md transition-shadow">
              <Flower2 className="w-8 h-8 text-primary-dark" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-2xl font-semibold text-text-dark">Blooming Elegance</span>
              <span className="text-sm text-text-light">优雅花店</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-text-dark hover:text-primary-dark font-medium transition-colors relative group"
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary-dark group-hover:w-full transition-all duration-300"></span>
              </Link>
             ))}
              <Link
                href="/cart"
                className="relative p-2 text-text-dark hover:text-primary-dark transition-colors"
              >
                <ShoppingBag className="w-6 h-6" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-primary-dark text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {totalItems > 9 ? '9+' : totalItems}
                  </span>
                )}
              </Link>
              <ThemeToggle />
              <button className="bg-primary-dark text-white px-6 py-2 rounded-full hover:bg-primary transition-colors shadow-sm hover:shadow-md">
                在线咨询
              </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg bg-white shadow-sm"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="w-6 h-6 text-text-dark" />
            ) : (
              <Menu className="w-6 h-6 text-text-dark" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 py-4 border-t border-border">
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-text-dark hover:text-primary-dark py-2 px-4 rounded-lg hover:bg-primary-light transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
               <Link
                 href="/cart"
                 className="flex items-center justify-between text-text-dark hover:text-primary-dark py-3 px-4 rounded-lg hover:bg-primary-light transition-colors"
                 onClick={() => setIsMenuOpen(false)}
               >
                 <div className="flex items-center">
                   <ShoppingBag className="w-5 h-5 mr-3" />
                   <span>购物车</span>
                 </div>
                 {totalItems > 0 && (
                   <span className="bg-primary-dark text-white text-xs rounded-full w-6 h-6 flex items-center justify-center">
                     {totalItems > 9 ? '9+' : totalItems}
                   </span>
                 )}
               </Link>
                <div className="mt-2 px-4">
                  <ThemeToggle />
                </div>
                <button className="bg-primary-dark text-white px-6 py-3 rounded-full hover:bg-primary transition-colors mt-2">
                  在线咨询
                </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;