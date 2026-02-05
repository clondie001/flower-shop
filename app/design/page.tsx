export default function DesignPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Banner */}
      <div className="bg-romantic-gradient py-20">
        <div className="container mx-auto px-4">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-text-dark text-center mb-6">
            花艺设计
          </h1>
          <p className="text-text-light text-xl text-center max-w-2xl mx-auto">
            专业花艺设计与定制服务
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-border">
            <h2 className="font-serif text-3xl font-semibold text-text-dark mb-6">
              专业花艺设计服务
            </h2>
            
            <div className="space-y-8">
              <div>
                <h3 className="font-serif text-xl font-semibold text-text-dark mb-4">婚礼花艺设计</h3>
                <p className="text-text-light mb-4">
                  为您的婚礼打造梦幻般的花艺布置。从新娘手捧花到婚礼现场装饰，
                  我们提供全方位的婚礼花艺设计服务。
                </p>
                <ul className="list-disc list-inside text-text-light space-y-2 ml-4">
                  <li>新娘手捧花定制</li>
                  <li>新郎及伴郎胸花</li>
                  <li>婚礼现场鲜花布置</li>
                  <li>宴会桌花设计</li>
                  <li>婚礼拱门装饰</li>
                </ul>
              </div>
              
              <div>
                <h3 className="font-serif text-xl font-semibold text-text-dark mb-4">活动与庆典布置</h3>
                <p className="text-text-light mb-4">
                  为各类活动提供专业花艺布置服务，包括商务会议、公司庆典、
                  生日派对、周年纪念等。
                </p>
                <ul className="list-disc list-inside text-text-light space-y-2 ml-4">
                  <li>主题花艺设计</li>
                  <li>场地鲜花布置</li>
                  <li>桌花与中心装饰</li>
                  <li>迎宾花艺</li>
                  <li>拍照背景装饰</li>
                </ul>
              </div>
              
              <div>
                <h3 className="font-serif text-xl font-semibold text-text-dark mb-4">家居与办公花艺</h3>
                <p className="text-text-light mb-4">
                  为您的家居和办公空间提供定期的鲜花配送服务，
                  让美丽的花卉为您的生活和工作环境增添色彩。
                </p>
                <ul className="list-disc list-inside text-text-light space-y-2 ml-4">
                  <li>每周/每月鲜花配送</li>
                  <li>个性化花艺定制</li>
                  <li>节日特别装饰</li>
                  <li>企业前台花艺</li>
                  <li>会议室花艺布置</li>
                </ul>
              </div>
              
              <div className="bg-primary-light rounded-xl p-6 mt-8">
                <h3 className="font-serif text-xl font-semibold text-text-dark mb-4">设计流程</h3>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-2">
                      <span className="font-bold text-primary-dark">1</span>
                    </div>
                    <p className="text-sm font-medium text-text-dark">需求咨询</p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-2">
                      <span className="font-bold text-primary-dark">2</span>
                    </div>
                    <p className="text-sm font-medium text-text-dark">方案设计</p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-2">
                      <span className="font-bold text-primary-dark">3</span>
                    </div>
                    <p className="text-sm font-medium text-text-dark">确认方案</p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-2">
                      <span className="font-bold text-primary-dark">4</span>
                    </div>
                    <p className="text-sm font-medium text-text-dark">执行布置</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}