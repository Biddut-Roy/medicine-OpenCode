'use client'

import { useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { useCart } from '@/context/CartContext'
import { productManager } from '@/lib/data'
import { Product } from '@/types'

export default function ProductDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { addToCart } = useCart()
  const [quantity, setQuantity] = useState(1)
  const [selectedImage, setSelectedImage] = useState(0)
  
  const product = productManager.getById(params.id as string)

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-12">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h1>
            <p className="text-gray-600 mb-6">Sorry, we couldn't find the product you're looking for.</p>
            <button 
              onClick={() => router.push('/shop')}
              className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
            >
              Back to Shop
            </button>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  const handleAddToCart = () => {
    addToCart(product, quantity)
  }

  const handleQuantityChange = (value: number) => {
    if (value >= 1 && value <= 10) {
      setQuantity(value)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <nav className="flex items-center space-x-2 text-sm text-gray-500 mb-8">
          <button onClick={() => router.push('/')} className="hover:text-green-600">Home</button>
          <span>›</span>
          <button onClick={() => router.push('/shop')} className="hover:text-green-600">Shop</button>
          <span>›</span>
          <button 
            onClick={() => router.push(`/${product.category}`)} 
            className="hover:text-green-600 capitalize"
          >
            {product.category}
          </button>
          <span>›</span>
          <span className="text-gray-900">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Images */}
          <div>
            <div className="mb-4">
              <img 
                src={product.images?.[selectedImage] || product.image}
                alt={product.name}
                className="w-full h-96 object-cover rounded-lg"
              />
            </div>
            {product.images && product.images.length > 1 && (
              <div className="flex space-x-2">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`w-20 h-20 object-cover rounded border-2 ${
                      selectedImage === index ? 'border-green-600' : 'border-gray-200'
                    }`}
                  >
                    <img src={image} alt={`${product.name} ${index + 1}`} className="w-full h-full object-cover rounded" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>
            
            {/* Rating */}
            <div className="flex items-center mb-4">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className={`text-lg ${i < product.rating ? 'text-yellow-400' : 'text-gray-300'}`}>
                    ★
                  </span>
                ))}
              </div>
              <span className="text-gray-600 ml-2">({product.reviews} reviews)</span>
            </div>

            {/* Price */}
            <div className="flex items-center mb-6">
              <span className="text-3xl font-bold text-green-600">${product.price}</span>
              {product.originalPrice && (
                <>
                  <span className="text-xl text-gray-500 line-through ml-3">
                    ${product.originalPrice}
                  </span>
                  <span className="bg-red-500 text-white px-2 py-1 rounded text-sm ml-3">
                    Save ${product.originalPrice - product.price}
                  </span>
                </>
              )}
            </div>

            {/* Description */}
            <p className="text-gray-600 mb-6 leading-relaxed">{product.description}</p>

            {/* Badge */}
            {product.badge && (
              <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium inline-block mb-6">
                {product.badge}
              </div>
            )}

            {/* Quantity and Add to Cart */}
            <div className="flex items-center space-x-4 mb-6">
              <div className="flex items-center border border-gray-300 rounded-lg">
                <button 
                  onClick={() => handleQuantityChange(quantity - 1)}
                  className="px-3 py-2 hover:bg-gray-100 transition-colors"
                >
                  −
                </button>
                <input 
                  type="number" 
                  value={quantity}
                  onChange={(e) => handleQuantityChange(parseInt(e.target.value) || 1)}
                  className="w-16 text-center border-x border-gray-300 py-2"
                  min="1"
                  max="10"
                />
                <button 
                  onClick={() => handleQuantityChange(quantity + 1)}
                  className="px-3 py-2 hover:bg-gray-100 transition-colors"
                >
                  +
                </button>
              </div>
              
              <button 
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-colors ${
                  product.inStock 
                    ? 'bg-green-600 text-white hover:bg-green-700' 
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                {product.inStock ? 'Add to Cart' : 'Out of Stock'}
              </button>
            </div>

            {/* Stock Status */}
            <div className="text-sm mb-6">
              {product.inStock ? (
                <span className="text-green-600">✓ In Stock - Ships within 24 hours</span>
              ) : (
                <span className="text-red-600">✗ Out of Stock</span>
              )}
            </div>

            {/* Features */}
            {product.features && (
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">Key Features</h3>
                <ul className="space-y-2">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-center">
                      <span className="text-green-600 mr-2">✓</span>
                      <span className="text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Benefits */}
            {product.benefits && (
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">Health Benefits</h3>
                <div className="grid grid-cols-2 gap-2">
                  {product.benefits.map((benefit, index) => (
                    <div key={index} className="flex items-center">
                      <span className="text-green-600 mr-2">•</span>
                      <span className="text-gray-600 text-sm">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Tabs Section */}
        <div className="mt-12 bg-white rounded-lg shadow-sm">
          <div className="border-b border-gray-200">
            <div className="flex space-x-8">
              <button className="py-4 px-2 border-b-2 border-green-600 font-medium text-green-600">
                Description
              </button>
              <button className="py-4 px-2 border-b-2 border-transparent font-medium text-gray-500 hover:text-gray-700">
                Ingredients
              </button>
              <button className="py-4 px-2 border-b-2 border-transparent font-medium text-gray-500 hover:text-gray-700">
                Usage
              </button>
              <button className="py-4 px-2 border-b-2 border-transparent font-medium text-gray-500 hover:text-gray-700">
                Reviews
              </button>
            </div>
          </div>

          <div className="p-8">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Product Description</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                {product.description}
              </p>
              
              {product.ingredients && (
                <div className="mt-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Ingredients</h4>
                  <ul className="grid grid-cols-2 gap-2">
                    {product.ingredients.map((ingredient, index) => (
                      <li key={index} className="text-gray-600">• {ingredient}</li>
                    ))}
                  </ul>
                </div>
              )}

              {product.dosage && (
                <div className="mt-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Recommended Dosage</h4>
                  <p className="text-gray-600">{product.dosage}</p>
                </div>
              )}

              {product.warnings && (
                <div className="mt-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Warnings</h4>
                  <ul className="space-y-1">
                    {product.warnings.map((warning, index) => (
                      <li key={index} className="text-red-600">⚠ {warning}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Related Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {productManager.getByCategory(product.category)
              .filter(p => p.id !== product.id)
              .slice(0, 4)
              .map((relatedProduct) => (
                <div key={relatedProduct.id} className="bg-white rounded-lg shadow-sm hover:shadow-lg transition-shadow p-4">
                  <img 
                    src={relatedProduct.image}
                    alt={relatedProduct.name}
                    className="w-full h-40 object-cover rounded mb-4"
                  />
                  <h3 className="font-semibold text-gray-900 mb-2 text-sm">{relatedProduct.name}</h3>
                  <p className="text-green-600 font-bold">${relatedProduct.price}</p>
                  <button 
                    onClick={() => router.push(`/products/${relatedProduct.id}`)}
                    className="w-full bg-green-600 text-white py-2 rounded mt-3 hover:bg-green-700 transition-colors text-sm"
                  >
                    View Product
                  </button>
                </div>
              ))}
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  )
}