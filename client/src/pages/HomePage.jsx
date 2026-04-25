import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchFeaturedProducts, fetchCategories } from '../store/slices/productSlice';
import ProductCard from '../components/ui/ProductCard';
import { SkeletonGrid } from '../components/ui/Loader';
import { HiOutlineArrowRight, HiOutlineShieldCheck, HiOutlineTruck, HiOutlineCreditCard, HiOutlineSupport } from 'react-icons/hi';

const categoryIcons = {
  'Electronics': '🔌',
  'Clothing': '👕',
  'Home & Kitchen': '🏠',
  'Books': '📚',
  'Sports & Outdoors': '⚽',
  'Beauty & Health': '💄',
  'Toys & Games': '🎮',
  'Automotive': '🚗',
  'Jewelry': '💎',
  'Other': '📦',
};

const HomePage = () => {
  const dispatch = useDispatch();
  const { featuredProducts, categories, loading } = useSelector((s) => s.products);

  useEffect(() => {
    dispatch(fetchFeaturedProducts());
    dispatch(fetchCategories());
  }, [dispatch]);

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden">
        {/* Animated gradient background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-surface-950 via-primary-900/20 to-surface-950" />
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/20 rounded-full blur-[128px] animate-float" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-500/15 rounded-full blur-[100px] animate-float" style={{ animationDelay: '-3s' }} />
          <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-pink-500/10 rounded-full blur-[80px] animate-float" style={{ animationDelay: '-1.5s' }} />
        </div>

        {/* Grid pattern overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)',
          backgroundSize: '30px 30px'
        }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-sm font-medium mb-6 animate-slide-up">
              <span className="w-2 h-2 rounded-full bg-primary-400 mr-2 animate-pulse" />
              New Collection 2026
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-tight mb-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
              Discover
              <span className="gradient-text"> Premium </span>
              Groceries
            </h1>
            <p className="text-lg sm:text-xl text-surface-500 mb-8 max-w-xl leading-relaxed animate-slide-up" style={{ animationDelay: '0.2s' }}>
              Shop the latest trends with curated collections, exclusive deals, and a seamless shopping experience.
            </p>
            <div className="flex flex-wrap gap-4 animate-slide-up" style={{ animationDelay: '0.3s' }}>
              <Link to="/products" className="btn-primary inline-flex items-center space-x-2 text-lg !px-8 !py-4">
                <span>Shop Now</span>
                <HiOutlineArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/products?category=Produce" className="btn-secondary inline-flex items-center space-x-2 text-lg !px-8 !py-4">
                <span>Explore Groceries</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features strip */}
      <section className="border-y border-surface-100 bg-surface-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/5">
            {[
              { icon: HiOutlineTruck, label: 'Free Shipping', desc: 'Orders over $100' },
              { icon: HiOutlineShieldCheck, label: 'Secure Payment', desc: '100% protected' },
              { icon: HiOutlineCreditCard, label: 'Easy Returns', desc: '30-day policy' },
              { icon: HiOutlineSupport, label: '24/7 Support', desc: 'Always here' },
            ].map((f, i) => (
              <div key={i} className="flex items-center space-x-3 py-6 px-4">
                <f.icon className="w-8 h-8 text-primary-400 flex-shrink-0" />
                <div>
                  <p className="text-surface-900 text-sm font-semibold">{f.label}</p>
                  <p className="text-surface-500 text-xs">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="page-container">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold">Shop by Category</h2>
          <Link to="/products" className="text-primary-400 hover:text-primary-300 text-sm font-medium flex items-center space-x-1 transition-colors">
            <span>View All</span>
            <HiOutlineArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat._id}
              to={`/products?category=${encodeURIComponent(cat._id)}`}
              className="glass-light p-5 text-center hover:border-primary-500/30 hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="text-3xl mb-2">{categoryIcons[cat._id] || '📦'}</div>
              <p className="text-surface-900 text-sm font-semibold group-hover:text-primary-300 transition-colors">{cat._id}</p>
              <p className="text-surface-500 text-xs mt-1">{cat.count} products</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="page-container">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold">Featured Products</h2>
            <p className="text-surface-500 text-sm mt-1">Hand-picked by our team</p>
          </div>
          <Link to="/products" className="text-primary-400 hover:text-primary-300 text-sm font-medium flex items-center space-x-1 transition-colors">
            <span>See All</span>
            <HiOutlineArrowRight className="w-4 h-4" />
          </Link>
        </div>
        {loading ? (
          <SkeletonGrid count={4} />
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* CTA Banner */}
      <section className="page-container">
        <div className="relative overflow-hidden rounded-3xl">
          <div className="absolute inset-0 bg-gradient-to-r from-primary-600 to-purple-600" />
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '20px 20px'
          }} />
          <div className="relative px-8 py-16 sm:px-16 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-surface-900 mb-4">
              Get 20% Off Your First Order
            </h2>
            <p className="text-surface-900/80 text-lg mb-8 max-w-lg mx-auto">
              Sign up today and receive an exclusive discount on your first purchase.
            </p>
            <Link to="/register" className="inline-flex items-center space-x-2 bg-white text-primary-600 font-bold px-8 py-4 rounded-xl hover:bg-white/90 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-0.5">
              <span>Create Account</span>
              <HiOutlineArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
