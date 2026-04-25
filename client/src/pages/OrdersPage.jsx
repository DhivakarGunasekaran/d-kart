import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMyOrders } from '../store/slices/orderSlice';
import { PageLoader } from '../components/ui/Loader';
import { HiOutlineShoppingBag } from 'react-icons/hi';

const statusColors = {
  Processing: 'badge-warning',
  Shipped: 'badge-info',
  Delivered: 'badge-success',
  Cancelled: 'badge-error',
};

const OrdersPage = () => {
  const dispatch = useDispatch();
  const { orders, loading } = useSelector((s) => s.orders);

  useEffect(() => {
    dispatch(fetchMyOrders());
  }, [dispatch]);

  if (loading) return <PageLoader />;

  return (
    <div className="page-container pt-24 animate-fade-in">
      <h1 className="text-2xl sm:text-3xl font-bold mb-8">My Orders</h1>

      {orders.length === 0 ? (
        <div className="text-center py-20">
          <HiOutlineShoppingBag className="w-16 h-16 text-surface-600 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-surface-900 mb-2">No orders yet</h2>
          <p className="text-surface-500 mb-6">Start shopping to see your orders here</p>
          <Link to="/products" className="btn-primary inline-block">Shop Now</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <Link key={order._id} to={`/orders/${order._id}`} className="block glass-light p-5 hover:border-white/20 transition-all">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-surface-500 mb-1">Order #{order._id.slice(-8).toUpperCase()}</p>
                  <p className="text-surface-900 font-semibold">${order.totalPrice.toFixed(2)}</p>
                </div>
                <div className="text-sm text-surface-500">
                  {order.orderItems.length} item(s) · {new Date(order.createdAt).toLocaleDateString()}
                </div>
                <div className="flex items-center space-x-3">
                  <span className={statusColors[order.orderStatus] || 'badge-info'}>{order.orderStatus}</span>
                  {order.isPaid ? (
                    <span className="badge-success">Paid</span>
                  ) : (
                    <span className="badge-warning">Unpaid</span>
                  )}
                </div>
              </div>
              {/* Order items preview */}
              <div className="flex space-x-2 mt-4">
                {order.orderItems.slice(0, 4).map((item, i) => (
                  <div key={i} className="w-12 h-12 rounded-lg overflow-hidden bg-white">
                    <img src={item.image || 'https://placehold.co/48x48/1e293b/6366f1?text=P'} alt="" className="w-full h-full object-cover" />
                  </div>
                ))}
                {order.orderItems.length > 4 && (
                  <div className="w-12 h-12 rounded-lg bg-white flex items-center justify-center text-xs text-surface-500">
                    +{order.orderItems.length - 4}
                  </div>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrdersPage;
