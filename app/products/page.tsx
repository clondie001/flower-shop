'use client';

import { Filter, Search, SortAsc, Grid3x3, List } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import { useState } from 'react';

export default function ProductsPage() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', name: '全部产品', count: 24 },
    { id: 'bouquet', name: '花束', count: 8 },
    { id: 'basket', name: '花篮', count: 6 },
    { id: 'vase', name: '瓶花', count: 5 },
    { id: 'seasonal', name: '季节限定', count: 3 },
    { id: 'wedding', name: '婚礼花艺', count: 2 },
  ];

  const filters = [
    { id: 'price-low', name: '价格从低到高' },
    { id: 'price-high', name: '价格从高到低' },
    { id: 'newest', name: '最新上架' },
    { id: 'popular', name: '最受欢迎' },
  ];

  const products = [
    {
      id: 1,
      name: '浪漫玫瑰礼盒',
      description: '精选红玫瑰与满天星搭配，象征永恒的爱情',
      price: 299,
      originalPrice: 399,
      category: '节日花束',
      tags: ['热门', '情人节'],
      imageUrl: 'https://images.unsplash.com/photo-1518471152220-6b4c391b8a8b?w=800&h=600&fit=crop',
    },
    {
      id: 2,
      name: '优雅百合花篮',
      description: '白色百合与绿色植物组合，清新雅致',
      price: 399,
      originalPrice: 499,
      category: '庆典花篮',
      tags: ['新品', '庆典'],
      imageUrl: 'https://images.unsplash.com/photo-1519682577862-22b62b24e493?w=800&h=600&fit=crop',
    },
    {
      id: 3,
      name: '春日花艺礼盒',
      description: '多种春季花卉混合，带来春天的气息',
      price: 259,
      originalPrice: 329,
      category: '季节限定',
      tags: ['季节', '限定'],
      imageUrl: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800&h=600&fit=crop',
    },
    {
      id: 4,
      name: '简约办公桌花',
      description: '小巧精致，适合办公室摆放',
      price: 159,
      originalPrice: 199,
      category: '日常花卉',
      tags: ['办公', '简约'],
      imageUrl: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=800&h=600&fit=crop',
    },
    {
      id: 5,
      name: '豪华婚礼花束',
      description: '专为婚礼设计，包含玫瑰、百合等多种花卉',
      price: 599,
      originalPrice: 699,
      category: '婚礼花艺',
      tags: ['婚礼', '豪华'],
      imageUrl: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&h=600&fit=crop',
    },
    {
      id: 6,
      name: '生日惊喜花盒',
      description: '生日专用，色彩鲜艳，充满惊喜',
      price: 329,
      originalPrice: 399,
      category: '节日花束',
      tags: ['生日', '惊喜'],
      imageUrl: 'https://images.unsplash.com/photo-1495147466023-ac5c588e2e94?w=800&h=600&fit=crop',
    },
    {
      id: 7,
      name: '商务会议桌花',
      description: '适合商务场合，庄重而不失优雅',
      price: 459,
      originalPrice: 549,
      category: '庆典花篮',
      tags: ['商务', '会议'],
      imageUrl: 'https://images.unsplash.com/photo-1574623452334-1e0ac2b3ccb4?w=800&h=600&fit=crop',
    },
    {
      id: 8,
      name: '感恩节特别花束',
      description: '感恩节特别设计，表达感谢之情',
      price: 279,
      originalPrice: 349,
      category: '季节限定',
      tags: ['感恩节', '限定'],
      imageUrl: 'https://images.unsplash.com/photo-1578303504006-4e0b5d4dc75a?w=800&h=600&fit=crop',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Banner */}
      <div className="bg-romantic-gradient py-20">
        <div className="container mx-auto px-4">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-text-dark text-center mb-6">
            产品展示
          </h1>
          <p className="text-text-light text-xl text-center max-w-2xl mx-auto">
            探索我们精心设计的花艺作品，每一束花都蕴含独特的美丽与情感
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar - Categories & Filters */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-8">
              {/* Search */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-border">
                <h3 className="font-serif text-xl font-semibold text-text-dark mb-4">搜索产品</h3>
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-text-light" />
                  <input
                    type="text"
                    placeholder="搜索花束..."
                    className="w-full pl-12 pr-4 py-3 bg-primary-light rounded-full border border-border focus:outline-none focus:ring-2 focus:ring-primary-dark focus:border-transparent"
                  />
                </div>
              </div>

              {/* Categories */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-border">
                <h3 className="font-serif text-xl font-semibold text-text-dark mb-4">产品分类</h3>
                <ul className="space-y-2">
                  {categories.map((category) => (
                    <li key={category.id}>
                      <button
                        onClick={() => setSelectedCategory(category.id)}
                        className={`w-full flex items-center justify-between px-4 py-3 rounded-full transition-colors ${selectedCategory === category.id
                            ? 'bg-primary text-white'
                            : 'hover:bg-primary-light'
                          }`}
                      >
                        <span>{category.name}</span>
                        <span className={`text-sm ${selectedCategory === category.id ? 'text-white/80' : 'text-text-light'}`}>
                          {category.count}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Filters */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-border">
                <h3 className="font-serif text-xl font-semibold text-text-dark mb-4">筛选条件</h3>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm text-text-dark mb-2">价格范围</label>
                    <input
                      type="range"
                      min="0"
                      max="1000"
                      step="10"
                      className="w-full h-2 bg-primary-light rounded-full appearance-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary-dark"
                    />
                    <div className="flex justify-between text-sm text-text-light mt-2">
                      <span>¥0</span>
                      <span>¥1000</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row items-center justify-between mb-8 bg-white rounded-2xl p-6 shadow-sm border border-border">
              <div className="flex items-center space-x-4 mb-4 sm:mb-0">
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-primary-light text-primary-dark' : 'text-text-light hover:text-primary-dark'}`}
                  >
                    <Grid3x3 className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 rounded-lg ${viewMode === 'list' ? 'bg-primary-light text-primary-dark' : 'text-text-light hover:text-primary-dark'}`}
                  >
                    <List className="w-5 h-5" />
                  </button>
                </div>
                <span className="text-text-light">
                  共 {products.length} 个产品
                </span>
              </div>

              <div className="flex items-center space-x-4">
                <div className="flex items-center text-text-light">
                  <SortAsc className="w-4 h-4 mr-2" />
                  <select className="bg-transparent border-none focus:outline-none focus:ring-0">
                    {filters.map((filter) => (
                      <option key={filter.id} value={filter.id}>
                        {filter.name}
                      </option>
                    ))}
                  </select>
                </div>
                <button className="flex items-center text-primary-dark hover:text-primary-dark/80">
                  <Filter className="w-4 h-4 mr-2" />
                  更多筛选
                </button>
              </div>
            </div>

            {/* Products */}
            <div className={viewMode === 'grid'
                ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8'
                : 'space-y-8'
              }>
              {products.map((product) => (
                <div key={product.id} className={viewMode === 'list' ? 'flex bg-white rounded-2xl shadow-sm border border-border overflow-hidden' : ''}>
                  <ProductCard product={product} />
                </div>
              ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-center items-center space-x-2 mt-12">
              <button className="w-10 h-10 flex items-center justify-center rounded-full bg-primary-light text-primary-dark hover:bg-primary">
                1
              </button>
              <button className="w-10 h-10 flex items-center justify-center rounded-full text-text-light hover:bg-primary-light hover:text-primary-dark">
                2
              </button>
              <button className="w-10 h-10 flex items-center justify-center rounded-full text-text-light hover:bg-primary-light hover:text-primary-dark">
                3
              </button>
              <span className="text-text-light mx-2">...</span>
              <button className="w-10 h-10 flex items-center justify-center rounded-full text-text-light hover:bg-primary-light hover:text-primary-dark">
                8
              </button>
              <button className="w-10 h-10 flex items-center justify-center rounded-full text-text-light hover:bg-primary-light hover:text-primary-dark">
                →
              </button>
            </div>

            {/* FAQ Section */}
            <div className="mt-16 bg-primary-light rounded-2xl p-8">
              <h3 className="font-serif text-2xl font-semibold text-text-dark mb-6 text-center">
                常见问题
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-xl p-6">
                  <h4 className="font-medium text-text-dark mb-3">如何订购？</h4>
                  <p className="text-text-light text-sm">
                    您可以直接在线浏览并选择心仪的产品，或通过电话/微信联系我们的人工客服进行订购。
                  </p>
                </div>
                <div className="bg-white rounded-xl p-6">
                  <h4 className="font-medium text-text-dark mb-3">配送范围和时间？</h4>
                  <p className="text-text-light text-sm">
                    我们提供全市配送服务，下单后24小时内送达。特殊时间段可预约配送。
                  </p>
                </div>
                <div className="bg-white rounded-xl p-6">
                  <h4 className="font-medium text-text-dark mb-3">花材新鲜度保证？</h4>
                  <p className="text-text-light text-sm">
                    所有花卉均为每日新鲜采购，确保送到您手中时保持最佳状态。
                  </p>
                </div>
                <div className="bg-white rounded-xl p-6">
                  <h4 className="font-medium text-text-dark mb-3">是否支持定制？</h4>
                  <p className="text-text-light text-sm">
                    支持个性化定制，您可以根据需求选择花材、配色和包装风格。
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}