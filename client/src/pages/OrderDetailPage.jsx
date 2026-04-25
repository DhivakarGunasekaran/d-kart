import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchOrder } from '../store/slices/orderSlice';
import { PageLoader } from '../components/ui/Loader';
import { HiOutlineCheck, HiOutlineTruck, HiOutlineShoppingBag, HiOutlineCreditCard } from 'react-icons/hi';

const statusSteps = ['Processing', 'Shipped', 'Delivered'];

const OrderDetailPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { currentOrder: order, loading } = useSelector((s) => s.orders);

  useEffect(() => {
    dispatch(fetchOrder(id));
  }, [dispatch, id]);

  if (loading || !order) return <PageLoader />;

  const currentStepIndex = statusSteps.indexOf(order.orderStatus);

  return (
    <div className="page-container pt-24 animate-fade-in">
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="text-surface-500 text-sm mb-1">Order Details</p>
          <h1 className="text-2xl font-bold text-surface-900">#{order._id.slice(-8).toUpperCase()}</h1>
        </div>
        <div className="text-right">
          <p className="text-surface-500 text-sm">{new Date(order.createdAt).toLocaleDateString()}</p>
          {order.isPaid ? <span className="badge-success mt-1">Paid</span> : <span className="badge-warning mt-1">Unpaid</span>}
        </div>
      </div>

      {/* Status tracker */}
      {order.orderStatus !== 'Cancelled' && (
        <div className="glass-light p-6 mb-8">
          <div className="flex items-center justify-between">
            {statusSteps.map((step, i) => (
              <div key={step} className="flex items-center flex-1 last:flex-none">
                <div className="flex flex-col items-center">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    i <= currentStepIndex
                      ? 'bg-primary-600 text-surface-900 shadow-lg shadow-primary-500/30'
                      : 'bg-white text-surface-500'
                  }`}>
                    {i === 0 && <HiOutlineShoppingBag className="w-5 h-5" />}
                    {i === 1 && <HiOutlineTruck className="w-5 h-5" />}
                    {i === 2 && <HiOutlineCheck className="w-5 h-5" />}
                  </div>
                  <span className={`text-xs mt-2 ${i <= currentStepIndex ? 'text-primary-400' : 'text-surface-500'}`}>{step}</span>
                </div>
                {i < statusSteps.length - 1 && (
                  <div className={`flex-1 h-0.5 mx-4 ${i < currentStepIndex ? 'bg-primary-500' : 'bg-surface-700'}`} />
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* Order items */}
          <div className="glass-light p-6">
            <h2 className="text-lg font-bold text-surface-900 mb-4">Items</h2>
            <div className="space-y-4">
              {order.orderItems.map((item, i) => (
                <div key={i} className="flex items-center space-x-4">
                  <div className="w-16 h-16 rounded-xl overflow-hidden bg-white flex-shrink-0">
                    <img src={item.image || 'https://placehold.co/64x64/1e293b/6366f1?text=P'} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <Link to={`/products/${item.product}`} className="text-surface-900 font-medium text-sm hover:text-primary-400 transition-colors">{item.name}</Link>
                    <p className="text-surface-500 text-xs">Qty: {item.quantity} × ${item.price.toFixed(2)}</p>
                  </div>
                  <p className="text-surface-900 font-semibold">${(item.price * item.quantity).toFixed(2)}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Shipping address */}
          <div className="glass-light p-6">
            <h2 className="text-lg font-bold text-surface-900 mb-3">Shipping Address</h2>
            <p className="text-surface-300 text-sm">
              {order.shippingAddress.street}, {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zip}, {order.shippingAddress.country}
            </p>
          </div>
        </div>

        {/* Price summary */}
        <div className="glass-light p-6 h-fit">
          <h2 className="text-lg font-bold text-surface-900 mb-5">Price Summary</h2>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between text-surface-500"><span>Items</span><span className="text-surface-900">${order.itemsPrice.toFixed(2)}</span></div>
            <div className="flex justify-between text-surface-500"><span>Shipping</span><span className="text-surface-900">{order.shippingPrice === 0 ? 'Free' : `$${order.shippingPrice.toFixed(2)}`}</span></div>
            <div className="flex justify-between text-surface-500"><span>Tax</span><span className="text-surface-900">${order.taxPrice.toFixed(2)}</span></div>
            <div className="border-t border-surface-200 pt-3 flex justify-between">
              <span className="text-surface-900 font-bold text-base">Total</span>
              <span className="text-surface-900 font-bold text-xl">${order.totalPrice.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailPage;
