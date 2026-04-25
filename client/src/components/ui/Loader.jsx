const Loader = ({ size = 'md' }) => {
  const sizes = {
    sm: 'w-5 h-5',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  };

  return (
    <div className="flex items-center justify-center py-12">
      <div className={`${sizes[size]} border-2 border-surface-200 border-t-primary-500 rounded-full animate-spin`} />
    </div>
  );
};

export const SkeletonCard = () => (
  <div className="glass-light overflow-hidden">
    <div className="aspect-square skeleton" />
    <div className="p-4 space-y-3">
      <div className="h-3 skeleton w-1/3" />
      <div className="h-4 skeleton w-3/4" />
      <div className="h-3 skeleton w-1/2" />
      <div className="h-5 skeleton w-1/4" />
    </div>
  </div>
);

export const SkeletonGrid = ({ count = 8 }) => (
  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
    {Array.from({ length: count }, (_, i) => <SkeletonCard key={i} />)}
  </div>
);

export const PageLoader = () => (
  <div className="flex items-center justify-center min-h-[60vh]">
    <div className="text-center">
      <div className="w-12 h-12 border-2 border-surface-200 border-t-primary-500 rounded-full animate-spin mx-auto mb-4" />
      <p className="text-surface-500 text-sm">Loading...</p>
    </div>
  </div>
);

export default Loader;
