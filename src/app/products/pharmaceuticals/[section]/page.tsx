import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ChevronRight, ArrowLeft } from "lucide-react";
import {
  PHARMA_SECTIONS,
  getPharmaSectionBySlug,
} from "@/data/pharmaceuticalCatalog";
import { PharmaSectionTableClient } from "./PharmaSectionTableClient";

interface Props {
  params: Promise<{ section: string }>;
}

export async function generateStaticParams() {
  return PHARMA_SECTIONS.map((section) => ({
    section: section.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { section: sectionSlug } = await params;
  const section = getPharmaSectionBySlug(sectionSlug);
  if (!section) return {};

  return {
    title: `${section.title} | Pharmaceuticals Products | KANISH PHARMACEUTICALS PVT LTD.`,
    description: `${section.description} Browse ${section.products.length} products with strengths and direct export inquiry.`,
    openGraph: {
      title: `${section.title} | KANISH PHARMACEUTICALS PVT LTD.`,
      description: section.description,
      images: [{ url: "/products/medicine-pills.jpg" }],
    },
  };
}

export default async function PharmaSectionDetailPage({ params }: Props) {
  const { section: sectionSlug } = await params;
  const section = getPharmaSectionBySlug(sectionSlug);

  if (!section) {
    notFound();
  }

  return (
    <div className="w-full bg-white text-slate-800">
      {/* 1. HERO BREADCRUMB BANNER */}
      <section className="relative w-full h-[180px] sm:h-[220px] md:h-[250px] bg-[#092b63] text-white overflow-hidden flex items-center justify-center">
        <Image
          src="/images/background image.jpg"
          alt="Pharmaceuticals Banner Background"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-[#092b63]/80" />

        <div className="container-custom relative z-20 text-center space-y-2">
          <h1 className="text-xl sm:text-3xl md:text-4xl font-extrabold !text-white tracking-wider uppercase drop-shadow-[0_4px_8px_rgba(0,0,0,0.9)]">
            {section.title}
          </h1>
          <div className="flex items-center justify-center gap-1.5 sm:gap-2 text-[11px] sm:text-sm text-white font-semibold uppercase tracking-wider flex-wrap">
            <Link href="/" className="text-white hover:text-amber-400 transition-colors">
              HOME
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <Link href="/products" className="text-white hover:text-amber-400 transition-colors">
              PRODUCTS
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <Link
              href="/products/pharmaceuticals"
              className="text-white hover:text-amber-400 transition-colors"
            >
              PHARMACEUTICALS
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span className="text-amber-400 font-bold">{section.shortTitle.toUpperCase()}</span>
          </div>
        </div>
      </section>

      {/* 2. DOSAGE FORM NAVIGATION + PRODUCT TABLE */}
      <section className="py-10 md:py-14 bg-white">
        <div className="container-custom max-w-7xl mx-auto space-y-8">
          {/* Back link + Header */}
          <div className="space-y-4">
            <Link
              href="/products/pharmaceuticals"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#123f91] hover:text-[#092b63] hover:underline"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to All Pharmaceuticals Dosage Forms
            </Link>

            <div className="text-center max-w-3xl mx-auto space-y-2">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#092b63] tracking-wide uppercase">
                {section.title}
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
              <p className="text-xs sm:text-sm text-slate-600">{section.description}</p>
            </div>
          </div>

          {/* Quick Dosage Form Switcher Pills */}
          <div className="flex flex-wrap justify-center gap-2">
            {PHARMA_SECTIONS.map((s) => {
              const isActive = s.slug === section.slug;
              return (
                <Link
                  key={s.slug}
                  href={`/products/pharmaceuticals/${s.slug}`}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                    isActive
                      ? "bg-[#092b63] text-white shadow-sm"
                      : "bg-slate-100 text-slate-700 hover:bg-blue-50 hover:text-[#092b63]"
                  }`}
                >
                  {s.shortTitle} ({s.products.length})
                </Link>
              );
            })}
          </div>

          {/* Interactive Searchable Table */}
          <PharmaSectionTableClient section={section} />
        </div>
      </section>
    </div>
  );
}
