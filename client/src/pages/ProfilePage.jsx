import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getProfile, updateProfile } from '../store/slices/authSlice';
import { HiOutlineUser, HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker } from 'react-icons/hi';
import toast from 'react-hot-toast';

const ProfilePage = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((s) => s.auth);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', address: { street: '', city: '', state: '', zip: '', country: '' } });

  useEffect(() => {
    dispatch(getProfile());
  }, [dispatch]);

  useEffect(() => {
    if (user) {
      setForm({
        name: user.name || '',
        phone: user.phone || '',
        address: {
          street: user.address?.street || '',
          city: user.address?.city || '',
          state: user.address?.state || '',
          zip: user.address?.zip || '',
          country: user.address?.country || '',
        },
      });
    }
  }, [user]);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(updateProfile(form))
      .unwrap()
      .then(() => { toast.success('Profile updated!'); setEditing(false); })
      .catch((err) => toast.error(err));
  };

  return (
    <div className="page-container pt-24 animate-fade-in">
      <div className="max-w-2xl mx-auto">
        {/* Profile header */}
        <div className="glass-light p-8 text-center mb-6">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-500 to-purple-500 flex items-center justify-center text-surface-900 text-3xl font-bold mx-auto mb-4 shadow-xl shadow-primary-500/30">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <h1 className="text-2xl font-bold text-surface-900">{user?.name}</h1>
          <p className="text-surface-500 text-sm mt-1">{user?.email}</p>
          <span className={`inline-block mt-2 text-xs px-3 py-1 rounded-full ${user?.role === 'admin' ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' : 'bg-primary-500/20 text-primary-400 border border-primary-500/30'}`}>
            {user?.role?.toUpperCase()}
          </span>
        </div>

        {/* Profile form */}
        <div className="glass-light p-6 sm:p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-surface-900">Profile Details</h2>
            {!editing && (
              <button onClick={() => setEditing(true)} className="btn-secondary !py-2 !px-4 !text-sm">Edit</button>
            )}
          </div>

          {editing ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm text-surface-500 mb-1.5">Name</label>
                <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-field" />
              </div>
              <div>
                <label className="block text-sm text-surface-500 mb-1.5">Phone</label>
                <input type="text" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="input-field" placeholder="+1234567890" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-sm text-surface-500 mb-1.5">Street</label>
                  <input type="text" value={form.address.street} onChange={(e) => setForm({ ...form, address: { ...form.address, street: e.target.value } })} className="input-field" />
                </div>
                <div>
                  <label className="block text-sm text-surface-500 mb-1.5">City</label>
                  <input type="text" value={form.address.city} onChange={(e) => setForm({ ...form, address: { ...form.address, city: e.target.value } })} className="input-field" />
                </div>
                <div>
                  <label className="block text-sm text-surface-500 mb-1.5">State</label>
                  <input type="text" value={form.address.state} onChange={(e) => setForm({ ...form, address: { ...form.address, state: e.target.value } })} className="input-field" />
                </div>
                <div>
                  <label className="block text-sm text-surface-500 mb-1.5">ZIP</label>
                  <input type="text" value={form.address.zip} onChange={(e) => setForm({ ...form, address: { ...form.address, zip: e.target.value } })} className="input-field" />
                </div>
                <div>
                  <label className="block text-sm text-surface-500 mb-1.5">Country</label>
                  <input type="text" value={form.address.country} onChange={(e) => setForm({ ...form, address: { ...form.address, country: e.target.value } })} className="input-field" />
                </div>
              </div>
              <div className="flex space-x-3 pt-2">
                <button type="button" onClick={() => setEditing(false)} className="btn-secondary">Cancel</button>
                <button type="submit" className="btn-primary">Save Changes</button>
              </div>
            </form>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center space-x-3 text-sm"><HiOutlineUser className="w-5 h-5 text-primary-400" /><span className="text-surface-500">Name:</span><span className="text-surface-900">{user?.name}</span></div>
              <div className="flex items-center space-x-3 text-sm"><HiOutlineMail className="w-5 h-5 text-primary-400" /><span className="text-surface-500">Email:</span><span className="text-surface-900">{user?.email}</span></div>
              <div className="flex items-center space-x-3 text-sm"><HiOutlinePhone className="w-5 h-5 text-primary-400" /><span className="text-surface-500">Phone:</span><span className="text-surface-900">{user?.phone || 'Not set'}</span></div>
              <div className="flex items-start space-x-3 text-sm"><HiOutlineLocationMarker className="w-5 h-5 text-primary-400 mt-0.5" /><span className="text-surface-500">Address:</span>
                <span className="text-surface-900">{user?.address?.street ? `${user.address.street}, ${user.address.city}, ${user.address.state} ${user.address.zip}, ${user.address.country}` : 'Not set'}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
