export function Hero() {
  return (
    <section className="bg-gradient-to-br from-blue-50 to-blue-100 py-16 sm:py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <div className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">
              ✨ Welcome Bonus Inside
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Get 600% <span className="text-blue-600">Welcome Bonus</span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-600">
              Join thousands of winners and start your journey to success. The most trusted platform with the highest
              rewards.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <button className="bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition font-bold text-lg">
                Sign Up Today
              </button>
              <button className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-lg hover:bg-blue-50 transition font-bold text-lg">
                Learn More
              </button>
            </div>
          </div>

          {/* Right Visual */}
          <div className="hidden md:block">
            <div className="bg-white rounded-2xl p-8 shadow-xl">
              <div className="aspect-square bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
