"use client"

import HomeSections from '../components/HomeSections'
import FooterRecommendations from '../components/FooterRecommendations'
import Footer from '../components/Footer'

export default function HomePage() {
  return (
    <div className="bg-gray-50 dark:bg-[#0d0d0d] min-h-screen overflow-x-hidden flex flex-col justify-between">
      <div className="mt-10">
        <HomeSections />
      </div>
      <FooterRecommendations />
      <Footer />
    </div>
  )
}
