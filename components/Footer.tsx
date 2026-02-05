import Link from 'next/link';
import { Flower2, Instagram, Facebook, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    {
      title: '快速链接',
      links: [
        { name: '首页', href: '/' },
        { name: '产品展示', href: '/products' },
        { name: '花艺设计', href: '/design' },
        { name: '关于我们', href: '/about' },
        { name: '联系我们', href: '/contact' },
      ],
    },
    {
      title: '服务项目',
      links: [
        { name: '婚礼花艺', href: '/services/wedding' },
        { name: '活动布置', href: '/services/events' },
        { name: '日常花束', href: '/services/daily' },
        { name: '礼品包装', href: '/services/gift' },
        { name: '企业订购', href: '/services/corporate' },
      ],
    },
    {
      title: '实用信息',
      links: [
        { name: '配送政策', href: '/info/delivery' },
        { name: '隐私政策', href: '/info/privacy' },
        { name: '服务条款', href: '/info/terms' },
        { name: '常见问题', href: '/info/faq' },
        { name: '花材保养', href: '/info/care' },
      ],
    },
  ];

  return (
    <footer className="bg-primary-light border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-4">
               <div className="p-2 bg-background rounded-full shadow-sm">
                <Flower2 className="w-8 h-8 text-primary-dark" />
              </div>
              <div>
                <h3 className="font-serif text-2xl font-semibold text-text-dark">Blooming Elegance</h3>
                <p className="text-sm text-text-light">优雅花店</p>
              </div>
            </div>
            <p className="text-text-light mb-6">
              我们致力于为顾客提供最优雅浪漫的花艺设计和优质花卉，让每一束花都传递真挚的情感。
            </p>
            <div className="flex space-x-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-background rounded-full shadow-sm hover:shadow-md transition-shadow hover:text-primary-dark"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-background rounded-full shadow-sm hover:shadow-md transition-shadow hover:text-primary-dark"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="mailto:info@bloomingelegance.com"
                className="p-2 bg-background rounded-full shadow-sm hover:shadow-md transition-shadow hover:text-primary-dark"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links Sections */}
          {footerLinks.map((section) => (
            <div key={section.title} className="lg:col-span-1">
              <h4 className="font-serif text-lg font-semibold text-text-dark mb-4">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-text-light hover:text-primary-dark transition-colors flex items-center group"
                    >
                      <span className="w-1.5 h-1.5 bg-primary rounded-full opacity-0 group-hover:opacity-100 mr-2 transition-opacity"></span>
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact Section */}
          <div className="lg:col-span-1">
            <h4 className="font-serif text-lg font-semibold text-text-dark mb-4">联系我们</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-primary-dark mt-0.5 flex-shrink-0" />
                <span className="text-text-light">北京市朝阳区花园路123号</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-primary-dark" />
                <a href="tel:+8613812345678" className="text-text-light hover:text-primary-dark transition-colors">
                  +86 138 1234 5678
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-primary-dark" />
                <a
                  href="mailto:info@bloomingelegance.com"
                  className="text-text-light hover:text-primary-dark transition-colors"
                >
                  info@bloomingelegance.com
                </a>
              </li>
            </ul>
            <div className="mt-6 p-4 bg-background rounded-lg shadow-sm">
              <p className="text-sm text-text-dark font-medium mb-2">营业时间</p>
              <p className="text-sm text-text-light">周一至周五: 9:00 - 20:00</p>
              <p className="text-sm text-text-light">周末及节假日: 10:00 - 21:00</p>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-text-light text-sm">
              © {currentYear} Blooming Elegance 优雅花店. 保留所有权利.
            </p>
            <div className="flex items-center space-x-6 mt-4 md:mt-0">
              <Link href="/privacy" className="text-sm text-text-light hover:text-primary-dark transition-colors">
                隐私政策
              </Link>
              <Link href="/terms" className="text-sm text-text-light hover:text-primary-dark transition-colors">
                服务条款
              </Link>
              <Link href="/sitemap" className="text-sm text-text-light hover:text-primary-dark transition-colors">
                网站地图
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;