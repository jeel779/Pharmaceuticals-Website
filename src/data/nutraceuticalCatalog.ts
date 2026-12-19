export interface NutraProductItem {
  srNo: number;
  slug: string;
  name: string;
  subGroup?: string;
}

export interface NutraSection {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  iconName: "Pill" | "Dumbbell" | "FlaskConical" | "Sparkles" | "Apple";
  customNote?: string;
  products: NutraProductItem[];
}

type RawNutraProduct = {
  srNo: number;
  name: string;
  subGroup?: string;
};

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/\+/g, "plus")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

function buildProducts(items: RawNutraProduct[]): NutraProductItem[] {
  const used = new Set<string>();
  return items.map((item) => {
    const base = slugify(item.name) || `product-${item.srNo}`;
    let slug = base;
    if (used.has(slug)) {
      slug = `${base}-${item.srNo}`;
    }
    used.add(slug);
    return {
      srNo: item.srNo,
      slug,
      name: item.name,
      ...(item.subGroup ? { subGroup: item.subGroup } : {}),
    };
  });
}

const DIETARY_SUPPLEMENTS: RawNutraProduct[] = [
  { srNo: 1, name: "Calcium, Magnesium, Zinc, Vitamin B12 and Vitamin D3 Tablets" },
  { srNo: 2, name: "Multivitamins + Multimineral + Antioxidant Tablets / Capsules" },
  { srNo: 3, name: "Ferrous Ascorbate + Folic Acid Tablets / Capsules" },
  { srNo: 4, name: "Chelated Iron + Vitamin C Tablets / Capsules" },
  { srNo: 5, name: "Curcumin + Piperine Tablets" },
  { srNo: 6, name: "L-Carnitine L-Tartrate, Green Tea, Green Coffee Ext., Garcinia Cambogia Ext., Guggal Tablets" },
  { srNo: 7, name: "Alpha Lipoic Acid 100 mg + Pyridoxine 3 mg + Folic Acid 1.5 mg + Methylcobalamin 1500 mcg + Vitamin D3 1000 IU Capsules" },
  { srNo: 8, name: "Giloy (Guduchi) Extract Tablets / Capsules" },
  { srNo: 9, name: "Digestive Enzyme Tablets / Capsules" },
  { srNo: 10, name: "Potassium Citrate Tablets" },
  { srNo: 11, name: "Magnesium Citrate and Magnesium Glycinate Tablets" },
  { srNo: 12, name: "Multivitamins Sports Tablets" },
  { srNo: 13, name: "Melatonin + Tagar Tablets / Capsules" },
  { srNo: 14, name: "B-Complex Tablets / Capsules" },
  { srNo: 15, name: "Co-enzyme Q10 + Multivitamins + Multimineral Tablets / Capsules" },
  { srNo: 16, name: "Alpha Lipoic Acid + Multivitamins + Multimineral Tablets / Capsules" },
  { srNo: 17, name: "Glutathione + Vitamin C and Grape Seed Extract Tablets" },
  { srNo: 18, name: "Lycopene + Antioxidant Tablets / Capsules" },
  { srNo: 19, name: "Rosehip Extract + Multivitamins + Multimineral Tablets / Capsules" },
  { srNo: 20, name: "L-Arginine, L-Carnitine, L-Tartrate, L-Taurine, Co-enzyme Q10, Glutathione, Multivitamins + Multimineral Tablets" },
  { srNo: 21, name: "Myo-inositol, D-chiro Inositol, N-Acetyl Cysteine, Berberine, Vitamin D3, Chromium & Vitex Agnus Extract Tablets" },
  { srNo: 22, name: "Haljod (Cissus Quadragularis), Ashwagandha (Withania Somnifera), Calcium Citrate, Vitamin D3 and Vitamin K2-7 Tablets" },
  { srNo: 23, name: "Ginseng, Calcium Carbonate, Carbonyl Iron + Multivitamins + Multimineral Tablets" },
  { srNo: 24, name: "N-Acetyl Cysteine, Hydrolyzed Marine Collagen, Silymarin, Resveratrol, Pine Bark Extract, Astaxanthin, Lycopene, Curcumin C3 Complex, DL-Methionine With Essential Vitamins and Minerals Tablets" },
  { srNo: 25, name: "Strobili, Lycoskin, Vitamin C and D, Salina Extract and Vitamin E Tablets / Capsules" },
  { srNo: 26, name: "L-Methyl Folate + Pyridoxal-5 Tablets" },
  { srNo: 27, name: "Spirulina with Multivitamin Tablets / Capsules" },
];

const PROTEIN_SUPPLEMENTS: RawNutraProduct[] = [
  { srNo: 1, name: "General Protein Powder" },
  { srNo: 2, name: "Protein Powder for Kids" },
  { srNo: 3, name: "Protein Powder for Diabetic Care" },
  { srNo: 4, name: "Protein Powder for Pregnant & Lactating Women" },
  { srNo: 5, name: "Protein Powder with DHA" },
  { srNo: 6, name: "Whey Protein Powder" },
  { srNo: 7, name: "Soya + Whey Protein Powder" },
  { srNo: 8, name: "Sugar Free Protein Powder" },
  { srNo: 9, name: "Protein Powder for Heart Care" },
  { srNo: 10, name: "Protein Powder for Kidney" },
  { srNo: 11, name: "Protein Powder with Pre Biotic and Pro Biotic" },
  { srNo: 12, name: "Brown Rice + Wheat + Natural Protein Powder" },
  { srNo: 13, name: "High Protein Powder" },
  { srNo: 14, name: "Albumin Protein Powder" },
];

const ORAL_LIQUIDS: RawNutraProduct[] = [
  { srNo: 1, name: "Iron - Ferrous Ascorbate with Folic Acid Syrup" },
  { srNo: 2, name: "Iron - Ferric Ammonium Citrate, Zinc, B12, Folic Acid Syrup" },
  { srNo: 3, name: "Multivitamin with Lycopene Syrup" },
  { srNo: 4, name: "Multi-vitamins & Multi-Minerals and Lycopene Syrup / Drops" },
  { srNo: 5, name: "Enzyme - Pepsin with Fungal Diastase Syrup / Drops" },
  { srNo: 6, name: "Calcium and Vitamin-D Suspension" },
  { srNo: 7, name: "Vitamin D3 Drops" },
  { srNo: 8, name: "Cyproheptadine HCL & Multivitamin Syrup" },
];

const EFFERVESCENT_TABLETS: RawNutraProduct[] = [
  // Calcium Supplement
  { srNo: 1, name: "Calcium Carbonate Equivalent to Element Calcium 500 mg with Vitamin D3 Effervescent Tablets", subGroup: "Calcium Supplement" },
  { srNo: 2, name: "Calcium Carbonate Equivalent to Element Calcium 500 mg with Vitamin D3 and Zinc 10 mg Effervescent Tablets", subGroup: "Calcium Supplement" },
  { srNo: 3, name: "Vitamin C 1000 mg, Rosehip Ext. 100 g Effervescent Tablets", subGroup: "Calcium Supplement" },
  { srNo: 4, name: "Vitamin C 1000 mg Effervescent Tablets", subGroup: "Calcium Supplement" },
  { srNo: 5, name: "Multivitamins with Multi-mineral Effervescent Tablets", subGroup: "Calcium Supplement" },
  { srNo: 6, name: "Apple Cider Vinegar Effervescent Tablets", subGroup: "Calcium Supplement" },
  { srNo: 7, name: "Vitamin C 1000 mg, Zinc 10 mg, Vitamin D3 Effervescent Tablets", subGroup: "Calcium Supplement" },
  { srNo: 8, name: "Calcium and Multivitamin Effervescent Tablets", subGroup: "Calcium Supplement" },
  { srNo: 9, name: "Magnesium and Zinc Effervescent Tablets", subGroup: "Calcium Supplement" },

  // Immunity Booster
  { srNo: 10, name: "Vitamin C 1000 mg Effervescent Tablets", subGroup: "Immunity Booster" },
  { srNo: 11, name: "Vitamin C 1000 mg & Zinc 10 mg Effervescent Tablets", subGroup: "Immunity Booster" },
  { srNo: 12, name: "Vitamin C 1000 mg, Zinc 10 mg, Vitamin D3 Effervescent Tablets", subGroup: "Immunity Booster" },
  { srNo: 13, name: "Vitamin C 1000 mg, Kiwi Seeds Extract 25 mg & Zinc 10 mg Effervescent Tablets", subGroup: "Immunity Booster" },
  { srNo: 14, name: "Vitamin C 1000 mg, Citrus Bio-Flavonoids 100 mg Effervescent Tablets", subGroup: "Immunity Booster" },
  { srNo: 15, name: "Vitamin C 1000 mg, Rosehip Ext. 100 g Effervescent Tablets", subGroup: "Immunity Booster" },
  { srNo: 16, name: "(Amla) Emblica Officinalis Dried Fruit Ext. 1000 mg, Zinc 10 mg Effervescent Tablets", subGroup: "Immunity Booster" },
  { srNo: 17, name: "(Amla) Emblica Officinalis Dried Fruit Ext. 1000 mg, Zinc 10 mg, Vitamin D3 400 IU Effervescent Tablets", subGroup: "Immunity Booster" },
  { srNo: 18, name: "(Amla) Emblica Officinalis Dried Fruit Ext. 1000 mg, Citrus Bio-Flavonoids 100 mg Effervescent Tablets", subGroup: "Immunity Booster" },
];

const MULTIVITAMINS_MULTIMINERAL: RawNutraProduct[] = [
  { srNo: 1, name: "Vitamin B1, Vitamin B2, Vitamin B6, Niacin, Folic Acid, Vitamin B12, Biotin, Pantothenic Acid, Vitamin C and Vitamin E and Multimineral Effervescent Tablets" },
  { srNo: 2, name: "Vitamin B1, Vitamin B2, Vitamin B6, Niacin, Folic Acid, Vitamin B12, Biotin, Pantothenic Acid, Vitamin C and Vitamin E Effervescent Tablets" },
  { srNo: 3, name: "Caffeine - Ginseng - Vitamin B Complex Effervescent Tablets" },
];

export const NUTRA_SECTIONS: NutraSection[] = [
  {
    slug: "dietary-supplements",
    title: "Dietary Supplements (Tablets / Capsules)",
    shortTitle: "Dietary Supplements",
    description: "Vitamins, minerals, herbal extracts, antioxidants, and specialty wellness tablets and capsules.",
    iconName: "Pill",
    products: buildProducts(DIETARY_SUPPLEMENTS),
  },
  {
    slug: "protein-supplements",
    title: "Protein Supplements",
    shortTitle: "Protein Supplements",
    description: "Specialized nutritional protein powders for general wellness, kids, diabetic, cardiac, renal, and maternal care.",
    iconName: "Dumbbell",
    products: buildProducts(PROTEIN_SUPPLEMENTS),
  },
  {
    slug: "oral-liquids",
    title: "Oral Liquids",
    shortTitle: "Oral Liquids",
    description: "Iron, multivitamin, enzyme, calcium, and vitamin D3 syrups, suspensions, and oral drops.",
    iconName: "FlaskConical",
    products: buildProducts(ORAL_LIQUIDS),
  },
  {
    slug: "effervescent-tablets",
    title: "Effervescent Tablets",
    shortTitle: "Effervescent Tablets",
    description: "Fast-dissolving calcium supplement and immunity booster effervescent tablet formulations.",
    iconName: "Sparkles",
    customNote: "Customized formulation available (if required).",
    products: buildProducts(EFFERVESCENT_TABLETS),
  },
  {
    slug: "multivitamins-multimineral",
    title: "Multivitamins and Multimineral",
    shortTitle: "Multivitamins & Minerals",
    description: "Complete vitamin B-complex, biotin, antioxidant, and energy effervescent tablet formulations.",
    iconName: "Apple",
    products: buildProducts(MULTIVITAMINS_MULTIMINERAL),
  },
];

export function getNutraSectionBySlug(slug: string): NutraSection | undefined {
  return NUTRA_SECTIONS.find((section) => section.slug === slug);
}

export function getNutraProduct(
  sectionSlug: string,
  productSlug: string
): { section: NutraSection; product: NutraProductItem } | undefined {
  const section = getNutraSectionBySlug(sectionSlug);
  if (!section) return undefined;
  const product = section.products.find((p) => p.slug === productSlug);
  if (!product) return undefined;
  return { section, product };
}

export function getAllNutraProducts(): Array<{
  sectionSlug: string;
  sectionTitle: string;
  sectionShortTitle: string;
  product: NutraProductItem;
}> {
  return NUTRA_SECTIONS.flatMap((section) =>
    section.products.map((product) => ({
      sectionSlug: section.slug,
      sectionTitle: section.title,
      sectionShortTitle: section.shortTitle,
      product,
    }))
  );
}

export const TOTAL_NUTRA_PRODUCTS = NUTRA_SECTIONS.reduce(
  (sum, section) => sum + section.products.length,
  0
);
