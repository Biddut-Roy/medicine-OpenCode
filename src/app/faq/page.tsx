'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

interface FAQ {
  question: string
  answer: string
  category: string
}

const faqs: FAQ[] = [
  {
    category: 'Products',
    question: 'Are your products FDA approved?',
    answer: 'Yes, all our products are manufactured in FDA-registered facilities and follow Good Manufacturing Practices (GMP). Our supplements are classified as dietary supplements and are regulated by the FDA.'
  },
  {
    category: 'Products',
    question: 'What ingredients do you use in your supplements?',
    answer: 'We use only high-quality, science-backed ingredients. All products contain pure, potent ingredients without unnecessary fillers, artificial colors, or preservatives. Each product includes a complete ingredient list on its label and product page.'
  },
  {
    category: 'Products',
    question: 'Are your products suitable for vegetarians/vegans?',
    answer: 'Many of our products are vegetarian-friendly. Look for the "V" symbol on product pages. We clearly label which products are vegan-friendly as well. Each product page specifies the capsule type (gelatin vs vegetable-based).'
  },
  {
    category: 'Orders',
    question: 'How long does shipping take?',
    answer: 'Standard shipping typically takes 5-7 business days. We also offer expedited 2-3 day shipping. Orders placed before 2PM EST usually ship the same day. You\'ll receive tracking information via email once your order ships.'
  },
  {
    category: 'Orders',
    question: 'Do you offer international shipping?',
    answer: 'Currently, we ship within the United States only. We\'re working on expanding to international markets and hope to offer this service soon.'
  },
  {
    category: 'Orders',
    question: 'How can I track my order?',
    answer: 'Once your order ships, you\'ll receive an email with tracking information. You can also track your order by logging into your account and viewing your order history.'
  },
  {
    category: 'Returns',
    question: 'What is your return policy?',
    answer: 'We offer a 30-day money-back guarantee. If you\'re not satisfied with your purchase, return the unused portion within 30 days for a full refund. Contact our customer service team to initiate a return.'
  },
  {
    category: 'Returns',
    question: 'How do I return a product?',
    answer: 'To return a product, contact our customer service team for a return authorization number. Package the product securely and send it to the address provided. We\'ll process your refund within 5-7 business days of receiving the return.'
  },
  {
    category: 'Account',
    question: 'How do I create an account?',
    answer: 'Click "Sign In" then "Create Account" or simply check out as a guest. Creating an account allows you to track orders, save addresses, and enjoy faster checkout.'
  },
  {
    category: 'Account',
    question: 'Is my payment information secure?',
    answer: 'Absolutely. We use industry-standard SSL encryption to protect your payment information. We never store credit card details on our servers. All transactions are processed through secure payment gateways.'
  },
  {
    category: 'Health',
    question: 'Can I take multiple supplements together?',
    answer: 'Many of our supplements can be taken together, but we recommend consulting with your healthcare provider before starting any new supplement regimen, especially if you have existing health conditions or take medications.'
  },
  {
    category: 'Health',
    question: 'Are there any side effects?',
    answer: 'Our products are generally well-tolerated. However, individual responses may vary. Some people may experience mild digestive upset when first starting supplements. Start with recommended doses and consult your healthcare provider if you have concerns.'
  },
  {
    category: 'Health',
    question: 'Should I consult my doctor before taking supplements?',
    answer: 'Yes, we strongly recommend consulting with your healthcare provider before starting any new supplement regimen, especially if you have existing health conditions, are pregnant or nursing, or take medications.'
  }
]

export default function FAQPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [expandedItems, setExpandedItems] = useState<string[]>([])

  const categories = ['All', ...Array.from(new Set(faqs.map(faq => faq.category)))]

  const filteredFAQs = faqs.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'All' || faq.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const toggleExpanded = (question: string) => {
    setExpandedItems(prev => 
      prev.includes(question) 
        ? prev.filter(item => item !== question)
        : [...prev, question]
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h1>
          <p className="text-xl text-gray-600">
            Find answers to common questions about our products and services
          </p>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-2">
                Search FAQ
              </label>
              <input
                type="text"
                id="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Type your question..."
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-600"
              />
            </div>
            
            <div>
              <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
                Category
              </label>
              <select
                id="category"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-600"
              >
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {filteredFAQs.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-lg shadow-sm">
              <div className="text-4xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No results found</h3>
              <p className="text-gray-600">
                Try adjusting your search terms or browsing different categories.
              </p>
            </div>
          ) : (
            filteredFAQs.map((faq, index) => (
              <div key={index} className="bg-white rounded-lg shadow-sm overflow-hidden">
                <button
                  onClick={() => toggleExpanded(faq.question)}
                  className="w-full px-6 py-4 text-left hover:bg-gray-50 transition-colors flex items-center justify-between"
                >
                  <div className="flex-1">
                    <span className="text-lg font-medium text-gray-900">
                      {faq.question}
                    </span>
                    <span className="inline-block ml-3 bg-green-100 text-green-800 px-2 py-1 rounded text-xs font-medium">
                      {faq.category}
                    </span>
                  </div>
                  <span className="ml-4 text-2xl text-gray-400">
                    {expandedItems.includes(faq.question) ? '−' : '+'}
                  </span>
                </button>
                
                {expandedItems.includes(faq.question) && (
                  <div className="px-6 py-4 border-t border-gray-200">
                    <p className="text-gray-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))
          )}
        </div>

        {/* Still Need Help */}
        <div className="mt-12 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Still Need Help?
          </h2>
          <p className="text-gray-600 mb-6">
            Can't find what you're looking for? Our customer service team is here to help!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => window.location.href = '/contact'}
              className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
            >
              Contact Support
            </button>
            <button 
              onClick={() => window.location.href = '/'}
              className="bg-white text-green-600 border border-green-600 px-6 py-3 rounded-lg font-semibold hover:bg-green-50 transition-colors"
            >
              Browse Products
            </button>
          </div>
        </div>

        {/* Quick Links */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow-sm p-6 text-center">
            <div className="text-3xl mb-3">🚚</div>
            <h3 className="font-semibold text-gray-900 mb-2">Shipping Info</h3>
            <p className="text-gray-600 text-sm mb-4">
              Learn about our shipping options and delivery times
            </p>
            <button className="text-green-600 hover:text-green-700 font-medium text-sm">
              Learn More →
            </button>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm p-6 text-center">
            <div className="text-3xl mb-3">🔄</div>
            <h3 className="font-semibold text-gray-900 mb-2">Returns</h3>
            <p className="text-gray-600 text-sm mb-4">
              Easy 30-day return policy on all products
            </p>
            <button className="text-green-600 hover:text-green-700 font-medium text-sm">
              Learn More →
            </button>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm p-6 text-center">
            <div className="text-3xl mb-3">💬</div>
            <h3 className="font-semibold text-gray-900 mb-2">Live Chat</h3>
            <p className="text-gray-600 text-sm mb-4">
              Get instant help from our support team
            </p>
            <button className="text-green-600 hover:text-green-700 font-medium text-sm">
              Start Chat →
            </button>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  )
}