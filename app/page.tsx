import { ArrowRight, Sparkles, Heart, Shield, Star } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import ServiceCard from '@/components/ServiceCard';
import Link from 'next/link';

export default function Home() {
  const featuredProducts = [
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
  ];

  const services = [
    {
      title: '婚礼花艺',
      description: '专业的婚礼花艺设计与布置，打造浪漫婚礼现场',
      icon: <Heart className="w-8 h-8" />,
      features: ['新娘手捧花', '婚礼现场布置', '宾客桌花'],
      imageUrl: 'https://images.unsplash.com/photo-1464207687429-7505649dae38?w=800&h=600&fit=crop',
    },
    {
      title: '活动布置',
      description: '商务活动、庆典、晚宴等各类活动花艺布置',
      icon: <Sparkles className="w-8 h-8" />,
      features: ['主题设计', '现场执行', '后期维护'],
      imageUrl: 'https://images.unsplash.com/photo-1492684223066-dd23140edf0d?w=800&h=600&fit=crop',
    },
    {
      title: '企业订购',
      description: '为企业提供长期花卉租赁和定期配送服务',
      icon: <Shield className="w-8 h-8" />,
      features: ['月费套餐', '定期更换', '专属客服'],
      imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop',
    },
  ];

  const testimonials = [
    {
      name: '张小姐',
      role: '婚礼客户',
      content: '婚礼的花艺布置太美了，完全符合我的梦想婚礼！花束保持得非常好，服务专业。',
      rating: 5,
    },
    {
      name: '王先生',
      role: '企业客户',
      content: '公司长期订购花卉，员工反馈很好，环境变得温馨舒适，工作效率都提高了。',
      rating: 5,
    },
    {
      name: '李女士',
      role: '节日送礼客户',
      content: '母亲节订购的花束，妈妈非常喜欢，花材新鲜，包装精美，送货准时。',
      rating: 5,
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-romantic-gradient">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5"></div>
        <div className="container mx-auto px-4 py-20 md:py-32 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm text-primary-dark mb-6">
                <Sparkles className="w-4 h-4 mr-2" />
                <span className="text-sm font-medium">专业花艺设计</span>
              </div>
              <h1 className="font-serif text-4xl md:text-6xl font-bold text-text-dark mb-6">
                让每一束花
                <br />
                <span className="text-primary-dark">绽放优雅</span>与浪漫
              </h1>
              <p className="text-xl text-text-light mb-8 max-w-2xl">
                我们致力于为您提供最优质的花卉和最优雅的花艺设计，让每一束花都成为传递情感的完美礼物。
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/products"
                  className="bg-primary-dark text-white px-8 py-4 rounded-full hover:bg-primary transition-all hover:shadow-lg flex items-center justify-center group"
                >
                  <span className="font-medium">浏览产品</span>
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/contact"
                  className="bg-white text-text-dark px-8 py-4 rounded-full hover:bg-primary-light transition-all border border-border hover:border-primary-dark"
                >
                  <span className="font-medium">联系我们</span>
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="relative z-10 bg-white rounded-2xl shadow-2xl p-8 transform rotate-3">
                <div className="aspect-square rounded-xl bg-gradient-to-br from-pink-100 to-purple-100 flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="text-6xl mb-4">💐</div>
                    <h3 className="font-serif text-2xl font-semibold text-text-dark mb-2">精选花束</h3>
                    <p className="text-text-light">每日新鲜送达</p>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 w-64 h-64 bg-accent-light rounded-full opacity-50"></div>
              <div className="absolute -top-6 -left-6 w-48 h-48 bg-secondary-light rounded-full opacity-50"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-text-dark mb-4">
              精选产品
            </h2>
            <p className="text-text-light text-lg max-w-2xl mx-auto">
              我们精选最优质的花卉，为您呈现浪漫与优雅的完美结合
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              href="/products"
              className="inline-flex items-center text-primary-dark hover:text-primary-dark/80 font-medium group"
            >
              查看全部产品
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-primary-light">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-text-dark mb-4">
              专业服务
            </h2>
            <p className="text-text-light text-lg max-w-2xl mx-auto">
              我们提供全方位的花艺服务，满足您的不同需求
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard key={index} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* About Us */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-text-dark mb-6">
                关于 Blooming Elegance
              </h2>
              <div className="space-y-4 text-text-light">
                <p>
                  自2010年成立以来，Blooming Elegance 一直致力于为顾客提供最优雅浪漫的花艺设计和优质花卉。
                </p>
                <p>
                  我们的花艺师团队拥有丰富的经验和专业的技能，能够根据客户需求打造个性化的花艺作品。
                </p>
                <p>
                  我们与全球优质花农合作，确保每一朵花都新鲜美丽，为您带来最完美的花卉体验。
                </p>
              </div>
              <div className="grid grid-cols-2 gap-6 mt-8">
                <div className="bg-primary-light p-4 rounded-xl">
                  <div className="text-2xl font-bold text-primary-dark">10+</div>
                  <div className="text-text-light text-sm">年行业经验</div>
                </div>
                <div className="bg-secondary-light p-4 rounded-xl">
                  <div className="text-2xl font-bold text-text-dark">5000+</div>
                  <div className="text-text-light text-sm">满意客户</div>
                </div>
                <div className="bg-accent-light p-4 rounded-xl">
                  <div className="text-2xl font-bold text-text-dark">100+</div>
                  <div className="text-text-light text-sm">合作企业</div>
                </div>
                <div className="bg-primary-light p-4 rounded-xl">
                  <div className="text-2xl font-bold text-primary-dark">24h</div>
                  <div className="text-text-light text-sm">快速配送</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-primary to-accent rounded-2xl p-8 aspect-square flex items-center justify-center">
                <div className="text-white text-center">
                  <div className="text-8xl mb-6">🌸</div>
                  <h3 className="font-serif text-2xl font-bold mb-2">自然之美</h3>
                  <p className="opacity-90">用心传递每一份情感</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-primary-light">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-text-dark mb-4">
              客户评价
            </h2>
            <p className="text-text-light text-lg max-w-2xl mx-auto">
              听听我们的客户怎么说
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-sm">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-text-light mb-6 italic">"{testimonial.content}"</p>
                <div>
                  <div className="font-medium text-text-dark">{testimonial.name}</div>
                  <div className="text-sm text-text-light">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-accent">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-6">
            准备好为您的特别时刻增添色彩了吗？
          </h2>
          <p className="text-white/90 text-xl mb-8 max-w-2xl mx-auto">
            立即联系我们，让我们为您打造完美的花艺体验
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-white text-primary-dark px-8 py-4 rounded-full hover:bg-white/90 transition-all hover:shadow-lg font-medium"
            >
              立即咨询
            </Link>
            <Link
              href="/products"
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full hover:bg-white/10 transition-all font-medium"
            >
              浏览产品
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
