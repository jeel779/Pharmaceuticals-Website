"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Search, X, Send, ArrowRight, Info } from "lucide-react";
import {
  ONCOLOGY_PRODUCTS,
  TOTAL_ONCOLOGY_PRODUCTS,
  ONCOLOGY_NOTE,
  type OncologyProductItem,
} from "@/data/oncologyCatalog";
import { useEnquiry } from "@/components/EnquiryModal";

const DOSAGE_FORMS: Array<"ALL" | OncologyProductItem["dosageForm"]> = [
  "ALL",
  "Tablet",
  "Injection",
  "Capsule",
];

export const OncologyCatalogClient: React.FC = () => {
  const [query, setQuery] = useState("");
  const [activeForm, setActiveForm] = useState<
    "ALL" | OncologyProductItem["dosageForm"]
  >("ALL");
  const { openEnquiryModal } = useEnquiry();

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ONCOLOGY_PRODUCTS.filter((product) => {
      const matchesForm =
        activeForm === "ALL" || product.dosageForm === activeForm;
      if (!matchesForm) return false;
      if (!q) return true;
      return (
        product.name.toLowerCase().includes(q) ||
        product.dosageForm.toLowerCase().includes(q) ||
        product.strengths.some((s) => s.toLowerCase().includes(q)) ||
        String(product.srNo).includes(q)
      );
    });
  }, [activeForm, query]);

  return (
    <div className="space-y-5">
      {/* Search + Dosage Form Filter Bar */}
      <div className="bg-slate-50/80 border border-slate-200/90 rounded-2xl p-4 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-[#092b63]">
              Oncology Products List
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">
              Browse all {TOTAL_ONCOLOGY_PRODUCTS} oncology tablets, injections, and capsules with strengths and direct inquiry.
            </p>
          </div>
          <span className="inline-flex items-center self-start sm:self-center px-3 py-1 rounded-full bg-blue-50 text-[#092b63] text-xs font-bold border border-blue-100">
            Showing {filteredProducts.length} of {TOTAL_ONCOLOGY_PRODUCTS}
          </span>
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search oncology products by name, strength, or dosage form (e.g. Capecitabine, Cisplatin, 250 mg)..."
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
          {DOSAGE_FORMS.map((form) => {
            const count =
              form === "ALL"
                ? TOTAL_ONCOLOGY_PRODUCTS
                : ONCOLOGY_PRODUCTS.filter((p) => p.dosageForm === form).length;
            return (
              <button
                key={form}
                type="button"
                onClick={() => setActiveForm(form)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  activeForm === form
                    ? "bg-[#092b63] text-white"
                    : "bg-white text-slate-700 border border-slate-200 hover:border-[#092b63]"
                }`}
              >
                {form === "ALL" ? `All (${count})` : `${form}s (${count})`}
              </button>
            );
          })}
        </div>
      </div>

      {/* Custom Packing Note */}
      <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-amber-50/80 border border-amber-200/80 text-xs sm:text-sm font-medium text-amber-900">
        <Info className="w-4 h-4 text-amber-600 shrink-0" />
        <span>
          <strong>Note:</strong> {ONCOLOGY_NOTE}
        </span>
      </div>

      {/* Product Table */}
      <div className="bg-white border border-slate-200/90 rounded-2xl overflow-hidden shadow-xs">
        {filteredProducts.length === 0 ? (
          <div className="py-12 px-6 text-center space-y-3">
            <p className="text-sm text-slate-600">
              No oncology products matched &ldquo;{query}&rdquo;. You can still inquire directly.
            </p>
            <button
              type="button"
              onClick={() =>
                openEnquiryModal({
                  category: "oncology",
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
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="bg-[#092b63] text-white text-xs font-bold uppercase tracking-wider">
                  <th className="py-3.5 px-4 w-20 text-center">Sr. No.</th>
                  <th className="py-3.5 px-4">Generic Name of Products</th>
                  <th className="py-3.5 px-4 w-64">Strength</th>
                  <th className="py-3.5 px-4 w-32">Dosage Form</th>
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
                        href={`/products/oncology/${product.slug}`}
                        className="font-semibold text-slate-800 hover:text-[#092b63] hover:underline transition-colors"
                      >
                        {product.name}
                      </Link>
                    </td>
                    <td className="py-3.5 px-4 align-top">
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
                    </td>
                    <td className="py-3.5 px-4 align-top">
                      <span
                        className={`inline-block px-2.5 py-1 rounded-md text-[11px] font-bold border ${
                          product.dosageForm === "Injection"
                            ? "bg-blue-50 text-[#092b63] border-blue-200/70"
                            : product.dosageForm === "Capsule"
                            ? "bg-emerald-50 text-[#2d8252] border-emerald-200/70"
                            : "bg-amber-50 text-amber-800 border-amber-200/70"
                        }`}
                      >
                        {product.dosageForm}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 align-top text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-2">
                        <Link
                          href={`/products/oncology/${product.slug}`}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 hover:border-[#092b63] text-slate-700 hover:text-[#092b63] text-xs font-semibold transition-colors"
                        >
                          <span>Details</span>
                          <ArrowRight className="w-3 h-3" />
                        </Link>
                        <button
                          type="button"
                          onClick={() =>
                            openEnquiryModal({
                              category: "oncology",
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
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
