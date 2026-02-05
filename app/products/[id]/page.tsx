'use client';

import { Heart, ShoppingBag, Star, Truck, Shield, ChevronLeft, Check } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/contexts/CartContext';

// 产品数据 - 与产品页面共享
const allProducts = [
  {
    id: 1,
    name: '浪漫玫瑰礼盒',
    description: '精选红玫瑰与满天星搭配，象征永恒的爱情。每一朵玫瑰都经过精心挑选，确保花瓣饱满、色泽鲜艳。搭配的满天星增添浪漫氛围，是表达爱意的完美选择。',
    longDescription: '这款浪漫玫瑰礼盒是我们最受欢迎的产品之一，采用新鲜采摘的顶级红玫瑰，每朵直径达到8-10厘米。搭配精致满天星和绿叶装饰，包装采用高档礼盒，配有丝带和祝福卡片。适合情人节、纪念日、求婚等特殊场合。',
    price: 299,
    originalPrice: 399,
    category: '节日花束',
    tags: ['热门', '情人节', '爱情', '浪漫'],
    imageUrl: 'https://images.unsplash.com/photo-1518471152220-6b4c391b8a8b?w=800&h=600&fit=crop',
    features: [
      '包含12朵顶级红玫瑰',
      '搭配满天星和绿叶装饰',
      '高档礼盒包装',
      '附赠祝福卡片',
      '保鲜处理，花期7-10天'
    ],
    careInstructions: [
      '每日换水，保持水质清洁',
      '避免阳光直射和高温环境',
      '适当修剪花茎，延长花期',
      '远离水果，防止乙烯加速凋谢'
    ],
    rating: 4.9,
    reviewCount: 128,
  },
  {
    id: 2,
    name: '优雅百合花篮',
    description: '白色百合与绿色植物组合，清新雅致',
    longDescription: '优雅百合花篮采用纯白色百合，象征纯洁与高贵。搭配多种绿色观叶植物，形成清新自然的组合。花篮采用天然藤编材质，既美观又环保，适合家居装饰、乔迁贺礼或探病慰问。',
    price: 399,
    originalPrice: 499,
    category: '庆典花篮',
    tags: ['新品', '庆典', '家居', '礼物'],
    imageUrl: 'https://images.unsplash.com/photo-1519682577862-22b62b24e493?w=800&h=600&fit=crop',
    features: [
      '5朵白色百合',
      '多种观叶植物搭配',
      '天然藤编花篮',
      '附赠养护手册',
      '专业保鲜处理'
    ],
    careInstructions: [
      '保持适当光照，避免强光',
      '定期喷水保持湿度',
      '及时摘除凋谢花朵',
      '避免放置在空调出风口'
    ],
    rating: 4.7,
    reviewCount: 89,
  },
  {
    id: 3,
    name: '春日花艺礼盒',
    description: '多种春季花卉混合，带来春天的气息',
    longDescription: '春日花艺礼盒汇集了当季最新鲜的春季花卉，包括郁金香、洋牡丹、风信子等。色彩明快活泼，仿佛将整个春天装入礼盒中。适合作为生日礼物、节日祝福或给自己的一份春日惊喜。',
    price: 259,
    originalPrice: 329,
    category: '季节限定',
    tags: ['季节', '限定', '春日', '生日'],
    imageUrl: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800&h=600&fit=crop',
    features: [
      '6-8种春季花卉混合',
      '当季新鲜花材',
      '设计感十足的包装',
      '附赠花语说明卡片',
      '保鲜期5-7天'
    ],
    careInstructions: [
      '使用花艺剪刀斜剪花茎',
      '添加适量保鲜剂',
      '避免与成熟水果放置一处',
      '夜间移至较凉爽处'
    ],
    rating: 4.8,
    reviewCount: 76,
  },
  {
    id: 4,
    name: '简约办公桌花',
    description: '小巧精致，适合办公室摆放',
    longDescription: '简约办公桌花专为办公环境设计，尺寸适中不占用过多空间。选用低维护的观叶植物和小型花卉，即使在空调环境下也能保持良好的状态。帮助净化空气，提升工作效率和心情。',
    price: 159,
    originalPrice: 199,
    category: '日常花卉',
    tags: ['办公', '简约', '绿植', '桌面'],
    imageUrl: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=800&h=600&fit=crop',
    features: [
      '3-4种低维护植物',
      '现代简约设计花器',
      '适合办公室环境',
      '附赠简易养护指南',
      '空气净化功能'
    ],
    careInstructions: [
      '每周浇水1-2次',
      '避免过度浇水',
      '适合散射光环境',
      '每月擦拭叶片保持清洁'
    ],
    rating: 4.6,
    reviewCount: 203,
  },
  {
    id: 5,
    name: '豪华婚礼花束',
    description: '专为婚礼设计，包含玫瑰、百合等多种花卉',
    longDescription: '豪华婚礼花束由专业花艺师为新娘特别设计，采用进口玫瑰、百合、兰花等高档花材。根据婚礼主题和婚纱风格进行配色设计，确保与新娘子整体造型完美搭配。提供婚礼前免费咨询和试做服务。',
    price: 599,
    originalPrice: 699,
    category: '婚礼花艺',
    tags: ['婚礼', '豪华', '新娘', '定制'],
    imageUrl: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&h=600&fit=crop',
    features: [
      '进口高档花材',
      '专业花艺师设计',
      '免费婚前咨询',
      '婚礼当天配送',
      '备用花束准备'
    ],
    careInstructions: [
      '婚礼前晚冷藏保存',
      '避免挤压和碰撞',
      '仪式前适量喷水',
      '专人现场维护'
    ],
    rating: 5.0,
    reviewCount: 42,
  },
  {
    id: 6,
    name: '生日惊喜花盒',
    description: '生日专用，色彩鲜艳，充满惊喜',
    longDescription: '生日惊喜花盒采用鲜艳多彩的花卉组合，配以小彩灯和生日装饰，打开瞬间带来惊喜效果。可定制生日祝福语和配色，适合送给朋友、家人或同事，为生日增添欢乐气氛。',
    price: 329,
    originalPrice: 399,
    category: '节日花束',
    tags: ['生日', '惊喜', '礼物', '彩色'],
    imageUrl: 'https://images.unsplash.com/photo-1495147466023-ac5c588e2e94?w=800&h=600&fit=crop',
    features: [
      '多彩花卉组合',
      '内置小彩灯',
      '生日专属装饰',
      '可定制祝福语',
      '惊喜开启设计'
    ],
    careInstructions: [
      '开启后移除装饰物',
      '按照常规鲜花养护',
      '彩灯电池可更换',
      '避免花盒受潮'
    ],
    rating: 4.9,
    reviewCount: 156,
  },
  {
    id: 7,
    name: '商务会议桌花',
    description: '适合商务场合，庄重而不失优雅',
    longDescription: '商务会议桌花专为商务场合设计，造型端庄大气，色彩稳重大方。选用高品质花材和简洁设计，提升会议室的格调和专业感。提供定期更换和维护服务，适合企业长期合作。',
    price: 459,
    originalPrice: 549,
    category: '庆典花篮',
    tags: ['商务', '会议', '企业', '正式'],
    imageUrl: 'https://images.unsplash.com/photo-1574623452334-1e0ac2b3ccb4?w=800&h=600&fit=crop',
    features: [
      '庄重大气设计',
      '高品质耐放花材',
      '适合会议室环境',
      '提供定期更换服务',
      '企业发票可开'
    ],
    careInstructions: [
      '定期专业维护',
      '保持环境通风',
      '避免人员触碰',
      '会议室温度适宜'
    ],
    rating: 4.7,
    reviewCount: 67,
  },
  {
    id: 8,
    name: '感恩节特别花束',
    description: '感恩节特别设计，表达感谢之情',
    longDescription: '感恩节特别花束采用温暖秋色系花卉，如橙色玫瑰、黄色向日葵、红色浆果等，体现感恩节的丰收和感恩主题。适合送给老师、家人、朋友或客户，表达感谢之情。',
    price: 279,
    originalPrice: 349,
    category: '季节限定',
    tags: ['感恩节', '限定', '感谢', '秋季'],
    imageUrl: 'https://images.unsplash.com/photo-1578303504006-4e0b5d4dc75a?w=800&h=600&fit=crop',
    features: [
      '秋色系花材组合',
      '感恩主题装饰',
      '温馨祝福卡片',
      '感恩节特别包装',
      '表达感谢的完美选择'
    ],
    careInstructions: [
      '秋季室内养护',
      '避免暖气直吹',
      '适当延长换水间隔',
      '享受秋季花卉的温暖'
    ],
    rating: 4.8,
    reviewCount: 94,
  },
];

interface ProductDetailPageProps {
  params: {
    id: string;
  };
}

export default function ProductDetailPage({ params }: ProductDetailPageProps) {
  const productId = parseInt(params.id);
  const product = allProducts.find(p => p.id === productId);
  
  if (!product) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-serif text-3xl font-semibold text-text-dark mb-4">产品未找到</h1>
          <p className="text-text-light mb-6">抱歉，您要查找的产品不存在或已下架。</p>
          <Link href="/products" className="inline-flex items-center text-primary-dark hover:text-primary-dark/80">
            <ChevronLeft className="w-4 h-4 mr-2" />
            返回产品列表
          </Link>
        </div>
      </div>
    );
  }

  const { addToCart, isInCart } = useCart();
  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
  const relatedProducts = allProducts.filter(p => p.category === product.category && p.id !== product.id).slice(0, 3);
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
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center text-sm text-text-light">
          <Link href="/" className="hover:text-primary-dark">首页</Link>
          <span className="mx-2">/</span>
          <Link href="/products" className="hover:text-primary-dark">产品</Link>
          <span className="mx-2">/</span>
          <span className="text-text-dark">{product.name}</span>
        </div>
      </div>

      {/* Product Detail */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div>
            <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-lg mb-4">
              <Image
                src={product.imageUrl}
                alt={product.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
              {discount > 0 && (
                <div className="absolute top-4 left-4 bg-primary-dark text-white px-4 py-2 rounded-full text-lg font-bold">
                  -{discount}%
                </div>
              )}
              <button className="absolute top-4 right-4 p-3 bg-white/90 rounded-full hover:bg-white transition-colors shadow-md">
                <Heart className="w-6 h-6 text-text-light hover:text-primary-dark" />
              </button>
            </div>
            
            {/* Product Tags */}
            <div className="flex flex-wrap gap-2">
              {product.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-primary-light text-primary-dark rounded-full text-sm font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>
            <div className="mb-6">
              <span className="text-primary-dark font-medium">{product.category}</span>
              <h1 className="font-serif text-4xl font-bold text-text-dark mt-2 mb-4">{product.name}</h1>
              
              {/* Rating */}
              <div className="flex items-center mb-6">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${i < Math.floor(product.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
                    />
                  ))}
                </div>
                <span className="ml-2 text-text-dark font-medium">{product.rating}</span>
                <span className="ml-1 text-text-light">({product.reviewCount} 条评价)</span>
              </div>
              
              <p className="text-text-dark text-lg leading-relaxed">{product.longDescription}</p>
            </div>

            {/* Price */}
            <div className="mb-8">
              <div className="flex items-center mb-2">
                <span className="font-bold text-4xl text-text-dark">¥{product.price}</span>
                {product.originalPrice > product.price && (
                  <span className="ml-4 text-text-light line-through text-xl">¥{product.originalPrice}</span>
                )}
              </div>
              {discount > 0 && (
                <p className="text-green-600 font-medium">节省 ¥{product.originalPrice - product.price}</p>
              )}
            </div>

            {/* Features */}
            <div className="mb-8">
              <h3 className="font-serif text-xl font-semibold text-text-dark mb-4">产品特点</h3>
              <ul className="space-y-2">
                {product.features.map((feature, index) => (
                  <li key={index} className="flex items-center">
                    <div className="w-2 h-2 bg-primary-dark rounded-full mr-3"></div>
                    <span className="text-text-dark">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Care Instructions */}
            <div className="mb-8">
              <h3 className="font-serif text-xl font-semibold text-text-dark mb-4">养护说明</h3>
              <ul className="space-y-2">
                {product.careInstructions.map((instruction, index) => (
                  <li key={index} className="flex items-center">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                    <span className="text-text-dark">{instruction}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <button
                onClick={handleAddToCart}
                className="flex-1 flex items-center justify-center bg-primary-dark text-white py-4 rounded-full hover:bg-primary-dark/90 transition-colors font-bold text-lg group/button"
              >
                <ShoppingBag className="w-6 h-6 mr-3 group-hover/button:scale-110 transition-transform" />
                {inCart ? '已在购物车' : '立即购买'}
              </button>
              <button
                onClick={handleAddToCart}
                disabled={inCart}
                className={`flex-1 flex items-center justify-center py-4 rounded-full transition-colors font-bold text-lg border-2 ${
                  inCart
                    ? 'bg-green-100 text-green-700 border-green-300 cursor-not-allowed'
                    : 'bg-white text-primary-dark border-primary-dark hover:bg-primary-light'
                }`}
              >
                {inCart ? (
                  <>
                    <Check className="w-6 h-6 mr-3" />
                    已添加
                  </>
                ) : (
                  '加入购物车'
                )}
              </button>
            </div>

            {/* Service Features */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6 bg-primary-light rounded-2xl">
              <div className="flex items-center">
                <Truck className="w-8 h-8 text-primary-dark mr-4" />
                <div>
                  <h4 className="font-medium text-text-dark">快速配送</h4>
                  <p className="text-sm text-text-light">24小时内送达</p>
                </div>
              </div>
              <div className="flex items-center">
                <Shield className="w-8 h-8 text-primary-dark mr-4" />
                <div>
                  <h4 className="font-medium text-text-dark">品质保证</h4>
                  <p className="text-sm text-text-light">新鲜花材保障</p>
                </div>
              </div>
              <div className="flex items-center">
                <Heart className="w-8 h-8 text-primary-dark mr-4" />
                <div>
                  <h4 className="font-medium text-text-dark">满意承诺</h4>
                  <p className="text-sm text-text-light">不满意可退款</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-20">
            <h2 className="font-serif text-3xl font-bold text-text-dark mb-8 text-center">相关产品</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedProducts.map((relatedProduct) => (
                <Link
                  key={relatedProduct.id}
                  href={`/products/${relatedProduct.id}`}
                  className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-border"
                >
                  <div className="relative h-48 w-full overflow-hidden">
                    <Image
                      src={relatedProduct.imageUrl}
                      alt={relatedProduct.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </div>
                  <div className="p-6">
                    <span className="text-sm text-primary-dark font-medium">{relatedProduct.category}</span>
                    <h3 className="font-serif text-xl font-semibold text-text-dark my-2 group-hover:text-primary-dark transition-colors">
                      {relatedProduct.name}
                    </h3>
                    <p className="text-text-light text-sm mb-4 line-clamp-2">{relatedProduct.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xl text-text-dark">¥{relatedProduct.price}</span>
                      <span className="text-primary-dark text-sm font-medium">查看详情</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}