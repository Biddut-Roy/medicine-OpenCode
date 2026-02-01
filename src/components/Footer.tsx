import Link from 'next/link'
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1">
            <h3 className="text-2xl font-bold text-green-400 mb-4">HealthHub</h3>
            <p className="text-gray-300 mb-4">
              Your trusted source for quality health and wellness products. 
              We're committed to helping you live your healthiest life.
            </p>
            <div className="flex space-x-4">
              <Facebook className="h-5 w-5 text-gray-400 hover:text-green-400 cursor-pointer" />
              <Twitter className="h-5 w-5 text-gray-400 hover:text-green-400 cursor-pointer" />
              <Instagram className="h-5 w-5 text-gray-400 hover:text-green-400 cursor-pointer" />
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-span-1">
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link href="/shop" className="text-gray-300 hover:text-green-400">Shop All</Link></li>
              <li><Link href="/vitamins" className="text-gray-300 hover:text-green-400">Vitamins</Link></li>
              <li><Link href="/supplements" className="text-gray-300 hover:text-green-400">Supplements</Link></li>
              <li><Link href="/wellness" className="text-gray-300 hover:text-green-400">Wellness</Link></li>
              <li><Link href="/deals" className="text-gray-300 hover:text-green-400">Deals</Link></li>
              <li><Link href="/blog" className="text-gray-300 hover:text-green-400">Blog</Link></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div className="col-span-1">
            <h4 className="text-lg font-semibold mb-4">Customer Service</h4>
            <ul className="space-y-2">
              <li><Link href="/contact" className="text-gray-300 hover:text-green-400">Contact Us</Link></li>
              <li><Link href="/shipping" className="text-gray-300 hover:text-green-400">Shipping Info</Link></li>
              <li><Link href="/returns" className="text-gray-300 hover:text-green-400">Returns</Link></li>
              <li><Link href="/faq" className="text-gray-300 hover:text-green-400">FAQ</Link></li>
              <li><Link href="/account" className="text-gray-300 hover:text-green-400">My Account</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-span-1">
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-green-400" />
                <span className="text-gray-300">1-800-HEALTHHUB</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-green-400" />
                <span className="text-gray-300">support@healthhub.com</span>
              </div>
              <div className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 text-green-400 mt-1" />
                <span className="text-gray-300">
                  123 Wellness Street<br />
                  Health City, HC 12345<br />
                  United States
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 HealthHub. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="/privacy" className="text-gray-400 hover:text-green-400 text-sm">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-gray-400 hover:text-green-400 text-sm">
                Terms of Service
              </Link>
              <Link href="/sitemap" className="text-gray-400 hover:text-green-400 text-sm">
                Sitemap
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}