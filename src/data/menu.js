// Danly Dela Cruz, danlydelacruz@gmail.com
// Menu data for the Order page. "products" is an array of objects rendered with .map().
// Every product has a unique id, which React uses as the key.
// CHANGED FROM BOOTSTRAP: the same data was in script.js, but products had no id there, so the old code used
// the array position (index) as the id. A real id is safer: it stays the same even if the list is filtered or reordered.

// The two menus in the dropdown. The key ('cakes' / 'bread') is what gets stored in state on the Order page.
export const menus = {
  cakes: { title: 'Standard Cake Menu', tabs: ['Celebration Cakes', 'Specialty Flavors', 'Decorative Designs'] },
  bread: { title: 'Bread and Pastries', tabs: ['Pastries', 'Specialties'] },
}

// "tab" says which category tab the product belongs to. The Order page filters this array by the active tab.
export const products = [
  { id: 1, tab: 'Celebration Cakes', name: 'Classic Vanilla Cake', price: 450, img: 'vanilla-cake.jpg', desc: 'Moist vanilla sponge layered with rich buttercream, perfect for birthdays.' },
  { id: 2, tab: 'Celebration Cakes', name: 'Chocolate Fudge Cake', price: 500, img: 'chocolate-fudge.jpg', desc: 'Decadent chocolate cake filled with creamy fudge, ideal for any festive occasion.' },
  { id: 3, tab: 'Celebration Cakes', name: 'Red Velvet Celebration Cake', price: 550, img: 'red-velvet.jpg', desc: 'Velvety red cake with cream cheese frosting, a stunning centerpiece for any celebration.' },
  { id: 4, tab: 'Specialty Flavors', name: "Lemon's Delight", price: 440, img: 'lemon-delight.jpg', desc: 'Tangy lemon cake with a refreshing citrus glaze, perfect for summer events.' },
  { id: 5, tab: 'Specialty Flavors', name: 'Caramel Pecan Indulgence', price: 480, img: 'caramel-pecan.jpg', desc: 'Rich caramel cake topped with crunchy pecans, a sweet treat for nut lovers.' },
  { id: 6, tab: 'Specialty Flavors', name: 'Matcha Green Tea Bliss', price: 380, img: 'matcha-cake.jpg', desc: 'Earthy matcha cake layered with light whipped cream, a unique flavor for matcha lovers.' },
  { id: 7, tab: 'Decorative Designs', name: 'Forest Cake', price: 520, img: 'decor-1.jpg', desc: 'Green frosted cake with piped pine trees and a little cabin, made for nature lovers.' },
  { id: 8, tab: 'Decorative Designs', name: 'Minions Cake', price: 480, img: 'decor-2.jpg', desc: 'Playful cake decorated with Minions and macarons, great for kids parties.' },
  { id: 9, tab: 'Decorative Designs', name: 'Spiderman Cake', price: 510, img: 'decor-3.jpg', desc: 'Red and blue drip cake with a web design and a city skyline topper.' },
  { id: 10, tab: 'Pastries', name: 'Croissant', price: 95, img: 'croissant.jpg', desc: 'Flaky, buttery pastry shaped like a crescent.' },
  { id: 11, tab: 'Pastries', name: 'Éclair', price: 90, img: 'eclair.jpg', desc: 'Pastry filled with cream and topped with chocolate.' },
  { id: 12, tab: 'Pastries', name: 'Cream puff', price: 60, img: 'cream-puff.jpg', desc: 'Light pastry filled with whipped cream or custard.' },
  { id: 13, tab: 'Pastries', name: 'Danish pastry', price: 140, img: 'danish.jpg', desc: 'Sweet pastry filled with fruit or cream cheese.' },
  { id: 14, tab: 'Specialties', name: 'Strudel', price: 140, img: 'strudel.jpg', desc: 'Thin pastry rolled with fruit filling.' },
  { id: 15, tab: 'Specialties', name: 'Baklava', price: 150, img: 'baklava.jpg', desc: 'Layered pastry with nuts and syrup.' },
  { id: 16, tab: 'Specialties', name: 'Turnover', price: 135, img: 'turnover.jpg', desc: 'Folded pastry filled with fruit, meat, or cheese.' },
  { id: 17, tab: 'Specialties', name: 'Mille-feuille', price: 160, img: 'mille-feuille.jpg', desc: 'Layered puff pastry with cream.' },
  { id: 18, tab: 'Specialties', name: 'Napoleon', price: 155, img: 'napoleon.jpg', desc: 'Layered pastry similar to mille-feuille.' },
]
