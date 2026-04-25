import { Link } from 'react-router-dom';
import { HiOutlineMail } from 'react-icons/hi';
import { FaGithub, FaTwitter, FaInstagram } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-surface-50/80 border-t border-surface-100 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center space-x-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-purple-500 flex items-center justify-center text-surface-900 font-bold text-lg">
                N
              </div>
              <span className="text-xl font-bold gradient-text">D-Kart</span>
            </Link>
            <p className="text-surface-500 text-sm leading-relaxed">
              Premium shopping experience with curated products and secure payments.
            </p>
            <div className="flex space-x-3 mt-4">
              <a href="#" className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-surface-500 hover:text-surface-900 transition-all">
                <FaTwitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-surface-500 hover:text-surface-900 transition-all">
                <FaInstagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-surface-500 hover:text-surface-900 transition-all">
                <FaGithub className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-surface-900 font-semibold text-sm mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              <li><Link to="/products" className="text-surface-500 hover:text-primary-400 text-sm transition-colors">All Products</Link></li>
              <li><Link to="/products?category=Electronics" className="text-surface-500 hover:text-primary-400 text-sm transition-colors">Electronics</Link></li>
              <li><Link to="/products?category=Clothing" className="text-surface-500 hover:text-primary-400 text-sm transition-colors">Clothing</Link></li>
              <li><Link to="/products?category=Home+%26+Kitchen" className="text-surface-500 hover:text-primary-400 text-sm transition-colors">Home & Kitchen</Link></li>
            </ul>
          </div>

          {/* Account */}
          <div>
            <h4 className="text-surface-900 font-semibold text-sm mb-4">Account</h4>
            <ul className="space-y-2.5">
              <li><Link to="/profile" className="text-surface-500 hover:text-primary-400 text-sm transition-colors">My Profile</Link></li>
              <li><Link to="/orders" className="text-surface-500 hover:text-primary-400 text-sm transition-colors">Order History</Link></li>
              <li><Link to="/wishlist" className="text-surface-500 hover:text-primary-400 text-sm transition-colors">Wishlist</Link></li>
              <li><Link to="/cart" className="text-surface-500 hover:text-primary-400 text-sm transition-colors">Shopping Cart</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-surface-900 font-semibold text-sm mb-4">Newsletter</h4>
            <p className="text-surface-500 text-sm mb-3">Get updates on new arrivals and special offers.</p>
            <div className="flex">
              <div className="relative flex-1">
                <HiOutlineMail className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-500 w-4 h-4" />
                <input
                  type="email"
                  placeholder="Enter email"
                  className="w-full bg-white/60 border border-surface-200 rounded-l-xl pl-9 pr-3 py-2.5 text-sm text-surface-50 placeholder-surface-500 focus:outline-none focus:border-primary-500/50 transition-all"
                />
              </div>
              <button className="bg-primary-600 hover:bg-primary-500 text-surface-900 px-4 rounded-r-xl text-sm font-medium transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-surface-100 mt-10 pt-6 text-center">
          <p className="text-surface-500 text-sm">
            © {new Date().getFullYear()} D-Kart. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
