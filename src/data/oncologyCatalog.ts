export interface OncologyProductItem {
  srNo: number;
  slug: string;
  name: string;
  strengths: string[];
  dosageForm: "Tablet" | "Injection" | "Capsule";
}

type RawOncologyProduct = {
  srNo: number;
  name: string;
  strengths: string[];
  dosageForm: "Tablet" | "Injection" | "Capsule";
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

const RAW_ONCOLOGY_PRODUCTS: RawOncologyProduct[] = [
  // Tablets (Sr. 1-27)
  { srNo: 1, name: "Abiraterone Tablets", strengths: ["250 mg"], dosageForm: "Tablet" },
  { srNo: 2, name: "Anastrozole Tablets", strengths: ["1 mg"], dosageForm: "Tablet" },
  { srNo: 3, name: "Bicalutamide Tablets", strengths: ["50 mg", "150 mg"], dosageForm: "Tablet" },
  { srNo: 4, name: "Busulfan Tablets", strengths: ["2 mg", "4 mg"], dosageForm: "Tablet" },
  { srNo: 5, name: "Capecitabine Tablets", strengths: ["500 mg"], dosageForm: "Tablet" },
  { srNo: 6, name: "Chlorambucil Tablets", strengths: ["1 mg", "2 mg", "5 mg"], dosageForm: "Tablet" },
  { srNo: 7, name: "Cyclophosphamide Tablets", strengths: ["50 mg"], dosageForm: "Tablet" },
  { srNo: 8, name: "Deferasirox Tablets", strengths: ["100 mg", "250 mg", "400 mg"], dosageForm: "Tablet" },
  { srNo: 9, name: "Erlotinib Tablets", strengths: ["100 mg", "150 mg"], dosageForm: "Tablet" },
  { srNo: 10, name: "Everolimus", strengths: ["0.25 mg", "0.5 mg", "0.75 mg", "2.5 mg", "5 mg", "7.5 mg", "10 mg"], dosageForm: "Tablet" },
  { srNo: 11, name: "Exemestane Tablets", strengths: ["25 mg"], dosageForm: "Tablet" },
  { srNo: 12, name: "Fludarabine Phosphate Tablets", strengths: ["10 mg"], dosageForm: "Tablet" },
  { srNo: 13, name: "Flutamide Tablets", strengths: ["250 mg"], dosageForm: "Tablet" },
  { srNo: 14, name: "Gefitinib Tablets", strengths: ["250 mg"], dosageForm: "Tablet" },
  { srNo: 15, name: "Granisetron HCL Tablets", strengths: ["1 mg"], dosageForm: "Tablet" },
  { srNo: 16, name: "Hydroxyurea Tablets", strengths: ["500 mg"], dosageForm: "Tablet" },
  { srNo: 17, name: "Ibandronate Sodium Tablets", strengths: ["50 mg"], dosageForm: "Tablet" },
  { srNo: 18, name: "Imatinib Mesylate Tablets", strengths: ["100 mg", "400 mg"], dosageForm: "Tablet" },
  { srNo: 19, name: "Lenalidomide Tablets", strengths: ["5 mg", "10 mg", "25 mg"], dosageForm: "Tablet" },
  { srNo: 20, name: "Letrozole Tablets", strengths: ["2.5 mg"], dosageForm: "Tablet" },
  { srNo: 21, name: "Mechlorethamine Tablets", strengths: ["2 mg"], dosageForm: "Tablet" },
  { srNo: 22, name: "Megestrol Acetate Tablets", strengths: ["40 mg"], dosageForm: "Tablet" },
  { srNo: 23, name: "Melphalan Tablets", strengths: ["2 mg", "5 mg"], dosageForm: "Tablet" },
  { srNo: 24, name: "Methotrexate Tablets", strengths: ["2.5 mg", "5 mg", "7.5 mg"], dosageForm: "Tablet" },
  { srNo: 25, name: "Sorafenib Tablets", strengths: ["200 mg"], dosageForm: "Tablet" },
  { srNo: 26, name: "Tamoxifen Tablets", strengths: ["10 mg", "20 mg"], dosageForm: "Tablet" },
  { srNo: 27, name: "Voriconazole Tablets", strengths: ["50 mg", "200 mg"], dosageForm: "Tablet" },

  // Injections (Sr. 28-75)
  { srNo: 28, name: "5-Fluorouracil Injection", strengths: ["250 mg", "500 mg"], dosageForm: "Injection" },
  { srNo: 29, name: "Amifostine Injections", strengths: ["500 mg"], dosageForm: "Injection" },
  { srNo: 30, name: "Azathioprine Injection", strengths: ["100 mg"], dosageForm: "Injection" },
  { srNo: 31, name: "Bendamustine HCL Injections", strengths: ["100 mg"], dosageForm: "Injection" },
  { srNo: 32, name: "Bortezomib Injections", strengths: ["2 mg", "3.5 mg"], dosageForm: "Injection" },
  { srNo: 33, name: "Calcium Folinate Injection", strengths: ["100 mg/10 ml"], dosageForm: "Injection" },
  { srNo: 34, name: "Carboplatin Injections", strengths: ["10 mg/ml"], dosageForm: "Injection" },
  { srNo: 35, name: "Carmustine Injection", strengths: ["100 mg"], dosageForm: "Injection" },
  { srNo: 36, name: "Cisplatin Injection", strengths: ["10 mg/ml"], dosageForm: "Injection" },
  { srNo: 37, name: "Curcumin Injection", strengths: ["4500 mg"], dosageForm: "Injection" },
  { srNo: 38, name: "Cyclophosphamide Injection", strengths: ["200 mg", "500 mg", "1 gm"], dosageForm: "Injection" },
  { srNo: 39, name: "Cytarabine Injection", strengths: ["100 mg", "1 gm"], dosageForm: "Injection" },
  { srNo: 40, name: "Dacarbazine Injection", strengths: ["100 mg", "200 mg", "500 mg"], dosageForm: "Injection" },
  { srNo: 41, name: "Daunorubicin Injection", strengths: ["200 mg", "500 mg", "1 gm"], dosageForm: "Injection" },
  { srNo: 42, name: "Docetaxel Injections", strengths: ["20 mg", "80 mg", "120 mg"], dosageForm: "Injection" },
  { srNo: 43, name: "Doxorubicin Hydrochloride Injections", strengths: ["2 mg/ml"], dosageForm: "Injection" },
  { srNo: 44, name: "Doxorubicin Hydrochloride Liposome (Pegylated) Injections", strengths: ["2 mg/ml"], dosageForm: "Injection" },
  { srNo: 45, name: "Epirubicin Hydrochloride Injection", strengths: ["10 mg", "50 mg", "100 mg"], dosageForm: "Injection" },
  { srNo: 46, name: "Etoposide Injection", strengths: ["20 mg", "100 mg"], dosageForm: "Injection" },
  { srNo: 47, name: "Fludarabine Phosphate Injection", strengths: ["50 mg"], dosageForm: "Injection" },
  { srNo: 48, name: "Fluorouracil Injection", strengths: ["50 mg/ml"], dosageForm: "Injection" },
  { srNo: 49, name: "Fulvestrant Injection", strengths: ["250 mg"], dosageForm: "Injection" },
  { srNo: 50, name: "Ganciclovir Injection", strengths: ["250 mg", "500 mg"], dosageForm: "Injection" },
  { srNo: 51, name: "Gemcitabine Hydrochloride Injection", strengths: ["200 mg", "1 gm"], dosageForm: "Injection" },
  { srNo: 52, name: "Granisetron", strengths: ["1 mg"], dosageForm: "Injection" },
  { srNo: 53, name: "Granisetron HCL Injection", strengths: ["3 mg/3 ml"], dosageForm: "Injection" },
  { srNo: 54, name: "Ibandronate Injection", strengths: ["6 mg"], dosageForm: "Injection" },
  { srNo: 55, name: "Ifosfamide", strengths: ["500 mg", "1 gm", "2 gm"], dosageForm: "Injection" },
  { srNo: 56, name: "Irinotecan Hydrochloride Injection", strengths: ["20 mg/ml"], dosageForm: "Injection" },
  { srNo: 57, name: "L-Asparaginase Injection", strengths: ["5000 IU", "10000 IU"], dosageForm: "Injection" },
  { srNo: 58, name: "Leucovorin Injection", strengths: ["50 mg"], dosageForm: "Injection" },
  { srNo: 59, name: "Leuprolide Acetate Injection", strengths: ["3.75 mg/ml"], dosageForm: "Injection" },
  { srNo: 60, name: "Mechlorethamine Injection", strengths: ["10 mg"], dosageForm: "Injection" },
  { srNo: 61, name: "Mesna Injection", strengths: ["400 mg/4 ml"], dosageForm: "Injection" },
  { srNo: 62, name: "Methotrexate Injection", strengths: ["15 mg/ml"], dosageForm: "Injection" },
  { srNo: 63, name: "Mitomycin Injection", strengths: ["2 mg", "10 mg"], dosageForm: "Injection" },
  { srNo: 64, name: "Octreotide Injection", strengths: ["0.2 mg/ml"], dosageForm: "Injection" },
  { srNo: 65, name: "Ondansetron Injection", strengths: ["4 mg", "8 mg"], dosageForm: "Injection" },
  { srNo: 66, name: "Oxaliplatin Injection", strengths: ["50 mg", "100 mg"], dosageForm: "Injection" },
  { srNo: 67, name: "Paclitaxel Injection", strengths: ["30 mg", "100 mg", "260 mg"], dosageForm: "Injection" },
  { srNo: 68, name: "Palonosetron Injection", strengths: ["0.25 mg/5 ml"], dosageForm: "Injection" },
  { srNo: 69, name: "Pemetrexed Injection", strengths: ["100 mg", "500 mg"], dosageForm: "Injection" },
  { srNo: 70, name: "Progestin", strengths: ["150 mg/30 ml"], dosageForm: "Injection" },
  { srNo: 71, name: "Rasburicase Injection", strengths: ["6 mg"], dosageForm: "Injection" },
  { srNo: 72, name: "Teniposide Injection", strengths: ["50 mg/5 ml"], dosageForm: "Injection" },
  { srNo: 73, name: "Vinblastine Sulphate Injection", strengths: ["1 mg/ml"], dosageForm: "Injection" },
  { srNo: 74, name: "Vincristine Sulphate Injection", strengths: ["1 mg/ml"], dosageForm: "Injection" },
  { srNo: 75, name: "Zoledronic Acid Injection", strengths: ["4 mg"], dosageForm: "Injection" },

  // Capsules (Sr. 76-84)
  { srNo: 76, name: "Altretamine Capsules", strengths: ["50 mg"], dosageForm: "Capsule" },
  { srNo: 77, name: "Aprepitant Capsules", strengths: ["80 mg", "125 mg"], dosageForm: "Capsule" },
  { srNo: 78, name: "Etoposide Tablets", strengths: ["50 mg", "100 mg"], dosageForm: "Capsule" },
  { srNo: 79, name: "Lomustine Capsules", strengths: ["10 mg", "40 mg", "100 mg"], dosageForm: "Capsule" },
  { srNo: 80, name: "Mycophenolate Mofetil Capsules", strengths: ["250 mg"], dosageForm: "Capsule" },
  { srNo: 81, name: "Procarbazine Capsules", strengths: ["50 mg"], dosageForm: "Capsule" },
  { srNo: 82, name: "Tacrolimus Capsules", strengths: ["0.5 mg", "1 mg", "5 mg"], dosageForm: "Capsule" },
  { srNo: 83, name: "Temozolomide Capsules", strengths: ["20 mg", "100 mg", "250 mg"], dosageForm: "Capsule" },
  { srNo: 84, name: "Thalidomide Capsules", strengths: ["50 mg", "100 mg", "250 mg"], dosageForm: "Capsule" },
];

function buildProducts(items: RawOncologyProduct[]): OncologyProductItem[] {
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
      strengths: item.strengths,
      dosageForm: item.dosageForm,
    };
  });
}

export const ONCOLOGY_PRODUCTS: OncologyProductItem[] = buildProducts(RAW_ONCOLOGY_PRODUCTS);

export const TOTAL_ONCOLOGY_PRODUCTS = ONCOLOGY_PRODUCTS.length;

export const ONCOLOGY_NOTE =
  "Packing can be customized based on requirements and availability of machine spares.";

export function getOncologyProductBySlug(
  slug: string
): OncologyProductItem | undefined {
  return ONCOLOGY_PRODUCTS.find((product) => product.slug === slug);
}
