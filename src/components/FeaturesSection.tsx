import { Heart, Brain, Shield, Activity } from 'lucide-react'

interface Feature {
  icon: React.ReactNode
  title: string
  description: string
}

export default function FeaturesSection() {
  const features: Feature[] = [
    {
      icon: <Heart className="h-8 w-8 text-red-500" />,
      title: "Heart Health",
      description: "Support your cardiovascular system with our premium heart health supplements and omega-3 fatty acids."
    },
    {
      icon: <Brain className="h-8 w-8 text-purple-500" />,
      title: "Brain & Memory",
      description: "Enhance cognitive function and memory with our scientifically formulated brain health products."
    },
    {
      icon: <Shield className="h-8 w-8 text-green-500" />,
      title: "Immune Support",
      description: "Boost your natural defenses with vitamins C, D, zinc, and herbal immune support formulas."
    },
    {
      icon: <Activity className="h-8 w-8 text-blue-500" />,
      title: "Energy & Vitality",
      description: "Increase energy levels and combat fatigue with our natural energy-boosting supplements."
    }
  ]

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Shop by Health Goal
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Find exactly what you need by exploring our products organized by health benefits and wellness goals.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="text-center group cursor-pointer"
            >
              <div className="bg-gray-50 rounded-2xl p-8 group-hover:bg-green-50 transition-colors duration-300">
                <div className="flex justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}