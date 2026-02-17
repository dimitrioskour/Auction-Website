import React from 'react'
import Hero from '../components/Hero'
import Cta from '../components/Cta'
import CategoryGrid from '../components/CategoryGrid'
import WhyChoose from '../components/WhyChoose'
const MainLayout = () => {
  return (
    <>
      <Hero />
      <CategoryGrid />
      <WhyChoose />
      <Cta />

     
    </>
  )
}

export default MainLayout;