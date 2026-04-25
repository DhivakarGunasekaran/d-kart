import { useEffect, useState } from 'react';
import API from '../../utils/api';
import { PageLoader } from '../../components/ui/Loader';
import { HiOutlineCurrencyDollar, HiOutlineShoppingBag, HiOutlineCube, HiOutlineUsers } from 'react-icons/hi';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await API.get('/admin/stats');
        setStats(data.stats);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <PageLoader />;

  const statCards = [
    { label: 'Total Revenue', value: `$${stats?.totalRevenue?.toLocaleString() || 0}`, icon: HiOutlineCurrencyDollar, color: 'from-emerald-500 to-green-600', shadow: 'shadow-emerald-500/25' },
    { label: 'Total Orders', value: stats?.totalOrders || 0, icon: HiOutlineShoppingBag, color: 'from-blue-500 to-cyan-600', shadow: 'shadow-blue-500/25' },
    { label: 'Products', value: stats?.totalProducts || 0, icon: HiOutlineCube, color: 'from-purple-500 to-violet-600', shadow: 'shadow-purple-500/25' },
    { label: 'Users', value: stats?.totalUsers || 0, icon: HiOutlineUsers, color: 'from-orange-500 to-amber-600', shadow: 'shadow-orange-500/25' },
  ];

  const statusColors = { Processing: 'badge-warning', Shipped: 'badge-info', Delivered: 'badge-success', Cancelled: 'badge-error' };

  return (
    <div className="space-y-8 animate-fade-in">
      <h1 className="text-2xl sm:text-3xl font-bold">Dashboard</h1>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card, i) => (
          <div key={i} className={`glass-light p-5 relative overflow-hidden`}>
            <div className={`absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-br ${card.color} rounded-full opacity-10 blur-xl`} />
            <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center text-surface-900 shadow-lg ${card.shadow} mb-3`}>
              <card.icon className="w-6 h-6" />
            </div>
            <p className="text-surface-500 text-sm">{card.label}</p>
            <p className="text-2xl font-bold text-surface-900 mt-1">{card.value}</p>
          </div>
        ))}
      </div>

      {/* Revenue chart (simple bar visualization) */}
      {stats?.monthlyRevenue?.length > 0 && (
        <div className="glass-light p-6">
          <h2 className="text-lg font-bold text-surface-900 mb-4">Monthly Revenue</h2>
          <div className="flex items-end space-x-4 h-40">
            {stats.monthlyRevenue.map((m, i) => {
              const maxRev = Math.max(...stats.monthlyRevenue.map(r => r.revenue));
              const height = maxRev > 0 ? (m.revenue / maxRev) * 100 : 0;
              return (
                <div key={i} className="flex-1 flex flex-col items-center">
                  <div
                    className="w-full bg-gradient-to-t from-primary-600 to-primary-400 rounded-t-lg transition-all duration-500 min-h-[4px]"
                    style={{ height: `${height}%` }}
                  />
                  <p className="text-xs text-surface-500 mt-2">{m._id.split('-')[1]}</p>
                  <p className="text-xs text-surface-500">${m.revenue.toFixed(0)}</p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Recent orders */}
      <div className="glass-light p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-surface-900">Recent Orders</h2>
          <Link to="/admin/orders" className="text-primary-400 hover:text-primary-300 text-sm transition-colors">View All</Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-surface-500 border-b border-surface-200">
                <th className="text-left py-3 px-2 font-medium">Order ID</th>
                <th className="text-left py-3 px-2 font-medium">Customer</th>
                <th className="text-left py-3 px-2 font-medium">Total</th>
                <th className="text-left py-3 px-2 font-medium">Status</th>
                <th className="text-left py-3 px-2 font-medium">Date</th>
              </tr>
            </thead>
            <tbody>
              {stats?.recentOrders?.slice(0, 5).map((order) => (
                <tr key={order._id} className="border-b border-surface-100 hover:bg-white/[0.02] transition-colors">
                  <td className="py-3 px-2 text-surface-900 font-mono text-xs">#{order._id.slice(-8).toUpperCase()}</td>
                  <td className="py-3 px-2 text-surface-300">{order.user?.name || 'N/A'}</td>
                  <td className="py-3 px-2 text-surface-900 font-medium">${order.totalPrice.toFixed(2)}</td>
                  <td className="py-3 px-2"><span className={statusColors[order.orderStatus]}>{order.orderStatus}</span></td>
                  <td className="py-3 px-2 text-surface-500">{new Date(order.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {(!stats?.recentOrders || stats.recentOrders.length === 0) && (
            <p className="text-center text-surface-500 py-8">No orders yet</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
