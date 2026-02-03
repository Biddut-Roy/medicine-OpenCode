import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ProductCard from '@/components/ProductCard'
import { productManager } from '@/lib/data'

export default function VitaminsPage() {
  const vitamins = productManager.getByCategory('vitamins')

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Vitamins</h1>
          <p className="text-gray-600 text-lg">
            Essential vitamins for optimal health and wellness. Support your body with our premium formulations.
          </p>
        </div>

        {/* Category Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="text-2xl mb-3">💊</div>
            <h3 className="font-semibold text-gray-900 mb-2">Complete Formulas</h3>
            <p className="text-gray-600 text-sm">Comprehensive multivitamins with all essential nutrients</p>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="text-2xl mb-3">🌟</div>
            <h3 className="font-semibold text-gray-900 mb-2">High Quality</h3>
            <p className="text-gray-600 text-sm">Premium ingredients with maximum bioavailability</p>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="text-2xl mb-3">✅</div>
            <h3 className="font-semibold text-gray-900 mb-2">Scientifically Backed</h3>
            <p className="text-gray-600 text-sm">Formulated based on latest nutritional research</p>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {vitamins.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>

        {vitamins.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No vitamins available at the moment.</p>
          </div>
        )}
      </main>
      
      <Footer />
    </div>
  )
}