'use client';

import { useState } from 'react';
import { Send, Phone, Mail, MapPin, Clock, CheckCircle } from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setSubmitSuccess(true);
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
    });
    
    // Reset success message after 5 seconds
    setTimeout(() => setSubmitSuccess(false), 5000);
  };

  const contactInfo = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: '电话联系',
      details: ['+86 138 1234 5678', '+86 10 8765 4321'],
      description: '周一至周日 9:00-21:00',
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: '电子邮件',
      details: ['info@bloomingelegance.com', 'sales@bloomingelegance.com'],
      description: '24小时内回复',
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: '门店地址',
      details: ['北京市朝阳区花园路123号', '上海市静安区花艺路456号'],
      description: '营业时间：10:00-20:00',
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: '营业时间',
      details: ['周一至周五：9:00-20:00', '周末及节假日：10:00-21:00'],
      description: '支持预约服务',
    },
  ];

  const subjects = [
    '产品咨询',
    '价格询问',
    '定制需求',
    '投诉建议',
    '合作洽谈',
    '其他',
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Banner */}
      <div className="bg-romantic-gradient py-20">
        <div className="container mx-auto px-4">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-text-dark text-center mb-6">
            联系我们
          </h1>
          <p className="text-text-light text-xl text-center max-w-2xl mx-auto">
            我们随时准备为您提供优质的服务，无论是产品咨询还是定制需求，我们都将用心倾听
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-8">
            {contactInfo.map((info, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-sm border border-border hover:shadow-md transition-shadow">
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-primary-light rounded-xl text-primary-dark">
                    {info.icon}
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-text-dark mb-2">
                      {info.title}
                    </h3>
                    {info.details.map((detail, idx) => (
                      <p key={idx} className="text-text-dark font-medium">
                        {detail}
                      </p>
                    ))}
                    <p className="text-text-light text-sm mt-2">
                      {info.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}

            {/* FAQ Preview */}
            <div className="bg-primary-light rounded-2xl p-6">
              <h3 className="font-serif text-xl font-semibold text-text-dark mb-4">
                常见问题
              </h3>
              <ul className="space-y-3">
                <li>
                  <a href="/faq#delivery" className="text-text-dark hover:text-primary-dark transition-colors flex items-center">
                    <CheckCircle className="w-4 h-4 mr-2 text-green-500" />
                    配送时间和范围？
                  </a>
                </li>
                <li>
                  <a href="/faq#payment" className="text-text-dark hover:text-primary-dark transition-colors flex items-center">
                    <CheckCircle className="w-4 h-4 mr-2 text-green-500" />
                    支持哪些支付方式？
                  </a>
                </li>
                <li>
                  <a href="/faq#custom" className="text-text-dark hover:text-primary-dark transition-colors flex items-center">
                    <CheckCircle className="w-4 h-4 mr-2 text-green-500" />
                    如何定制个性化花束？
                  </a>
                </li>
                <li>
                  <a href="/faq#return" className="text-text-dark hover:text-primary-dark transition-colors flex items-center">
                    <CheckCircle className="w-4 h-4 mr-2 text-green-500" />
                    不满意可以退换吗？
                  </a>
                </li>
              </ul>
              <a
                href="/faq"
                className="inline-block mt-4 text-primary-dark hover:text-primary-dark/80 font-medium"
              >
                查看更多问题 →
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm border border-border overflow-hidden">
              <div className="p-8">
                <h2 className="font-serif text-3xl font-semibold text-text-dark mb-2">
                  发送消息
                </h2>
                <p className="text-text-light mb-8">
                  填写以下表格，我们将尽快与您联系
                </p>

                {submitSuccess && (
                  <div className="mb-6 p-4 bg-green-50 text-green-700 rounded-xl border border-green-200 flex items-center">
                    <CheckCircle className="w-5 h-5 mr-2" />
                    消息已成功发送！我们将在24小时内回复您。
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-text-dark mb-2">
                        姓名 *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-primary-light rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-primary-dark focus:border-transparent"
                        placeholder="请输入您的姓名"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-text-dark mb-2">
                        邮箱 *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-primary-light rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-primary-dark focus:border-transparent"
                        placeholder="example@email.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-text-dark mb-2">
                        联系电话
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-primary-light rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-primary-dark focus:border-transparent"
                        placeholder="138 1234 5678"
                      />
                    </div>
                    <div>
                      <label htmlFor="subject" className="block text-sm font-medium text-text-dark mb-2">
                        咨询主题 *
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-primary-light rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-primary-dark focus:border-transparent"
                      >
                        <option value="">请选择咨询主题</option>
                        {subjects.map((subject) => (
                          <option key={subject} value={subject}>
                            {subject}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-text-dark mb-2">
                      详细内容 *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3 bg-primary-light rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-primary-dark focus:border-transparent resize-none"
                      placeholder="请详细描述您的需求..."
                    />
                  </div>

                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="agreement"
                      required
                      className="w-4 h-4 text-primary-dark bg-primary-light border-border rounded focus:ring-primary-dark focus:ring-2"
                    />
                    <label htmlFor="agreement" className="ml-2 text-sm text-text-light">
                      我同意网站收集我的个人信息用于联系和提供服务
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full md:w-auto bg-primary-dark text-white px-8 py-4 rounded-full hover:bg-primary transition-all hover:shadow-lg flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                        发送中...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5 mr-2" />
                        发送消息
                      </>
                    )}
                  </button>
                </form>
              </div>

              {/* Map Section */}
              <div className="border-t border-border">
                <div className="p-8">
                  <h3 className="font-serif text-2xl font-semibold text-text-dark mb-6">
                    我们的位置
                  </h3>
                  <div className="bg-primary-light rounded-xl p-8 aspect-[2/1] flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-6xl mb-4">🗺️</div>
                      <p className="text-text-dark font-medium">北京市朝阳区花园路123号</p>
                      <p className="text-text-light mt-2">地铁10号线花园桥站A口出，步行500米</p>
                      <button className="mt-4 bg-white text-primary-dark px-6 py-2 rounded-full hover:bg-primary-light transition-colors">
                        查看详细地图
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="mt-8 bg-white rounded-2xl p-8 shadow-sm border border-border">
              <h3 className="font-serif text-2xl font-semibold text-text-dark mb-6">
                关注我们
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <a
                  href="https://weibo.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center p-4 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-100 transition-colors"
                >
                  <div className="text-center">
                    <div className="text-2xl mb-2">🐦</div>
                    <span className="font-medium">新浪微博</span>
                  </div>
                </a>
                <a
                  href="https://weixin.qq.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center p-4 bg-green-50 text-green-600 rounded-xl hover:bg-green-100 transition-colors"
                >
                  <div className="text-center">
                    <div className="text-2xl mb-2">💬</div>
                    <span className="font-medium">微信公众号</span>
                  </div>
                </a>
                <a
                  href="https://xiaohongshu.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center p-4 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 transition-colors"
                >
                  <div className="text-center">
                    <div className="text-2xl mb-2">📕</div>
                    <span className="font-medium">小红书</span>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}