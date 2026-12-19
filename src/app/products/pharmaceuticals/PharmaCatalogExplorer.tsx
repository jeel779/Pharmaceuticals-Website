"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  X,
  ArrowRight,
  Pill,
  FlaskConical,
  Droplets,
  Syringe,
  Eye,
  Sparkles,
  Layers,
  Send,
} from "lucide-react";
import {
  PHARMA_SECTIONS,
  getAllPharmaProducts,
  TOTAL_PHARMA_PRODUCTS,
  type PharmaDosageSection,
} from "@/data/pharmaceuticalCatalog";
import { useEnquiry } from "@/components/EnquiryModal";

function SectionIcon({ iconName, className }: { iconName: PharmaDosageSection["iconName"]; className?: string }) {
  switch (iconName) {
    case "Pill":
    case "Capsule":
      return <Pill className={className} />;
    case "FlaskConical":
      return <FlaskConical className={className} />;
    case "Droplets":
      return <Droplets className={className} />;
    case "Syringe":
      return <Syringe className={className} />;
    case "Eye":
      return <Eye className={className} />;
    case "Sparkles":
      return <Sparkles className={className} />;
    case "Layers":
      return <Layers className={className} />;
  }
}

export const PharmaCatalogExplorer: React.FC = () => {
  const [query, setQuery] = useState("");
  const { openEnquiryModal } = useEnquiry();

  const allProducts = useMemo(() => getAllPharmaProducts(), []);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return allProducts.filter(
      (entry) =>
        entry.product.name.toLowerCase().includes(q) ||
        entry.product.strengths.some((s) => s.toLowerCase().includes(q)) ||
        entry.sectionTitle.toLowerCase().includes(q) ||
        (entry.product.subGroup && entry.product.subGroup.toLowerCase().includes(q))
    );
  }, [allProducts, query]);

  const isSearching = query.trim().length > 0;

  return (
    <div className="space-y-8">
      {/* Search Bar */}
      <div className="bg-slate-50/80 border border-slate-200/90 rounded-2xl p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-[#092b63]">
              Pharmaceutical Product Catalog
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">
              Browse {TOTAL_PHARMA_PRODUCTS}+ formulations by dosage form or search directly by generic name or strength.
            </p>
          </div>
          <span className="inline-flex items-center self-start sm:self-center px-3 py-1 rounded-full bg-blue-50 text-[#092b63] text-xs font-bold border border-blue-100">
            {TOTAL_PHARMA_PRODUCTS} Products Listed
          </span>
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search any product name or strength (e.g. Amoxicillin, 500 mg, Ceftriaxone, Eye Drops)..."
            className="w-full pl-10 pr-10 py-3 rounded-xl border border-slate-300 bg-white text-sm outline-none focus:border-[#092b63] focus:ring-1 focus:ring-[#092b63] transition-colors"
          />
          {isSearching && (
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
      </div>

      {/* Live Search Results */}
      {isSearching ? (
        <div className="bg-white border border-slate-200/90 rounded-2xl overflow-hidden shadow-xs">
          <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
            <p className="text-xs sm:text-sm font-bold text-[#092b63]">
              Found {searchResults.length} matching {searchResults.length === 1 ? "product" : "products"} for &ldquo;{query}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => setQuery("")}
              className="text-xs font-semibold text-[#123f91] hover:underline cursor-pointer"
            >
              View Dosage Forms
            </button>
          </div>

          {searchResults.length === 0 ? (
            <div className="py-12 px-6 text-center space-y-3">
              <p className="text-sm text-slate-600">
                No products matched your search. You can still send us a custom inquiry for any formulation.
              </p>
              <button
                type="button"
                onClick={() =>
                  openEnquiryModal({
                    category: "pharmaceuticals",
                    productName: query.trim(),
                  })
                }
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#092b63] hover:bg-[#123f91] text-white text-xs font-bold transition-colors cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                Inquire for &ldquo;{query.trim()}&rdquo;
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[640px]">
                <thead>
                  <tr className="bg-slate-50/70 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    <th className="py-3 px-4 w-44">Dosage Form</th>
                    <th className="py-3 px-4">Generic Name of Product</th>
                    <th className="py-3 px-4 w-56">Strength</th>
                    <th className="py-3 px-4 text-right w-48">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                  {searchResults.map(({ sectionSlug, sectionShortTitle, product }) => (
                    <tr
                      key={`${sectionSlug}-${product.slug}`}
                      className="hover:bg-blue-50/30 transition-colors"
                    >
                      <td className="py-3.5 px-4 align-top">
                        <Link
                          href={`/products/pharmaceuticals/${sectionSlug}`}
                          className="inline-block px-2.5 py-1 rounded-md bg-blue-50 text-[#092b63] text-[11px] font-semibold hover:bg-blue-100 transition-colors"
                        >
                          {sectionShortTitle}
                        </Link>
                      </td>
                      <td className="py-3.5 px-4 align-top font-semibold text-slate-800">
                        <Link
                          href={`/products/pharmaceuticals/${sectionSlug}/${product.slug}`}
                          className="hover:text-[#092b63] hover:underline"
                        >
                          {product.name}
                        </Link>
                        {product.subGroup && (
                          <span className="block text-[11px] font-normal text-slate-500 mt-0.5">
                            {product.subGroup}
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 align-top">
                        {product.strengths.length > 0 ? (
                          <div className="flex flex-wrap gap-1.5">
                            {product.strengths.map((str) => (
                              <span
                                key={str}
                                className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[11px] font-medium border border-slate-200/80"
                              >
                                {str}
                              </span>
                            ))}
                          </div>
                        ) : (
                          <span className="text-xs text-slate-400 italic">As per requirement</span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 align-top text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-2">
                          <Link
                            href={`/products/pharmaceuticals/${sectionSlug}/${product.slug}`}
                            className="px-2.5 py-1.5 rounded-lg border border-slate-200 hover:border-[#092b63] text-slate-700 hover:text-[#092b63] text-xs font-semibold transition-colors"
                          >
                            Details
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
                            className="px-2.5 py-1.5 rounded-lg bg-[#092b63] hover:bg-[#123f91] text-white text-xs font-semibold transition-colors cursor-pointer"
                          >
                            Inquire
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
      ) : (
        /* Dosage Form Cards Grid */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {PHARMA_SECTIONS.map((section) => (
            <Link
              key={section.slug}
              href={`/products/pharmaceuticals/${section.slug}`}
              className="group p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:shadow-lg hover:border-[#092b63]/40 transition-all duration-300 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="w-11 h-11 rounded-xl bg-blue-50 text-[#092b63] group-hover:bg-[#092b63] group-hover:text-white flex items-center justify-center transition-colors">
                    <SectionIcon iconName={section.iconName} className="w-5 h-5" />
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-[#2d8252] text-[11px] font-bold border border-emerald-100">
                    {section.products.length} {section.products.length === 1 ? "Product" : "Products"}
                  </span>
                </div>

                <div>
                  <h4 className="text-base font-bold text-[#092b63] group-hover:text-[#123f91] transition-colors">
                    {section.title}
                  </h4>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                    {section.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs font-bold text-[#092b63] group-hover:text-[#d97706] transition-colors">
                <span>View Product List &amp; Strengths</span>
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};
