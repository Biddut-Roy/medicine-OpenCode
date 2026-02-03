'use client'

import Header from '@/components/Header'
import Footer from '@/components/Footer'
import HeroSection from '@/components/HeroSection'
import FeaturesSection from '@/components/FeaturesSection'
import ProductCard from '@/components/ProductCard'

export default function Home() {
  const featuredProducts = [
    {
      id: '1',
      name: 'Premium Multivitamin Complex',
      price: 29.99,
      originalPrice: 39.99,
      image: 'https://images.unsplash.com/photo-1608501078773-4eaaa04f16d9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
      rating: 5,
      reviews: 128,
      badge: 'Best Seller'
    },
    {
      id: '2',
      name: 'Omega-3 Fish Oil 1000mg',
      price: 24.99,
      image: 'https://images.unsplash.com/photo-1550989460-0adf9ea622e2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
      rating: 4,
      reviews: 89
    },
    {
      id: '3',
      name: 'Vitamin D3 + K2',
      price: 19.99,
      originalPrice: 24.99,
      image: 'https://images.unsplash.com/photo-1574393341414-0fd6e9b179aa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
      rating: 5,
      reviews: 156,
      badge: '20% OFF'
    },
    {
      id: '4',
      name: 'Probiotic 50 Billion CFU',
      price: 34.99,
      image: 'https://images.unsplash.com/photo-1607619056574-7b4d1983444f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
      rating: 4,
      reviews: 67
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main>
        <HeroSection />
        <FeaturesSection />
        
        {/* Featured Products Section */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Featured Products
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Our most popular health and wellness products, trusted by thousands of customers.
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>
            
            <div className="text-center mt-12">
              <button 
                onClick={() => window.location.href = '/shop'}
                className="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
              >
                View All Products
              </button>
            </div>
          </div>
        </section>
        
        {/* Trust Banner */}
        <section className="bg-green-600 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-white mb-4">
                Trusted by 50,000+ Health-Conscious Customers
              </h3>
              <p className="text-green-100 text-lg max-w-2xl mx-auto mb-8">
                Join thousands of satisfied customers who have transformed their health journey with our premium products.
              </p>
              <div className="flex flex-wrap justify-center gap-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-white">50K+</div>
                  <div className="text-green-100">Happy Customers</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-white">500+</div>
                  <div className="text-green-100">Products</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-white">4.8★</div>
                  <div className="text-green-100">Average Rating</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-white">100%</div>
                  <div className="text-green-100">Satisfaction</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  )
}
