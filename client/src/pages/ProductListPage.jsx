import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts, fetchCategories } from '../store/slices/productSlice';
import ProductCard from '../components/ui/ProductCard';
import { SkeletonGrid } from '../components/ui/Loader';
import Pagination from '../components/ui/Pagination';
import { HiOutlineFilter, HiOutlineX, HiOutlineAdjustments } from 'react-icons/hi';

const sortOptions = [
  { value: '', label: 'Newest' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
  { value: 'name', label: 'Name: A-Z' },
];

const ProductListPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const dispatch = useDispatch();
  const { products, categories, loading, page, pages, total } = useSelector((s) => s.products);

  const keyword = searchParams.get('keyword') || '';
  const category = searchParams.get('category') || '';
  const sort = searchParams.get('sort') || '';
  const minPrice = searchParams.get('minPrice') || '';
  const maxPrice = searchParams.get('maxPrice') || '';
  const rating = searchParams.get('rating') || '';
  const currentPage = parseInt(searchParams.get('page')) || 1;

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  useEffect(() => {
    const params = {};
    if (keyword) params.keyword = keyword;
    if (category) params.category = category;
    if (sort) params.sort = sort;
    if (minPrice) params.minPrice = minPrice;
    if (maxPrice) params.maxPrice = maxPrice;
    if (rating) params.rating = rating;
    params.page = currentPage;
    params.limit = 12;
    dispatch(fetchProducts(params));
  }, [dispatch, keyword, category, sort, minPrice, maxPrice, rating, currentPage]);

  const updateParam = (key, value) => {
    const params = new URLSearchParams(searchParams);
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    if (key !== 'page') params.delete('page');
    setSearchParams(params);
  };

  const clearFilters = () => {
    setSearchParams({});
  };

  const hasActiveFilters = category || minPrice || maxPrice || rating || keyword;

  const FilterSidebar = () => (
    <div className="space-y-6">
      {/* Categories */}
      <div>
        <h3 className="text-surface-900 font-semibold text-sm mb-3">Categories</h3>
        <div className="space-y-1.5">
          <button
            onClick={() => updateParam('category', '')}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${
              !category ? 'bg-primary-600/20 text-primary-400 font-medium' : 'text-surface-500 hover:text-surface-900 hover:bg-white/5'
            }`}
          >
            All Categories
          </button>
          {categories.map((cat) => (
            <button
              key={cat._id}
              onClick={() => updateParam('category', cat._id)}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all flex justify-between ${
                category === cat._id ? 'bg-primary-600/20 text-primary-400 font-medium' : 'text-surface-500 hover:text-surface-900 hover:bg-white/5'
              }`}
            >
              <span>{cat._id}</span>
              <span className="text-xs text-surface-600">{cat.count}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="text-surface-900 font-semibold text-sm mb-3">Price Range</h3>
        <div className="flex items-center space-x-2">
          <input
            type="number"
            placeholder="Min"
            value={minPrice}
            onChange={(e) => updateParam('minPrice', e.target.value)}
            className="input-field !py-2 !text-sm w-full"
          />
          <span className="text-surface-500">-</span>
          <input
            type="number"
            placeholder="Max"
            value={maxPrice}
            onChange={(e) => updateParam('maxPrice', e.target.value)}
            className="input-field !py-2 !text-sm w-full"
          />
        </div>
      </div>

      {/* Rating */}
      <div>
        <h3 className="text-surface-900 font-semibold text-sm mb-3">Minimum Rating</h3>
        <div className="space-y-1.5">
          {[4, 3, 2, 1].map((r) => (
            <button
              key={r}
              onClick={() => updateParam('rating', rating === String(r) ? '' : String(r))}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all flex items-center space-x-2 ${
                rating === String(r) ? 'bg-primary-600/20 text-primary-400' : 'text-surface-500 hover:text-surface-900 hover:bg-white/5'
              }`}
            >
              <span>{'★'.repeat(r)}{'☆'.repeat(5 - r)}</span>
              <span>& Up</span>
            </button>
          ))}
        </div>
      </div>

      {hasActiveFilters && (
        <button onClick={clearFilters} className="w-full btn-secondary !py-2 !text-sm flex items-center justify-center space-x-2">
          <HiOutlineX className="w-4 h-4" />
          <span>Clear Filters</span>
        </button>
      )}
    </div>
  );

  return (
    <div className="page-container animate-fade-in pt-24">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold">
            {keyword ? `Results for "${keyword}"` : category || 'All Products'}
          </h1>
          <p className="text-surface-500 text-sm mt-1">{total} products found</p>
        </div>
        <div className="flex items-center space-x-3">
          {/* Sort dropdown */}
          <select
            value={sort}
            onChange={(e) => updateParam('sort', e.target.value)}
            className="input-field !py-2 !text-sm !w-auto !pr-8 cursor-pointer"
          >
            {sortOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
          {/* Mobile filter toggle */}
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden btn-secondary !py-2 !px-3"
          >
            <HiOutlineFilter className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Active filter chips */}
      {hasActiveFilters && (
        <div className="flex flex-wrap gap-2 mb-6">
          {keyword && (
            <span className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-primary-500/10 border border-primary-500/20 text-primary-400 text-xs font-medium">
              <span>Search: {keyword}</span>
              <button onClick={() => updateParam('keyword', '')}><HiOutlineX className="w-3 h-3" /></button>
            </span>
          )}
          {category && (
            <span className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-primary-500/10 border border-primary-500/20 text-primary-400 text-xs font-medium">
              <span>{category}</span>
              <button onClick={() => updateParam('category', '')}><HiOutlineX className="w-3 h-3" /></button>
            </span>
          )}
          {(minPrice || maxPrice) && (
            <span className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-primary-500/10 border border-primary-500/20 text-primary-400 text-xs font-medium">
              <span>${minPrice || '0'} - ${maxPrice || '∞'}</span>
              <button onClick={() => { updateParam('minPrice', ''); updateParam('maxPrice', ''); }}><HiOutlineX className="w-3 h-3" /></button>
            </span>
          )}
        </div>
      )}

      <div className="flex gap-8">
        {/* Desktop sidebar */}
        <aside className="hidden lg:block w-64 flex-shrink-0">
          <div className="glass-light p-5 sticky top-24">
            <div className="flex items-center space-x-2 mb-5">
              <HiOutlineAdjustments className="w-5 h-5 text-primary-400" />
              <h2 className="text-surface-900 font-semibold">Filters</h2>
            </div>
            <FilterSidebar />
          </div>
        </aside>

        {/* Mobile sidebar overlay */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div className="absolute inset-0 bg-black/60" onClick={() => setSidebarOpen(false)} />
            <div className="absolute right-0 top-0 bottom-0 w-80 bg-surface-50 p-6 overflow-y-auto animate-slide-down">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-surface-900 font-semibold text-lg">Filters</h2>
                <button onClick={() => setSidebarOpen(false)} className="p-2 hover:bg-white/5 rounded-lg">
                  <HiOutlineX className="w-5 h-5 text-surface-300" />
                </button>
              </div>
              <FilterSidebar />
            </div>
          </div>
        )}

        {/* Product grid */}
        <div className="flex-1">
          {loading ? (
            <SkeletonGrid count={12} />
          ) : products.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-5xl mb-4">🔍</p>
              <h3 className="text-xl font-semibold text-surface-900 mb-2">No products found</h3>
              <p className="text-surface-500 mb-6">Try adjusting your filters or search terms</p>
              <button onClick={clearFilters} className="btn-primary">Clear Filters</button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
                {products.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
              <Pagination page={page} pages={pages} onPageChange={(p) => updateParam('page', p)} />
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductListPage;
