const Pagination = ({ page, pages, onPageChange }) => {
  if (pages <= 1) return null;

  const getPages = () => {
    const arr = [];
    const start = Math.max(1, page - 2);
    const end = Math.min(pages, page + 2);
    for (let i = start; i <= end; i++) arr.push(i);
    return arr;
  };

  return (
    <div className="flex items-center justify-center space-x-2 mt-8">
      <button
        onClick={() => onPageChange(page - 1)}
        disabled={page <= 1}
        className="px-3 py-2 rounded-lg bg-white text-surface-300 hover:bg-surface-700 hover:text-surface-900 disabled:opacity-30 disabled:cursor-not-allowed transition-all text-sm"
      >
        Prev
      </button>
      {getPages().map((p) => (
        <button
          key={p}
          onClick={() => onPageChange(p)}
          className={`w-10 h-10 rounded-lg text-sm font-medium transition-all ${
            p === page
              ? 'bg-primary-600 text-surface-900 shadow-lg shadow-primary-500/30'
              : 'bg-white text-surface-300 hover:bg-surface-700 hover:text-surface-900'
          }`}
        >
          {p}
        </button>
      ))}
      <button
        onClick={() => onPageChange(page + 1)}
        disabled={page >= pages}
        className="px-3 py-2 rounded-lg bg-white text-surface-300 hover:bg-surface-700 hover:text-surface-900 disabled:opacity-30 disabled:cursor-not-allowed transition-all text-sm"
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
