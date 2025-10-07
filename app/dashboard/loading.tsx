export default function Loading() {
  return (
    <div className="space-y-8">
      {/* Header skeleton */}
      <div>
        <div className="h-8 w-48 bg-gray-900 rounded animate-pulse mb-2"></div>
        <div className="h-4 w-64 bg-gray-900 rounded animate-pulse"></div>
      </div>

      {/* Quick Actions skeleton */}
      <div className="card p-6">
        <div className="h-6 w-32 bg-gray-900 rounded animate-pulse mb-4"></div>
        <div className="flex flex-wrap gap-4">
          <div className="h-10 w-40 bg-gray-900 rounded animate-pulse"></div>
          <div className="h-10 w-36 bg-gray-900 rounded animate-pulse"></div>
        </div>
      </div>

      {/* Stats skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[...Array(4)].map((_, i) => (
          <div className="card p-6" key={i}>
            <div className="h-5 w-24 bg-gray-900 rounded animate-pulse mb-2"></div>
            <div className="h-8 w-12 bg-gray-900 rounded animate-pulse"></div>
          </div>
        ))}
      </div>

      {/* My Events skeleton */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <div className="h-7 w-32 bg-gray-900 rounded animate-pulse"></div>
          <div className="h-6 w-28 bg-gray-900 rounded animate-pulse"></div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
            <div className="card p-6" key={i}>
              <div className="h-5 w-40 bg-gray-900 rounded animate-pulse mb-2"></div>
              <div className="h-4 w-full bg-gray-900 rounded animate-pulse mb-4"></div>
              <div className="space-y-2 mb-4">
                <div className="h-4 w-32 bg-gray-900 rounded animate-pulse"></div>
                <div className="h-4 w-24 bg-gray-900 rounded animate-pulse"></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* My RSVPs skeleton */}
      <div className="space-y-4">
        <div className="h-7 w-32 bg-gray-900 rounded animate-pulse"></div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(2)].map((_, i) => (
            <div className="card p-6" key={i}>
              <div className="h-5 w-36 bg-gray-900 rounded animate-pulse mb-2"></div>
              <div className="h-6 w-16 bg-gray-900 rounded-full animate-pulse mb-2"></div>
              <div className="h-4 w-full bg-gray-900 rounded animate-pulse mb-4"></div>
              <div className="space-y-2 mb-4">
                <div className="h-4 w-28 bg-gray-900 rounded animate-pulse"></div>
                <div className="h-4 w-20 bg-gray-900 rounded animate-pulse"></div>
              </div>
              <div className="h-10 w-full bg-gray-900 rounded animate-pulse"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
