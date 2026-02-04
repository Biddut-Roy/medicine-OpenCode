'use client'

import { useState, useEffect } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ProductCard from '@/components/ProductCard'

export default function Home() {
  const [isVisible, setIsVisible] = useState(false)
  const [counters, setCounters] = useState({ customers: 0, products: 0, rating: 0, satisfaction: 0 })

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

  useEffect(() => {
    setIsVisible(true)
    
    // Animate counters
    const timer = setTimeout(() => {
      setCounters({
        customers: 50,
        products: 500,
        rating: 4.8,
        satisfaction: 100
      })
    }, 500)
    
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Header />
      
      <main>
        {/* Enhanced Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 py-20 lg:py-32">
          <div className="absolute inset-0 bg-gradient-to-r from-green-400/10 to-emerald-400/10"></div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-6">
                  Transform Your
                  <span className="block text-gray-800">Health Journey</span>
                </h1>
                <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto mb-10 leading-relaxed">
                  Discover premium vitamins, supplements, and wellness products designed to support your optimal health and vitality.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <button 
                    onClick={() => window.location.href = '/shop'}
                    className="group relative px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-semibold rounded-2xl hover:from-green-700 hover:to-emerald-700 transform hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-2xl"
                  >
                    <span className="relative z-10">Shop Now</span>
                    <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 rounded-2xl transition-opacity duration-300"></div>
                  </button>
                  <button 
                    onClick={() => window.location.href = '/track'}
                    className="px-8 py-4 bg-white text-green-600 font-semibold rounded-2xl hover:bg-gray-50 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl border-2 border-green-100"
                  >
                    Track Order
                  </button>
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute top-10 left-10 w-20 h-20 bg-green-200 rounded-full opacity-20 animate-pulse"></div>
              <div className="absolute bottom-10 right-10 w-32 h-32 bg-emerald-200 rounded-full opacity-20 animate-pulse delay-1000"></div>
              <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-teal-200 rounded-full opacity-20 animate-pulse delay-500"></div>
            </div>
          </div>
        </section>

        {/* Enhanced Features Section */}
        <section className="py-20 bg-white relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-green-200 to-transparent"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Why Choose <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">HealthHub</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Experience the difference with our premium quality and exceptional service
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  icon: '🌿',
                  title: 'Natural Ingredients',
                  description: 'Pure, high-quality ingredients sourced from nature',
                  color: 'from-green-400 to-emerald-400'
                },
                {
                  icon: '🔬',
                  title: 'Scientifically Tested',
                  description: 'All products tested for purity and potency',
                  color: 'from-blue-400 to-indigo-400'
                },
                {
                  icon: '🚀',
                  title: 'Fast Shipping',
                  description: 'Free delivery on orders over $50',
                  color: 'from-purple-400 to-pink-400'
                },
                {
                  icon: '💚',
                  title: '100% Satisfaction',
                  description: '30-day money-back guarantee',
                  color: 'from-orange-400 to-red-400'
                }
              ].map((feature, index) => (
                <div 
                  key={index}
                  className={`group relative transform hover:scale-105 transition-all duration-500 delay-${index * 100}`}
                >
                  <div className="bg-white rounded-2xl p-8 border border-gray-100 hover:shadow-2xl transition-all duration-300 h-full">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                      {feature.icon}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Enhanced Featured Products */}
        <section className="py-20 bg-gradient-to-br from-gray-50 to-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Featured Products
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-4">
                Our most popular health and wellness products, trusted by thousands of customers.
              </p>
              <div className="flex justify-center gap-2">
                <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">✨ Premium Quality</span>
                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">⭐ Top Rated</span>
                <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">🚀 Fast Shipping</span>
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {featuredProducts.map((product, index) => (
                <div 
                  key={product.id}
                  className={`transform transition-all duration-700 hover:scale-105 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <ProductCard {...product} />
                </div>
              ))}
            </div>
            
            <div className="text-center mt-16">
              <button 
                onClick={() => window.location.href = '/shop'}
                className="group relative px-10 py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-bold rounded-2xl hover:from-green-700 hover:to-emerald-700 transform hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-2xl text-lg"
              >
                <span className="relative z-10">View All Products</span>
                <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 rounded-2xl transition-opacity duration-300"></div>
              </button>
            </div>
          </div>
        </section>
        
        {/* Enhanced Trust Banner */}
        <section className="relative py-20 bg-gradient-to-br from-green-600 via-emerald-600 to-teal-600 overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-0 left-0 w-full h-full bg-black/10"></div>
            <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
          </div>
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Trusted by <span className="text-yellow-300">50,000+</span> Health-Conscious Customers
              </h3>
              <p className="text-green-100 text-xl max-w-3xl mx-auto leading-relaxed">
                Join thousands of satisfied customers who have transformed their health journey with our premium products and exceptional service.
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { 
                  value: counters.customers, 
                  suffix: 'K+', 
                  label: 'Happy Customers',
                  icon: '😊'
                },
                { 
                  value: counters.products, 
                  suffix: '+', 
                  label: 'Premium Products',
                  icon: '🌟'
                },
                { 
                  value: counters.rating, 
                  suffix: '★', 
                  label: 'Average Rating',
                  icon: '⭐'
                },
                { 
                  value: counters.satisfaction, 
                  suffix: '%', 
                  label: 'Satisfaction',
                  icon: '💚'
                }
              ].map((stat, index) => (
                <div 
                  key={index}
                  className="group text-center transform hover:scale-110 transition-all duration-300"
                >
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 group-hover:bg-white/20 transition-all duration-300">
                    <div className="text-4xl mb-2 group-hover:scale-125 transition-transform duration-300">{stat.icon}</div>
                    <div className="text-4xl md:text-5xl font-bold text-white mb-2 tabular-nums">
                      {stat.value}{stat.suffix}
                    </div>
                    <div className="text-green-100 font-medium">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Ready to Start Your Health Journey?
            </h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Join thousands of satisfied customers who trust HealthHub for their wellness needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => window.location.href = '/shop'}
                className="px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-bold rounded-2xl hover:from-green-700 hover:to-emerald-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Start Shopping
              </button>
              <button 
                onClick={() => window.location.href = '/track'}
                className="px-8 py-4 bg-gray-100 text-gray-800 font-bold rounded-2xl hover:bg-gray-200 transform hover:scale-105 transition-all duration-300 border-2 border-gray-200"
              >
                Track Order
              </button>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  )
}