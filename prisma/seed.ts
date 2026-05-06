import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const products = [
  {
    name: 'Sony WH-1000XM5 Wireless Headphones',
    description: 'Industry-leading noise cancellation with Auto NC Optimizer. Crystal clear hands-free calling with 4 beamforming microphones. Up to 30 hours battery life with quick charging. Multipoint connection for seamless switching between devices.',
    price: 249.99,
    originalPrice: 399.99,
    discount: 38,
    brand: 'Sony',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80',
    category: 'Headphones',
    stock: 25,
    featured: true,
  },
  {
    name: 'Apple AirPods Pro 2nd Gen',
    description: 'Active Noise Cancellation up to 2x more than the previous generation. Adaptive Transparency lets outside sounds in. Personalized Spatial Audio with dynamic head tracking. MagSafe Charging Case with built-in speaker and lanyard loop.',
    price: 189.99,
    originalPrice: 249.99,
    discount: 24,
    brand: 'Apple',
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12f032f55?w=600&q=80',
    category: 'Headphones',
    stock: 40,
    featured: true,
  },
  {
    name: 'Apple Watch Series 9 GPS 45mm',
    description: 'Advanced health features including blood oxygen, ECG, and temperature sensing. Always-On Retina display that is 2000 nits bright outdoors. Powerful S9 SiP with new double tap gesture. Carbon neutral with Sport Band.',
    price: 349.99,
    originalPrice: 429.99,
    discount: 19,
    brand: 'Apple',
    image: 'https://images.unsplash.com/photo-1546868871-af0de0ae72be?w=600&q=80',
    category: 'Smartwatches',
    stock: 30,
    featured: true,
  },
  {
    name: 'Samsung Galaxy Watch 6 Classic',
    description: 'Rotating bezel for intuitive control. Advanced sleep coaching with skin temperature sensor. Sapphire crystal display. Body Composition analysis and heart rate monitoring. Up to 40 hours battery life.',
    price: 199.99,
    originalPrice: 349.99,
    discount: 43,
    brand: 'Samsung',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80',
    category: 'Smartwatches',
    stock: 50,
    featured: false,
  },
  {
    name: 'JBL Charge 5 Bluetooth Speaker',
    description: 'Powerful JBL Original Pro Sound with an optimized long excursion driver and dual bass radiators. IP67 waterproof and dustproof. 20 hours of playtime. Built-in power bank to charge your devices.',
    price: 139.99,
    originalPrice: 179.99,
    discount: 22,
    brand: 'JBL',
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=80',
    category: 'Speakers',
    stock: 60,
    featured: true,
  },
  {
    name: 'Sonos Arc Premium Soundbar',
    description: 'Dolby Atmos soundbar with 11 high-performance drivers for immersive 3D sound. Trueplay tuning technology adapts to your room. Works with all major streaming services. Voice control with Alexa and Google Assistant.',
    price: 699.99,
    originalPrice: 899.99,
    discount: 22,
    brand: 'Sonos',
    image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?w=600&q=80',
    category: 'Speakers',
    stock: 15,
    featured: true,
  },
  {
    name: 'Anker USB-C Hub 11-in-1',
    description: '11 ports including 4K HDMI, Gigabit Ethernet, SD/MicroSD card reader, 3x USB-A 3.0, USB-C data, and 100W Power Delivery pass-through. Slim aluminum design for MacBook and laptops.',
    price: 49.99,
    originalPrice: 69.99,
    discount: 29,
    brand: 'Anker',
    image: 'https://images.unsplash.com/photo-1625842268584-8f3296236761?w=600&q=80',
    category: 'Accessories',
    stock: 80,
    featured: false,
  },
  {
    name: 'Razer BlackWidow V4 Mechanical Keyboard',
    description: 'Razer Green Mechanical Switches with clicky tactile feel. Doubleshot ABS keycaps for durability. Chroma RGB with 16.8 million colors. Magnetic plush leatherette wrist rest. 6 dedicated macro keys.',
    price: 129.99,
    originalPrice: 169.99,
    discount: 24,
    brand: 'Razer',
    image: 'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=600&q=80',
    category: 'Accessories',
    stock: 35,
    featured: true,
  },
  {
    name: 'Logitech MX Master 3S Wireless Mouse',
    description: '8K DPI track-on-glass sensor works on virtually any surface. MagSpeed Electromagnetic scrolling — fast, precise, quiet. USB-C quick charging — 3 min charge = 3 hours of use. Multi-device with Easy-Switch.',
    price: 79.99,
    originalPrice: 99.99,
    discount: 20,
    brand: 'Logitech',
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600&q=80',
    category: 'Accessories',
    stock: 45,
    featured: false,
  },
  {
    name: 'Belkin BoostCharge Pro 3-in-1',
    description: 'Charge iPhone, Apple Watch, and AirPods simultaneously. Official MagSafe charger with up to 15W fast wireless charging. StandBy mode compatible. Premium design with chrome accents.',
    price: 109.99,
    originalPrice: 149.99,
    discount: 27,
    brand: 'Belkin',
    image: 'https://images.unsplash.com/photo-1591290619328-e115a24be498?w=600&q=80',
    category: 'Accessories',
    stock: 100,
    featured: false,
  },
  {
    name: 'Bose QuietComfort Ultra Earbuds',
    description: 'World-class noise cancellation with CustomTune technology. Immersive Audio with Bose spatial sound. Up to 6 hours battery with ANC. Fit-to-ear tips for all-day comfort. IPX4 water resistant.',
    price: 229.99,
    originalPrice: 299.99,
    discount: 23,
    brand: 'Bose',
    image: 'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=600&q=80',
    category: 'Headphones',
    stock: 55,
    featured: true,
  },
  {
    name: 'Rain Design mStand Laptop Stand',
    description: 'Patented single-piece aluminum design elevates laptop to a comfortable viewing height. Sand-blasted and silver-anodized finish. Built-in cable management. Rubber padding protects your laptop.',
    price: 43.99,
    originalPrice: 59.99,
    discount: 27,
    brand: 'Rain Design',
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600&q=80',
    category: 'Accessories',
    stock: 70,
    featured: false,
  },
];

async function main() {
  console.log('🌱 Seeding database...');

  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.cartItem.deleteMany();
  await prisma.review.deleteMany();
  await prisma.wishlist.deleteMany();
  await prisma.product.deleteMany();

  for (const product of products) {
    await prisma.product.create({ data: product });
  }

  console.log(`✅ Created ${products.length} products`);
  console.log('🎉 Seeding complete!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
