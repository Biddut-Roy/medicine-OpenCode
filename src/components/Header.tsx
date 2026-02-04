'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useCart } from '@/context/CartContext'
import { useAuth } from '@/context/AuthContext'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { getTotalItems } = useCart()
  const { user, logout } = useAuth()
  const cartItemsCount = getTotalItems()

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="text-2xl font-bold text-green-600">
              HealthHub
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link href="/shop" className="text-gray-700 hover:text-green-600 transition-colors">
              Shop
            </Link>
            <Link href="/vitamins" className="text-gray-700 hover:text-green-600 transition-colors">
              Vitamins
            </Link>
            <Link href="/supplements" className="text-gray-700 hover:text-green-600 transition-colors">
              Supplements
            </Link>
            <Link href="/wellness" className="text-gray-700 hover:text-green-600 transition-colors">
              Wellness
            </Link>
            <Link href="/about" className="text-gray-700 hover:text-green-600 transition-colors">
              About
            </Link>
            <Link href="/track" className="text-gray-700 hover:text-green-600 transition-colors">
              Track Order
            </Link>
            <Link href="/admin" className="text-gray-700 hover:text-green-600 transition-colors font-medium">
              Admin
            </Link>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="p-2 text-gray-700 hover:text-green-600">
              🔍
            </button>
            <div className="relative group">
              <button className="p-2 text-gray-700 hover:text-green-600">
                👤
              </button>
              {user && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                  <div className="px-4 py-2 text-sm text-gray-700 border-b">
                    <p className="font-medium">{user.firstName} {user.lastName}</p>
                    <p className="text-gray-500">{user.email}</p>
                  </div>
                  <Link href="/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    My Profile
                  </Link>
                  <Link href="/orders" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    My Orders
                  </Link>
                  <button
                    onClick={logout}
                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    Sign Out
                  </button>
                </div>
              )}
              {!user && (
                <Link href="/auth/login" className="text-sm text-green-600 hover:text-green-700">
                  Sign In
                </Link>
              )}
            </div>
            <Link href="/cart" className="p-2 text-gray-700 hover:text-green-600 relative">
              🛒
              <span className="absolute -top-1 -right-1 h-4 w-4 bg-green-600 text-white text-xs rounded-full flex items-center justify-center">
                {cartItemsCount}
              </span>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 text-gray-700 hover:text-green-600"
            >
              {isMenuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <Link href="/shop" className="block px-3 py-2 text-gray-700 hover:text-green-600 hover:bg-gray-50">
                Shop
              </Link>
              <Link href="/vitamins" className="block px-3 py-2 text-gray-700 hover:text-green-600 hover:bg-gray-50">
                Vitamins
              </Link>
              <Link href="/supplements" className="block px-3 py-2 text-gray-700 hover:text-green-600 hover:bg-gray-50">
                Supplements
              </Link>
              <Link href="/wellness" className="block px-3 py-2 text-gray-700 hover:text-green-600 hover:bg-gray-50">
                Wellness
              </Link>
              <Link href="/about" className="block px-3 py-2 text-gray-700 hover:text-green-600 hover:bg-gray-50">
                About
              </Link>
              <Link href="/track" className="block px-3 py-2 text-gray-700 hover:text-green-600 hover:bg-gray-50">
                Track Order
              </Link>
              <Link href="/admin" className="block px-3 py-2 text-gray-700 hover:text-green-600 hover:bg-gray-50 font-medium">
                Admin
              </Link>
              <div className="flex items-center space-x-4 px-3 py-2 border-t pt-4">
                <button className="p-2 text-gray-700 hover:text-green-600">
                  🔍
                </button>
                {user ? (
                  <div className="flex-1">
                    <div className="text-sm text-gray-700 mb-2">
                      <p className="font-medium">{user.firstName} {user.lastName}</p>
                      <p className="text-gray-500">{user.email}</p>
                    </div>
                    <Link href="/profile" className="block px-3 py-1 text-sm text-gray-700 hover:bg-gray-100">
                      My Profile
                    </Link>
                    <Link href="/orders" className="block px-3 py-1 text-sm text-gray-700 hover:bg-gray-100">
                      My Orders
                    </Link>
                    <button
                      onClick={logout}
                      className="block w-full text-left px-3 py-1 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      Sign Out
                    </button>
                  </div>
                ) : (
                  <Link href="/auth/login" className="block px-3 py-1 text-sm text-green-600 hover:text-green-700">
                    Sign In
                  </Link>
                )}
                <Link href="/cart" className="p-2 text-gray-700 hover:text-green-600 relative">
                  🛒
                  <span className="absolute -top-1 -right-1 h-4 w-4 bg-green-600 text-white text-xs rounded-full flex items-center justify-center">
                    {cartItemsCount}
                  </span>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}