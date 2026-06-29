import './index.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import BenefitsBar from './components/BenefitsBar'
import BestSellers from './components/BestSellers'
import FlashSaleBanner from './components/FlashSaleBanner'
import SocialProof from './components/SocialProof'
import Categories from './components/Categories'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="font-barlow min-h-screen bg-[#0D0D0D]">
      <Navbar />
      <main>
        <Hero />
        <BenefitsBar />
        <BestSellers />
        <FlashSaleBanner />
        <SocialProof />
        <Categories />
      </main>
      <Footer />
    </div>
  )
}
