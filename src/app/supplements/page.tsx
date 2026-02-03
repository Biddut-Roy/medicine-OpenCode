import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ProductCard from '@/components/ProductCard'
import { productManager } from '@/lib/data'

export default function SupplementsPage() {
  const supplements = productManager.getByCategory('supplements')

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Supplements</h1>
          <p className="text-gray-600 text-lg">
            Targeted supplements to support specific health goals and nutritional needs.
          </p>
        </div>

        {/* Category Features */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="text-2xl mb-3">🐟</div>
            <h3 className="font-semibold text-gray-900 mb-2">Omega-3</h3>
            <p className="text-gray-600 text-sm">Heart and brain health support</p>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="text-2xl mb-3">🦠</div>
            <h3 className="font-semibold text-gray-900 mb-2">Probiotics</h3>
            <p className="text-gray-600 text-sm">Digestive and immune system support</p>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="text-2xl mb-3">💎</div>
            <h3 className="font-semibold text-gray-900 mb-2">Minerals</h3>
            <p className="text-gray-600 text-sm">Essential mineral supplements</p>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="text-2xl mb-3">🌿</div>
            <h3 className="font-semibold text-gray-900 mb-2">Herbal</h3>
            <p className="text-gray-600 text-sm">Natural herbal remedies</p>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {supplements.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>

        {supplements.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No supplements available at the moment.</p>
          </div>
        )}
      </main>
      
      <Footer />
    </div>
  )
}