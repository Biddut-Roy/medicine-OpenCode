'use client'

import { useState, useEffect } from 'react'
import { useGuestOrder } from '@/context/GuestOrderContext'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { Order } from '@/types'

interface TrackingStep {
  status: 'processing' | 'packing' | 'shifting' | 'completed'
  label: string
  description: string
  icon: string
  color: string
}

const trackingSteps: TrackingStep[] = [
  {
    status: 'processing',
    label: 'Order Processing',
    description: 'Your order has been received and is being processed',
    icon: '📋',
    color: 'from-yellow-400 to-orange-400'
  },
  {
    status: 'packing',
    label: 'Order Packed',
    description: 'Your items are being carefully packed',
    icon: '📦',
    color: 'from-blue-400 to-indigo-400'
  },
  {
    status: 'shifting',
    label: 'In Transit',
    description: 'Your order is on its way to you',
    icon: '🚚',
    color: 'from-purple-400 to-pink-400'
  },
  {
    status: 'completed',
    label: 'Delivered',
    description: 'Your order has been successfully delivered',
    icon: '✅',
    color: 'from-green-400 to-emerald-400'
  }
]

export default function TrackPage() {
  const { getGuestOrderByTracking } = useGuestOrder()
  const [trackingNumber, setTrackingNumber] = useState('')
  const [order, setOrder] = useState<Order | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [isAnimating, setIsAnimating] = useState(false)

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search)
    const trackingFromUrl = urlParams.get('tracking')
    if (trackingFromUrl) {
      setTrackingNumber(trackingFromUrl)
      handleTrackOrder(trackingFromUrl)
    }
  }, [])

  const handleTrackOrder = async (trackingNumberToTrack?: string) => {
    const trackNumber = trackingNumberToTrack || trackingNumber
    if (!trackNumber.trim()) {
      setError('Please enter a tracking number')
      return
    }

    setLoading(true)
    setError('')
    setIsAnimating(true)

    try {
      const foundOrder = await getGuestOrderByTracking(trackNumber.trim())
      if (foundOrder) {
        setOrder(foundOrder)
      } else {
        setError('No order found with this tracking number')
        setOrder(null)
      }
    } catch {
      setError('Failed to track order. Please try again.')
      setOrder(null)
    } finally {
      setLoading(false)
      setTimeout(() => setIsAnimating(false), 500)
    }
  }

  const currentStepIndex = order?.tracking 
    ? trackingSteps.findIndex(step => step.status === order.tracking!.status)
    : -1

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Header />
      
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-4">
            Track Your Order
          </h1>
          <p className="text-xl text-gray-600">
            Enter your tracking number to get real-time updates on your delivery
          </p>
        </div>
        
        {/* Enhanced Tracking Search */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-100">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <input
                  type="text"
                  value={trackingNumber}
                  onChange={(e) => setTrackingNumber(e.target.value.toUpperCase())}
                  placeholder="Enter your tracking number (e.g., TRK123ABC456)"
                  className="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-green-100 focus:border-green-500 transition-all duration-300 text-lg font-mono"
                  onKeyPress={(e) => e.key === 'Enter' && handleTrackOrder()}
                />
                <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
                  </svg>
                </div>
              </div>
              <button
                onClick={() => handleTrackOrder()}
                disabled={loading}
                className="px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-bold rounded-2xl hover:from-green-700 hover:to-emerald-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:transform-none"
              >
                {loading ? (
                  <div className="flex items-center">
                    <svg className="animate-spin -ml-1 mr-3 h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Tracking...
                  </div>
                ) : (
                  'Track Order'
                )}
              </button>
            </div>
            
            {error && (
              <div className={`mt-4 bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-2xl flex items-center transform transition-all duration-500 ${isAnimating ? 'scale-105' : 'scale-100'}`}>
                <svg className="w-5 h-5 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
                {error}
              </div>
            )}
          </div>
        </div>

        {/* Enhanced Tracking Results */}
        {order && (
          <div className={`space-y-8 transform transition-all duration-700 ${isAnimating ? 'translate-y-10 opacity-0' : 'translate-y-0 opacity-100'}`}>
            {/* Order Summary Card */}
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
              <div className="bg-gradient-to-r from-green-500 to-emerald-500 px-8 py-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">Order Details</h3>
                    <p className="text-green-100">Tracking Number: <span className="font-mono font-bold">{order.tracking?.trackingNumber}</span></p>
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm rounded-2xl px-6 py-3">
                    <p className="text-white font-bold text-lg">${order.totalAmount.toFixed(2)}</p>
                  </div>
                </div>
              </div>
              
              <div className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="bg-gray-50 rounded-2xl p-4">
                    <p className="text-sm text-gray-600 mb-1">Order Date</p>
                    <p className="font-semibold text-gray-900">{new Date(order.createdAt).toLocaleDateString()}</p>
                  </div>
                  <div className="bg-gray-50 rounded-2xl p-4">
                    <p className="text-sm text-gray-600 mb-1">Items</p>
                    <p className="font-semibold text-gray-900">{order.items.reduce((sum, item) => sum + item.quantity, 0)} items</p>
                  </div>
                  <div className="bg-gray-50 rounded-2xl p-4">
                    <p className="text-sm text-gray-600 mb-1">WhatsApp</p>
                    <p className="font-semibold text-gray-900">{order.guestWhatsApp}</p>
                  </div>
                  <div className="bg-gray-50 rounded-2xl p-4">
                    <p className="text-sm text-gray-600 mb-1">Status</p>
                    <span className="inline-flex px-3 py-1 text-sm font-semibold rounded-full bg-gradient-to-r from-green-100 to-emerald-100 text-green-800">
                      {order.tracking?.status}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Enhanced Tracking Progress */}
            <div className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-8">Delivery Progress</h2>
              
              <div className="relative">
                {/* Enhanced Progress Line */}
                <div className="absolute left-8 top-8 bottom-8 w-1.5 bg-gradient-to-b from-green-200 to-green-100 rounded-full"></div>
                
                {/* Enhanced Steps */}
                <div className="space-y-8">
                  {trackingSteps.map((step, index) => {
                    const isActive = index <= currentStepIndex
                    const isCurrent = index === currentStepIndex
                    const isCompleted = index < currentStepIndex
                    
                    return (
                      <div 
                        key={step.status} 
                        className={`relative flex items-start space-x-6 transform transition-all duration-500 hover:scale-102 ${isActive ? 'opacity-100' : 'opacity-40'}`}
                      >
                        {/* Enhanced Step Circle */}
                        <div className={`relative z-10 flex items-center justify-center w-16 h-16 rounded-2xl border-4 transition-all duration-500 ${
                          isCompleted 
                            ? 'bg-gradient-to-br ' + step.color + ' border-white shadow-lg transform scale-110' 
                            : isCurrent 
                            ? 'bg-gradient-to-br ' + step.color + ' border-white shadow-lg animate-pulse'
                            : 'bg-white border-gray-300'
                        }`}>
                          <span className="text-2xl">{step.icon}</span>
                          {isCompleted && (
                            <div className="absolute -top-1 -right-1 w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-md">
                              <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                            </div>
                          )}
                        </div>
                        
                        {/* Enhanced Step Content */}
                        <div className="flex-1 min-w-0">
                          <h3 className={`text-xl font-bold mb-2 ${
                            isActive ? 'text-gray-900' : 'text-gray-400'
                          }`}>
                            {step.label}
                          </h3>
                          <p className={`leading-relaxed ${
                            isActive ? 'text-gray-600' : 'text-gray-400'
                          }`}>
                            {step.description}
                          </p>
                          {isCompleted && (
                            <p className="text-sm text-green-600 mt-3 font-medium">
                              ✨ Completed on {order.tracking?.updatedAt && new Date(order.tracking.updatedAt).toLocaleDateString()}
                            </p>
                          )}
                          {isCurrent && (
                            <div className="mt-3">
                              <span className="inline-flex items-center px-3 py-1 text-sm font-medium rounded-full bg-gradient-to-r from-green-100 to-emerald-100 text-green-800">
                                <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
                                Currently Processing
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* Order Items */}
            <div className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Order Items</h2>
              <div className="space-y-4">
                {order.items.map((item, index) => (
                  <div 
                    key={item.product.id} 
                    className="flex justify-between items-center py-4 border-b last:border-b-0 border-gray-100 transform transition-all duration-300 hover:scale-102"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-green-100 to-emerald-100 rounded-xl flex items-center justify-center text-green-600 font-bold">
                        {index + 1}
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">{item.product.name}</h4>
                        <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
                      </div>
                    </div>
                    <span className="font-bold text-lg text-gray-900">
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Empty State */}
        {!order && !error && !loading && (
          <div className="text-center py-16">
            <div className="w-32 h-32 bg-gradient-to-br from-gray-100 to-gray-200 rounded-3xl flex items-center justify-center mx-auto mb-6">
              <svg className="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 2m0 0l2.553 1.276A1 1 0 0013 4.724V14.056a1 1 0 01-.447.894L10 18m-7-3h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2z"></path>
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">No Tracking Information</h3>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              Enter your tracking number above to see the current status and location of your order.
            </p>
            <div className="inline-flex items-center px-6 py-3 bg-green-50 border border-green-200 rounded-2xl text-green-700">
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
              Track your order in real-time
            </div>
          </div>
        )}
      </main>
      
      <Footer />
    </div>
  )
}