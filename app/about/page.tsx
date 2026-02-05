export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Banner */}
      <div className="bg-romantic-gradient py-20">
        <div className="container mx-auto px-4">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-text-dark text-center mb-6">
            关于我们
          </h1>
          <p className="text-text-light text-xl text-center max-w-2xl mx-auto">
            了解 Blooming Elegance 的故事与理念
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-border">
            <h2 className="font-serif text-3xl font-semibold text-text-dark mb-6">
              Blooming Elegance 优雅花店
            </h2>
            
            <div className="space-y-6 text-text-light">
              <p>
                自2010年成立以来，Blooming Elegance 一直致力于为顾客提供最优雅浪漫的花艺设计和优质花卉。
                我们的名字代表了我们对每一束花的追求：绽放的优雅。
              </p>
              
              <p>
                我们的创始人李小姐是一位有着20年花艺经验的设计师，她坚信每一朵花都有其独特的语言，
                每一束花都应该能够讲述一个美丽的故事。
              </p>
              
              <p>
                我们与全球优质花农建立直接合作关系，确保每一朵花都新鲜美丽。
                从荷兰的郁金香到哥伦比亚的玫瑰，我们精选世界各地的优质花卉，
                为您带来最完美的花卉体验。
              </p>
              
              <div className="bg-primary-light rounded-xl p-6 my-8">
                <h3 className="font-serif text-xl font-semibold text-text-dark mb-4">我们的使命</h3>
                <p className="text-text-dark">
                  通过花艺传递情感，让每一束花都成为连接人心的桥梁，
                  为每一个特别时刻增添色彩与温度。
                </p>
              </div>
              
              <p>
                我们的团队由经验丰富的花艺师组成，每位设计师都经过严格培训，
                能够根据客户需求打造个性化的花艺作品。
                无论是浪漫的婚礼布置，还是温馨的日常花束，
                我们都将用心创作，让您满意。
              </p>
              
              <p>
                感谢您选择 Blooming Elegance。我们期待用花艺为您的生活增添美丽。
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}