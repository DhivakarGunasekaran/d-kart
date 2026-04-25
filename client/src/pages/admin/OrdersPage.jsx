import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAllOrders, updateOrderStatus } from '../../store/slices/orderSlice';
import { PageLoader } from '../../components/ui/Loader';
import toast from 'react-hot-toast';

const statusOptions = ['Processing', 'Shipped', 'Delivered', 'Cancelled'];
const statusColors = { Processing: 'badge-warning', Shipped: 'badge-info', Delivered: 'badge-success', Cancelled: 'badge-error' };

const AdminOrders = () => {
  const dispatch = useDispatch();
  const { allOrders, loading } = useSelector((s) => s.orders);

  useEffect(() => {
    dispatch(fetchAllOrders());
  }, [dispatch]);

  const handleStatusChange = (id, newStatus) => {
    dispatch(updateOrderStatus({ id, orderStatus: newStatus }))
      .unwrap()
      .then(() => toast.success('Order status updated'))
      .catch((err) => toast.error(err));
  };

  if (loading) return <PageLoader />;

  return (
    <div className="space-y-6 animate-fade-in">
      <h1 className="text-2xl font-bold">All Orders ({allOrders.length})</h1>

      <div className="glass-light overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-surface-500 border-b border-surface-200">
                <th className="text-left py-3 px-4 font-medium">Order ID</th>
                <th className="text-left py-3 px-4 font-medium">Customer</th>
                <th className="text-left py-3 px-4 font-medium">Items</th>
                <th className="text-left py-3 px-4 font-medium">Total</th>
                <th className="text-left py-3 px-4 font-medium">Payment</th>
                <th className="text-left py-3 px-4 font-medium">Status</th>
                <th className="text-left py-3 px-4 font-medium">Date</th>
              </tr>
            </thead>
            <tbody>
              {allOrders.map((order) => (
                <tr key={order._id} className="border-b border-surface-100 hover:bg-white/[0.02] transition-colors">
                  <td className="py-3 px-4 text-surface-900 font-mono text-xs">#{order._id.slice(-8).toUpperCase()}</td>
                  <td className="py-3 px-4 text-surface-300">{order.user?.name || 'N/A'}</td>
                  <td className="py-3 px-4 text-surface-500">{order.orderItems?.length}</td>
                  <td className="py-3 px-4 text-surface-900 font-medium">${order.totalPrice.toFixed(2)}</td>
                  <td className="py-3 px-4">
                    {order.isPaid ? <span className="badge-success">Paid</span> : <span className="badge-warning">Pending</span>}
                  </td>
                  <td className="py-3 px-4">
                    <select
                      value={order.orderStatus}
                      onChange={(e) => handleStatusChange(order._id, e.target.value)}
                      className="bg-white border border-surface-200 rounded-lg px-2 py-1.5 text-xs text-surface-900 focus:outline-none focus:border-primary-500/50 cursor-pointer"
                    >
                      {statusOptions.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                  <td className="py-3 px-4 text-surface-500 text-xs">{new Date(order.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {allOrders.length === 0 && <p className="text-center text-surface-500 py-8">No orders yet</p>}
        </div>
      </div>
    </div>
  );
};

export default AdminOrders;
