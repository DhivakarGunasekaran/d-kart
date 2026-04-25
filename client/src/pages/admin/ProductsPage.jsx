import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts, createProduct, updateProduct, deleteProduct } from '../../store/slices/productSlice';
import { HiOutlinePlus, HiOutlinePencil, HiOutlineTrash, HiOutlineX } from 'react-icons/hi';
import toast from 'react-hot-toast';

const categories = ['Electronics', 'Clothing', 'Home & Kitchen', 'Books', 'Sports & Outdoors', 'Beauty & Health', 'Toys & Games', 'Automotive', 'Jewelry', 'Other'];
const emptyForm = { name: '', description: '', price: '', comparePrice: '', category: 'Electronics', brand: '', stock: '', featured: false, images: [{ url: '' }] };

const AdminProducts = () => {
  const dispatch = useDispatch();
  const { products, loading } = useSelector((s) => s.products);
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({ ...emptyForm });

  useEffect(() => {
    dispatch(fetchProducts({ limit: 100 }));
  }, [dispatch]);

  const openAdd = () => { setEditId(null); setForm({ ...emptyForm }); setShowModal(true); };
  const openEdit = (p) => {
    setEditId(p._id);
    setForm({ name: p.name, description: p.description, price: p.price, comparePrice: p.comparePrice || '', category: p.category, brand: p.brand || '', stock: p.stock, featured: p.featured, images: p.images?.length ? p.images : [{ url: '' }] });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = { ...form, price: Number(form.price), comparePrice: Number(form.comparePrice) || 0, stock: Number(form.stock), images: form.images.filter(i => i.url) };
    try {
      if (editId) {
        await dispatch(updateProduct({ id: editId, productData: data })).unwrap();
        toast.success('Product updated!');
      } else {
        await dispatch(createProduct(data)).unwrap();
        toast.success('Product created!');
      }
      setShowModal(false);
      dispatch(fetchProducts({ limit: 100 }));
    } catch (err) { toast.error(err); }
  };

  const handleDelete = async (id, name) => {
    if (!confirm(`Delete "${name}"?`)) return;
    try {
      await dispatch(deleteProduct(id)).unwrap();
      toast.success('Product deleted');
    } catch (err) { toast.error(err); }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Products ({products.length})</h1>
        <button onClick={openAdd} className="btn-primary !py-2.5 flex items-center space-x-2">
          <HiOutlinePlus className="w-5 h-5" /><span>Add Product</span>
        </button>
      </div>

      {/* Products table */}
      <div className="glass-light overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-surface-500 border-b border-surface-200">
                <th className="text-left py-3 px-4 font-medium">Product</th>
                <th className="text-left py-3 px-4 font-medium">Category</th>
                <th className="text-left py-3 px-4 font-medium">Price</th>
                <th className="text-left py-3 px-4 font-medium">Stock</th>
                <th className="text-left py-3 px-4 font-medium">Rating</th>
                <th className="text-right py-3 px-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p._id} className="border-b border-surface-100 hover:bg-white/[0.02] transition-colors">
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-3">
                      <img src={p.images?.[0]?.url || 'https://placehold.co/40x40/1e293b/6366f1?text=P'} alt="" className="w-10 h-10 rounded-lg object-cover" />
                      <span className="text-surface-900 font-medium truncate max-w-[200px]">{p.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-surface-500">{p.category}</td>
                  <td className="py-3 px-4 text-surface-900">${p.price.toFixed(2)}</td>
                  <td className="py-3 px-4">
                    <span className={p.stock > 10 ? 'text-emerald-400' : p.stock > 0 ? 'text-amber-400' : 'text-red-400'}>
                      {p.stock}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-amber-400">★ {p.ratings}</td>
                  <td className="py-3 px-4 text-right">
                    <button onClick={() => openEdit(p)} className="p-2 text-surface-500 hover:text-primary-400 transition-colors"><HiOutlinePencil className="w-4 h-4" /></button>
                    <button onClick={() => handleDelete(p._id, p.name)} className="p-2 text-surface-500 hover:text-red-400 transition-colors"><HiOutlineTrash className="w-4 h-4" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60" onClick={() => setShowModal(false)} />
          <div className="relative glass p-6 w-full max-w-2xl max-h-[85vh] overflow-y-auto animate-scale-in" style={{ borderRadius: '16px' }}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-surface-900">{editId ? 'Edit Product' : 'Add Product'}</h2>
              <button onClick={() => setShowModal(false)} className="p-2 hover:bg-white/5 rounded-lg"><HiOutlineX className="w-5 h-5 text-surface-500" /></button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div><label className="block text-sm text-surface-500 mb-1">Name</label><input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-field" required /></div>
              <div><label className="block text-sm text-surface-500 mb-1">Description</label><textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="input-field resize-none" rows={3} required /></div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-sm text-surface-500 mb-1">Price ($)</label><input type="number" step="0.01" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className="input-field" required /></div>
                <div><label className="block text-sm text-surface-500 mb-1">Compare Price ($)</label><input type="number" step="0.01" value={form.comparePrice} onChange={(e) => setForm({ ...form, comparePrice: e.target.value })} className="input-field" /></div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-sm text-surface-500 mb-1">Category</label>
                  <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="input-field">
                    {categories.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div><label className="block text-sm text-surface-500 mb-1">Brand</label><input type="text" value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })} className="input-field" /></div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-sm text-surface-500 mb-1">Stock</label><input type="number" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} className="input-field" required /></div>
                <div className="flex items-end pb-1"><label className="flex items-center space-x-2 cursor-pointer"><input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} className="w-4 h-4 rounded bg-white border-white/20 text-primary-600" /><span className="text-sm text-surface-300">Featured Product</span></label></div>
              </div>
              <div><label className="block text-sm text-surface-500 mb-1">Image URL</label><input type="text" value={form.images[0]?.url || ''} onChange={(e) => setForm({ ...form, images: [{ url: e.target.value }] })} className="input-field" placeholder="https://..." /></div>
              <div className="flex space-x-3 pt-2">
                <button type="button" onClick={() => setShowModal(false)} className="btn-secondary">Cancel</button>
                <button type="submit" className="btn-primary flex-1">{editId ? 'Update Product' : 'Create Product'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProducts;
