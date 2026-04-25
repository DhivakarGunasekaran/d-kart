import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProduct, clearCurrentProduct, createReview } from '../store/slices/productSlice';
import { addToCart } from '../store/slices/cartSlice';
import { toggleWishlist } from '../store/slices/authSlice';
import { PageLoader } from '../components/ui/Loader';
import { HiStar, HiOutlineStar, HiOutlineHeart, HiHeart, HiMinus, HiPlus, HiOutlineShoppingBag, HiOutlineTruck, HiOutlineShieldCheck } from 'react-icons/hi';
import toast from 'react-hot-toast';

const ProductDetailPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { currentProduct: product, loading } = useSelector((s) => s.products);
  const { user } = useSelector((s) => s.auth);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' });

  const isWishlisted = user?.wishlist?.includes(product?._id);

  useEffect(() => {
    dispatch(fetchProduct(id));
    return () => dispatch(clearCurrentProduct());
  }, [dispatch, id]);

  const handleAddToCart = () => {
    if (!user) { navigate('/login'); return; }
    dispatch(addToCart({ productId: product._id, quantity }));
    toast.success(`${quantity} item(s) added to cart!`);
  };

  const handleWishlist = () => {
    if (!user) { navigate('/login'); return; }
    dispatch(toggleWishlist(product._id));
    toast.success(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist');
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!user) { navigate('/login'); return; }
    dispatch(createReview({ productId: product._id, reviewData: reviewForm }))
      .unwrap()
      .then(() => {
        toast.success('Review submitted!');
        setReviewForm({ rating: 5, comment: '' });
        dispatch(fetchProduct(id));
      })
      .catch((err) => toast.error(err));
  };

  const renderStars = (rating, size = 'w-4 h-4') => {
    return Array.from({ length: 5 }, (_, i) => (
      i < Math.round(rating)
        ? <HiStar key={i} className={`${size} text-amber-400`} />
        : <HiOutlineStar key={i} className={`${size} text-surface-600`} />
    ));
  };

  if (loading || !product) return <PageLoader />;

  const images = product.images?.length > 0 ? product.images : [{ url: 'https://placehold.co/600x600/1e293b/6366f1?text=Product' }];
  const discount = product.comparePrice > product.price
    ? Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100)
    : 0;

  return (
    <div className="page-container pt-24 animate-fade-in">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Images */}
        <div className="space-y-4">
          <div className="glass-light overflow-hidden aspect-square">
            <img
              src={images[selectedImage]?.url}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          {images.length > 1 && (
            <div className="flex space-x-3">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                    selectedImage === i ? 'border-primary-500' : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img.url} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div>
          <p className="text-primary-400 text-sm font-medium mb-2">{product.category}</p>
          <h1 className="text-3xl sm:text-4xl font-bold text-surface-900 mb-3">{product.name}</h1>

          {/* Rating */}
          <div className="flex items-center space-x-2 mb-4">
            <div className="flex items-center space-x-0.5">{renderStars(product.ratings)}</div>
            <span className="text-surface-500 text-sm">{product.ratings} ({product.numReviews} reviews)</span>
          </div>

          {/* Price */}
          <div className="flex items-center space-x-4 mb-6">
            <span className="text-4xl font-bold text-surface-900">${product.price.toFixed(2)}</span>
            {discount > 0 && (
              <>
                <span className="text-xl text-surface-500 line-through">${product.comparePrice.toFixed(2)}</span>
                <span className="badge bg-red-500/20 text-red-400 border border-red-500/30 text-sm">-{discount}%</span>
              </>
            )}
          </div>

          {/* Stock */}
          <div className="mb-6">
            {product.stock > 0 ? (
              <span className="badge-success">✓ In Stock ({product.stock} available)</span>
            ) : (
              <span className="badge-error">✗ Out of Stock</span>
            )}
          </div>

          {/* Brand */}
          {product.brand && (
            <p className="text-surface-500 text-sm mb-6">Brand: <span className="text-surface-900 font-medium">{product.brand}</span></p>
          )}

          {/* Quantity + Add to Cart */}
          {product.stock > 0 && (
            <div className="flex items-center space-x-4 mb-6">
              <div className="flex items-center space-x-0 glass-light overflow-hidden">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-3 text-surface-300 hover:text-surface-900 hover:bg-white/5 transition-all"
                >
                  <HiMinus className="w-4 h-4" />
                </button>
                <span className="px-5 py-3 text-surface-900 font-semibold text-center min-w-[50px] border-x border-surface-200">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className="px-4 py-3 text-surface-300 hover:text-surface-900 hover:bg-white/5 transition-all"
                >
                  <HiPlus className="w-4 h-4" />
                </button>
              </div>
              <button onClick={handleAddToCart} className="btn-primary flex-1 flex items-center justify-center space-x-2">
                <HiOutlineShoppingBag className="w-5 h-5" />
                <span>Add to Cart</span>
              </button>
              <button
                onClick={handleWishlist}
                className={`p-3 rounded-xl border transition-all ${
                  isWishlisted
                    ? 'border-pink-500/30 bg-pink-500/10 text-pink-400'
                    : 'border-surface-200 bg-white/5 text-surface-300 hover:text-pink-400'
                }`}
              >
                {isWishlisted ? <HiHeart className="w-6 h-6" /> : <HiOutlineHeart className="w-6 h-6" />}
              </button>
            </div>
          )}

          {/* Features */}
          <div className="glass-light p-4 space-y-3 mb-6">
            <div className="flex items-center space-x-3 text-sm">
              <HiOutlineTruck className="w-5 h-5 text-primary-400" />
              <span className="text-surface-300">Free shipping on orders over $100</span>
            </div>
            <div className="flex items-center space-x-3 text-sm">
              <HiOutlineShieldCheck className="w-5 h-5 text-primary-400" />
              <span className="text-surface-300">30-day return guarantee</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs — Description / Reviews */}
      <div className="mt-12">
        <div className="flex space-x-0 border-b border-surface-200 mb-6">
          {['description', 'reviews'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 text-sm font-semibold capitalize transition-all border-b-2 ${
                activeTab === tab
                  ? 'text-primary-400 border-primary-500'
                  : 'text-surface-500 border-transparent hover:text-surface-900'
              }`}
            >
              {tab} {tab === 'reviews' && `(${product.numReviews})`}
            </button>
          ))}
        </div>

        {activeTab === 'description' ? (
          <div className="glass-light p-6">
            <p className="text-surface-300 leading-relaxed whitespace-pre-line">{product.description}</p>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Review form */}
            {user && (
              <form onSubmit={handleReviewSubmit} className="glass-light p-6">
                <h3 className="text-surface-900 font-semibold mb-4">Write a Review</h3>
                <div className="mb-4">
                  <label className="block text-sm text-surface-500 mb-2">Rating</label>
                  <div className="flex space-x-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setReviewForm({ ...reviewForm, rating: star })}
                        className="transition-transform hover:scale-110"
                      >
                        {star <= reviewForm.rating
                          ? <HiStar className="w-7 h-7 text-amber-400" />
                          : <HiOutlineStar className="w-7 h-7 text-surface-600" />
                        }
                      </button>
                    ))}
                  </div>
                </div>
                <div className="mb-4">
                  <textarea
                    value={reviewForm.comment}
                    onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                    placeholder="Share your experience with this product..."
                    rows={3}
                    className="input-field resize-none"
                    required
                  />
                </div>
                <button type="submit" className="btn-primary !py-2.5">Submit Review</button>
              </form>
            )}

            {/* Reviews list */}
            {product.reviews && product.reviews.length > 0 ? (
              <div className="space-y-4">
                {product.reviews.map((review) => (
                  <div key={review._id} className="glass-light p-5">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-primary-500 to-purple-500 flex items-center justify-center text-surface-900 text-sm font-semibold">
                          {review.user?.name?.charAt(0) || '?'}
                        </div>
                        <div>
                          <p className="text-surface-900 text-sm font-medium">{review.user?.name || 'User'}</p>
                          <div className="flex space-x-0.5">{renderStars(review.rating, 'w-3 h-3')}</div>
                        </div>
                      </div>
                      <span className="text-surface-500 text-xs">{new Date(review.createdAt).toLocaleDateString()}</span>
                    </div>
                    <p className="text-surface-300 text-sm leading-relaxed">{review.comment}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-10">
                <p className="text-surface-500">No reviews yet. Be the first to review!</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetailPage;
