"use client";

export default function ProductCardSkeleton() {
  return (
    <div className="border border-gray-200 rounded bg-white p-3 animate-pulse">
      <div className="h-5 bg-gray-200 rounded w-3/4 mx-auto mb-2" />
      <div className="h-4 bg-gray-200 rounded w-1/4 mx-auto mb-4" />

      <div className="h-40 bg-gray-200 rounded mb-4" />

      <div className="h-3 bg-gray-200 rounded w-full mb-2" />
      <div className="h-3 bg-gray-200 rounded w-5/6 mb-4" />

      <div className="h-4 bg-gray-200 rounded w-1/3 ml-auto mb-2" />
      <div className="h-6 bg-gray-200 rounded w-1/2 ml-auto mb-4" />

      <div className="h-8 bg-gray-200 rounded w-full" />
    </div>
  );
}
