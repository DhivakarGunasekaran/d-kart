import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { HiOutlineStar, HiStar, HiOutlineShoppingBag, HiOutlineHeart, HiHeart } from 'react-icons/hi';
import { addToCart } from '../../store/slices/cartSlice';
import { toggleWishlist } from '../../store/slices/authSlice';
import toast from 'react-hot-toast';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((s) => s.auth);
  const isWishlisted = user?.wishlist?.includes(product._id);

  const discount = product.comparePrice > product.price
    ? Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100)
    : 0;

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      navigate('/login');
      return;
    }
    dispatch(addToCart({ productId: product._id, quantity: 1 }));
    toast.success('Added to cart!');
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      navigate('/login');
      return;
    }
    dispatch(toggleWishlist(product._id));
    toast.success(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist');
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      i < Math.round(rating)
        ? <HiStar key={i} className="w-3.5 h-3.5 text-amber-400" />
        : <HiOutlineStar key={i} className="w-3.5 h-3.5 text-surface-600" />
    ));
  };

  return (
    <Link to={`/products/${product._id}`} className="group block">
      <div className="glass-light overflow-hidden hover:border-white/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary-500/5">
        {/* Image */}
        <div className="relative aspect-square overflow-hidden bg-white">
          <img
            src={product.images?.[0]?.url || 'https://placehold.co/400x400/1e293b/6366f1?text=Product'}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          {/* Discount badge */}
          {discount > 0 && (
            <span className="absolute top-3 left-3 bg-red-500 text-surface-900 text-xs font-bold px-2.5 py-1 rounded-lg shadow-lg">
              -{discount}%
            </span>
          )}
          {/* Wishlist button */}
          <button
            onClick={handleWishlist}
            className="absolute top-3 right-3 w-9 h-9 rounded-xl bg-black/40 backdrop-blur-sm flex items-center justify-center text-surface-900 hover:bg-black/60 transition-all opacity-0 group-hover:opacity-100"
          >
            {isWishlisted ? <HiHeart className="w-5 h-5 text-pink-500" /> : <HiOutlineHeart className="w-5 h-5" />}
          </button>
          {/* Quick add to cart */}
          <button
            onClick={handleAddToCart}
            className="absolute bottom-3 right-3 w-10 h-10 rounded-xl bg-primary-600 hover:bg-primary-500 flex items-center justify-center text-surface-900 shadow-lg shadow-primary-500/30 transition-all opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0"
          >
            <HiOutlineShoppingBag className="w-5 h-5" />
          </button>
        </div>

        {/* Info */}
        <div className="p-4">
          <p className="text-xs text-primary-400 font-medium mb-1">{product.category}</p>
          <h3 className="text-sm font-semibold text-surface-900 mb-2 line-clamp-2 group-hover:text-primary-300 transition-colors">
            {product.name}
          </h3>
          <div className="flex items-center space-x-1 mb-2">
            {renderStars(product.ratings)}
            <span className="text-xs text-surface-500 ml-1">({product.numReviews})</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-lg font-bold text-surface-900">${product.price.toFixed(2)}</span>
            {product.comparePrice > product.price && (
              <span className="text-sm text-surface-500 line-through">${product.comparePrice.toFixed(2)}</span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
