"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Search, X, Send, ArrowRight } from "lucide-react";
import {
  SURGICAL_PRODUCTS,
  TOTAL_SURGICAL_PRODUCTS,
} from "@/data/surgicalCatalog";
import { useEnquiry } from "@/components/EnquiryModal";

export const SurgicalCatalogClient: React.FC = () => {
  const [query, setQuery] = useState("");
  const [activeGroup, setActiveGroup] = useState<string>("ALL");
  const { openEnquiryModal } = useEnquiry();

  const groups = useMemo(() => {
    const list: string[] = [];
    for (const p of SURGICAL_PRODUCTS) {
      if (!list.includes(p.group)) list.push(p.group);
    }
    return list;
  }, []);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SURGICAL_PRODUCTS.filter((product) => {
      const matchesGroup = activeGroup === "ALL" || product.group === activeGroup;
      if (!matchesGroup) return false;
      if (!q) return true;
      return (
        product.name.toLowerCase().includes(q) ||
        product.group.toLowerCase().includes(q) ||
        product.variants.some((v) => v.toLowerCase().includes(q)) ||
        String(product.srNo).includes(q)
      );
    });
  }, [activeGroup, query]);

  return (
    <div className="space-y-5">
      {/* Search + Category Filter Bar */}
      <div className="bg-slate-50/80 border border-slate-200/90 rounded-2xl p-4 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-[#092b63]">
              Surgical Product Catalog
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">
              Browse all {TOTAL_SURGICAL_PRODUCTS} surgical and hospital disposable products with direct inquiry.
            </p>
          </div>
          <span className="inline-flex items-center self-start sm:self-center px-3 py-1 rounded-full bg-blue-50 text-[#092b63] text-xs font-bold border border-blue-100">
            Showing {filteredProducts.length} of {TOTAL_SURGICAL_PRODUCTS}
          </span>
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search surgical products (e.g. N95 Mask, Latex Gloves, IV Cannula, Syringe)..."
            className="w-full pl-10 pr-10 py-3 rounded-xl border border-slate-300 bg-white text-sm outline-none focus:border-[#092b63] focus:ring-1 focus:ring-[#092b63]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveGroup("ALL")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              activeGroup === "ALL"
                ? "bg-[#092b63] text-white"
                : "bg-white text-slate-700 border border-slate-200 hover:border-[#092b63]"
            }`}
          >
            All ({TOTAL_SURGICAL_PRODUCTS})
          </button>
          {groups.map((group) => {
            const count = SURGICAL_PRODUCTS.filter((p) => p.group === group).length;
            return (
              <button
                key={group}
                type="button"
                onClick={() => setActiveGroup(group)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  activeGroup === group
                    ? "bg-[#092b63] text-white"
                    : "bg-white text-slate-700 border border-slate-200 hover:border-[#092b63]"
                }`}
              >
                {group} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Product Table */}
      <div className="bg-white border border-slate-200/90 rounded-2xl overflow-hidden shadow-xs">
        {filteredProducts.length === 0 ? (
          <div className="py-12 px-6 text-center space-y-3">
            <p className="text-sm text-slate-600">
              No surgical products matched &ldquo;{query}&rdquo;. You can still inquire directly.
            </p>
            <button
              type="button"
              onClick={() =>
                openEnquiryModal({
                  category: "surgical-products",
                  productName: query.trim(),
                  variantLabel: "Type / Variant",
                })
              }
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#092b63] hover:bg-[#123f91] text-white text-xs font-bold cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              Inquire for &ldquo;{query.trim()}&rdquo;
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="bg-[#092b63] text-white text-xs font-bold uppercase tracking-wider">
                  <th className="py-3.5 px-4 w-20 text-center">Sr. No.</th>
                  <th className="py-3.5 px-4">Product Name</th>
                  <th className="py-3.5 px-4 w-64">Variants / Category</th>
                  <th className="py-3.5 px-4 text-right w-52">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                {filteredProducts.map((product) => (
                  <tr
                    key={product.slug}
                    className="hover:bg-blue-50/35 transition-colors"
                  >
                    <td className="py-3.5 px-4 text-center font-semibold text-slate-500 align-top">
                      {product.srNo}.
                    </td>
                    <td className="py-3.5 px-4 align-top">
                      <Link
                        href={`/products/surgical-products/${product.slug}`}
                        className="font-semibold text-slate-800 hover:text-[#092b63] hover:underline transition-colors"
                      >
                        {product.name}
                      </Link>
                      {product.variants.length > 0 && (
                        <ul className="mt-1.5 space-y-1 text-xs text-slate-600">
                          {product.variants.map((variant) => (
                            <li key={variant} className="flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#3fa56b] shrink-0" />
                              <span>{variant}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </td>
                    <td className="py-3.5 px-4 align-top">
                      <span className="inline-block px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-[11px] font-medium border border-slate-200/80">
                        {product.group}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 align-top text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-2">
                        <Link
                          href={`/products/surgical-products/${product.slug}`}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 hover:border-[#092b63] text-slate-700 hover:text-[#092b63] text-xs font-semibold transition-colors"
                        >
                          <span>Details</span>
                          <ArrowRight className="w-3 h-3" />
                        </Link>
                        <button
                          type="button"
                          onClick={() =>
                            openEnquiryModal({
                              category: "surgical-products",
                              productName: product.name,
                              strengths: product.variants,
                              strength:
                                product.variants.length > 1
                                  ? product.variants.join(" / ")
                                  : product.variants[0] || "",
                              variantLabel: "Type / Variant",
                            })
                          }
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#092b63] hover:bg-[#123f91] text-white text-xs font-semibold transition-colors cursor-pointer"
                        >
                          <Send className="w-3 h-3" />
                          <span>Inquire</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
