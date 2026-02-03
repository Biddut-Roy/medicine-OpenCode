

'use client'

export default function HeroSection() {
  return (
    <section className="bg-gradient-to-br from-green-50 to-blue-50 py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Premium Health & 
              <span className="text-green-600"> Wellness Products</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Discover our curated selection of vitamins, supplements, and wellness products 
              designed to support your healthy lifestyle. All products tested for quality and purity.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
              <button 
                onClick={() => window.location.href = '/shop'}
                className="bg-green-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center justify-center group"
              >
                Shop Now
                <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
              </button>
              <button 
                onClick={() => window.location.href = '/shop'}
                className="bg-white text-green-600 border-2 border-green-600 px-8 py-4 rounded-lg font-semibold hover:bg-green-50 transition-colors"
              >
                View Catalog
              </button>
            </div>
            
            {/* Features */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <span className="text-3xl text-green-600 mb-2 block">🚚</span>
                <p className="text-sm font-semibold text-gray-700">Free Shipping</p>
              </div>
              <div className="text-center">
                <span className="text-3xl text-green-600 mb-2 block">🔬</span>
                <p className="text-sm font-semibold text-gray-700">Quality Tested</p>
              </div>
              <div className="text-center">
                <span className="text-3xl text-green-600 mb-2 block">🏆</span>
                <p className="text-sm font-semibold text-gray-700">Expert Curated</p>
              </div>
              <div className="text-center">
                <span className="text-3xl text-green-600 mb-2 block">✅</span>
                <p className="text-sm font-semibold text-gray-700">100% Genuine</p>
              </div>
            </div>
          </div>
          
          {/* Image */}
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1576086213369-97a306d36557?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
              alt="Health and wellness products"
              className="rounded-2xl shadow-2xl w-full h-auto"
            />
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-lg md:block hidden">
              <div className="flex items-center space-x-3">
                <div className="bg-green-100 p-3 rounded-full">
                  <span className="text-green-600 text-xl">✓</span>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">FDA Approved</p>
                  <p className="text-sm text-gray-600">All products certified</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}