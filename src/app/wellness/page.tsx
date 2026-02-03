import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ProductCard from '@/components/ProductCard'
import { productManager } from '@/lib/data'

export default function WellnessPage() {
  const wellness = productManager.getByCategory('wellness')

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Wellness</h1>
          <p className="text-gray-600 text-lg">
            Products for overall wellness and healthy lifestyle support.
          </p>
        </div>

        {/* Wellness Goals */}
        <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Choose Your Wellness Goal</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white rounded-lg p-4 text-center hover:shadow-lg transition-shadow cursor-pointer">
              <div className="text-3xl mb-2">😴</div>
              <h3 className="font-semibold text-gray-900">Sleep Support</h3>
              <p className="text-sm text-gray-600 mt-1">Better sleep quality</p>
            </div>
            <div className="bg-white rounded-lg p-4 text-center hover:shadow-lg transition-shadow cursor-pointer">
              <div className="text-3xl mb-2">🧘</div>
              <h3 className="font-semibold text-gray-900">Stress Relief</h3>
              <p className="text-sm text-gray-600 mt-1">Natural stress management</p>
            </div>
            <div className="bg-white rounded-lg p-4 text-center hover:shadow-lg transition-shadow cursor-pointer">
              <div className="text-3xl mb-2">⚡</div>
              <h3 className="font-semibold text-gray-900">Energy Boost</h3>
              <p className="text-sm text-gray-600 mt-1">Natural energy enhancers</p>
            </div>
            <div className="bg-white rounded-lg p-4 text-center hover:shadow-lg transition-shadow cursor-pointer">
              <div className="text-3xl mb-2">⚖️</div>
              <h3 className="font-semibold text-gray-900">Weight Management</h3>
              <p className="text-sm text-gray-600 mt-1">Healthy weight support</p>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {wellness.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>

        {wellness.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No wellness products available at the moment.</p>
          </div>
        )}
      </main>
      
      <Footer />
    </div>
  )
}