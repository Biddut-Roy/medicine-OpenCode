'use client'

import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-2xl p-12 text-white mb-12">
          <h1 className="text-4xl font-bold mb-4">About HealthHub</h1>
          <p className="text-xl opacity-90 max-w-3xl">
            Your trusted partner in health and wellness since 2020. We're committed to providing premium quality products 
            that support your journey to optimal health.
          </p>
        </div>

        {/* Our Story */}
        <section className="mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                HealthHub was founded with a simple mission: to make high-quality health and wellness products 
                accessible to everyone. We noticed that many people struggled to find reliable, effective supplements 
                that actually delivered on their promises.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                That's why we partnered with nutritionists, doctors, and wellness experts to create a curated 
                collection of products that meet the highest standards of quality, purity, and effectiveness.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Today, we're proud to serve over 50,000 customers who trust us with their health and wellness needs.
              </p>
            </div>
            <div>
              <img 
                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
                alt="Our team"
                className="rounded-2xl shadow-xl w-full"
              />
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-green-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🔬</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Scientific Excellence</h3>
              <p className="text-gray-600">
                All our products are backed by scientific research and formulated by healthcare professionals.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🌱</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Natural Ingredients</h3>
              <p className="text-gray-600">
                We source the finest natural ingredients and avoid artificial additives whenever possible.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">❤️</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Customer Care</h3>
              <p className="text-gray-600">
                Your health is our priority. We're here to support you every step of the way.
              </p>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="bg-green-50 rounded-2xl p-8 mb-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-green-600 mb-2">50K+</div>
              <div className="text-gray-600 font-medium">Happy Customers</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-green-600 mb-2">500+</div>
              <div className="text-gray-600 font-medium">Premium Products</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-green-600 mb-2">4.8★</div>
              <div className="text-gray-600 font-medium">Average Rating</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-green-600 mb-2">100%</div>
              <div className="text-gray-600 font-medium">Satisfaction</div>
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Our Expert Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <img 
                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80"
                alt="Dr. Sarah Chen"
                className="rounded-full w-32 h-32 mx-auto mb-4 object-cover"
              />
              <h3 className="text-xl font-semibold text-gray-900 mb-1">Dr. Sarah Chen</h3>
              <p className="text-gray-600 mb-2">Chief Medical Officer</p>
              <p className="text-sm text-gray-500">Harvard Medical School, 15+ years experience</p>
            </div>
            <div className="text-center">
              <img 
                src="https://images.unsplash.com/photo-1556157382-97eda2d62296?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80"
                alt="Michael Rodriguez"
                className="rounded-full w-32 h-32 mx-auto mb-4 object-cover"
              />
              <h3 className="text-xl font-semibold text-gray-900 mb-1">Michael Rodriguez</h3>
              <p className="text-gray-600 mb-2">Head Nutritionist</p>
              <p className="text-sm text-gray-500">Certified Nutrition Specialist, 12+ years experience</p>
            </div>
            <div className="text-center">
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80"
                alt="Emily Johnson"
                className="rounded-full w-32 h-32 mx-auto mb-4 object-cover"
              />
              <h3 className="text-xl font-semibold text-gray-900 mb-1">Emily Johnson</h3>
              <p className="text-gray-600 mb-2">Wellness Director</p>
              <p className="text-sm text-gray-500">Yoga & Meditation Expert, 10+ years experience</p>
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="bg-gradient-to-r from-green-600 to-blue-600 rounded-2xl p-8 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Have Questions?</h2>
          <p className="text-xl mb-6 opacity-90">
            Our team is here to help you make the best choices for your health journey.
          </p>
          <button 
            onClick={() => window.location.href = '/contact'}
            className="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Contact Us
          </button>
        </section>
      </main>
      
      <Footer />
    </div>
  )
}