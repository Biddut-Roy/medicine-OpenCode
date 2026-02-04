export interface Product {
  id: string
  name: string
  description: string
  price: number
  originalPrice?: number
  image: string
  images?: string[]
  category: string
  subcategory?: string
  rating: number
  reviews: number
  inStock: boolean
  badge?: string
  features?: string[]
  ingredients?: string[]
  dosage?: string
  warnings?: string[]
  benefits?: string[]
  tags?: string[]
  createdAt: Date
  updatedAt: Date
}

export interface CartItem {
  product: Product
  quantity: number
}

export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  phone?: string
  addresses: Address[]
  orders: Order[]
  createdAt: Date
}

export interface Address {
  id: string
  street: string
  city: string
  state: string
  zipCode: string
  country: string
  isDefault: boolean
}

export interface Tracking {
  id: string
  trackingNumber: string
  status: 'processing' | 'packing' | 'shifting' | 'completed'
  updatedAt: Date
  createdAt: Date
}

export interface Order {
  id: string
  items: CartItem[]
  totalAmount: number
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  shippingAddress: Address
  paymentMethod: string
  createdAt: Date
  estimatedDelivery?: Date
  tracking?: Tracking
  isGuestOrder?: boolean
  guestWhatsApp?: string
}

export interface Category {
  id: string
  name: string
  description: string
  image: string
  subcategories?: Subcategory[]
}

export interface Subcategory {
  id: string
  name: string
  description: string
}

export type CartContextType = {
  cart: CartItem[]
  addToCart: (product: Product, quantity?: number) => void
  removeFromCart: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
  getTotalItems: () => number
  getTotalPrice: () => number
}

export type AuthContextType = {
  user: User | null
  login: (email: string, password: string) => Promise<boolean>
  register: (userData: Omit<User, 'id' | 'createdAt' | 'addresses' | 'orders'> & { password: string }) => Promise<boolean>
  logout: () => void
  updateUser: (userData: Partial<User>) => void
  addAddress: (address: Omit<Address, 'id'>) => void
  updateAddress: (addressId: string, address: Partial<Address>) => void
  deleteAddress: (addressId: string) => void
}