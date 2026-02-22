"use client";

import useFormat from "@/hooks/useFormat";
import Image from "next/image";
import { useState } from "react";
import ProductModal from "../ProductModal/ProductModal";
import { useFavorites } from "@/hooks/useFavorites";
import { IconButton } from "@mui/material";
import { Favorite, FavoriteBorder } from "@mui/icons-material";

export interface Product {
  nome: string;
  codigo: string;
  referencia: string;
  descricao: string;
  preco: string;
  imagem: string;
}

const mockColors = [
  "#d1d5db",
  "#9ca3af",
  "#1f2937",
  "#2563eb",
  "#16a34a",
  "#dc2626",
  "#f97316",
  "#7c3aed",
];

export default function ProductCard({
  product,
  priority = false,
  favorites,
}: {
  product: Product;
  priority?: boolean;
  favorites: ReturnType<typeof useFavorites>;
}) {
  const [open, setOpen] = useState(false);

  const { formatCurrency } = useFormat();
  const { toggleFavorite, isFavorite } = favorites;

  const favorite = isFavorite(product.referencia);

  return (
    <div className="border border-gray-200 rounded bg-white flex flex-col h-full hover:shadow-2xl  transform transition-all duration-300 cursor-pointer">
      <div className="text-center pt-3 pb-1">
        <p className="font-bold text-sm text-gray-800 line-clamp-2 min-h-10">
          {product.nome}
        </p>
        <p className="text-xs text-gray-500">{product?.codigo}</p>
      </div>

      <div className="relative mx-2 border border-gray-100 rounded">
        <span className="absolute top-1 right-1 text-[11px] font-extrabold text-blue-400 z-10">
          EXCLUSIVO!
        </span>

        <div className="h-40 relative">
          <Image
            src={product?.imagem}
            alt={product?.nome}
            width={150}
            height={150}
            priority={priority}
            className="object-contain p-2 h-full w-full"
          />
        </div>
        <div className="flex items-center gap-1 px-2 pb-2">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#6abf2e"
            strokeWidth="1.5"
          >
            <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
            <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
            <line x1="12" y1="22.08" x2="12" y2="12" />
          </svg>
          <span className="text-[10px] text-gray-500 leading-tight">
            com embalagem
            <br />
            especial
          </span>
        </div>

        <div className="absolute top-1 left-1 z-10">
          <IconButton
            onClick={() => toggleFavorite(product.referencia)}
            aria-label={
              favorites.isFavorite(product.referencia)
                ? "Remover dos favoritos"
                : "Adicionar aos favoritos"
            }
            aria-pressed={favorites.isFavorite(product.referencia)}
          >
            {favorite ? (
              <Favorite
                sx={{
                  color: "#ef4444",
                  transition: "0.2s",
                  transform: favorite ? "scale(1.1)" : "scale(1)",
                }}
              />
            ) : (
              <FavoriteBorder sx={{ color: "#9ca3af" }} />
            )}
          </IconButton>
        </div>
      </div>

      <div className="px-2 pt-4 flex-1 flex flex-col">
        <p className="text-[11px] text-gray-600 leading-tight line-clamp-2">
          {product?.descricao}
        </p>
      </div>

      <div className="px-2 pt-1">
        <p className="text-[11px] text-gray-500 mb-1">Cores:</p>

        <div className="flex flex-wrap gap-2">
          {mockColors.map((color, index) => (
            <span
              key={index}
              className="w-4 h-4 rounded-full border border-gray-300 cursor-pointer hover:ring-2 hover:ring-[#6abf2e] transition duration-200"
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </div>
      <div className="px-2 pt-2 text-right mt-auto">
        <p className="text-[10px] text-gray-400">a partir de</p>
        <p className="text-lg font-bold text-gray-800">
          R$ {formatCurrency(product?.preco)}
        </p>
        <p className="text-[9px] text-gray-400">gerado pela melhor oferta</p>
      </div>

      <div className="p-2 mt-auto">
        <button
          onClick={() => setOpen(true)}
          className="w-full bg-[#6abf2e] hover:bg-[#5aaf1e] transition-colors text-white text-xs font-bold py-2 rounded"
        >
          CONFIRA
        </button>
      </div>
      {open && (
        <ProductModal product={product} onClose={() => setOpen(false)} />
      )}
    </div>
  );
}
