'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X, ShoppingCart, User, Search } from 'lucide-react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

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
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="p-2 text-gray-700 hover:text-green-600">
              <Search className="h-5 w-5" />
            </button>
            <button className="p-2 text-gray-700 hover:text-green-600">
              <User className="h-5 w-5" />
            </button>
            <button className="p-2 text-gray-700 hover:text-green-600 relative">
              <ShoppingCart className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 h-4 w-4 bg-green-600 text-white text-xs rounded-full flex items-center justify-center">
                0
              </span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 text-gray-700 hover:text-green-600"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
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
              <div className="flex items-center space-x-4 px-3 py-2">
                <button className="p-2 text-gray-700 hover:text-green-600">
                  <Search className="h-5 w-5" />
                </button>
                <button className="p-2 text-gray-700 hover:text-green-600">
                  <User className="h-5 w-5" />
                </button>
                <button className="p-2 text-gray-700 hover:text-green-600">
                  <ShoppingCart className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}