import { CheckCircle, Users, Shield, Zap } from "lucide-react";

export default function AboutSection() {
  const features = [
    {
      icon: <Users className="h-8 w-8 text-purple-400" />,
      title: "User-Friendly Interface",
      description: "Intuitive design that makes inventory management simple for everyone on your team.",
    },
    {
      icon: <Shield className="h-8 w-8 text-purple-400" />,
      title: "Secure & Reliable",
      description: "Enterprise-grade security with 99.9% uptime guarantee to keep your data safe.",
    },
    {
      icon: <Zap className="h-8 w-8 text-purple-400" />,
      title: "Real-time Analytics",
      description: "Get instant insights into your business performance with advanced reporting tools.",
    },
  ];

  const benefits = ["Track inventory in real-time", "Generate detailed profit reports", "Automated stock alerts", "Multi-location support", "Export data to Excel", "AI-powered predictions"];

  return (
    <section id="about" className="section-padding relative overflow-hidden pt-20 bg-gray-900 text-white">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-blue-900/10 to-purple-800/20"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 lg:mb-6 text-white text-balance">
            Why Choose <span className="text-purple-400">ERPFlow</span>?
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto text-pretty">
            We understand the challenges of managing inventory and tracking profits. Our solution is designed specifically for growing businesses who need powerful tools without complexity.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center mb-12 lg:mb-16">
          {/* Left - Features */}
          <div>
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-6 lg:mb-8">Built for Modern Businesses</h3>
            <div className="space-y-6 lg:space-y-8">
              {features.map((feature, index) => (
                <div key={index} className="flex gap-3 lg:gap-4">
                  <div className="flex-shrink-0">{feature.icon}</div>
                  <div>
                    <h4 className="text-lg sm:text-xl font-semibold text-white mb-2">{feature.title}</h4>
                    <p className="text-gray-300 leading-relaxed text-sm sm:text-base">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Benefits */}
          <div className="bg-gray-800 rounded-2xl p-6 lg:p-8 shadow-lg border border-gray-700">
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 lg:mb-6">Everything You Need</h3>
            <div className="space-y-3 lg:space-y-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0" />
                  <span className="text-gray-200 text-sm sm:text-base">{benefit}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 lg:mt-8 p-4 bg-gray-700 rounded-lg border border-gray-600">
              <p className="text-xs sm:text-sm text-gray-300 italic">"ERPFlow transformed how we manage our inventory. We've reduced errors by 90% and increased our profit margins significantly."</p>
              <div className="mt-3 text-xs sm:text-sm font-semibold text-white">— Sarah Johnson, CEO of TechStore</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
