"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Search, X, Send, ArrowRight } from "lucide-react";
import type { PharmaDosageSection } from "@/data/pharmaceuticalCatalog";
import { useEnquiry } from "@/components/EnquiryModal";

interface Props {
  section: PharmaDosageSection;
}

export const PharmaSectionTableClient: React.FC<Props> = ({ section }) => {
  const [query, setQuery] = useState("");
  const [activeSubGroup, setActiveSubGroup] = useState<string>("ALL");
  const { openEnquiryModal } = useEnquiry();

  const subGroups = useMemo(() => {
    const groups: string[] = [];
    for (const p of section.products) {
      if (p.subGroup && !groups.includes(p.subGroup)) {
        groups.push(p.subGroup);
      }
    }
    return groups;
  }, [section.products]);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return section.products.filter((product) => {
      const matchesGroup =
        activeSubGroup === "ALL" || product.subGroup === activeSubGroup;
      if (!matchesGroup) return false;
      if (!q) return true;
      return (
        product.name.toLowerCase().includes(q) ||
        product.strengths.some((s) => s.toLowerCase().includes(q)) ||
        (product.subGroup && product.subGroup.toLowerCase().includes(q)) ||
        String(product.srNo).includes(q)
      );
    });
  }, [section.products, activeSubGroup, query]);

  return (
    <div className="space-y-5">
      {/* Search + Sub-group Filter Controls */}
      <div className="bg-slate-50/80 border border-slate-200/90 rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
          <div className="relative flex-1 max-w-xl">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search in ${section.shortTitle} by name or strength...`}
              className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-300 bg-white text-sm outline-none focus:border-[#092b63] focus:ring-1 focus:ring-[#092b63]"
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
          <span className="text-xs font-bold text-[#092b63] bg-blue-50 border border-blue-100 px-3 py-1.5 rounded-full self-start sm:self-center">
            Showing {filteredProducts.length} of {section.products.length}
          </span>
        </div>

        {subGroups.length > 0 && (
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveSubGroup("ALL")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                activeSubGroup === "ALL"
                  ? "bg-[#092b63] text-white"
                  : "bg-white text-slate-700 border border-slate-200 hover:border-[#092b63]"
              }`}
            >
              All ({section.products.length})
            </button>
            {subGroups.map((group) => {
              const count = section.products.filter((p) => p.subGroup === group).length;
              return (
                <button
                  key={group}
                  type="button"
                  onClick={() => setActiveSubGroup(group)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    activeSubGroup === group
                      ? "bg-[#092b63] text-white"
                      : "bg-white text-slate-700 border border-slate-200 hover:border-[#092b63]"
                  }`}
                >
                  {group} ({count})
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Responsive Table */}
      <div className="bg-white border border-slate-200/90 rounded-2xl overflow-hidden shadow-xs">
        {filteredProducts.length === 0 ? (
          <div className="py-12 px-6 text-center space-y-3">
            <p className="text-sm text-slate-600">
              No products matched &ldquo;{query}&rdquo; in {section.title}.
            </p>
            <button
              type="button"
              onClick={() =>
                openEnquiryModal({
                  category: "pharmaceuticals",
                  productName: query.trim(),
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
            <table className="w-full text-left border-collapse min-w-[640px]">
              <thead>
                <tr className="bg-[#092b63] text-white text-xs font-bold uppercase tracking-wider">
                  <th className="py-3.5 px-4 w-20 text-center">Sr. No.</th>
                  <th className="py-3.5 px-4">Generic Name of Products</th>
                  {section.hasStrengthColumn && (
                    <th className="py-3.5 px-4 w-64">Strength</th>
                  )}
                  <th className="py-3.5 px-4 text-right w-52">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                {filteredProducts.map((product, index) => {
                  const prevProduct = index > 0 ? filteredProducts[index - 1] : null;
                  const showSubGroupHeader =
                    product.subGroup &&
                    (!prevProduct || prevProduct.subGroup !== product.subGroup);

                  return (
                    <React.Fragment key={product.slug}>
                      {showSubGroupHeader && (
                        <tr className="bg-amber-50/70 border-y border-amber-200/70">
                          <td
                            colSpan={section.hasStrengthColumn ? 4 : 3}
                            className="py-2.5 px-4 text-xs font-extrabold text-[#092b63] uppercase tracking-wider"
                          >
                            {product.subGroup}
                          </td>
                        </tr>
                      )}
                      <tr className="hover:bg-blue-50/35 transition-colors">
                        <td className="py-3.5 px-4 text-center font-semibold text-slate-500 align-top">
                          {product.srNo}.
                        </td>
                        <td className="py-3.5 px-4 align-top">
                          <Link
                            href={`/products/pharmaceuticals/${section.slug}/${product.slug}`}
                            className="font-semibold text-slate-800 hover:text-[#092b63] hover:underline transition-colors"
                          >
                            {product.name}
                          </Link>
                        </td>
                        {section.hasStrengthColumn && (
                          <td className="py-3.5 px-4 align-top">
                            {product.strengths.length > 0 ? (
                              <div className="flex flex-wrap gap-1.5">
                                {product.strengths.map((str) => (
                                  <span
                                    key={str}
                                    className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-xs font-medium border border-slate-200/80"
                                  >
                                    {str}
                                  </span>
                                ))}
                              </div>
                            ) : (
                              <span className="text-xs text-slate-400 italic">
                                Available on request
                              </span>
                            )}
                          </td>
                        )}
                        <td className="py-3.5 px-4 align-top text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-2">
                            <Link
                              href={`/products/pharmaceuticals/${section.slug}/${product.slug}`}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 hover:border-[#092b63] text-slate-700 hover:text-[#092b63] text-xs font-semibold transition-colors"
                            >
                              <span>Details</span>
                              <ArrowRight className="w-3 h-3" />
                            </Link>
                            <button
                              type="button"
                              onClick={() =>
                                openEnquiryModal({
                                  category: "pharmaceuticals",
                                  productName: product.name,
                                  strengths: product.strengths,
                                  strength:
                                    product.strengths.length > 1
                                      ? product.strengths.join(" / ")
                                      : product.strengths[0] || "",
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
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
