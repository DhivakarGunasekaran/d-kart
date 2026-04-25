import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { createOrder } from '../store/slices/orderSlice';
import { resetCart } from '../store/slices/cartSlice';
import { selectCartTotal } from '../store/slices/cartSlice';
import { HiOutlineCheck } from 'react-icons/hi';
import toast from 'react-hot-toast';

const steps = ['Shipping', 'Payment', 'Review'];

const CheckoutPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { items } = useSelector((s) => s.cart);
  const { user } = useSelector((s) => s.auth);
  const subtotal = useSelector(selectCartTotal);
  const shipping = subtotal > 100 ? 0 : 10;
  const tax = Math.round(subtotal * 0.08 * 100) / 100;
  const total = Math.round((subtotal + shipping + tax) * 100) / 100;

  const [step, setStep] = useState(0);
  const [processing, setProcessing] = useState(false);
  const [shippingAddress, setShippingAddress] = useState({
    street: user?.address?.street || '',
    city: user?.address?.city || '',
    state: user?.address?.state || '',
    zip: user?.address?.zip || '',
    country: user?.address?.country || '',
  });

  const handleShippingSubmit = (e) => {
    e.preventDefault();
    if (!shippingAddress.street || !shippingAddress.city || !shippingAddress.state || !shippingAddress.zip || !shippingAddress.country) {
      toast.error('Please fill in all shipping fields');
      return;
    }
    setStep(1);
  };

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    setStep(2);
  };

  const handlePlaceOrder = async () => {
    setProcessing(true);
    try {
      const orderItems = items.map((item) => ({
        product: item.product._id,
        name: item.product.name,
        image: item.product.images?.[0]?.url || '',
        price: item.product.price,
        quantity: item.quantity,
      }));

      const result = await dispatch(createOrder({
        orderItems,
        shippingAddress,
        paymentMethod: 'stripe',
      })).unwrap();

      dispatch(resetCart());
      toast.success('Order placed successfully!');
      navigate(`/orders/${result._id}`);
    } catch (error) {
      toast.error(error || 'Failed to place order');
    } finally {
      setProcessing(false);
    }
  };

  if (items.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="page-container pt-24 animate-fade-in">
      {/* Stepper */}
      <div className="flex items-center justify-center mb-10">
        {steps.map((s, i) => (
          <div key={s} className="flex items-center">
            <div className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all ${
              i <= step ? 'text-primary-400' : 'text-surface-500'
            }`}>
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold transition-all ${
                i < step ? 'bg-primary-600 text-surface-900' : i === step ? 'bg-primary-600/20 text-primary-400 border border-primary-500/30' : 'bg-white text-surface-500'
              }`}>
                {i < step ? <HiOutlineCheck className="w-4 h-4" /> : i + 1}
              </div>
              <span className="text-sm font-medium hidden sm:block">{s}</span>
            </div>
            {i < steps.length - 1 && (
              <div className={`w-12 sm:w-20 h-0.5 transition-all ${i < step ? 'bg-primary-500' : 'bg-surface-700'}`} />
            )}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main content */}
        <div className="lg:col-span-2">
          {/* Step 1: Shipping */}
          {step === 0 && (
            <form onSubmit={handleShippingSubmit} className="glass-light p-6 sm:p-8 animate-fade-in">
              <h2 className="text-xl font-bold text-surface-900 mb-6">Shipping Address</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-sm text-surface-500 mb-1.5">Street Address</label>
                  <input
                    type="text"
                    value={shippingAddress.street}
                    onChange={(e) => setShippingAddress({ ...shippingAddress, street: e.target.value })}
                    className="input-field"
                    placeholder="123 Main Street"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-surface-500 mb-1.5">City</label>
                  <input
                    type="text"
                    value={shippingAddress.city}
                    onChange={(e) => setShippingAddress({ ...shippingAddress, city: e.target.value })}
                    className="input-field"
                    placeholder="New York"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-surface-500 mb-1.5">State</label>
                  <input
                    type="text"
                    value={shippingAddress.state}
                    onChange={(e) => setShippingAddress({ ...shippingAddress, state: e.target.value })}
                    className="input-field"
                    placeholder="NY"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-surface-500 mb-1.5">ZIP Code</label>
                  <input
                    type="text"
                    value={shippingAddress.zip}
                    onChange={(e) => setShippingAddress({ ...shippingAddress, zip: e.target.value })}
                    className="input-field"
                    placeholder="10001"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-surface-500 mb-1.5">Country</label>
                  <input
                    type="text"
                    value={shippingAddress.country}
                    onChange={(e) => setShippingAddress({ ...shippingAddress, country: e.target.value })}
                    className="input-field"
                    placeholder="US"
                    required
                  />
                </div>
              </div>
              <button type="submit" className="btn-primary mt-6">Continue to Payment</button>
            </form>
          )}

          {/* Step 2: Payment */}
          {step === 1 && (
            <form onSubmit={handlePaymentSubmit} className="glass-light p-6 sm:p-8 animate-fade-in">
              <h2 className="text-xl font-bold text-surface-900 mb-6">Payment Method</h2>
              <div className="glass p-5 mb-6" style={{ borderRadius: '12px' }}>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-5 h-5 rounded-full border-2 border-primary-500 flex items-center justify-center">
                    <div className="w-2.5 h-2.5 rounded-full bg-primary-500" />
                  </div>
                  <span className="text-surface-900 font-medium">Credit / Debit Card (Stripe)</span>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-surface-500 mb-1.5">Card Number</label>
                    <input type="text" className="input-field" placeholder="4242 4242 4242 4242" defaultValue="4242 4242 4242 4242" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-surface-500 mb-1.5">Expiry</label>
                      <input type="text" className="input-field" placeholder="12/28" defaultValue="12/28" />
                    </div>
                    <div>
                      <label className="block text-sm text-surface-500 mb-1.5">CVC</label>
                      <input type="text" className="input-field" placeholder="123" defaultValue="123" />
                    </div>
                  </div>
                </div>
                <p className="text-xs text-surface-500 mt-3">* Using Stripe test mode. Use card 4242 4242 4242 4242</p>
              </div>
              <div className="flex space-x-3">
                <button type="button" onClick={() => setStep(0)} className="btn-secondary">Back</button>
                <button type="submit" className="btn-primary">Review Order</button>
              </div>
            </form>
          )}

          {/* Step 3: Review */}
          {step === 2 && (
            <div className="space-y-6 animate-fade-in">
              <div className="glass-light p-6">
                <h2 className="text-xl font-bold text-surface-900 mb-4">Review Your Order</h2>
                
                {/* Shipping info */}
                <div className="mb-6">
                  <h3 className="text-sm font-semibold text-surface-500 uppercase tracking-wider mb-2">Shipping To</h3>
                  <p className="text-surface-900">
                    {shippingAddress.street}, {shippingAddress.city}, {shippingAddress.state} {shippingAddress.zip}, {shippingAddress.country}
                  </p>
                </div>

                {/* Order items */}
                <h3 className="text-sm font-semibold text-surface-500 uppercase tracking-wider mb-3">Items</h3>
                <div className="space-y-3">
                  {items.map((item) => (
                    <div key={item._id} className="flex items-center space-x-4 py-3 border-b border-surface-100 last:border-0">
                      <img
                        src={item.product?.images?.[0]?.url || 'https://placehold.co/80x80/1e293b/6366f1?text=P'}
                        alt={item.product?.name}
                        className="w-14 h-14 rounded-lg object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-surface-900 text-sm font-medium truncate">{item.product?.name}</p>
                        <p className="text-surface-500 text-xs">Qty: {item.quantity}</p>
                      </div>
                      <p className="text-surface-900 font-semibold">${(item.product?.price * item.quantity).toFixed(2)}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex space-x-3">
                <button onClick={() => setStep(1)} className="btn-secondary">Back</button>
                <button
                  onClick={handlePlaceOrder}
                  disabled={processing}
                  className="btn-primary flex-1 flex items-center justify-center space-x-2"
                >
                  {processing ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <HiOutlineCheck className="w-5 h-5" />
                      <span>Place Order — ${total.toFixed(2)}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Order summary sidebar */}
        <div className="lg:col-span-1">
          <div className="glass-light p-6 sticky top-24">
            <h2 className="text-lg font-bold text-surface-900 mb-5">Order Summary</h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-surface-500">
                <span>Items ({items.reduce((c, i) => c + i.quantity, 0)})</span>
                <span className="text-surface-900">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-surface-500">
                <span>Shipping</span>
                <span className="text-surface-900">{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between text-surface-500">
                <span>Tax</span>
                <span className="text-surface-900">${tax.toFixed(2)}</span>
              </div>
              <div className="border-t border-surface-200 pt-3 flex justify-between">
                <span className="text-surface-900 font-bold text-base">Total</span>
                <span className="text-surface-900 font-bold text-xl">${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
