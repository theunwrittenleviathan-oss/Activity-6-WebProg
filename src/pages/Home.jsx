// Danly Dela Cruz, danlydelacruz@gmail.com
// Home page (step 6): carousel + welcome block.
import { Link } from 'react-router'
import Button from '../components/Button.jsx'
import HeroCarousel from '../components/HeroCarousel.jsx'
import { slides } from '../data/home.js'

export default function Home() {
  return (
    <>
      <HeroCarousel slides={slides} />

      {/* Welcome block */}
      <section className="bg-brown pt-12 text-center">
        <div className="container-bs py-12">
          <h1 className="mb-6 text-display-1 font-normal">Bakebox Welcomes</h1>
          <p className="mb-6 text-xl leading-normal">This is Larana&apos;s Bakery, the prime choice for your cake and pastries</p>
          <Button as={Link} to="/order" variant="creamFill" size="lg" pill>
            Customize your Cakes
          </Button>
        </div>
        {/* Wave */}
        <svg className="block h-20 w-full" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
          <path
            className="fill-sage"
            d="M0,60 C240,120 480,0 720,50 C960,100 1200,10 1440,60 L1440,120 L0,120 Z"
          />
        </svg>
      </section>
    </>
  )
}
