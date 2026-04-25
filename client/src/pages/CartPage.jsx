import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCart, updateCartItem, removeFromCart } from '../store/slices/cartSlice';
import { selectCartTotal } from '../store/slices/cartSlice';
import { HiMinus, HiPlus, HiOutlineTrash, HiOutlineArrowRight, HiOutlineShoppingBag } from 'react-icons/hi';
import toast from 'react-hot-toast';

const CartPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items, loading } = useSelector((s) => s.cart);
  const { user } = useSelector((s) => s.auth);
  const subtotal = useSelector(selectCartTotal);
  const shipping = subtotal > 100 ? 0 : 10;
  const tax = Math.round(subtotal * 0.08 * 100) / 100;
  const total = Math.round((subtotal + shipping + tax) * 100) / 100;

  useEffect(() => {
    if (user) dispatch(fetchCart());
  }, [dispatch, user]);

  const handleQuantity = (itemId, newQty) => {
    if (newQty < 1) return;
    dispatch(updateCartItem({ itemId, quantity: newQty }));
  };

  const handleRemove = (itemId) => {
    dispatch(removeFromCart(itemId));
    toast.success('Item removed from cart');
  };

  if (!user) {
    return (
      <div className="page-container pt-24 text-center animate-fade-in">
        <div className="max-w-md mx-auto py-20">
          <HiOutlineShoppingBag className="w-16 h-16 text-surface-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-surface-900 mb-2">Sign in to view cart</h2>
          <p className="text-surface-500 mb-6">Please log in to access your shopping cart</p>
          <Link to="/login" className="btn-primary inline-block">Sign In</Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="page-container pt-24 text-center animate-fade-in">
        <div className="max-w-md mx-auto py-20">
          <HiOutlineShoppingBag className="w-16 h-16 text-surface-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-surface-900 mb-2">Your cart is empty</h2>
          <p className="text-surface-500 mb-6">Looks like you haven't added anything yet</p>
          <Link to="/products" className="btn-primary inline-block">Start Shopping</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container pt-24 animate-fade-in">
      <h1 className="text-2xl sm:text-3xl font-bold mb-8">Shopping Cart ({items.length} items)</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div key={item._id} className="glass-light p-4 sm:p-5 flex items-center space-x-4">
              <Link to={`/products/${item.product?._id}`} className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden bg-white flex-shrink-0">
                <img
                  src={item.product?.images?.[0]?.url || 'https://placehold.co/200x200/1e293b/6366f1?text=P'}
                  alt={item.product?.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform"
                />
              </Link>
              <div className="flex-1 min-w-0">
                <Link to={`/products/${item.product?._id}`} className="text-surface-900 font-semibold text-sm sm:text-base hover:text-primary-400 transition-colors line-clamp-2">
                  {item.product?.name}
                </Link>
                <p className="text-primary-400 font-bold mt-1">${item.product?.price?.toFixed(2)}</p>
              </div>
              <div className="flex items-center space-x-0 glass overflow-hidden" style={{ borderRadius: '10px' }}>
                <button
                  onClick={() => handleQuantity(item._id, item.quantity - 1)}
                  className="px-3 py-2 text-surface-500 hover:text-surface-900 hover:bg-white/5 transition-all"
                >
                  <HiMinus className="w-3 h-3" />
                </button>
                <span className="px-3 py-2 text-surface-900 text-sm font-semibold min-w-[35px] text-center">{item.quantity}</span>
                <button
                  onClick={() => handleQuantity(item._id, item.quantity + 1)}
                  className="px-3 py-2 text-surface-500 hover:text-surface-900 hover:bg-white/5 transition-all"
                >
                  <HiPlus className="w-3 h-3" />
                </button>
              </div>
              <p className="text-surface-900 font-bold text-sm sm:text-base w-20 text-right hidden sm:block">
                ${(item.product?.price * item.quantity).toFixed(2)}
              </p>
              <button
                onClick={() => handleRemove(item._id)}
                className="p-2 text-surface-500 hover:text-red-400 transition-colors"
              >
                <HiOutlineTrash className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>

        {/* Order summary */}
        <div className="lg:col-span-1">
          <div className="glass-light p-6 sticky top-24">
            <h2 className="text-lg font-bold text-surface-900 mb-5">Order Summary</h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-surface-500">
                <span>Subtotal</span>
                <span className="text-surface-900">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-surface-500">
                <span>Shipping</span>
                <span className="text-surface-900">{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between text-surface-500">
                <span>Tax (8%)</span>
                <span className="text-surface-900">${tax.toFixed(2)}</span>
              </div>
              <div className="border-t border-surface-200 pt-3 flex justify-between">
                <span className="text-surface-900 font-bold text-base">Total</span>
                <span className="text-surface-900 font-bold text-xl">${total.toFixed(2)}</span>
              </div>
            </div>
            {subtotal < 100 && (
              <p className="text-xs text-surface-500 mt-3">Add ${(100 - subtotal).toFixed(2)} more for free shipping!</p>
            )}
            <button
              onClick={() => navigate('/checkout')}
              className="btn-primary w-full mt-5 flex items-center justify-center space-x-2"
            >
              <span>Proceed to Checkout</span>
              <HiOutlineArrowRight className="w-5 h-5" />
            </button>
            <Link to="/products" className="block text-center text-primary-400 hover:text-primary-300 text-sm mt-3 transition-colors">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
