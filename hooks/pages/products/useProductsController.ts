"use client";

import { useMemo, useState } from "react";
import { useFavorites } from "@/hooks/useFavorites";
import { useProducts } from "@/hooks/useProducts";

export function useProductsController() {
  const [search, setSearch] = useState("");
  const [showFavorites, setShowFavorites] = useState(false);
  const [sortOption, setSortOption] = useState("");

  const { data: products, isLoading } = useProducts(search);
  const favorites = useFavorites();

  const filteredAndSortedProducts = useMemo(() => {
    const base = products ?? [];

    const filtered = showFavorites
      ? base.filter((p) => favorites.isFavorite(p.referencia))
      : base;

    const sorted = [...filtered].sort((a, b) => {
      switch (sortOption) {
        case "price-asc":
          return Number(a.preco) - Number(b.preco);

        case "price-desc":
          return Number(b.preco) - Number(a.preco);

        case "name-asc":
          return a.nome.localeCompare(b.nome);

        case "name-desc":
          return b.nome.localeCompare(a.nome);

        default:
          return 0;
      }
    });

    return sorted;
  }, [products, showFavorites, sortOption, favorites]);

  return {
    search,
    setSearch,
    showFavorites,
    setShowFavorites,
    sortOption,
    setSortOption,
    isLoading,
    filteredAndSortedProducts,
    favorites,
  };
}
