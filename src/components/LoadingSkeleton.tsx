import React from "react";

export const LoadingSkeleton: React.FC = () => {
  return (
    <div className="w-full space-y-6 animate-pulse">
      {/* Profile Header Skeleton */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-b border-white/5 pb-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10" />
          <div className="space-y-2">
            <div className="h-6 w-32 bg-white/10 rounded" />
            <div className="h-4 w-24 bg-white/5 rounded" />
            <div className="h-4 w-48 bg-white/5 rounded" />
          </div>
        </div>
        <div className="h-10 w-36 bg-white/10 rounded-xl" />
      </div>

      {/* Stats Grid Skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-20 bg-white/5 border border-white/5 rounded-xl p-4 flex flex-col justify-center items-center space-y-2">
            <div className="h-6 w-12 bg-white/10 rounded" />
            <div className="h-3 w-16 bg-white/5 rounded" />
          </div>
        ))}
      </div>

      {/* Content Split Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
        {/* Left Column */}
        <div className="space-y-4">
          <div className="h-5 w-32 bg-white/10 rounded" />
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-12 bg-white/5 border border-white/5 rounded-xl p-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-white/10" />
                <div className="h-4 w-16 bg-white/5 rounded" />
              </div>
              <div className="h-4 w-8 bg-white/5 rounded" />
            </div>
          ))}
        </div>

        {/* Right Column */}
        <div className="space-y-4">
          <div className="h-5 w-40 bg-white/10 rounded" />
          <div className="space-y-3">
            <div className="h-16 bg-white/5 border border-white/5 rounded-xl p-3" />
            <div className="h-16 bg-white/5 border border-white/5 rounded-xl p-3" />
          </div>
        </div>
      </div>
    </div>
  );
};
export default LoadingSkeleton;
