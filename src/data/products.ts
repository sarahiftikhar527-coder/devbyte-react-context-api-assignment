export type Product = {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
};

export const products: Product[] = [
  {
    id: 1,
    name: 'Aurora Wireless Headphones',
    description: 'Active noise cancellation with 40-hour battery life and plush memory-foam ear cushions.',
    price: 249.0,
    category: 'Audio',
    image: 'https://images.pexels.com/photos/3394666/pexels-photo-3394666.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 2,
    name: 'Tactile Pro Mechanical Keyboard',
    description: 'Hot-swappable switches, aluminum frame, and per-key RGB lighting for precision typing.',
    price: 159.0,
    category: 'Peripherals',
    image: 'https://images.pexels.com/photos/5380584/pexels-photo-5380584.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 3,
    name: 'Pulse Smartwatch Series 5',
    description: 'Heart-rate tracking, GPS, and a 7-day battery in a lightweight titanium case.',
    price: 299.0,
    category: 'Wearables',
    image: 'https://images.pexels.com/photos/6373177/pexels-photo-6373177.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 4,
    name: 'Glide Ergonomic Mouse',
    description: 'Silent clicks, 4000 DPI sensor, and a contoured shell for all-day comfort.',
    price: 79.0,
    category: 'Peripherals',
    image: 'https://images.pexels.com/photos/7151696/pexels-photo-7151696.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 5,
    name: 'Stratus Ultrabook 14',
    description: '14-inch retina display, 18-hour battery, and fanless cooling in a 1.2kg chassis.',
    price: 1299.0,
    category: 'Computers',
    image: 'https://images.pexels.com/photos/2506947/pexels-photo-2506947.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 6,
    name: 'Lumen 4K Webcam',
    description: '4K HDR sensor, auto-framing, and dual noise-cancelling microphones for crisp calls.',
    price: 129.0,
    category: 'Peripherals',
    image: 'https://images.pexels.com/photos/29291981/pexels-photo-29291981.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
];
