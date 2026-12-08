// Danly Dela Cruz, danlydelacruz@gmail.com
// Home page: carousel, welcome block, scrolling strip, about (Read More), and "Explore Our Creations".
import { Link } from 'react-router'
import Button from '../components/Button.jsx'
import ExploreGrid from '../components/ExploreGrid.jsx'
import HeroCarousel from '../components/HeroCarousel.jsx'
import Marquee from '../components/Marquee.jsx'
import ReadMore from '../components/ReadMore.jsx'
import { aboutIntro, aboutMore, exploreItems, slides } from '../data/home.js'

// The Home page is mostly built from smaller components. Each one gets its content through props.
export default function Home() {
  return (
    // <> </> is a Fragment: it groups the sections without adding an extra <div> to the page
    <>
      {/* Props: the slides array from data/home.js is passed into the carousel */}
      <HeroCarousel slides={slides} />

      {/* Welcome block */}
      <section className="bg-brown pt-12 text-center">
        <div className="container-bs py-12">
          <h1 className="mb-6 text-display-1 font-normal">Bakebox Welcomes</h1>
          <p className="mb-6 text-xl leading-normal">This is Larana&apos;s Bakery, the prime choice for your cake and pastries</p>
          {/* Reusable Button rendered as a router Link. Replaces <a href="order.html" class="btn btn-cream-fill ..."> */}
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

      <Marquee text="Taste Your Designed Cake" iconSrc="/images/footer-icon.png" />

      {/* About: the Read More toggle (useState) lives inside the ReadMore component */}
      <section className="bg-cream py-12 text-brown">
        <div className="container-bs">
          <div className="grid items-center gap-6 md:grid-cols-2">
            <h2 className="text-display-3 font-normal">
              Welcome to
              <br />
              Our Site
            </h2>
            <ReadMore intro={aboutIntro} more={aboutMore} />
          </div>
        </div>
      </section>

      {/* Explore */}
      <section className="bg-brown py-12">
        <div className="container-bs text-center">
          <h2 className="mb-12 text-display-2 font-normal">Explore Our Creations</h2>
          {/* .slice(0, 3) = first 3 cards, .slice(3) = the rest */}
          <ExploreGrid items={exploreItems.slice(0, 3)} />
          <div className="my-6 hidden items-center gap-4 md:flex">
            <hr className="m-0 grow border-cream" />
            <img src="/images/bread-icon.png" alt="Bread icon" className="h-[50px]" />
            <hr className="m-0 grow border-cream" />
          </div>
          <div className="mt-6 md:mt-0">
            <ExploreGrid items={exploreItems.slice(3)} />
          </div>
        </div>
      </section>
    </>
  )
}
