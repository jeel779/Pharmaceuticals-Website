import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ChevronRight,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Apple,
  Phone,
  Mail,
  Sparkles,
} from "lucide-react";
import {
  NUTRA_SECTIONS,
  getNutraProduct,
} from "@/data/nutraceuticalCatalog";
import { NutraProductInquiryClient } from "./NutraProductInquiryClient";

interface Props {
  params: Promise<{ section: string; productSlug: string }>;
}

export async function generateStaticParams() {
  return NUTRA_SECTIONS.flatMap((section) =>
    section.products.map((product) => ({
      section: section.slug,
      productSlug: product.slug,
    }))
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { section: sectionSlug, productSlug } = await params;
  const result = getNutraProduct(sectionSlug, productSlug);
  if (!result) return {};

  const { section, product } = result;
  return {
    title: `${product.name} | ${section.shortTitle} | KANISH PHARMACEUTICALS PVT LTD.`,
    description: `Export inquiry and product details for ${product.name} under ${section.title} from Kanish Pharmaceuticals Pvt. Ltd.`,
  };
}

export default async function NutraProductDetailPage({ params }: Props) {
  const { section: sectionSlug, productSlug } = await params;
  const result = getNutraProduct(sectionSlug, productSlug);

  if (!result) {
    notFound();
  }

  const { section, product } = result;
  const relatedProducts = section.products
    .filter((p) => p.slug !== product.slug)
    .slice(0, 6);

  return (
    <div className="w-full bg-white text-slate-800">
      {/* 1. HERO BREADCRUMB BANNER */}
      <section className="relative w-full h-[180px] sm:h-[220px] md:h-[240px] bg-[#092b63] text-white overflow-hidden flex items-center justify-center">
        <Image
          src="/images/background image.jpg"
          alt="Nutraceutical Product Details Banner"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-[#092b63]/80" />

        <div className="container-custom relative z-20 text-center space-y-2 px-2">
          <h1 className="text-lg sm:text-2xl md:text-3xl font-extrabold !text-white tracking-wide uppercase drop-shadow-[0_4px_8px_rgba(0,0,0,0.9)] max-w-4xl mx-auto line-clamp-2">
            {product.name}
          </h1>
          <div className="flex items-center justify-center gap-1.5 text-[10px] sm:text-xs text-white font-semibold uppercase tracking-wider flex-wrap">
            <Link href="/" className="text-white hover:text-amber-400 transition-colors">
              HOME
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <Link href="/products" className="text-white hover:text-amber-400 transition-colors">
              PRODUCTS
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <Link
              href="/products/nutraceuticals"
              className="text-white hover:text-amber-400 transition-colors"
            >
              NUTRACEUTICALS
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <Link
              href={`/products/nutraceuticals/${section.slug}`}
              className="text-amber-400 hover:underline font-bold"
            >
              {section.shortTitle.toUpperCase()}
            </Link>
          </div>
        </div>
      </section>

      {/* 2. PRODUCT DETAIL & AUTO-FILLED INQUIRY */}
      <section className="py-10 md:py-14 bg-white">
        <div className="container-custom max-w-7xl mx-auto space-y-8">
          <Link
            href={`/products/nutraceuticals/${section.slug}`}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#123f91] hover:text-[#092b63] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to {section.title}
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left: Product Details Card */}
            <div className="lg:col-span-7 space-y-6">
              <div className="p-6 md:p-8 rounded-2xl bg-slate-50/70 border border-slate-200/90 space-y-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#092b63] text-white text-xs font-bold">
                    <Apple className="w-3.5 h-3.5" />
                    {section.title}
                  </span>
                  {product.subGroup && (
                    <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold">
                      {product.subGroup}
                    </span>
                  )}
                  <span className="px-2.5 py-1 rounded-full bg-white text-slate-500 text-xs font-semibold border border-slate-200">
                    Sr. No. {product.srNo}
                  </span>
                </div>

                <div>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">
                    Product Name / Composition
                  </p>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-[#092b63] leading-snug">
                    {product.name}
                  </h2>
                </div>

                {section.customNote && (
                  <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200/80 text-xs sm:text-sm font-semibold text-[#1f6a41]">
                    <Sparkles className="w-4 h-4 shrink-0" />
                    <span>{section.customNote}</span>
                  </div>
                )}
              </div>

              {/* Documentation & Export Support */}
              <div className="p-6 md:p-8 rounded-2xl bg-white border border-slate-200/90 shadow-xs space-y-4">
                <h3 className="text-lg font-bold text-[#092b63] flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-[#3fa56b]" />
                  Documentation &amp; Export Support
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {[
                    "Batch Analytical Reports & Certificate of Analysis",
                    "Nutritional Content Verification",
                    "Heavy Metal & Microbiological Testing Reports",
                    "Free Sale Certificate (FSC) Assistance",
                    "Custom Export Packaging & Private Labeling",
                    "Customized Formulation Support",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50/80 border border-slate-100"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#3fa56b] shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm font-medium text-slate-700">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Related Products */}
              {relatedProducts.length > 0 && (
                <div className="p-6 md:p-8 rounded-2xl bg-white border border-slate-200/90 shadow-xs space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-bold text-[#092b63]">
                      More in {section.shortTitle}
                    </h3>
                    <Link
                      href={`/products/nutraceuticals/${section.slug}`}
                      className="text-xs font-bold text-[#123f91] hover:underline"
                    >
                      View All ({section.products.length})
                    </Link>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {relatedProducts.map((rel) => (
                      <Link
                        key={rel.slug}
                        href={`/products/nutraceuticals/${section.slug}/${rel.slug}`}
                        className="flex items-center justify-between gap-2 p-3 rounded-xl bg-slate-50/80 hover:bg-blue-50/60 border border-slate-100 hover:border-blue-200 transition-colors group"
                      >
                        <div className="min-w-0">
                          <p className="text-xs sm:text-sm font-semibold text-slate-800 group-hover:text-[#092b63] truncate">
                            {rel.name}
                          </p>
                          {rel.subGroup && (
                            <p className="text-[11px] text-slate-500 truncate mt-0.5">
                              {rel.subGroup}
                            </p>
                          )}
                        </div>
                        <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#092b63] shrink-0" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right: Direct Auto-Filled Inquiry Form */}
            <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
              <NutraProductInquiryClient
                productName={product.name}
                sectionTitle={section.title}
                subGroup={product.subGroup}
              />

              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Direct Export Desk
                </h4>
                <div className="space-y-2 text-xs">
                  <div className="flex items-center gap-2 text-slate-700">
                    <Phone className="w-3.5 h-3.5 text-[#092b63]" />
                    <a href="tel:+919106789609" className="hover:text-[#092b63] font-medium">
                      +91 9106789609
                    </a>
                  </div>
                  <div className="flex items-center gap-2 text-slate-700">
                    <Mail className="w-3.5 h-3.5 text-[#092b63]" />
                    <a
                      href="mailto:info@kanishpharmaceuticals.com"
                      className="hover:text-[#092b63] font-medium"
                    >
                      info@kanishpharmaceuticals.com
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
