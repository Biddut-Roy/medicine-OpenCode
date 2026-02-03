

'use client'

import { useRouter } from 'next/navigation'
import { useCart } from '@/context/CartContext'
import { Product } from '@/types'

interface ProductCardProps extends Omit<Product, 'description' | 'category' | 'inStock' | 'createdAt' | 'updatedAt'> {}

export default function ProductCard({ 
  id, 
  name, 
  price, 
  originalPrice, 
  image, 
  rating, 
  reviews, 
  badge 
}: ProductCardProps) {
  const router = useRouter()
  const { addToCart } = useCart()
  
  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation()
    const product: Product = {
      id, 
      name, 
      price, 
      originalPrice, 
      image, 
      rating, 
      reviews, 
      badge, 
      inStock: true, 
      category: 'vitamins',
      description: '',
      createdAt: new Date(), 
      updatedAt: new Date()
    }
    addToCart(product, 1)
  }
  return (
    <div 
      className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden group cursor-pointer"
      onClick={() => router.push(`/products/${id}`)}
    >
      <div className="relative">
        <img 
          src={image} 
          alt={name}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {badge && (
          <span className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 text-xs font-semibold rounded">
            {badge}
          </span>
        )}
        <button className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition-colors">
          <span className="text-gray-600 hover:text-red-500">❤️</span>
        </button>
      </div>
      
      <div className="p-4">
        <h3 className="font-semibold text-gray-800 mb-2 line-clamp-2">{name}</h3>
        
        <div className="flex items-center mb-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <span key={i} className={`text-lg ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}>
                ★
              </span>
            ))}
          </div>
          <span className="text-sm text-gray-600 ml-2">({reviews})</span>
        </div>
        
        <div className="flex items-center justify-between mb-3">
          <div>
            <span className="text-xl font-bold text-green-600">${price}</span>
            {originalPrice && (
              <span className="text-sm text-gray-500 line-through ml-2">
                ${originalPrice}
              </span>
            )}
          </div>
        </div>
        
        <button 
          onClick={handleAddToCart}
          className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 transition-colors flex items-center justify-center space-x-2"
        >
          <span>🛒</span>
          <span>Add to Cart</span>
        </button>
      </div>
    </div>
  )
}