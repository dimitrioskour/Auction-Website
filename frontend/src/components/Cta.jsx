import React from 'react'

const Cta = () => {
  return (
    <section className="bg-gradient-to-r from-teal-600 to-blue-900 text-white py-20 px-6 text-center">
      <h2 className="text-4xl font-bold mb-4">Ready to explore something new?</h2>
      <p className="text-lg mb-6 max-w-xl mx-auto">
        Join thousands of users discovering unique items, trusted sellers, and seamless experiences.
      </p>
      <a
        href="/signup"
        className="inline-block bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold shadow-lg transition"
      >
        Create Your Account
      </a>
    </section>

  )
}

export default Cta