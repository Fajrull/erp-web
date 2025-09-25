import { Check, Star } from "lucide-react"

export default function PricingSection() {
  const plans = [
    {
      name: "Basic",
      tier: "TIER 1",
      price: "$29",
      period: "/month",
      description: "Perfect for small businesses starting their inventory journey",
      features: [
        "Track incoming inventory",
        "Record outgoing products",
        "Basic profit calculations",
        "Email support",
        "Up to 1,000 products",
      ],
      popular: false,
      buttonText: "Start Basic Plan",
    },
    {
      name: "Business",
      tier: "TIER 2",
      price: "$79",
      period: "/month",
      description: "Ideal for growing businesses that need advanced analytics",
      features: [
        "All Basic features",
        "Advanced profit analytics",
        "Sales performance charts",
        "24/7 priority support",
        "Up to 10,000 products",
        "Multi-location support",
      ],
      popular: true,
      buttonText: "Start Business Plan",
    },
    {
      name: "Entrepreneur",
      tier: "TIER 3",
      price: "$149",
      period: "/month",
      description: "Complete solution for established businesses with advanced needs",
      features: [
        "All Business features",
        "AI-powered profit predictions",
        "Export data to Excel",
        "Custom reporting",
        "Unlimited products",
        "API access",
        "Dedicated account manager",
      ],
      popular: false,
      buttonText: "Start Entrepreneur Plan",
    },
  ]

  return (
    <section id="pricing" className="section-padding bg-gray-900 text-white pb-20 pt-10">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-blue-900/10 to-purple-800/20"></div>
      <div className="container mx-auto px-4 relative z-10">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-white text-balance">
            Choose Your <span className="text-purple-400">Perfect Plan</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto text-pretty">
            Scale your business with our flexible pricing tiers. Start small and upgrade as you grow.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-2xl p-8 border transition-all duration-300 ${plan.popular ? "bg-gray-800 border-purple-500 shadow-2xl scale-105" : "bg-gray-800/50 border-gray-600 hover:shadow-lg hover:bg-gray-800"}`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-purple-600 text-white px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-1">
                    <Star className="h-4 w-4" />
                    Most Popular
                  </div>
                </div>
              )}

              {/* Card Header */}
              <div className="text-center mb-8">
                <div className="text-sm font-semibold mb-2 text-gray-400">{plan.tier}</div>
                <h3 className="text-2xl font-bold mb-2 text-white">{plan.name}</h3>
                <div className="flex items-baseline justify-center gap-1 mb-4">
                  <span className="text-4xl font-bold text-white">{plan.price}</span>
                  <span className="text-lg text-gray-400">{plan.period}</span>
                </div>
                <p className="text-sm text-gray-300">{plan.description}</p>
              </div>

              {/* Features */}
              <div className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-start gap-3">
                    <Check className="h-5 w-5 flex-shrink-0 mt-0.5 text-green-400" />
                    <span className="text-sm text-gray-200">{feature}</span>
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <button
                className={`w-full font-semibold py-3 px-6 rounded-lg transition-colors ${plan.popular ? "bg-purple-600 text-white hover:bg-purple-700" : "bg-white text-gray-900 hover:bg-gray-100"}`}
              >
                {plan.buttonText}
              </button>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="text-center mt-12">
          <p className="text-gray-400 mb-4">All plans include 14-day free trial • No setup fees • Cancel anytime</p>
          <button className="border border-gray-500 text-white hover:bg-gray-800 bg-transparent py-3 px-6 rounded-lg transition-colors">
            Compare All Features
          </button>
        </div>
      </div>
    </section>
  )
}
