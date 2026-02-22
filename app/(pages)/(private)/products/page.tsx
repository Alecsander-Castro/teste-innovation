"use client";

import Header from "@/components/header/Header";
import ProductCard from "@/components/products/ProductCard/ProductCard";
import ProductCardSkeleton from "@/components/products/ProductCardSkeleton/ProductCardSkeleton";
import { useProductsController } from "@/hooks/pages/products/useProductsController";

export default function Products() {
  const {
    search,
    setSearch,
    showFavorites,
    setShowFavorites,
    sortOption,
    setSortOption,
    isLoading,
    filteredAndSortedProducts,
    favorites,
  } = useProductsController();

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex flex-col sm:flex-row gap-4 mb-6 items-center justify-between">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar produto..."
            className="border px-3 py-2 rounded w-full"
          />

          <label className="flex items-center gap-2 text-sm cursor-pointer">
            <input
              type="checkbox"
              checked={showFavorites}
              onChange={() => setShowFavorites((prev) => !prev)}
            />
            Mostrar apenas favoritos
          </label>

          <select
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
            className="border rounded px-3 py-1 text-sm"
          >
            <option value="">Ordenar por</option>
            <option value="price-asc">Preço ↑</option>
            <option value="price-desc">Preço ↓</option>
            <option value="name-asc">Nome A → Z</option>
            <option value="name-desc">Nome Z → A</option>
          </select>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {isLoading &&
            Array.from({ length: 10 }).map((_, index) => (
              <ProductCardSkeleton key={index} />
            ))}

          {!isLoading &&
            filteredAndSortedProducts.map((product, index) => (
              <ProductCard
                key={product.referencia}
                product={product}
                favorites={favorites}
                priority={index === 0}
              />
            ))}
        </div>
      </main>
    </div>
  );
}
