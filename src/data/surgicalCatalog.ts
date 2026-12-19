export interface SurgicalProductItem {
  srNo: number;
  slug: string;
  name: string;
  variants: string[];
  group: string;
}

type RawSurgicalProduct = {
  srNo: number;
  name: string;
  variants?: string[];
  group: string;
};

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const RAW_SURGICAL_PRODUCTS: RawSurgicalProduct[] = [
  {
    srNo: 1,
    name: "3-ply Disposable Face Mask",
    group: "Protective Masks & Apparel",
  },
  {
    srNo: 2,
    name: "N95 Face Mask",
    variants: ["Ear loop N95 Mask", "Head loop N95 Mask"],
    group: "Protective Masks & Apparel",
  },
  {
    srNo: 3,
    name: "Kids N95 Face Mask",
    group: "Protective Masks & Apparel",
  },
  {
    srNo: 4,
    name: "Disposable Head Cap",
    group: "Protective Masks & Apparel",
  },
  {
    srNo: 5,
    name: "Disposable Shoe Cover",
    group: "Protective Masks & Apparel",
  },
  {
    srNo: 6,
    name: "Latex Examination Gloves - Powdered",
    group: "Surgical & Examination Gloves",
  },
  {
    srNo: 7,
    name: "Latex Examination Gloves - Powder Free",
    group: "Surgical & Examination Gloves",
  },
  {
    srNo: 8,
    name: "Latex Surgical Gloves - Powdered",
    group: "Surgical & Examination Gloves",
  },
  {
    srNo: 9,
    name: "Latex Surgical Gloves - Powder Free",
    group: "Surgical & Examination Gloves",
  },
  {
    srNo: 10,
    name: "Sterile Hypodermic Syringe",
    group: "Syringes, Needles & Infusion Devices",
  },
  {
    srNo: 11,
    name: "Sterile Hypodermic Needle",
    group: "Syringes, Needles & Infusion Devices",
  },
  {
    srNo: 12,
    name: "Insulin Syringe",
    group: "Syringes, Needles & Infusion Devices",
  },
  {
    srNo: 13,
    name: "IV Infusion Set",
    group: "Syringes, Needles & Infusion Devices",
  },
  {
    srNo: 14,
    name: "Scalp Vein Set",
    group: "Syringes, Needles & Infusion Devices",
  },
  {
    srNo: 15,
    name: "Urine Collection Bag",
    group: "Hospital Disposables",
  },
  {
    srNo: 16,
    name: "IV Cannula",
    group: "Syringes, Needles & Infusion Devices",
  },
];

export const SURGICAL_PRODUCTS: SurgicalProductItem[] = RAW_SURGICAL_PRODUCTS.map(
  (item) => ({
    srNo: item.srNo,
    slug: slugify(item.name),
    name: item.name,
    variants: item.variants || [],
    group: item.group,
  })
);

export const TOTAL_SURGICAL_PRODUCTS = SURGICAL_PRODUCTS.length;

export function getSurgicalProductBySlug(
  slug: string
): SurgicalProductItem | undefined {
  return SURGICAL_PRODUCTS.find((product) => product.slug === slug);
}
