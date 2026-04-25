import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { HiOutlineShoppingBag, HiOutlineUser, HiOutlineSearch, HiOutlineHeart, HiOutlineMenu, HiOutlineX } from 'react-icons/hi';
import { MdDashboard } from 'react-icons/md';
import { logout } from '../../store/slices/authSlice';
import { selectCartCount } from '../../store/slices/cartSlice';

const Navbar = () => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [keyword, setKeyword] = useState('');
  const dropdownRef = useRef(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { user } = useSelector((s) => s.auth);
  const cartCount = useSelector(selectCartCount);

  // Close dropdown on click outside
  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (keyword.trim()) {
      navigate(`/products?keyword=${keyword.trim()}`);
      setKeyword('');
      setSearchOpen(false);
    }
  };

  const handleLogout = () => {
    dispatch(logout());
    setDropdownOpen(false);
    navigate('/');
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-surface-200" style={{ borderRadius: 0 }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-purple-500 flex items-center justify-center text-surface-900 font-bold text-lg shadow-lg shadow-primary-500/30 group-hover:shadow-primary-500/50 transition-all">
              N
            </div>
            <span className="text-xl font-bold gradient-text hidden sm:block">D-Kart</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-surface-300 hover:text-surface-900 transition-colors text-sm font-medium">Home</Link>
            <Link to="/products" className="text-surface-300 hover:text-surface-900 transition-colors text-sm font-medium">Shop</Link>
          </div>

          {/* Search bar — desktop */}
          <form onSubmit={handleSearch} className="hidden md:flex items-center flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <HiOutlineSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-500 w-5 h-5" />
              <input
                type="text"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="Search products..."
                className="w-full bg-white/60 border border-surface-200 rounded-xl pl-10 pr-4 py-2.5 text-sm text-surface-50 placeholder-surface-500 focus:outline-none focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/20 transition-all"
              />
            </div>
          </form>

          {/* Right actions */}
          <div className="flex items-center space-x-3">
            {/* Mobile search toggle */}
            <button onClick={() => setSearchOpen(!searchOpen)} className="md:hidden p-2 text-surface-300 hover:text-surface-900 transition-colors">
              <HiOutlineSearch className="w-5 h-5" />
            </button>

            {/* Wishlist */}
            {user && (
              <Link to="/wishlist" className="p-2 text-surface-300 hover:text-pink-400 transition-colors relative">
                <HiOutlineHeart className="w-5 h-5" />
              </Link>
            )}

            {/* Cart */}
            <Link to="/cart" className="p-2 text-surface-300 hover:text-surface-900 transition-colors relative">
              <HiOutlineShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-primary-500 rounded-full text-[11px] font-bold flex items-center justify-center text-surface-900 shadow-lg shadow-primary-500/40">
                  {cartCount > 9 ? '9+' : cartCount}
                </span>
              )}
            </Link>

            {/* User menu */}
            {user ? (
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center space-x-2 p-1.5 rounded-xl hover:bg-white/5 transition-all"
                >
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-purple-500 flex items-center justify-center text-surface-900 text-sm font-semibold">
                    {user.name?.charAt(0).toUpperCase()}
                  </div>
                </button>

                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 glass border border-surface-200 rounded-xl shadow-2xl py-2 animate-slide-down" style={{ borderRadius: '12px' }}>
                    <div className="px-4 py-2 border-b border-surface-200">
                      <p className="text-sm font-medium text-surface-900">{user.name}</p>
                      <p className="text-xs text-surface-500">{user.email}</p>
                    </div>
                    <Link to="/profile" onClick={() => setDropdownOpen(false)} className="flex items-center px-4 py-2.5 text-sm text-surface-300 hover:text-surface-900 hover:bg-white/5 transition-all">
                      <HiOutlineUser className="w-4 h-4 mr-3" /> My Profile
                    </Link>
                    <Link to="/orders" onClick={() => setDropdownOpen(false)} className="flex items-center px-4 py-2.5 text-sm text-surface-300 hover:text-surface-900 hover:bg-white/5 transition-all">
                      <HiOutlineShoppingBag className="w-4 h-4 mr-3" /> My Orders
                    </Link>
                    {user.role === 'admin' && (
                      <Link to="/admin" onClick={() => setDropdownOpen(false)} className="flex items-center px-4 py-2.5 text-sm text-surface-300 hover:text-surface-900 hover:bg-white/5 transition-all">
                        <MdDashboard className="w-4 h-4 mr-3" /> Admin Panel
                      </Link>
                    )}
                    <div className="border-t border-surface-200 mt-1 pt-1">
                      <button onClick={handleLogout} className="w-full text-left flex items-center px-4 py-2.5 text-sm text-red-400 hover:bg-red-500/10 transition-all">
                        Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" className="btn-primary !py-2 !px-4 text-sm">
                Sign In
              </Link>
            )}

            {/* Mobile menu toggle */}
            <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2 text-surface-300 hover:text-surface-900">
              {menuOpen ? <HiOutlineX className="w-5 h-5" /> : <HiOutlineMenu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile search */}
        {searchOpen && (
          <form onSubmit={handleSearch} className="md:hidden pb-3 animate-slide-down">
            <div className="relative">
              <HiOutlineSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-500 w-5 h-5" />
              <input
                type="text"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="Search products..."
                autoFocus
                className="w-full bg-white/60 border border-surface-200 rounded-xl pl-10 pr-4 py-2.5 text-sm text-surface-50 placeholder-surface-500 focus:outline-none focus:border-primary-500/50 transition-all"
              />
            </div>
          </form>
        )}

        {/* Mobile nav */}
        {menuOpen && (
          <div className="md:hidden pb-4 animate-slide-down border-t border-surface-200 pt-3">
            <Link to="/" onClick={() => setMenuOpen(false)} className="block py-2 text-surface-300 hover:text-surface-900 transition-colors">Home</Link>
            <Link to="/products" onClick={() => setMenuOpen(false)} className="block py-2 text-surface-300 hover:text-surface-900 transition-colors">Shop</Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
