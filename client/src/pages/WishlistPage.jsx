import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getProfile } from '../store/slices/authSlice';
import ProductCard from '../components/ui/ProductCard';
import { PageLoader } from '../components/ui/Loader';
import { HiOutlineHeart } from 'react-icons/hi';
import { Link } from 'react-router-dom';

const WishlistPage = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((s) => s.auth);

  useEffect(() => {
    dispatch(getProfile());
  }, [dispatch]);

  if (!user) return <PageLoader />;

  const wishlist = user?.wishlist || [];

  return (
    <div className="page-container pt-24 animate-fade-in">
      <h1 className="text-2xl sm:text-3xl font-bold mb-8">My Wishlist ({wishlist.length})</h1>

      {wishlist.length === 0 ? (
        <div className="text-center py-20">
          <HiOutlineHeart className="w-16 h-16 text-surface-600 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-surface-900 mb-2">Your wishlist is empty</h2>
          <p className="text-surface-500 mb-6">Save items you love to your wishlist</p>
          <Link to="/products" className="btn-primary inline-block">Browse Products</Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {wishlist.map((product) => (
            typeof product === 'object' && product._id ? (
              <ProductCard key={product._id} product={product} />
            ) : null
          ))}
        </div>
      )}
    </div>
  );
};

export default WishlistPage;
