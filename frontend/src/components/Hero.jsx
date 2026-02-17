import React from 'react'

const Hero = () => {
  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-teal-600 text-white py-20 px-6 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
          Discover Unique Listings
        </h1>
        <p className="text-lg md:text-xl max-w-2xl mx-auto mb-6">
          Buy, sell, and explore items from trusted sellers in our community.
        </p>
        <a
          href="/browse"
          className="inline-block bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold shadow-lg transition"
        >
          Browse All Listings
        </a>
      </section>
    </div>
  )
}

{/*<button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold shadow-lg transition">*/}
export default Hero