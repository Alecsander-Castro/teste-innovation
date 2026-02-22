"use client";

import { useEffect, useRef } from "react";
import { Product } from "../ProductCard/ProductCard";
import Image from "next/image";
import useFormat from "@/hooks/useFormat";

interface Props {
  product: Product;
  onClose: () => void;
}

export default function ProductModal({ product, onClose }: Props) {
  const modalRef = useRef<HTMLDivElement>(null);

  const { formatCurrency } = useFormat();

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  useEffect(() => {
    const focusableElements = modalRef.current?.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
    );

    focusableElements?.[0]?.focus();
  }, []);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  return (
    <div
      className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={onClose}
    >
      <div
        ref={modalRef}
        className="bg-white rounded-lg p-6 w-full max-w-md relative"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="modal-title" className="text-lg font-bold mb-4">
          {product.nome}
        </h2>
        <div className="h-40 relative">
          <Image
            src={product?.imagem}
            alt={product?.nome}
            width={150}
            height={150}
            className="object-contain p-2 h-full w-full"
          />
        </div>
        <p className="text-sm text-gray-600 mb-4">{product.descricao}</p>

        <p className="font-bold text-lg mb-4">
          R$ {formatCurrency(product.preco)}
        </p>

        <button
          onClick={onClose}
          className="bg-[#6abf2e] text-white px-4 py-2 rounded w-full"
        >
          Fechar
        </button>
      </div>
    </div>
  );
}
