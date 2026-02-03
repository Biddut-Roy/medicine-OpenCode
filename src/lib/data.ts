import { Product, Category } from '@/types'

export const products: Product[] = [
  {
    id: '1',
    name: 'Premium Multivitamin Complex',
    description: 'Complete daily nutrition with 30 essential vitamins and minerals. Our premium formula supports energy, immunity, and overall wellness.',
    price: 29.99,
    originalPrice: 39.99,
    image: 'https://images.unsplash.com/photo-1608501078773-4eaaa04f16d9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
    images: [
      'https://images.unsplash.com/photo-1608501078773-4eaaa04f16d9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
      'https://images.unsplash.com/photo-1574393341414-0fd6e9b179aa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80'
    ],
    category: 'vitamins',
    subcategory: 'multivitamins',
    rating: 5,
    reviews: 128,
    inStock: true,
    badge: 'Best Seller',
    features: ['30+ Essential Nutrients', 'Once Daily Formula', 'Easy to Swallow', 'No Artificial Colors'],
    ingredients: ['Vitamin A', 'Vitamin C', 'Vitamin D', 'Vitamin E', 'B-Complex', 'Calcium', 'Magnesium', 'Zinc'],
    dosage: 'Take one tablet daily with food',
    warnings: ['Consult doctor if pregnant', 'Keep out of reach of children'],
    benefits: ['Boosts Energy', 'Supports Immunity', 'Improves Heart Health', 'Enhances Brain Function'],
    tags: ['daily', 'energy', 'immunity', 'multivitamin'],
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-20')
  },
  {
    id: '2',
    name: 'Omega-3 Fish Oil 1000mg',
    description: 'Ultra-pure fish oil with high concentration of EPA and DHA. Supports heart, brain, and joint health.',
    price: 24.99,
    image: 'https://images.unsplash.com/photo-1550989460-0adf9ea622e2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
    category: 'supplements',
    subcategory: 'omega-3',
    rating: 4,
    reviews: 89,
    inStock: true,
    features: ['1000mg EPA/DHA', 'Molecularly Distilled', 'No Fishy Aftertaste', 'Sustainably Sourced'],
    ingredients: ['Fish Oil', 'EPA', 'DHA', 'Vitamin E'],
    dosage: 'Take 2 softgels daily with meals',
    warnings: ['Consult doctor if on blood thinners'],
    benefits: ['Heart Health', 'Brain Function', 'Joint Support', 'Reduces Inflammation'],
    tags: ['heart', 'brain', 'joints', 'omega'],
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-18')
  },
  {
    id: '3',
    name: 'Vitamin D3 + K2',
    description: 'Powerful combination for bone and cardiovascular health. Vitamin D3 improves calcium absorption while K2 directs it to bones.',
    price: 19.99,
    originalPrice: 24.99,
    image: 'https://images.unsplash.com/photo-1574393341414-0fd6e9b179aa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
    category: 'vitamins',
    subcategory: 'vitamin-d',
    rating: 5,
    reviews: 156,
    inStock: true,
    badge: '20% OFF',
    features: ['5000 IU D3', '100mcg K2', 'Enhanced Absorption', 'Once Daily'],
    ingredients: ['Vitamin D3', 'Vitamin K2', 'Olive Oil'],
    dosage: 'Take 1 capsule daily with meal',
    warnings: ['Consult doctor if pregnant'],
    benefits: ['Bone Health', 'Heart Health', 'Immune Support', 'Mood Enhancement'],
    tags: ['bones', 'heart', 'immunity', 'vitamin-d'],
    createdAt: new Date('2024-01-12'),
    updatedAt: new Date('2024-01-22')
  },
  {
    id: '4',
    name: 'Probiotic 50 Billion CFU',
    description: 'High-potency probiotic with 10 different strains for optimal digestive health and immune support.',
    price: 34.99,
    image: 'https://images.unsplash.com/photo-1607619056574-7b4d1983444f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
    category: 'supplements',
    subcategory: 'probiotics',
    rating: 4,
    reviews: 67,
    inStock: true,
    features: ['50 Billion CFU', '10 Strains', 'Delayed Release', 'Shelf Stable'],
    ingredients: ['Lactobacillus Acidophilus', 'Bifidobacterium Lactis', 'Prebiotic Fiber'],
    dosage: 'Take 1 capsule daily',
    warnings: ['Store in cool, dry place'],
    benefits: ['Digestive Health', 'Immune Support', 'Regular Bowel Movements', 'Reduced Bloating'],
    tags: ['digestion', 'immunity', 'gut-health', 'probiotic'],
    createdAt: new Date('2024-01-08'),
    updatedAt: new Date('2024-01-25')
  },
  {
    id: '5',
    name: 'CoQ10 200mg',
    description: 'High-potency CoQ10 for heart health, energy production, and antioxidant support.',
    price: 42.99,
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
    category: 'supplements',
    subcategory: 'antioxidants',
    rating: 5,
    reviews: 94,
    inStock: true,
    badge: 'Premium',
    features: ['200mg CoQ10', 'Enhanced Absorption', 'Antioxidant', 'Heart Health'],
    ingredients: ['Coenzyme Q10', 'Rice Bran Oil', 'Gelatin'],
    dosage: 'Take 1 softgel daily with food',
    warnings: ['Consult doctor if pregnant or nursing'],
    benefits: ['Heart Health', 'Energy Production', 'Antioxidant Support', 'Gum Health'],
    tags: ['heart', 'energy', 'antioxidant', 'coq10'],
    createdAt: new Date('2024-01-20'),
    updatedAt: new Date('2024-01-28')
  },
  {
    id: '6',
    name: 'Magnesium Glycinate 400mg',
    description: 'Highly bioavailable magnesium for muscle relaxation, better sleep, and stress reduction.',
    price: 28.99,
    image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
    category: 'supplements',
    subcategory: 'minerals',
    rating: 4,
    reviews: 112,
    inStock: true,
    features: ['400mg Magnesium', 'Glycinate Form', 'High Absorption', 'Non-Laxative'],
    ingredients: ['Magnesium Glycinate', 'Vegetable Capsule'],
    dosage: 'Take 2 capsules before bed',
    warnings: ['May cause drowsiness'],
    benefits: ['Better Sleep', 'Muscle Relaxation', 'Stress Reduction', 'Heart Health'],
    tags: ['sleep', 'muscles', 'stress', 'magnesium'],
    createdAt: new Date('2024-01-14'),
    updatedAt: new Date('2024-01-26')
  },
  {
    id: '7',
    name: 'Turmeric Curcumin 95%',
    description: 'Potent anti-inflammatory formula with 95% curcuminoids and black pepper extract for enhanced absorption.',
    price: 22.99,
    image: 'https://images.unsplash.com/photo-1589347662216-09ec5d7b5b24?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
    category: 'supplements',
    subcategory: 'herbal',
    rating: 4,
    reviews: 78,
    inStock: true,
    features: ['95% Curcuminoids', 'Black Pepper Extract', 'Anti-inflammatory', 'Joint Support'],
    ingredients: ['Turmeric Extract', 'Black Pepper Extract', 'Vegetable Capsule'],
    dosage: 'Take 1 capsule twice daily',
    warnings: ['May interact with blood thinners'],
    benefits: ['Joint Health', 'Reduced Inflammation', 'Antioxidant', 'Brain Support'],
    tags: ['joints', 'inflammation', 'turmeric', 'antioxidant'],
    createdAt: new Date('2024-01-16'),
    updatedAt: new Date('2024-01-27')
  },
  {
    id: '8',
    name: 'B-Complex Energy Formula',
    description: 'Complete B-vitamin complex for energy metabolism, stress management, and nervous system support.',
    price: 18.99,
    image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
    category: 'vitamins',
    subcategory: 'b-vitamins',
    rating: 4,
    reviews: 145,
    inStock: true,
    features: ['Complete B-Complex', 'Energy Support', 'Stress Management', 'Vegetarian'],
    ingredients: ['B1, B2, B3, B5, B6, B7, B9, B12', 'Vitamin C', 'Vegetable Capsule'],
    dosage: 'Take 1 tablet daily with breakfast',
    warnings: ['May cause urine color change'],
    benefits: ['Energy Boost', 'Stress Reduction', 'Better Mood', 'Nerve Support'],
    tags: ['energy', 'stress', 'b-vitamins', 'mood'],
    createdAt: new Date('2024-01-11'),
    updatedAt: new Date('2024-01-24')
  }
]

export const categories: Category[] = [
  {
    id: 'vitamins',
    name: 'Vitamins',
    description: 'Essential vitamins for optimal health and wellness',
    image: 'https://images.unsplash.com/photo-1574393341414-0fd6e9b179aa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
    subcategories: [
      { id: 'multivitamins', name: 'Multivitamins', description: 'Complete daily nutritional support' },
      { id: 'vitamin-c', name: 'Vitamin C', description: 'Immune system support' },
      { id: 'vitamin-d', name: 'Vitamin D', description: 'Bone and immune health' },
      { id: 'b-vitamins', name: 'B Vitamins', description: 'Energy and metabolism' }
    ]
  },
  {
    id: 'supplements',
    name: 'Supplements',
    description: 'Targeted supplements for specific health needs',
    image: 'https://images.unsplash.com/photo-1550989460-0adf9ea622e2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
    subcategories: [
      { id: 'omega-3', name: 'Omega-3', description: 'Heart and brain health' },
      { id: 'probiotics', name: 'Probiotics', description: 'Digestive health support' },
      { id: 'minerals', name: 'Minerals', description: 'Essential mineral supplements' },
      { id: 'antioxidants', name: 'Antioxidants', description: 'Cellular protection' },
      { id: 'herbal', name: 'Herbal', description: 'Natural herbal remedies' }
    ]
  },
  {
    id: 'wellness',
    name: 'Wellness',
    description: 'Products for overall wellness and healthy lifestyle',
    image: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
    subcategories: [
      { id: 'sleep', name: 'Sleep Support', description: 'Better sleep quality' },
      { id: 'stress', name: 'Stress Management', description: 'Natural stress relief' },
      { id: 'energy', name: 'Energy Boost', description: 'Natural energy enhancers' },
      { id: 'weight', name: 'Weight Management', description: 'Healthy weight support' }
    ]
  }
]

// CRUD Operations
export const productManager = {
  // Read operations
  getAll: () => products,
  getById: (id: string) => products.find(p => p.id === id),
  getByCategory: (category: string) => products.filter(p => p.category === category),
  getBySubcategory: (subcategory: string) => products.filter(p => p.subcategory === subcategory),
  search: (query: string) => {
    const lowerQuery = query.toLowerCase()
    return products.filter(p => 
      p.name.toLowerCase().includes(lowerQuery) ||
      p.description.toLowerCase().includes(lowerQuery) ||
      p.tags?.some(tag => tag.toLowerCase().includes(lowerQuery))
    )
  },
  filterByPrice: (min: number, max: number) => 
    products.filter(p => p.price >= min && p.price <= max),
  filterByRating: (minRating: number) => 
    products.filter(p => p.rating >= minRating),

  // Create/Update/Delete operations (in-memory for demo)
  create: (product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newProduct: Product = {
      ...product,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date()
    }
    products.push(newProduct)
    return newProduct
  },
  update: (id: string, updates: Partial<Product>) => {
    const index = products.findIndex(p => p.id === id)
    if (index !== -1) {
      products[index] = { ...products[index], ...updates, updatedAt: new Date() }
      return products[index]
    }
    return null
  },
  delete: (id: string) => {
    const index = products.findIndex(p => p.id === id)
    if (index !== -1) {
      const deleted = products.splice(index, 1)[0]
      return deleted
    }
    return null
  }
}

export const categoryManager = {
  getAll: () => categories,
  getById: (id: string) => categories.find(c => c.id === id),
  getSubcategories: (categoryId: string) => {
    const category = categories.find(c => c.id === categoryId)
    return category?.subcategories || []
  }
}