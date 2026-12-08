// Danly Dela Cruz, danlydelacruz@gmail.com
// Text and images for the Home page.
// CHANGED FROM BOOTSTRAP: this content used to be typed directly into index.html.
// Keeping it as data means the components only describe HOW it looks, and this file says WHAT it shows.

// Carousel slides. Each object has a unique id that HeroCarousel uses as the React "key".
export const slides = [
  { id: 1, src: '/images/hero-bread.jpg', alt: 'Fresh bread' },
  { id: 2, src: '/images/order-hero.jpg', alt: 'Cakes and pastries' },
]

// The 6 "Explore Our Creations" cards. The old HTML had 6 copied <div class="col"> blocks; now it is one array.
export const exploreItems = [
  { id: 1, title: 'Custom Cakes', description: 'Tailored for your special moments' },
  { id: 2, title: 'Themed Cakes', description: 'Personalized designs for every theme' },
  { id: 3, title: 'Wedding Cakes', description: 'Elegance for your big day' },
  { id: 4, title: 'Birthday Cakes', description: 'Make wishes come true with our cakes' },
  { id: 5, title: 'Anniversary Cakes', description: 'Celebrate love with our exquisite designs' },
  { id: 6, title: 'Cupcake Towers', description: 'A fun and delightful treat for any event' },
]

// About section text: the first paragraph is always shown, the second one is behind "Read More".
export const aboutIntro =
  "Larana's Bakery is a long dream of the owner. It is relatively new, with only a few years in business, but the owner has a certificate and degree for her amazing pastries and especially cakes."

export const aboutMore =
  'On this website you can order cakes and, most importantly, customize them and see what you can make. There is AI integration, so you can get the exact design you want without going through the presets in the app.'
