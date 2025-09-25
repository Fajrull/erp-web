export default function HeroSection() {
  return (
    <section id="home" className="bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 py-20">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6">Everything you need to manage your business</h2>
          <p className="text-xl text-gray-600 mb-12 leading-relaxed">From customer relationships to inventory management, our platform provides all the tools you need to grow your business efficiently.</p>

          <div className="grid md:grid-cols-3 gap-8 mt-16">
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="w-8 h-8 bg-purple-600 rounded"></div>
              </div>
              <h3 className="text-xl font-semibold mb-2">Customer Management</h3>
              <p className="text-gray-600">Track and manage all your customer interactions in one place</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="w-8 h-8 bg-blue-600 rounded"></div>
              </div>
              <h3 className="text-xl font-semibold mb-2">Sales Analytics</h3>
              <p className="text-gray-600">Get insights into your sales performance with detailed analytics</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="w-8 h-8 bg-green-600 rounded"></div>
              </div>
              <h3 className="text-xl font-semibold mb-2">Inventory Control</h3>
              <p className="text-gray-600">Keep track of your inventory levels and automate reordering</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
