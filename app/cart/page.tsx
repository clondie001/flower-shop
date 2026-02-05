'use client';

import { ChevronLeft, ShoppingBag, Trash2, Plus, Minus, CreditCard, Truck } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/contexts/CartContext';

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, clearCart, getTotalPrice, getTotalItems } = useCart();
  const totalPrice = getTotalPrice();
  const totalItems = getTotalItems();

  const handleQuantityChange = (productId: number, newQuantity: number) => {
    if (newQuantity < 1) {
      removeFromCart(productId);
    } else {
      updateQuantity(productId, newQuantity);
    }
  };

  const handleIncrement = (productId: number, currentQuantity: number) => {
    updateQuantity(productId, currentQuantity + 1);
  };

  const handleDecrement = (productId: number, currentQuantity: number) => {
    if (currentQuantity > 1) {
      updateQuantity(productId, currentQuantity - 1);
    } else {
      removeFromCart(productId);
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-white">
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-2xl mx-auto text-center">
            <div className="w-24 h-24 bg-primary-light rounded-full flex items-center justify-center mx-auto mb-8">
              <ShoppingBag className="w-12 h-12 text-primary-dark" />
            </div>
            <h1 className="font-serif text-4xl font-bold text-text-dark mb-6">购物车是空的</h1>
            <p className="text-text-light text-lg mb-10">
              您还没有添加任何商品到购物车，快去挑选心仪的花束吧！
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/products"
                className="inline-flex items-center justify-center bg-primary-dark text-white px-8 py-4 rounded-full hover:bg-primary transition-colors font-bold text-lg"
              >
                <ShoppingBag className="w-5 h-5 mr-3" />
                去挑选商品
              </Link>
              <Link
                href="/"
                className="inline-flex items-center justify-center bg-white text-primary-dark px-8 py-4 rounded-full hover:bg-primary-light transition-colors border-2 border-primary-dark font-bold text-lg"
              >
                <ChevronLeft className="w-5 h-5 mr-3" />
                返回首页
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-romantic-gradient py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-text-dark mb-4">购物车</h1>
              <p className="text-text-light text-lg">
                共 <span className="font-bold text-primary-dark">{totalItems}</span> 件商品
              </p>
            </div>
            <div className="hidden md:block">
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-sm">
                <div className="text-center">
                  <div className="text-3xl font-bold text-text-dark mb-2">¥{totalPrice}</div>
                  <div className="text-text-light">总计</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm border border-border overflow-hidden mb-8">
              <div className="p-6 border-b border-border flex items-center justify-between">
                <h2 className="font-serif text-2xl font-semibold text-text-dark">购物车商品</h2>
                <button
                  onClick={clearCart}
                  className="text-text-light hover:text-red-500 text-sm font-medium flex items-center"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  清空购物车
                </button>
              </div>

              <div className="divide-y divide-border">
                {items.map((item) => (
                  <div key={item.id} className="p-6 hover:bg-primary-light/10 transition-colors">
                    <div className="flex flex-col sm:flex-row gap-6">
                      {/* Product Image */}
                      <div className="relative w-full sm:w-32 h-32 rounded-xl overflow-hidden flex-shrink-0">
                        <Image
                          src={item.imageUrl}
                          alt={item.name}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, 128px"
                        />
                      </div>

                      {/* Product Info */}
                      <div className="flex-grow">
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                          <div>
                            <h3 className="font-serif text-xl font-semibold text-text-dark mb-2">
                              {item.name}
                            </h3>
                            <div className="flex items-center text-text-light text-sm mb-4">
                              <span>单价: ¥{item.price}</span>
                            </div>
                          </div>
                          
                          <div className="text-right">
                            <div className="text-2xl font-bold text-text-dark mb-4">
                              ¥{item.price * item.quantity}
                            </div>
                          </div>
                        </div>

                        {/* Quantity Controls */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <button
                              onClick={() => handleDecrement(item.id, item.quantity)}
                              className="w-10 h-10 flex items-center justify-center rounded-full bg-primary-light text-primary-dark hover:bg-primary transition-colors"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <input
                              type="number"
                              min="1"
                              value={item.quantity}
                              onChange={(e) => handleQuantityChange(item.id, parseInt(e.target.value) || 1)}
                              className="w-16 text-center text-lg font-medium text-text-dark bg-transparent border-none focus:outline-none"
                            />
                            <button
                              onClick={() => handleIncrement(item.id, item.quantity)}
                              className="w-10 h-10 flex items-center justify-center rounded-full bg-primary-light text-primary-dark hover:bg-primary transition-colors"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                            <span className="ml-4 text-text-light">件</span>
                          </div>

                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="text-text-light hover:text-red-500 flex items-center"
                          >
                            <Trash2 className="w-4 h-4 mr-2" />
                            删除
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Continue Shopping */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/products"
                className="flex items-center justify-center bg-primary-light text-primary-dark px-8 py-4 rounded-full hover:bg-primary transition-colors font-bold text-lg"
              >
                <ChevronLeft className="w-5 h-5 mr-3" />
                继续购物
              </Link>
              <button
                onClick={clearCart}
                className="flex items-center justify-center bg-white text-red-500 px-8 py-4 rounded-full hover:bg-red-50 transition-colors border-2 border-red-300 font-bold text-lg"
              >
                <Trash2 className="w-5 h-5 mr-3" />
                清空购物车
              </button>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-8">
              {/* Summary Card */}
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-border">
                <h3 className="font-serif text-2xl font-semibold text-text-dark mb-6">订单摘要</h3>
                
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between">
                    <span className="text-text-light">商品总数</span>
                    <span className="font-medium text-text-dark">{totalItems} 件</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-light">商品金额</span>
                    <span className="font-medium text-text-dark">¥{totalPrice}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-light">配送费用</span>
                    <span className="font-medium text-text-dark">¥0</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-light">优惠折扣</span>
                    <span className="font-medium text-green-600">-¥0</span>
                  </div>
                  <div className="border-t border-border pt-4 mt-4">
                    <div className="flex justify-between">
                      <span className="text-xl font-bold text-text-dark">总计</span>
                      <span className="text-3xl font-bold text-text-dark">¥{totalPrice}</span>
                    </div>
                  </div>
                </div>

                <button className="w-full flex items-center justify-center bg-primary-dark text-white py-4 rounded-full hover:bg-primary-dark/90 transition-colors font-bold text-lg mb-4 group/button">
                  <CreditCard className="w-6 h-6 mr-3 group-hover/button:scale-110 transition-transform" />
                  前往结算
                </button>
                
                <p className="text-center text-text-light text-sm">
                  点击结算即表示您同意我们的服务条款
                </p>
              </div>

              {/* Delivery Info */}
              <div className="bg-primary-light rounded-2xl p-8">
                <div className="flex items-center mb-6">
                  <Truck className="w-8 h-8 text-primary-dark mr-4" />
                  <div>
                    <h4 className="font-medium text-text-dark">配送信息</h4>
                    <p className="text-sm text-text-light">24小时内送达</p>
                  </div>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-primary-dark rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span className="text-text-dark text-sm">全市范围内免费配送</span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-primary-dark rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span className="text-text-dark text-sm">支持指定时间段配送</span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-primary-dark rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span className="text-text-dark text-sm">配送前客服确认联系</span>
                  </li>
                </ul>
              </div>

              {/* Security Notice */}
              <div className="bg-green-50 rounded-2xl p-6 border border-green-200">
                <h4 className="font-medium text-text-dark mb-3 flex items-center">
                  <svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  安全购物保障
                </h4>
                <p className="text-sm text-text-light">
                  我们使用安全的支付处理系统，您的个人信息和支付信息将受到严格保护。
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}