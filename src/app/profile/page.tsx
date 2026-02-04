'use client'

import { useState, useEffect, useCallback } from 'react'
import { useAuth } from '@/context/AuthContext'
import { useGuestOrder } from '@/context/GuestOrderContext'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { Order } from '@/types'

export default function ProfilePage() {
  const { user } = useAuth()
  const { getAllGuestOrders } = useGuestOrder()
  const [allOrders, setAllOrders] = useState<Order[]>([])
  const [isLoading, setIsLoading] = useState(false)

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'processing': return 'from-yellow-400 to-orange-400'
      case 'packing': return 'from-blue-400 to-indigo-400'
      case 'shifting': return 'from-purple-400 to-pink-400'
      case 'completed': return 'from-green-400 to-emerald-400'
      case 'pending': return 'from-gray-400 to-gray-500'
      default: return 'from-gray-400 to-gray-500'
    }
  }

  const loadUserOrders = useCallback(async () => {
    if (!user) return
    
    setIsLoading(true)
    try {
      const guestOrders = await getAllGuestOrders()
      const userOrders = user.phone 
        ? guestOrders.filter(order => order.guestWhatsApp === user.phone)
        : []
      
      const combinedOrders = [
        ...(user.orders || []),
        ...userOrders
      ].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      
      setAllOrders(combinedOrders)
    } catch (error) {
      console.error('Error loading orders:', error)
    } finally {
      setIsLoading(false)
    }
  }, [user, getAllGuestOrders])

  useEffect(() => {
    loadUserOrders()
  }, [loadUserOrders])

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
        <Header />
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="text-center py-16">
            <div className="w-32 h-32 bg-gradient-to-br from-gray-100 to-gray-200 rounded-3xl flex items-center justify-center mx-auto mb-8">
              <svg className="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
              </svg>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Please Log In</h1>
            <p className="text-xl text-gray-600 mb-8 max-w-md mx-auto">You need to be logged in to view your profile and order history</p>
            <button 
              onClick={() => window.location.href = '/auth/login'}
              className="px-10 py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-bold rounded-2xl hover:from-green-700 hover:to-emerald-700 transform hover:scale-105 transition-all duration-300 shadow-xl text-lg"
            >
              Log In
            </button>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-4">
            My Profile
          </h1>
          <p className="text-xl text-gray-600">Manage your account and track your orders</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* User Information */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
              <div className="bg-gradient-to-r from-green-500 to-emerald-500 px-8 py-6">
                <div className="flex items-center">
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mr-4">
                    <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white">Account</h2>
                    <p className="text-green-100">Personal information</p>
                  </div>
                </div>
              </div>
              
              <div className="p-8">
                <div className="text-center mb-8">
                  <div className="w-24 h-24 bg-gradient-to-br from-green-100 to-emerald-100 rounded-3xl flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl font-bold text-green-600">
                      {user.firstName.charAt(0)}{user.lastName.charAt(0)}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">{user.firstName} {user.lastName}</h3>
                  <p className="text-gray-600">{user.email}</p>
                </div>
                
                <div className="space-y-6">
                  <div className="bg-gray-50 rounded-2xl p-4">
                    <p className="text-sm text-gray-600 mb-1">Full Name</p>
                    <p className="font-bold text-gray-900">{user.firstName} {user.lastName}</p>
                  </div>
                  
                  <div className="bg-gray-50 rounded-2xl p-4">
                    <p className="text-sm text-gray-600 mb-1">Email Address</p>
                    <p className="font-bold text-gray-900">{user.email}</p>
                  </div>
                  
                  {user.phone && (
                    <div className="bg-gray-50 rounded-2xl p-4">
                      <p className="text-sm text-gray-600 mb-1">Phone Number</p>
                      <p className="font-bold text-gray-900">{user.phone}</p>
                    </div>
                  )}
                  
                  <div className="bg-gray-50 rounded-2xl p-4">
                    <p className="text-sm text-gray-600 mb-1">Member Since</p>
                    <p className="font-bold text-gray-900">{new Date(user.createdAt).toLocaleDateString('en-US', { 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Address Information */}
            <div className="lg:col-span-1">
              {user.addresses.length > 0 && (
                <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
                  <div className="bg-gradient-to-r from-blue-500 to-indigo-500 px-8 py-6">
                    <div className="flex items-center">
                      <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mr-4">
                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                        </svg>
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold text-white">Shipping Address</h2>
                        <p className="text-blue-100">Default delivery location</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-8">
                    {user.addresses.filter(addr => addr.isDefault).map((address) => (
                      <div key={address.id} className="space-y-3">
                        <div className="bg-gray-50 rounded-2xl p-4">
                          <p className="text-sm text-gray-600 mb-2">Street Address</p>
                          <p className="font-bold text-gray-900">{address.street}</p>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="bg-gray-50 rounded-2xl p-4">
                            <p className="text-sm text-gray-600 mb-1">City</p>
                            <p className="font-bold text-gray-900">{address.city}</p>
                          </div>
                          <div className="bg-gray-50 rounded-2xl p-4">
                            <p className="text-sm text-gray-600 mb-1">State</p>
                            <p className="font-bold text-gray-900">{address.state}</p>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="bg-gray-50 rounded-2xl p-4">
                            <p className="text-sm text-gray-600 mb-1">ZIP Code</p>
                            <p className="font-bold text-gray-900">{address.zipCode}</p>
                          </div>
                          <div className="bg-gray-50 rounded-2xl p-4">
                            <p className="text-sm text-gray-600 mb-1">Country</p>
                            <p className="font-bold text-gray-900">{address.country}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Order History */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
              <div className="bg-gradient-to-r from-purple-500 to-pink-500 px-8 py-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mr-4">
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"></path>
                      </svg>
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-white">Order History</h2>
                      <p className="text-purple-100">{allOrders.length} orders</p>
                    </div>
                  </div>
                  {allOrders.length > 0 && (
                    <button 
                      onClick={() => window.location.href = '/shop'}
                      className="bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-xl hover:bg-white/30 transition-colors duration-300 font-bold text-sm"
                    >
                      + New Order
                    </button>
                  )}
                </div>
              </div>
              
              <div className="p-8 max-h-96 overflow-y-auto">
                {isLoading ? (
                  <div className="text-center py-8">
                    <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-gray-600">Loading orders...</p>
                  </div>
                ) : allOrders.length === 0 ? (
                  <div className="text-center py-8">
                    <div className="w-20 h-20 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
                      </svg>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">No orders yet</h3>
                    <p className="text-gray-600 text-sm mb-4">Start shopping to see your order history here</p>
                    <button 
                      onClick={() => window.location.href = '/shop'}
                      className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-2 rounded-xl hover:from-purple-600 hover:to-pink-600 transform hover:scale-105 transition-all duration-300 shadow-lg font-bold text-sm"
                    >
                      Start Shopping
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {allOrders.map((order, index) => (
                      <div 
                        key={order.id} 
                        className="border border-gray-100 rounded-2xl p-4 hover:shadow-lg transition-all duration-300 hover:border-purple-200"
                        style={{ animationDelay: `${index * 100}ms` }}
                      >
                        <div className="flex justify-between items-start mb-4">
                          <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-2">
                              <h3 className="font-bold text-gray-900 text-lg">
                                Order #{order.id.slice(-6)}
                              </h3>
                              {order.tracking && (
                                <span className={`inline-flex px-2 py-1 text-xs font-bold rounded-full bg-gradient-to-r ${getStatusColor(order.tracking.status)} text-white`}>
                                  {order.tracking.status}
                                </span>
                              )}
                            </div>
                            <p className="text-gray-600 text-sm">
                              {new Date(order.createdAt).toLocaleDateString()}
                            </p>
                            {order.guestWhatsApp && (
                              <p className="text-xs text-purple-600 mt-1 bg-purple-50 inline-block px-2 py-1 rounded-xl">
                                📱 {order.guestWhatsApp}
                              </p>
                            )}
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-gray-900 text-lg">
                              ${order.totalAmount.toFixed(2)}
                            </p>
                          </div>
                        </div>

                        {order.tracking && (
                          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl p-3 mb-4">
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="text-xs font-bold text-blue-900 mb-1">Tracking Number</p>
                                <p className="font-mono text-blue-800 text-sm bg-white px-2 py-1 rounded">{order.tracking.trackingNumber}</p>
                              </div>
                              <button
                                onClick={() => window.location.href = `/track?tracking=${order.tracking?.trackingNumber}`}
                                className="bg-blue-600 text-white px-3 py-1 rounded-xl hover:bg-blue-700 transform hover:scale-110 transition-all duration-300 font-bold text-xs"
                              >
                                Track →
                              </button>
                            </div>
                          </div>
                        )}

                        <div className="space-y-2">
                          {order.items.slice(0, 2).map((item) => (
                            <div key={item.product.id} className="flex justify-between text-sm">
                              <span className="text-gray-600">
                                {item.product.name} x{item.quantity}
                              </span>
                              <span className="font-bold text-gray-900">
                                ${(item.product.price * item.quantity).toFixed(2)}
                              </span>
                            </div>
                          ))}
                          {order.items.length > 2 && (
                            <p className="text-xs text-gray-500 bg-gray-50 inline-block px-2 py-1 rounded-xl">
                              +{order.items.length - 2} more items
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  )
}