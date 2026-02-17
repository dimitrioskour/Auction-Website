import React from 'react'

const WhyChoose = () => {
  return (
    <section className="bg-white py-16 px-6">
  <div className="max-w-5xl mx-auto text-center">
    <h2 className="text-3xl font-bold text-gray-800 mb-6">Why Choose Us</h2>
    <p className="text-gray-600 mb-10 max-w-3xl mx-auto">
      We’re not just another marketplace. We’re a trusted community where quality, transparency, and user experience come first.
    </p>
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
      <div className="bg-gray-50 p-6 rounded-lg shadow hover:shadow-md transition">
        <h3 className="font-semibold text-lg text-gray-800 mb-2">Secure Transactions</h3>
        <p className="text-sm text-gray-600">Your safety is our priority. Every transaction is protected and verified.</p>
      </div>
      <div className="bg-gray-50 p-6 rounded-lg shadow hover:shadow-md transition">
        <h3 className="font-semibold text-lg text-gray-800 mb-2">Verified Sellers</h3>
        <p className="text-sm text-gray-600">We approve every seller manually to ensure quality and trust.</p>
      </div>
      <div className="bg-gray-50 p-6 rounded-lg shadow hover:shadow-md transition">
        <h3 className="font-semibold text-lg text-gray-800 mb-2">Fast & Friendly Support</h3>
        <p className="text-sm text-gray-600">Need help? Our team is here for you — fast, responsive, and human.</p>
      </div>
    </div>
  </div>
</section>

  )
}

export default WhyChoose