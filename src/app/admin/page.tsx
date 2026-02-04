'use client'

import { useState, useEffect, useCallback } from 'react'
import { productManager } from '@/lib/data'
import { Product, Order } from '@/types'
import { useGuestOrder } from '@/context/GuestOrderContext'

export default function AdminPage() {
  const { getAllGuestOrders, updateTrackingStatus } = useGuestOrder()
  const [products, setProducts] = useState(productManager.getAll())
  const [orders, setOrders] = useState<Order[]>([])
  const [activeTab, setActiveTab] = useState<'dashboard' | 'products' | 'tracking'>('dashboard')
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: 0,
    category: 'vitamins',
    rating: 5,
    reviews: 0,
    image: '',
    inStock: true
  })
  const [editingId, setEditingId] = useState<string | null>(null)
  const [stats, setStats] = useState({
    totalOrders: 0,
    pendingOrders: 0,
    completedOrders: 0,
    totalRevenue: 0
  })

  const loadOrders = useCallback(async () => {
    const guestOrders = await getAllGuestOrders()
    setOrders(guestOrders)
    
    const completed = guestOrders.filter(order => order.tracking?.status === 'completed').length
    const pending = guestOrders.filter(order => order.tracking?.status !== 'completed').length
    const revenue = guestOrders.reduce((sum, order) => sum + order.totalAmount, 0)
    
    setStats({
      totalOrders: guestOrders.length,
      pendingOrders: pending,
      completedOrders: completed,
      totalRevenue: revenue
    })
  }, [getAllGuestOrders])

  const handleStatusUpdate = async (trackingNumber: string, status: 'processing' | 'packing' | 'shifting' | 'completed') => {
    await updateTrackingStatus(trackingNumber, status)
    loadOrders()
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    setFormData((prev: typeof formData) => ({
      ...prev,
      [name]: type === 'number' ? parseFloat(value) || 0 : value
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (editingId) {
      productManager.update(editingId, formData)
    } else {
      productManager.create(formData)
    }
    
    setProducts(productManager.getAll())
    setFormData({
      name: '',
      description: '',
      price: 0,
      category: 'vitamins',
      rating: 5,
      reviews: 0,
      image: '',
      inStock: true
    })
    setEditingId(null)
  }

  const handleEdit = (product: Product) => {
    setFormData({
      name: product.name,
      description: product.description,
      price: product.price,
      category: product.category,
      rating: product.rating,
      reviews: product.reviews,
      image: product.image,
      inStock: product.inStock
    })
    setEditingId(product.id)
  }

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this product?')) {
      productManager.delete(id)
      setProducts(productManager.getAll())
    }
  }

  const handleCancel = () => {
    setFormData({
      name: '',
      description: '',
      price: 0,
      category: 'vitamins',
      rating: 5,
      reviews: 0,
      image: '',
      inStock: true
    })
    setEditingId(null)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'processing': return 'from-yellow-400 to-orange-400'
      case 'packing': return 'from-blue-400 to-indigo-400'
      case 'shifting': return 'from-purple-400 to-pink-400'
      case 'completed': return 'from-green-400 to-emerald-400'
      default: return 'from-gray-400 to-gray-500'
    }
  }

  useEffect(() => {
    loadOrders()
  }, [loadOrders])

  const DashboardTab = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100 transform hover:scale-105 transition-all duration-300 hover:shadow-2xl">
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-xl flex items-center justify-center text-2xl">🛒</div>
          <span className="text-3xl font-bold text-gray-900">{stats.totalOrders}</span>
        </div>
        <p className="text-gray-600 font-medium">Total Orders</p>
      </div>
      <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100 transform hover:scale-105 transition-all duration-300 hover:shadow-2xl">
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center text-2xl">⏳</div>
          <span className="text-3xl font-bold text-gray-900">{stats.pendingOrders}</span>
        </div>
        <p className="text-gray-600 font-medium">Pending Orders</p>
      </div>
      <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100 transform hover:scale-105 transition-all duration-300 hover:shadow-2xl">
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center text-2xl">✅</div>
          <span className="text-3xl font-bold text-gray-900">{stats.completedOrders}</span>
        </div>
        <p className="text-gray-600 font-medium">Completed Orders</p>
      </div>
      <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100 transform hover:scale-105 transition-all duration-300 hover:shadow-2xl">
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-500 rounded-xl flex items-center justify-center text-2xl">💰</div>
          <span className="text-3xl font-bold text-gray-900">${stats.totalRevenue.toFixed(0)}</span>
        </div>
        <p className="text-gray-600 font-medium">Total Revenue</p>
      </div>
    </div>
  )

  const TrackingTab = () => (
    <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
      <div className="bg-gradient-to-r from-purple-500 to-pink-500 px-8 py-6">
        <h2 className="text-2xl font-bold text-white">Guest Orders Tracking</h2>
        <p className="text-purple-100 mt-1">Manage and update order statuses</p>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Order Date</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Tracking Number</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">WhatsApp</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Total</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-100">
            {orders.map((order) => (
              <tr key={order.id} className="hover:bg-gray-50 transition-colors duration-200">
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-sm font-medium text-gray-900">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-sm font-mono font-bold text-gray-900 bg-gray-100 px-3 py-1 rounded-xl">
                    {order.tracking?.trackingNumber}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-sm text-gray-600">{order.guestWhatsApp}</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-sm font-bold text-gray-900">
                    ${order.totalAmount.toFixed(2)}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`inline-flex px-3 py-1 text-xs font-bold rounded-full bg-gradient-to-r ${getStatusColor(order.tracking?.status || '')} text-white`}>
                    {order.tracking?.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <select
                    value={order.tracking?.status}
                    onChange={(e) => handleStatusUpdate(order.tracking!.trackingNumber, e.target.value as any)}
                    className="text-sm border-2 border-gray-200 rounded-xl px-3 py-2"
                  >
                    <option value="processing">🔍 Processing</option>
                    <option value="packing">📦 Packing</option>
                    <option value="shifting">🚚 In Transit</option>
                    <option value="completed">✅ Completed</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      
        {orders.length === 0 && (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-2.586z"></path>
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">No guest orders found</h3>
            <p className="text-gray-600">Orders will appear here when customers checkout as guests</p>
          </div>
        )}
      </div>
    </div>
  )

  const ProductsTab = () => (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-1">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
          <div className="bg-gradient-to-r from-green-500 to-emerald-500 px-8 py-6">
            <h2 className="text-2xl font-bold text-white">
              {editingId ? 'Edit Product' : 'Add New Product'}
            </h2>
          </div>
          
          <form onSubmit={handleSubmit} className="p-8">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Product Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows={3}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Price</label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleInputChange}
                    step="0.01"
                    min="0"
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Category</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl"
                  >
                    <option value="vitamins">Vitamins</option>
                    <option value="supplements">Supplements</option>
                    <option value="wellness">Wellness</option>
                  </select>
                </div>
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-3 rounded-2xl font-bold"
                >
                  {editingId ? 'Update Product' : 'Add Product'}
                </button>
                
                {editingId && (
                  <button
                    type="button"
                    onClick={handleCancel}
                    className="px-6 py-3 bg-gray-200 text-gray-700 rounded-2xl font-bold"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </div>
          </form>
        </div>
      </div>

      <div className="lg:col-span-2">
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
          <div className="bg-gradient-to-r from-emerald-500 to-teal-500 px-8 py-6">
            <h2 className="text-2xl font-bold text-white">Products ({products.length})</h2>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Product</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Price</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Rating</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Stock</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-100">
                {products.map((product) => (
                  <tr key={product.id} className="hover:bg-gray-50 transition-colors duration-200">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <img 
                          src={product.image} 
                          alt={product.name}
                          className="w-10 h-10 object-cover rounded-xl mr-3"
                        />
                        <span className="text-sm font-bold text-gray-900">{product.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm font-bold text-gray-900 bg-green-100 px-3 py-1 rounded-xl text-green-800">
                        ${product.price}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <span className="text-yellow-400 mr-1">★</span>
                        <span className="text-sm font-bold text-gray-900">{product.rating}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`text-sm font-bold px-3 py-1 rounded-xl ${
                        product.inStock 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {product.inStock ? 'In Stock' : 'Out of Stock'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleEdit(product)}
                          className="text-blue-600 hover:text-blue-800 text-sm font-bold bg-blue-50 px-3 py-1 rounded-xl"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(product.id)}
                          className="text-red-600 hover:text-red-800 text-sm font-bold bg-red-50 px-3 py-1 rounded-xl"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )

  const QuickActions = () => (
    <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Actions</h2>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <button 
          onClick={() => window.location.href = '/'}
          className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white p-4 rounded-2xl font-bold"
        >
          🏠 View Store
        </button>
        <button 
          onClick={() => window.location.href = '/cart'}
          className="bg-gradient-to-r from-green-500 to-emerald-500 text-white p-4 rounded-2xl font-bold"
        >
          🛒 View Cart
        </button>
        <button 
          onClick={() => window.location.href = '/track'}
          className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-4 rounded-2xl font-bold"
        >
          📊 Track Orders
        </button>
        <button 
          onClick={() => window.location.href = '/shop'}
          className="bg-gradient-to-r from-orange-500 to-red-500 text-white p-4 rounded-2xl font-bold"
        >
          🛍️ Shop All
        </button>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-4">
            Admin Dashboard
          </h1>
          <p className="text-xl text-gray-600">Manage products and track orders</p>
        </div>
        
        <div className="bg-white rounded-3xl shadow-xl mb-8 border border-gray-100">
          <div className="flex border-b border-gray-100">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`flex-1 px-6 py-4 font-semibold text-lg transition-all duration-300 ${
                activeTab === 'dashboard' 
                  ? 'text-green-600 border-b-4 border-green-500 bg-gradient-to-br from-green-50 to-emerald-50' 
                  : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
              }`}
            >
              📊 Dashboard
            </button>
            <button
              onClick={() => setActiveTab('products')}
              className={`flex-1 px-6 py-4 font-semibold text-lg transition-all duration-300 ${
                activeTab === 'products' 
                  ? 'text-green-600 border-b-4 border-green-500 bg-gradient-to-br from-green-50 to-emerald-50' 
                  : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
              }`}
            >
              🛍️ Products ({products.length})
            </button>
            <button
              onClick={() => setActiveTab('tracking')}
              className={`flex-1 px-6 py-4 font-semibold text-lg transition-all duration-300 ${
                activeTab === 'tracking' 
                  ? 'text-green-600 border-b-4 border-green-500 bg-gradient-to-br from-green-50 to-emerald-50' 
                  : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
              }`}
            >
              📦 Order Tracking ({orders.length})
            </button>
          </div>
        </div>

        {activeTab === 'dashboard' && <DashboardTab />}
        {activeTab === 'tracking' && <TrackingTab />}
        {activeTab === 'products' && <ProductsTab />}
        <QuickActions />
      </div>
    </div>
  )
}