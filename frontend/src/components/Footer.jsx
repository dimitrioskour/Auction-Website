import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-dark text-light py-6">
      <div className="max-w-6xl mx-auto px-6 flex justify-between">
        <p>&copy; {new Date().getFullYear()} Marketplace. All rights reserved.</p>

      </div>
    </footer>
  )
}

export default Footer