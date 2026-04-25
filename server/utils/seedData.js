/**
 * Seed Script — Populates the database with sample data
 * Run with: npm run seed
 */
const mongoose = require('mongoose');
require('dotenv').config();

const User = require('../models/User');
const Product = require('../models/Product');
const Review = require('../models/Review');
const Cart = require('../models/Cart');
const Order = require('../models/Order');

const connectDB = require('../config/db');

// Sample product images — Using placeholder URLs
const placeholderImg = (text, bg = '6366f1', fg = 'ffffff') =>
  `https://placehold.co/600x600/${bg}/${fg}?text=${encodeURIComponent(text)}`;

const sampleProducts = [
  // Electronics
  {
    name: 'Premium Wireless Headphones',
    description: 'Experience crystal-clear audio with active noise cancellation, 40-hour battery life, and ultra-comfortable memory foam ear cushions. Bluetooth 5.3 with multipoint connection.',
    price: 299.99,
    comparePrice: 399.99,
    category: 'Electronics',
    brand: 'AudioTech Pro',
    stock: 45,
    images: [{ url: placeholderImg('Headphones', '1e293b', 'a78bfa') }],
    featured: true,
    ratings: 4.5,
    numReviews: 128
  },
  {
    name: 'Ultra-Slim Laptop 15"',
    description: 'Powerful ultrabook with M3 chip, 16GB RAM, 512GB SSD, stunning Retina display. Perfect for professionals and creatives.',
    price: 1299.99,
    comparePrice: 1499.99,
    category: 'Electronics',
    brand: 'TechVision',
    stock: 20,
    images: [{ url: placeholderImg('Laptop', '0f172a', '818cf8') }],
    featured: true,
    ratings: 4.8,
    numReviews: 256
  },
  {
    name: 'Smart Watch Series X',
    description: 'Advanced health monitoring, GPS, always-on display, 5-day battery. Water resistant 50m. Compatible with iOS & Android.',
    price: 449.99,
    comparePrice: 549.99,
    category: 'Electronics',
    brand: 'TechVision',
    stock: 60,
    images: [{ url: placeholderImg('Smart+Watch', '1a1a2e', 'e0aaff') }],
    featured: true,
    ratings: 4.6,
    numReviews: 89
  },
  {
    name: '4K Action Camera',
    description: 'Waterproof 4K/60fps action camera with image stabilization, 170° wide-angle lens, and Wi-Fi connectivity.',
    price: 199.99,
    comparePrice: 249.99,
    category: 'Electronics',
    brand: 'AdventureCam',
    stock: 35,
    images: [{ url: placeholderImg('Camera', '16213e', '0ff0fc') }],
    featured: false,
    ratings: 4.3,
    numReviews: 67
  },
  // Clothing
  {
    name: 'Premium Leather Jacket',
    description: 'Handcrafted genuine leather jacket with satin lining. Classic biker style with modern cut. Available in black and brown.',
    price: 249.99,
    comparePrice: 349.99,
    category: 'Clothing',
    brand: 'UrbanCraft',
    stock: 30,
    images: [{ url: placeholderImg('Jacket', '2d1b69', 'f5f5f5') }],
    featured: true,
    ratings: 4.7,
    numReviews: 145
  },
  {
    name: 'Organic Cotton T-Shirt',
    description: '100% organic Pima cotton. Breathable, soft, and sustainably made. Perfect everyday essential.',
    price: 39.99,
    comparePrice: 49.99,
    category: 'Clothing',
    brand: 'EcoWear',
    stock: 200,
    images: [{ url: placeholderImg('T-Shirt', '064e3b', 'a7f3d0') }],
    featured: false,
    ratings: 4.4,
    numReviews: 312
  },
  {
    name: 'Running Shoes Pro',
    description: 'Lightweight performance running shoes with responsive cushioning, breathable mesh upper, and superior grip.',
    price: 159.99,
    comparePrice: 189.99,
    category: 'Clothing',
    brand: 'RunElite',
    stock: 75,
    images: [{ url: placeholderImg('Shoes', '1e1b4b', 'c4b5fd') }],
    featured: true,
    ratings: 4.6,
    numReviews: 198
  },
  // Home & Kitchen
  {
    name: 'Smart Coffee Maker',
    description: 'Wi-Fi connected coffee maker with app control, scheduling, and 12-cup capacity. Built-in grinder for fresh beans.',
    price: 179.99,
    comparePrice: 229.99,
    category: 'Home & Kitchen',
    brand: 'BrewMaster',
    stock: 40,
    images: [{ url: placeholderImg('Coffee+Maker', '3b0764', 'd8b4fe') }],
    featured: false,
    ratings: 4.5,
    numReviews: 87
  },
  {
    name: 'Ceramic Cookware Set (10pc)',
    description: 'Non-toxic ceramic coating, oven-safe to 450°F, works on all cooktops. Includes pots, pans, and utensils.',
    price: 199.99,
    comparePrice: 299.99,
    category: 'Home & Kitchen',
    brand: 'ChefElite',
    stock: 25,
    images: [{ url: placeholderImg('Cookware', '701a75', 'f0abfc') }],
    featured: true,
    ratings: 4.8,
    numReviews: 156
  },
  {
    name: 'Robot Vacuum Cleaner',
    description: 'LiDAR navigation, 5000Pa suction, auto-empty dock, app & voice control. Handles carpets and hard floors.',
    price: 399.99,
    comparePrice: 549.99,
    category: 'Home & Kitchen',
    brand: 'CleanBot',
    stock: 15,
    images: [{ url: placeholderImg('Vacuum', '1e293b', '7dd3fc') }],
    featured: false,
    ratings: 4.4,
    numReviews: 203
  },
  // Books
  {
    name: 'The Art of Clean Code',
    description: 'Master the principles of writing maintainable, efficient, and elegant code. Best practices from industry veterans.',
    price: 34.99,
    comparePrice: 44.99,
    category: 'Books',
    brand: 'TechBooks',
    stock: 100,
    images: [{ url: placeholderImg('Clean+Code', '0c4a6e', 'bae6fd') }],
    featured: false,
    ratings: 4.9,
    numReviews: 423
  },
  {
    name: 'Financial Freedom Blueprint',
    description: 'A comprehensive guide to building wealth, investing wisely, and achieving financial independence.',
    price: 24.99,
    comparePrice: 34.99,
    category: 'Books',
    brand: 'WealthPress',
    stock: 80,
    images: [{ url: placeholderImg('Finance+Book', '164e63', '99f6e4') }],
    featured: false,
    ratings: 4.6,
    numReviews: 178
  },
  // Sports & Outdoors
  {
    name: 'Carbon Fiber Mountain Bike',
    description: 'Full carbon frame, 12-speed drivetrain, hydraulic disc brakes, 29" wheels. Ready for any trail.',
    price: 1899.99,
    comparePrice: 2299.99,
    category: 'Sports & Outdoors',
    brand: 'TrailBlazer',
    stock: 8,
    images: [{ url: placeholderImg('Mountain+Bike', '14532d', '86efac') }],
    featured: true,
    ratings: 4.7,
    numReviews: 34
  },
  {
    name: 'Yoga Mat Premium',
    description: 'Extra thick 6mm eco-friendly TPE mat with alignment lines. Non-slip surface on both sides.',
    price: 49.99,
    comparePrice: 69.99,
    category: 'Sports & Outdoors',
    brand: 'ZenFit',
    stock: 120,
    images: [{ url: placeholderImg('Yoga+Mat', '365314', 'bef264') }],
    featured: false,
    ratings: 4.5,
    numReviews: 267
  },
  {
    name: 'Camping Tent 4-Person',
    description: 'Waterproof 4-season tent with easy setup. Double-wall construction, vestibule, and gear loft included.',
    price: 279.99,
    comparePrice: 349.99,
    category: 'Sports & Outdoors',
    brand: 'WildCamp',
    stock: 18,
    images: [{ url: placeholderImg('Tent', '1e3a5f', '93c5fd') }],
    featured: false,
    ratings: 4.3,
    numReviews: 89
  },
  // Beauty & Health
  {
    name: 'Vitamin C Serum Set',
    description: 'Clinical-grade vitamin C serum with hyaluronic acid and niacinamide. Brightens, firms, and protects skin.',
    price: 59.99,
    comparePrice: 79.99,
    category: 'Beauty & Health',
    brand: 'GlowLab',
    stock: 90,
    images: [{ url: placeholderImg('Serum', '4a044e', 'f5d0fe') }],
    featured: false,
    ratings: 4.6,
    numReviews: 345
  },
  {
    name: 'Electric Massage Gun',
    description: 'Deep tissue percussion massager with 6 heads, 30 speeds, and ultra-quiet operation. Perfect for recovery.',
    price: 129.99,
    comparePrice: 179.99,
    category: 'Beauty & Health',
    brand: 'RecoverPro',
    stock: 55,
    images: [{ url: placeholderImg('Massage+Gun', '172554', '6ee7b7') }],
    featured: false,
    ratings: 4.4,
    numReviews: 156
  },
  // Jewelry
  {
    name: 'Sterling Silver Necklace',
    description: '925 sterling silver pendant necklace with cubic zirconia. Elegant design perfect for any occasion.',
    price: 89.99,
    comparePrice: 129.99,
    category: 'Jewelry',
    brand: 'LuxeGems',
    stock: 40,
    images: [{ url: placeholderImg('Necklace', '581c87', 'e9d5ff') }],
    featured: false,
    ratings: 4.7,
    numReviews: 112
  },
  // Toys & Games
  {
    name: 'Building Block Set (1000pc)',
    description: 'Creative building block set with 1000+ pieces. Compatible with major brands. Hours of fun for ages 6+.',
    price: 44.99,
    comparePrice: 59.99,
    category: 'Toys & Games',
    brand: 'BuildFun',
    stock: 65,
    images: [{ url: placeholderImg('Blocks', 'b91c1c', 'fecaca') }],
    featured: false,
    ratings: 4.8,
    numReviews: 234
  },
  {
    name: 'Wireless Gaming Controller',
    description: 'Pro gaming controller with hall-effect sticks, trigger stops, custom button mapping, and RGB lighting.',
    price: 69.99,
    comparePrice: 89.99,
    category: 'Electronics',
    brand: 'GameForce',
    stock: 50,
    images: [{ url: placeholderImg('Controller', '1e1b4b', '818cf8') }],
    featured: false,
    ratings: 4.5,
    numReviews: 178
  }
];

const seedDatabase = async () => {
  try {
    await connectDB();
    console.log('🌱 Starting database seed...\n');

    // Clear existing data
    await Promise.all([
      User.deleteMany(),
      Product.deleteMany(),
      Review.deleteMany(),
      Cart.deleteMany(),
      Order.deleteMany()
    ]);
    console.log('🗑️  Cleared existing data');

    // Create admin user
    const adminUser = await User.create({
      name: 'Admin User',
      email: 'admin@example.com',
      password: 'admin123',
      role: 'admin',
      phone: '+1234567890',
      address: {
        street: '123 Admin St',
        city: 'New York',
        state: 'NY',
        zip: '10001',
        country: 'US'
      }
    });
    console.log('👤 Admin user created: admin@example.com / admin123');

    // Create test user
    const testUser = await User.create({
      name: 'John Doe',
      email: 'user@example.com',
      password: 'user123',
      role: 'user',
      phone: '+1987654321',
      address: {
        street: '456 User Ave',
        city: 'Los Angeles',
        state: 'CA',
        zip: '90001',
        country: 'US'
      }
    });
    console.log('👤 Test user created: user@example.com / user123');

    // Create products
    const products = await Product.insertMany(
      sampleProducts.map(p => ({ ...p, createdBy: adminUser._id }))
    );
    console.log(`📦 ${products.length} products created`);

    // Create some sample reviews
    const sampleReviews = [
      { user: testUser._id, product: products[0]._id, rating: 5, comment: 'Absolutely amazing sound quality! The noise cancellation is top-notch.' },
      { user: testUser._id, product: products[1]._id, rating: 5, comment: 'Best laptop I have ever owned. Fast, sleek, and beautiful display.' },
      { user: testUser._id, product: products[4]._id, rating: 4, comment: 'Great quality leather. Fits perfectly and looks amazing.' },
      { user: adminUser._id, product: products[0]._id, rating: 4, comment: 'Very comfortable for long listening sessions. Battery life is impressive.' },
    ];

    await Review.insertMany(sampleReviews);
    console.log(`⭐ ${sampleReviews.length} reviews created`);

    console.log('\n✅ Database seeded successfully!');
    console.log('\n------- Test Credentials -------');
    console.log('Admin: admin@example.com / admin123');
    console.log('User:  user@example.com / user123');
    console.log('--------------------------------\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seed error:', error.message);
    process.exit(1);
  }
};

seedDatabase();
