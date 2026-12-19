import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ChevronRight, ShieldCheck, Phone, Mail, ArrowRight } from "lucide-react";
import { PRODUCT_CATEGORIES } from "@/data/products";
import { TOTAL_PHARMA_PRODUCTS } from "@/data/pharmaceuticalCatalog";
import { CategoryDetailClient } from "@/app/products/[slug]/CategoryDetailClient";
import { PharmaCatalogExplorer } from "./PharmaCatalogExplorer";

export const metadata: Metadata = {
  title: "Pharmaceuticals Products | KANISH PHARMACEUTICALS PVT LTD.",
  description: `Browse ${TOTAL_PHARMA_PRODUCTS}+ finished pharmaceutical formulations including Tablets, Capsules, Oral Liquids, External Preparations, Injectables, Eye/Ear Drops, PFS Injections, and MDS Strips with strengths.`,
  openGraph: {
    title: "Pharmaceuticals Products Exporter | KANISH PHARMACEUTICALS PVT LTD.",
    description:
      "Explore our complete pharmaceutical formulations catalog by dosage form and strength with direct inquiry.",
    images: [{ url: "/products/medicine-pills.jpg" }],
  },
};

export default function PharmaceuticalsPage() {
  const category = PRODUCT_CATEGORIES.find((c) => c.slug === "pharmaceuticals")!;
  const otherCategories = PRODUCT_CATEGORIES.filter((c) => c.slug !== "pharmaceuticals").slice(0, 4);

  return (
    <div className="w-full bg-white text-slate-800">
      {/* 1. HERO BREADCRUMB BANNER */}
      <section className="relative w-full h-[180px] sm:h-[220px] md:h-[250px] bg-[#092b63] text-white overflow-hidden flex items-center justify-center">
        <Image
          src="/images/background image.jpg"
          alt="Products Banner Background"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-[#092b63]/80" />

        <div className="container-custom relative z-20 text-center space-y-2">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold !text-white tracking-wider uppercase drop-shadow-[0_4px_8px_rgba(0,0,0,0.9)]">
            {category.title}
          </h1>
          <div className="flex items-center justify-center gap-2 text-xs sm:text-sm text-white font-semibold uppercase tracking-wider flex-wrap">
            <Link href="/" className="text-white hover:text-amber-400 transition-colors">
              HOME
            </Link>
            <ChevronRight className="w-4 h-4 text-amber-400 shrink-0" />
            <Link href="/products" className="text-white hover:text-amber-400 transition-colors">
              PRODUCTS
            </Link>
            <ChevronRight className="w-4 h-4 text-amber-400 shrink-0" />
            <span className="text-amber-400 font-bold">
              {category.title.toUpperCase()}
            </span>
          </div>
        </div>
      </section>

      {/* 2. OVERVIEW + CATALOG */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container-custom max-w-7xl mx-auto space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#092b63] tracking-wide uppercase">
              {category.title}
            </h2>
            <div className="flex justify-center py-1">
              <Image
                src="/images/section-img.png"
                alt="Divider"
                width={80}
                height={24}
                className="h-5 w-auto object-contain"
              />
            </div>
            <p className="text-xs sm:text-sm font-semibold text-slate-500 tracking-wider uppercase">
              {category.subtitle}
            </p>
          </div>

          {/* Full-width interactive Dosage Form & Product Explorer */}
          <PharmaCatalogExplorer />

          {/* Overview + General Inquiry Sidebar */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pt-4 border-t border-slate-100">
            <div className="lg:col-span-7 space-y-6">
              <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden border border-slate-200/90 shadow-sm bg-slate-50">
                <Image
                  src={category.image}
                  alt={category.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover"
                />
              </div>

              <div className="p-6 md:p-8 rounded-2xl bg-slate-50/60 border border-slate-200/80 space-y-3">
                <h3 className="text-xl font-bold text-[#092b63] flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-[#3fa56b]" />
                  Quality &amp; Export Assurance
                </h3>
                <p className="text-sm md:text-base text-slate-600 leading-relaxed text-justify sm:text-left">
                  {category.fullDescription}
                </p>
                <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {category.technicalSupport.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2 text-xs sm:text-sm font-medium text-slate-700 bg-white border border-slate-200/70 rounded-lg px-3 py-2"
                    >
                      <ShieldCheck className="w-4 h-4 text-[#3fa56b] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
              <CategoryDetailClient
                categorySlug={category.slug}
                categoryTitle={category.title}
              />

              <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-sm space-y-3">
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Other Product Categories
                </h4>
                <div className="space-y-1.5">
                  {otherCategories.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/products/${cat.slug}`}
                      className="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 text-xs sm:text-sm font-semibold text-slate-700 hover:text-[#092b63] transition-colors group"
                    >
                      <span>{cat.title}</span>
                      <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#092b63] group-hover:translate-x-1 transition-all" />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Direct Contact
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
                    <a href="mailto:info@kanishpharmaceuticals.com" className="hover:text-[#092b63] font-medium">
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
