export interface PharmaProductItem {
  srNo: number;
  slug: string;
  name: string;
  strengths: string[];
  subGroup?: string;
}

export interface PharmaDosageSection {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  iconName:
    | "Pill"
    | "Capsule"
    | "FlaskConical"
    | "Droplets"
    | "Syringe"
    | "Eye"
    | "Sparkles"
    | "Layers";
  hasStrengthColumn: boolean;
  products: PharmaProductItem[];
}

type RawPharmaProduct = {
  srNo: number;
  name: string;
  strengths: string[];
  subGroup?: string;
};

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/\+/g, "plus")
    .replace(/β/g, "beta")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

function buildProducts(items: RawPharmaProduct[]): PharmaProductItem[] {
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
      ...(item.subGroup ? { subGroup: item.subGroup } : {}),
    };
  });
}

const TABLETS: RawPharmaProduct[] = [
  { srNo: 1, name: "Amoxicillin Dispersible Tablets", strengths: ["125 mg", "250 mg"] },
  { srNo: 2, name: "Amoxicillin Tablets", strengths: ["500 mg"] },
  { srNo: 3, name: "Amoxicillin + Potassium Clavulanate Tablets", strengths: ["500 mg + 125 mg", "875 mg + 125 mg"] },
  { srNo: 4, name: "Phenoxymethylpenicillin Tablets", strengths: ["250 mg", "1000 mg"] },
  { srNo: 5, name: "Aceclofenac + Paracetamol + Serratiopeptidase Tablets", strengths: ["100 mg + 325 mg + 15 mg"] },
  { srNo: 6, name: "Lamotrigine Tablets", strengths: ["25 mg", "50 mg", "100 mg"] },
  { srNo: 7, name: "Methylcobalamine Tablets", strengths: ["1500 mcg"] },
  { srNo: 8, name: "Sodium Valproate + Valproic Acid Tablets", strengths: ["133.5 mg + 58 mg"] },
  { srNo: 9, name: "Clopidogrel Tablets", strengths: ["75 mg"] },
  { srNo: 10, name: "Paracetamol + Phenylephrine Hydrochloride + Chlorphenamine (CPM) + Caffeine Tablets", strengths: ["500 mg + 5 mg + 2 mg + 30 mg"] },
  { srNo: 11, name: "Ofloxacin Tablets", strengths: ["200 mg"] },
  { srNo: 12, name: "Ofloxacin + Ornidazole Tablets", strengths: ["200 mg + 500 mg"] },
  { srNo: 13, name: "Aceclofenac + Paracetamol + Chlorzoxazone Tablets", strengths: ["100 mg + 325 mg + 250 mg"] },
  { srNo: 14, name: "Paracetamol Tablets", strengths: ["500 mg", "650 mg"] },
  { srNo: 15, name: "Ondansetron Mouth Dissolving (MD) Tablets", strengths: ["4 mg"] },
  { srNo: 16, name: "Aceclofenac + Paracetamol Tablets", strengths: ["100 mg + 325 mg"] },
  { srNo: 17, name: "Pantoprazole Sodium Tablets", strengths: ["40 mg"] },
  { srNo: 18, name: "Fluconazole Tablets", strengths: ["150 mg"] },
  { srNo: 19, name: "Drotaverine Hydrochloride + Mefenamic Acid Tablets", strengths: ["80 mg + 250 mg"] },
  { srNo: 20, name: "Amlodipine Besylate Tablets", strengths: ["5 mg", "10 mg"] },
  { srNo: 21, name: "Aceclofenac + Thiocolchicoside Tablets", strengths: ["100 mg + 4 mg"] },
  { srNo: 22, name: "Rabeprazole Sodium Gastro Resistant Tablets", strengths: ["20 mg"] },
  { srNo: 23, name: "Aceclofenac Controlled Release Tablets", strengths: ["200 mg"] },
  { srNo: 24, name: "Atorvastatin Tablets", strengths: ["10 mg", "20 mg"] },
  { srNo: 25, name: "Telmisartan Tablets", strengths: ["20 mg"] },
  { srNo: 26, name: "Losartan Potassium Tablets", strengths: ["50 mg"] },
  { srNo: 27, name: "Glimepiride Tablets", strengths: ["1 mg", "2 mg"] },
  { srNo: 28, name: "Rosuvastatin Tablets", strengths: ["5 mg", "10 mg", "20 mg"] },
  { srNo: 29, name: "Diclofenac Sodium + Paracetamol + Chlorzoxazone Tablets", strengths: ["50 mg + 325 mg + 250 mg"] },
  { srNo: 30, name: "Diclofenac Sodium + Paracetamol Tablets", strengths: ["50 mg + 325 mg"] },
  { srNo: 31, name: "Azithromycin Tablets", strengths: ["250 mg", "500 mg"] },
  { srNo: 32, name: "Pantoprazole + Domperidone Tablets", strengths: ["40 mg + 10 mg"] },
  { srNo: 33, name: "Carbamazepine Tablets", strengths: ["200 mg"] },
  { srNo: 34, name: "Topiramate Tablets", strengths: ["25 mg"] },
  { srNo: 35, name: "Diclofenac Sodium + Serratiopeptidase Tablets", strengths: ["50 mg + 15 mg"] },
  { srNo: 36, name: "Levetiracetam Tablets", strengths: ["500 mg"] },
  { srNo: 37, name: "Sildenafil Citrate Tablets", strengths: ["100 mg"] },
  { srNo: 38, name: "Dexamethasone Tablets", strengths: ["4 mg", "8 mg"] },
  { srNo: 39, name: "Vitamin C Tablets", strengths: [] },
  { srNo: 40, name: "Mebendazole Tablets", strengths: ["100 mg"] },
  { srNo: 41, name: "Aluminium Hydroxide Tablets", strengths: ["500 mg"] },
  { srNo: 42, name: "Erythromycin Stearate Tablets", strengths: ["250 mg"] },
  { srNo: 43, name: "Chlorpromazine Tablets", strengths: ["100 mg"] },
  { srNo: 44, name: "Potassium Iodide Tablets", strengths: ["60 mg"] },
  { srNo: 45, name: "Levofloxacin Tablets", strengths: ["250 mg"] },
  { srNo: 46, name: "Cetirizine Hydrochloride Tablets", strengths: ["10 mg"] },
  { srNo: 47, name: "Levocetirizine Tablets", strengths: ["5 mg"] },
  { srNo: 48, name: "Montelukast Sodium + Levocetirizine Hydrochloride Mouth Dissolving (MD) Tablets", strengths: ["10 mg + 5 mg"] },
  { srNo: 49, name: "Levocetirizine Hydrochloride + Montelukast Sodium Film Coated Tablets", strengths: ["5 mg + 10 mg"] },
  { srNo: 50, name: "Levofloxacin Tablets", strengths: ["250 mg", "500 mg"] },
  { srNo: 51, name: "Rabeprazole Sodium + Domperidone Tablets", strengths: ["20 mg + 10 mg"] },
  { srNo: 52, name: "Ciprofloxacin Hydrochloride Tablets", strengths: ["250 mg", "500 mg"] },
  { srNo: 53, name: "Enalapril Tablets", strengths: ["10 mg", "90 mg", "120 mg"] },
  { srNo: 54, name: "Vitamin D3 Tablets", strengths: ["60000 IU"] },
  { srNo: 55, name: "Artemether + Lumefantrine Tablets", strengths: ["80 mg + 480 mg"] },
  { srNo: 56, name: "Folic Acid Tablets", strengths: ["5 mg"] },
  { srNo: 57, name: "Naproxen Tablets", strengths: ["550 mg"] },
];

const CAPSULES: RawPharmaProduct[] = [
  { srNo: 1, name: "Ampicillin Capsules", strengths: ["250 mg", "500 mg"] },
  { srNo: 2, name: "Cloxacillin Capsules", strengths: ["250 mg", "500 mg"] },
  { srNo: 3, name: "Ampicillin + Cloxacillin Capsules", strengths: ["250 mg + 250 mg"] },
  { srNo: 4, name: "Amoxicillin Capsules", strengths: ["250 mg", "500 mg"] },
  { srNo: 5, name: "Amoxicillin + Cloxacillin Capsules", strengths: ["250 mg + 250 mg"] },
  { srNo: 6, name: "Amoxicillin + Flucloxacillin Capsules", strengths: ["250 mg + 250 mg"] },
  { srNo: 7, name: "Flucloxacillin + Ampicillin Capsules", strengths: ["250 mg + 250 mg"] },
  { srNo: 8, name: "Esomeprazole + Domperidone Capsules", strengths: ["40 mg + 30 mg"] },
  { srNo: 9, name: "Enteric Coated Rabeprazole Sodium + Sustained Release Domperidone Capsules", strengths: ["20 mg + 30 mg"] },
  { srNo: 10, name: "Itraconazole Capsules", strengths: ["100 mg", "200 mg"] },
  { srNo: 11, name: "Enteric Coated Rabeprazole Sodium + Sustained Release Levosulpiride Capsules", strengths: ["20 mg + 75 mg"] },
  { srNo: 12, name: "Gastro Resistant Omeprazole Capsules", strengths: ["20 mg"] },
  { srNo: 13, name: "Pantoprazole Gastro Resistant + Domperidone Prolonged Release Capsules", strengths: ["40 mg + 30 mg"] },
  { srNo: 14, name: "Omeprazole Gastro Resistant + Domperidone Capsules", strengths: ["20 mg + 10 mg"] },
  { srNo: 15, name: "Omeprazole Gastro Resistant + Domperidone Capsules", strengths: ["20 mg + 30 mg"] },
  { srNo: 16, name: "Itopride + Pantoprazole Capsules", strengths: ["150 mg + 40 mg"] },
  { srNo: 17, name: "Methylcobalamine + Alpha Lipoic Acid + Vitamin B1, Vitamin B6 + Folic Acid Capsules", strengths: ["1500 mcg + 100 mg + 10 mg + 3 mg"] },
  { srNo: 18, name: "Methylcobalamine + Pregabalin Capsules", strengths: ["1500 mcg + 75 mg"] },
  { srNo: 19, name: "Pregabalin Capsules", strengths: ["150 mg"] },
];

const ORAL_LIQUIDS: RawPharmaProduct[] = [
  { srNo: 1, name: "Ampicillin Oral Suspension", strengths: ["125 mg / 5 ml", "250 mg / 5 ml"] },
  { srNo: 2, name: "Cloxacillin Oral Suspension", strengths: ["125 mg / 5 ml", "250 mg / 5 ml"] },
  { srNo: 3, name: "Ampicillin + Cloxacillin Oral Suspension", strengths: ["125 mg + 125 mg / 5 ml"] },
  { srNo: 4, name: "Amoxicillin Oral Suspension", strengths: ["125 mg / 5 ml", "250 mg / 5 ml"] },
  { srNo: 5, name: "Amoxicillin + Potassium Clavulanate Oral Suspension", strengths: ["125 mg + 31.25 mg", "250 mg + 62.5 mg"] },
  { srNo: 6, name: "Flucloxacillin + Ampicillin Oral Suspension", strengths: ["125 mg + 125 mg"] },
  { srNo: 7, name: "Phenoxymethylpenicillin Oral Suspension", strengths: ["125 mg"] },
  { srNo: 8, name: "Dextromethorphan HBr + Phenylephrine Hydrochloride + Chlorpheniramine Maleate + Menthol Syrup (Flavored)", strengths: ["15 mg + 5 mg + 2 mg", "10 mg + 5 mg + 2 mg"] },
  { srNo: 9, name: "Chlorpheniramine Maleate + Dextromethorphan HBr Syrup (Flavored)", strengths: ["4 mg + 10 mg"] },
  { srNo: 10, name: "Ofloxacin + Ornidazole + Racecadotril Suspension (Flavored)", strengths: ["50 mg + 125 mg + 15 mg"] },
  { srNo: 11, name: "Mefenamic Acid + Paracetamol Suspension (Flavored)", strengths: ["100 mg + 250 mg"] },
  { srNo: 12, name: "Dried Aluminium Hydroxide + Magnesium Hydroxide + Simethicone Suspension (Flavored)", strengths: ["250 mg + 250 mg + 50 mg"] },
  { srNo: 13, name: "Oxetacaine + Aluminium Hydroxide + Magnesium Hydroxide Gel Suspension (Flavored)", strengths: ["10 mg + 291 mg + 98 mg"] },
  { srNo: 14, name: "Liquid Paraffin + Milk of Magnesia + Sodium Picosulphate Suspension (Flavored)", strengths: ["1.25 mg + 3.75 mg + 3.33 mg"] },
  { srNo: 15, name: "Levocetirizine Dihydrochloride + Montelukast Sodium Syrup (Flavored)", strengths: ["2.5 mg + 4.0 mg"] },
  { srNo: 16, name: "Dextromethorphan HBr + Ambroxol Hydrochloride + Cetirizine Dihydrochloride + Menthol Syrup (Flavored)", strengths: ["10 mg + 15 mg + 5 mg + 0.5 mg"] },
  { srNo: 17, name: "Ambroxol Hydrochloride + Terbutaline Sulfate + Guaifenesin + Menthol Syrup (Flavored)", strengths: ["15 mg + 1.25 mg + 50 mg + 2.5 mg"] },
  { srNo: 18, name: "Levosalbutamol + Ambroxol Hydrochloride + Guaifenesin Syrup (Flavored)", strengths: ["1.0 mg + 30 mg + 50 mg"] },
  { srNo: 19, name: "Ofloxacin + Metronidazole + Simethicone Suspension (Flavored)", strengths: ["50 mg + 120 mg + 30 mg"] },
  { srNo: 20, name: "Paracetamol + Phenylephrine Hydrochloride + Chlorpheniramine Maleate Syrup (Flavored)", strengths: ["125 mg + 5 mg + 1 mg"] },
  { srNo: 21, name: "Dextromethorphan HBr + Ambroxol Hydrochloride + Guaifenesin + Chlorpheniramine Maleate Syrup (Flavored)", strengths: ["10 mg + 15 mg + 50 mg + 2 mg"] },
  { srNo: 22, name: "Paracetamol + Phenylephrine Hydrochloride + Cetirizine + Menthol Syrup (Flavored)", strengths: ["250 mg + 2.5 mg + 2.5 mg"] },
  { srNo: 23, name: "Levocetirizine Dihydrochloride Syrup (Flavored)", strengths: ["2.5 mg"] },
  { srNo: 24, name: "Cetirizine Hydrochloride Syrup (Flavored)", strengths: ["5 mg"] },
  { srNo: 25, name: "Azithromycin Suspension (Flavored)", strengths: ["100 mg", "200 mg"] },
  { srNo: 26, name: "Multivitamin, Minerals and Antioxidant Syrup (Flavored)", strengths: [] },
  { srNo: 27, name: "Disodium Hydrogen Citrate Syrup (Flavored)", strengths: ["1.4 gm"] },
  { srNo: 28, name: "Hydroxyzine Hydrochloride Syrup (Flavored)", strengths: ["100 mg"] },
  { srNo: 29, name: "Paracetamol Suspension (Flavored)", strengths: ["120 mg", "250 mg"] },
];

const EXTERNAL_PREPARATIONS: RawPharmaProduct[] = [
  { srNo: 1, name: "Diclofenac Diethylamine, Linseed Oil, Methyl Salicylate Menthol Gel", strengths: [] },
  { srNo: 2, name: "Sodium Chloride, Benzalkonium Nasal Solution", strengths: [] },
  { srNo: 3, name: "Gamma Benzene Hexachloride, Cetrimide Lotion", strengths: [] },
  { srNo: 4, name: "Chlorhexidine Gluconate, Sodium Fluoride, Zinc Chloride Mouth Wash", strengths: [] },
  { srNo: 5, name: "Luliconazole Lotion / Cream", strengths: [] },
  { srNo: 6, name: "Triamcinolone Acetonide Cream", strengths: [] },
  { srNo: 7, name: "Xylometazoline Hydrochloride Nasal Drops", strengths: [] },
  { srNo: 8, name: "Permethrin Lotion", strengths: [] },
  { srNo: 9, name: "Clindamycin & Nicotinamide Cream", strengths: [] },
  { srNo: 10, name: "Hydroquinone & Tretinoin and Mometasone Cream", strengths: [] },
  { srNo: 11, name: "Itraconazole, Ofloxacin, Ornidazole, Clobetasole Propionate and Neomycin Cream", strengths: [] },
  { srNo: 12, name: "Neomycin, Beclomethasone, Clotrimazole and Lignocaine Hydrochloride Cream", strengths: [] },
];

const BETA_LACTAM_INJECTIONS: RawPharmaProduct[] = [
  { srNo: 1, name: "Inj. Cefotaxime", strengths: ["250 mg", "500 mg", "1 gm", "2 gm"] },
  { srNo: 2, name: "Inj. Cefepime", strengths: ["250 mg", "500 mg", "1 gm", "2 gm"] },
  { srNo: 3, name: "Inj. Ceftriaxone", strengths: ["125 mg", "250 mg", "500 mg", "1 gm", "2 gm"] },
  { srNo: 4, name: "Inj. Cefuroxime Sodium", strengths: ["250 mg", "500 mg", "750 mg", "1 gm", "1.5 gm"] },
  { srNo: 5, name: "Inj. Cefoxitin", strengths: ["1 gm"] },
  { srNo: 6, name: "Inj. Ceftazidime and Tazobactam", strengths: ["562.5 mg", "1.125 gm"] },
  { srNo: 7, name: "Inj. Ceftriaxone and Sulbactam", strengths: ["375 mg", "750 mg", "1.5 gm", "3 gm"] },
  { srNo: 8, name: "Inj. Ceftriaxone and Tazobactam Sodium", strengths: ["281.25 mg", "562.5 mg", "1.125 gm"] },
  { srNo: 9, name: "Inj. Cefotaxime and Sulbactam Sodium", strengths: ["750 mg", "1.5 gm"] },
  { srNo: 10, name: "Inj. Amoxicillin Sodium", strengths: ["250 mg", "500 mg", "1 gm"] },
  { srNo: 11, name: "Inj. Ampicillin Sodium", strengths: ["250 mg", "500 mg", "1000 mg"] },
  { srNo: 12, name: "Inj. Benzylpenicillin", strengths: ["1 mega", "5 mega"] },
  { srNo: 13, name: "Inj. Flucloxacillin Sodium", strengths: ["250 mg", "500 mg"] },
  { srNo: 14, name: "Inj. Piperacillin", strengths: ["1 gm", "2 gm"] },
  { srNo: 15, name: "Inj. Amoxicillin with Clavulanate Potassium", strengths: ["300 mg", "600 mg", "1200 mg"] },
  { srNo: 16, name: "Inj. Amoxicillin with Cloxacillin", strengths: ["4 gm"] },
  { srNo: 17, name: "Inj. Ampicillin with Sulbactam", strengths: ["750 mg", "1000 mg", "1500 mg", "1.5 gm", "3000 mg"] },
  { srNo: 18, name: "Inj. Ampicillin with Cloxacillin", strengths: ["250 mg", "500 mg", "1000 mg"] },
];

const DRY_INJECTIONS: RawPharmaProduct[] = [
  { srNo: 1, name: "Inj. Hydrocortisone Sodium Succinate", strengths: ["100 mg Vial", "250 mg Vial", "500 mg Vial", "1 gm Vial"] },
  { srNo: 2, name: "Inj. Pantoprazole Sodium", strengths: ["40 mg Vial"] },
  { srNo: 3, name: "Inj. Omeprazole Sodium", strengths: ["40 mg Vial"] },
  { srNo: 4, name: "Inj. Vancomycin Hydrochloride", strengths: ["500 mg Vial", "1 gm Vial"] },
  { srNo: 5, name: "Inj. Aciclovir Intravenous Infusion", strengths: ["250 mg Vial", "500 mg Vial"] },
  { srNo: 6, name: "Inj. Methylprednisolone Sodium Succinate", strengths: ["40 mg Vial", "80 mg Vial", "100 mg Vial", "125 mg Vial", "500 mg Vial", "1 gm Vial"] },
  { srNo: 7, name: "Inj. Pralidoxime Chloride", strengths: ["500 mg Vial", "1 gm Vial"] },
  { srNo: 8, name: "Inj. Chloramphenicol Sodium Succinate", strengths: ["1 gm Vial"] },
  { srNo: 9, name: "Inj. Thiopental Sodium", strengths: ["500 mg Vial", "1 gm Vial"] },
  { srNo: 10, name: "Inj. Kanamycin", strengths: ["500 mg Vial", "1 gm Vial"] },
  { srNo: 11, name: "Inj. Streptomycin Sulphate", strengths: ["750 mg Vial", "1 gm Vial"] },
  { srNo: 12, name: "Inj. Artesunate", strengths: ["30 mg Vial", "60 mg Vial", "120 mg Vial"] },
  { srNo: 13, name: "Inj. Esomeprazole", strengths: ["40 mg Vial"] },
  { srNo: 14, name: "Inj. Rabeprazole", strengths: ["20 mg Vial"] },
  { srNo: 15, name: "Inj. Colistimethate Sodium", strengths: ["1 MIU Vial", "2 MIU Vial", "3 MIU Vial"] },
  { srNo: 16, name: "Inj. Teicoplanin", strengths: ["400 mg Vial"] },
  { srNo: 17, name: "Inj. Fosfomycin", strengths: ["1 gm Vial"] },
  { srNo: 18, name: "Inj. Clarithromycin for Infusion BP", strengths: ["500 mg Vial"] },
];

const LIQUID_INJECTIONS: RawPharmaProduct[] = [
  // Cardiovascular Drugs
  { srNo: 19, name: "Inj. Noradrenaline Bitartrate", strengths: ["2 mg/ml; 2 ml Amp"], subGroup: "Cardiovascular Drugs" },
  { srNo: 20, name: "Inj. Adrenaline", strengths: ["1 mg/ml; 1 ml Amp"], subGroup: "Cardiovascular Drugs" },
  { srNo: 21, name: "Inj. Dobutamine Hydrochloride", strengths: ["50 mg/ml; 5 ml Amp"], subGroup: "Cardiovascular Drugs" },
  { srNo: 22, name: "Inj. Dopamine Hydrochloride", strengths: ["40 mg/ml; 5 ml Amp"], subGroup: "Cardiovascular Drugs" },
  { srNo: 23, name: "Inj. Atropine Sulphate", strengths: ["0.6 mg/ml; 1 ml Amp", "0.6 mg/ml; 10 ml Amp"], subGroup: "Cardiovascular Drugs" },
  { srNo: 24, name: "Inj. Nitroglycerine", strengths: ["5 mg/ml; 5 ml / 10 ml Amp"], subGroup: "Cardiovascular Drugs" },

  // Anti-Bacterial
  { srNo: 25, name: "Inj. Clindamycin", strengths: ["150 mg/ml; 2 ml / 4 ml Amp"], subGroup: "Anti-Bacterial" },
  { srNo: 26, name: "Inj. Gentamicin", strengths: ["40 mg/ml; 2 ml Amp"], subGroup: "Anti-Bacterial" },
  { srNo: 27, name: "Inj. Tobramycin Sulphate", strengths: ["40 mg/ml; 2 ml Vial"], subGroup: "Anti-Bacterial" },
  { srNo: 28, name: "Inj. Amikacin", strengths: ["100 mg/ml; 2 ml Vial", "250 mg/ml; 2 ml Vial", "500 mg/ml; 2 ml Vial"], subGroup: "Anti-Bacterial" },

  // Analgesics; Anti-Inflammatory; Anti Pyretic Drugs
  { srNo: 29, name: "Inj. Ketorolac", strengths: ["30 mg/ml; 1 ml / 2 ml Amp"], subGroup: "Analgesics, Anti-Inflammatory & Anti-Pyretic" },
  { srNo: 30, name: "Inj. Diclofenac Sodium", strengths: ["25 mg/ml; 3 ml Amp", "75 mg/ml; 1 ml Amp"], subGroup: "Analgesics, Anti-Inflammatory & Anti-Pyretic" },

  // Drugs For Hepatic Disorders
  { srNo: 31, name: "Inj. L-Ornithine L-Aspartate (LOLA)", strengths: ["5 mg/10 ml Amp"], subGroup: "Drugs for Hepatic Disorders" },

  // Antidote to Poisoning
  { srNo: 32, name: "Inj. Pralidoxime Iodide", strengths: ["500 mg/20 ml; 20 ml Amp"], subGroup: "Antidote to Poisoning" },

  // Anti-Malarials
  { srNo: 33, name: "Inj. Arteether", strengths: ["75 mg/ml; 1 ml / 2 ml Amp"], subGroup: "Anti-Malarials" },
  { srNo: 34, name: "Inj. Artemether", strengths: ["40 mg/ml; 1 ml / 2 ml Amp", "75 mg/ml; 1 ml / 2 ml Amp", "80 mg/ml; 1 ml / 2 ml Amp"], subGroup: "Anti-Malarials" },
  { srNo: 35, name: "Inj. Chloroquine Phosphate", strengths: ["40 mg/ml; 2 ml / 5 ml Amp", "40 mg/ml; 30 ml Vial"], subGroup: "Anti-Malarials" },
  { srNo: 36, name: "Inj. Quinine Dihydrochloride", strengths: ["300 mg/ml; 1 ml / 2 ml Amp"], subGroup: "Anti-Malarials" },

  // Gastro-Intestinal
  { srNo: 37, name: "Inj. Ranitidine Hydrochloride", strengths: ["25 mg/ml; 2 ml Amp", "25 mg/ml; 30 ml Vial"], subGroup: "Gastro-Intestinal" },
  { srNo: 38, name: "Inj. Octreotide", strengths: ["50 mcg/1 ml; 1 ml Amp", "100 mcg/1 ml; 1 ml Vial"], subGroup: "Gastro-Intestinal" },
  { srNo: 39, name: "Inj. Ondansetron", strengths: ["2 mg/ml; 1 ml / 4 ml / 10 ml Amp", "2 mg/ml; 30 ml Vial"], subGroup: "Gastro-Intestinal" },
  { srNo: 40, name: "Inj. Metoclopramide", strengths: ["5 mg/ml; 2 ml Amp", "5 mg/ml; 10 ml / 30 ml Vial"], subGroup: "Gastro-Intestinal" },
  { srNo: 41, name: "Inj. Hyoscine Butylbromide", strengths: ["20 mg/ml; 1 ml Amp"], subGroup: "Gastro-Intestinal" },
  { srNo: 42, name: "Inj. Dicyclomine Hydrochloride", strengths: ["10 mg/ml; 2 ml Amp"], subGroup: "Gastro-Intestinal" },
  { srNo: 43, name: "Inj. Drotaverine Hydrochloride", strengths: ["20 mg/ml; 2 ml Amp"], subGroup: "Gastro-Intestinal" },

  // Mucolytics
  { srNo: 44, name: "Inj. N-Acetylcysteine", strengths: ["200 mg/ml; 2 ml Amp"], subGroup: "Mucolytics" },

  // Diuretics
  { srNo: 45, name: "Inj. Frusemide", strengths: ["10 mg/ml; 2 ml Amp", "20 mg/ml; 2 ml Amp"], subGroup: "Diuretics" },

  // Local Anaesthetics
  { srNo: 46, name: "Inj. Lignocaine 1%", strengths: ["10.66 mg/ml; 30 ml Vial"], subGroup: "Local Anaesthetics" },
  { srNo: 47, name: "Inj. Lignocaine 2%", strengths: ["21.33 mg/ml; 30 ml Vial", "21.33 mg/ml; 50 ml Vial", "21.33 mg/ml; 3.5 ml Amp"], subGroup: "Local Anaesthetics" },
  { srNo: 48, name: "Inj. Lignocaine + Adrenaline (1:80,000)", strengths: ["Lignocaine: 21.33 mg/ml; 30 ml Vial | Adrenaline: 0.0225 mg/ml; 30 ml Vial"], subGroup: "Local Anaesthetics" },
  { srNo: 49, name: "Inj. Lignocaine + Adrenaline (1:2,00,000)", strengths: ["Lignocaine: 21.33 mg/ml; 30 ml Vial | Adrenaline: 0.009 mg/ml; 30 ml Vial"], subGroup: "Local Anaesthetics" },

  // Multivitamins
  { srNo: 50, name: "Inj. Folic Acid / Cyanocobalamin / Nicotinamide", strengths: ["15 mg / 500 mcg / 200 mg/ml; 10 ml Vial"], subGroup: "Multivitamins" },
  { srNo: 51, name: "Inj. Vitamin B1 / B2 / B3 / B5 / B6", strengths: ["100 mg / 5 mg / 100 mg / 10 mg / 10 mg/10 ml; 10 ml Vial"], subGroup: "Multivitamins" },
  { srNo: 52, name: "Inj. Vitamin B1 / B6 / B12", strengths: ["100 mg / 200 mg / 25000 mcg / 3 ml; 3 ml Amp"], subGroup: "Multivitamins" },

  // Others
  { srNo: 53, name: "Inj. Etamsylate", strengths: ["125 mg/ml; 2 ml Amp"], subGroup: "Others" },
  { srNo: 54, name: "Inj. Succinyl Choline Chloride", strengths: ["50 mg/ml; 10 ml Vial"], subGroup: "Others" },
  { srNo: 55, name: "Inj. Terlipressin", strengths: ["100 mcg/ml; 10 ml Vial"], subGroup: "Others" },
  { srNo: 56, name: "Inj. Netilmicin", strengths: ["100 mcg/ml; 2 ml Vial"], subGroup: "Others" },
  { srNo: 57, name: "Inj. Androlone Phenylpropionate", strengths: ["25 mg/ml; 1 ml Amp", "50 mg/ml; 1 ml Amp"], subGroup: "Others" },

  // Drugs For Control Bleeding
  { srNo: 58, name: "Inj. Tranexamic Acid", strengths: ["100 mg/ml; 5 ml Amp"], subGroup: "Drugs for Control Bleeding" },
  { srNo: 59, name: "Inj. Phytomenadione (Vitamin K)", strengths: ["1 mg/0.5 ml; 0.5 ml Amp", "10 mg/ml; 1 ml Amp"], subGroup: "Drugs for Control Bleeding" },

  // Steroids
  { srNo: 60, name: "Inj. Triamcinolone Acetonide", strengths: ["40 mg/ml; 1 ml / 2 ml Amp", "40 mg/ml; 1 ml Vial"], subGroup: "Steroids" },
  { srNo: 61, name: "Inj. Methyl Prednisolone Acetate", strengths: ["40 mg/ml; 1 ml / 2 ml Vial"], subGroup: "Steroids" },
  { srNo: 62, name: "Inj. Dexamethasone Sodium Phosphate", strengths: ["4 mg/ml; 2 ml / 30 ml Vial"], subGroup: "Steroids" },

  // CNS Drugs
  { srNo: 63, name: "Inj. Methylcobalamin", strengths: ["500 mcg/ml; 1 ml / 2 ml Amp", "100 mg / 200 mg / 1000 mcg/ml; 1 ml / 2 ml Amp", "1500 mcg/ml; 1 ml Amp", "2500 mcg/ml; 1 ml Amp"], subGroup: "CNS Drugs" },
  { srNo: 64, name: "Inj. Piracetam", strengths: ["200 mg/ml; 5 ml Amp", "200 mg/ml; 15 ml Amp", "200 mg/ml; 60 ml Vial"], subGroup: "CNS Drugs" },
  { srNo: 65, name: "Inj. Phenytoin", strengths: ["50 mg/ml; 2 ml Amp"], subGroup: "CNS Drugs" },
  { srNo: 66, name: "Inj. Citicoline", strengths: ["250 mg/ml; 2 ml / 4 ml Amp"], subGroup: "CNS Drugs" },
  { srNo: 67, name: "Inj. Levetiracetam", strengths: ["100 mg/ml; 5 ml Vial"], subGroup: "CNS Drugs" },
  { srNo: 68, name: "Inj. Fluphenazine Decanoate", strengths: ["25 mg/ml; 1 ml Amp"], subGroup: "CNS Drugs" },

  // Iron Supplements
  { srNo: 69, name: "Inj. Iron Sucrose", strengths: ["20 mg/ml; 2.5 ml / 5 ml Amp"], subGroup: "Iron Supplements" },
  { srNo: 70, name: "Inj. Iron Dextran", strengths: ["50 mg/ml; 2 ml Amp"], subGroup: "Iron Supplements" },
  { srNo: 71, name: "Inj. Iron Sorbitol", strengths: ["75 mg/1.5 ml; 1.5 ml"], subGroup: "Iron Supplements" },
  { srNo: 72, name: "Inj. Ferric Carboxymaltose", strengths: ["100 mg/2 ml", "250 mg/5 ml", "500 mg/10 ml", "750 mg/15 ml", "1000 mg/20 ml"], subGroup: "Iron Supplements" },

  // Anti-Coagulants
  { srNo: 73, name: "Inj. Heparin Sodium", strengths: ["5000 IU/5 ml; 5 ml Vial", "25000 IU/5 ml; 5 ml Vial"], subGroup: "Anti-Coagulants" },
];

const EYE_EAR_DROPS: RawPharmaProduct[] = [
  { srNo: 74, name: "Atropine Sulphate Eye Drops", strengths: ["0.5% w/v", "1% w/v"] },
  { srNo: 75, name: "Betamethasone Eye Drops", strengths: ["0.1% w/v"] },
  { srNo: 76, name: "Bromfenac Ophthalmic Solution", strengths: ["0.09% w/v"] },
  { srNo: 77, name: "Chloramphenicol Eye Drops", strengths: ["0.5% w/v"] },
  { srNo: 78, name: "Chloramphenicol Ear Drops", strengths: ["5% w/v"] },
  { srNo: 79, name: "Ciprofloxacin Eye / Ear Drops", strengths: ["0.3% w/v"] },
  { srNo: 80, name: "Gentamicin Eye / Ear Drops", strengths: ["0.3% w/v"] },
  { srNo: 81, name: "Gentamicin & Dexamethasone Eye / Ear Drops", strengths: ["Sodium Phosphate 0.1% w/v"] },
  { srNo: 82, name: "Dexamethasone & Chloramphenicol Eye / Ear Drops", strengths: ["Dexamethasone Sodium Phosphate 0.05% w/v + Chloramphenicol 0.1% w/v"] },
  { srNo: 83, name: "Dexamethasone & Neomycin Eye / Ear Drops", strengths: ["Dexamethasone Sodium Phosphate 0.1% w/v + Neomycin Sulphate 0.5% w/v"] },
  { srNo: 84, name: "Diclofenac Sodium Eye Drops", strengths: ["0.1% w/v"] },
  { srNo: 85, name: "Dexamethasone Sodium Phosphate", strengths: ["0.01% w/v"] },
  { srNo: 86, name: "Gatifloxacin Eye Drops", strengths: ["0.3% w/v"] },
  { srNo: 87, name: "Betamethasone & Neomycin Eye / Ear Drops", strengths: ["Betamethasone 0.1% w/v + Neomycin Sulphate 0.5% w/v"] },
  { srNo: 88, name: "Ofloxacin Eye / Ear Drops", strengths: ["0.3% w/v"] },
  { srNo: 89, name: "Ofloxacin & Dexamethasone Eye / Ear Drops", strengths: ["Ofloxacin 0.3% w/v + Dexamethasone Sodium Phosphate 0.1% w/v"] },
  { srNo: 90, name: "Latanoprost Eye Drops", strengths: ["50 mcg"] },
  { srNo: 91, name: "Tobramycin Eye Drops", strengths: ["0.3% w/v"] },
  { srNo: 92, name: "Tobramycin & Dexamethasone Eye Drops", strengths: ["Tobramycin 0.3% w/v + Dexamethasone Sodium Phosphate 0.1% w/v"] },
  { srNo: 93, name: "Gatifloxacin & Dexamethasone Eye Drops", strengths: ["Gatifloxacin 0.3% w/v + Dexamethasone Phosphate 0.1% w/v"] },
  { srNo: 94, name: "Moxifloxacin & Dexamethasone Eye Drops", strengths: ["Moxifloxacin 5 mg + Dexamethasone Phosphate 1 mg"] },
  { srNo: 95, name: "Moxifloxacin Hydrochloride Eye Drops", strengths: ["5 mg/ml"] },
  { srNo: 96, name: "Moxifloxacin & Ketorolac Tromethamine Eye Drops", strengths: ["Moxifloxacin 5 mg + Ketorolac Tromethamine 5 mg"] },
  { srNo: 97, name: "Olopatadine Hydrochloride Eye Drops", strengths: ["1 mg/ml", "2 mg/ml"] },
  { srNo: 98, name: "Carboxy Methyl Cellulose Sodium & Glycerine Eye Drops", strengths: ["Glycerin 1% w/v + Carboxy Methyl Cellulose Sodium 0.3% w/v"] },
  { srNo: 99, name: "Carboxy Methyl Cellulose Sodium Eye Drops", strengths: ["Glycerin 0.5% w/v + Carboxy Methyl Cellulose Sodium 0.5% w/v"] },
  { srNo: 100, name: "Cyclosporine Eye Drops", strengths: ["0.05% w/v"] },
  { srNo: 101, name: "Polyethylene Glycol 400 & Propylene Glycol Eye Drops", strengths: ["Polyethylene Glycol 0.4% + Propylene Glycol 0.3%"] },
  { srNo: 102, name: "Latanoprost & Timolol Eye Drops", strengths: ["Latanoprost 50 mcg + Timolol 5 mg"] },
  { srNo: 103, name: "Ketorolac Tromethamine & Ofloxacin Eye Drops", strengths: ["Ketorolac Tromethamine 10/12 + Ofloxacin 3 mg/ml"] },
];

const PFS_INJECTIONS: RawPharmaProduct[] = [
  { srNo: 104, name: "Enoxaparin", strengths: ["20 mg", "40 mg", "60 mg", "80 mg"] },
  { srNo: 105, name: "Sodium Hyaluronate", strengths: ["0.8% w/v", "1% w/v", "1.5% w/v"] },
];

const MDS_STRIPS: RawPharmaProduct[] = [
  // Pharmaceutical Products
  { srNo: 1, name: "Sildenafil MDS (Mouth Dissolving Strip)", strengths: ["25 mg", "50 mg"], subGroup: "Pharmaceutical Products" },
  { srNo: 2, name: "Ondansetron MDS (Mouth Dissolving Strip)", strengths: ["4 mg", "8 mg"], subGroup: "Pharmaceutical Products" },
  { srNo: 3, name: "Tadalafil MDS (Mouth Dissolving Strip)", strengths: ["10 mg", "20 mg"], subGroup: "Pharmaceutical Products" },
  { srNo: 4, name: "Nicotine Polacrilex MDS (Mouth Dissolving Strip)", strengths: ["2 mg", "4 mg"], subGroup: "Pharmaceutical Products" },
  { srNo: 5, name: "Vitamin D3 MDS (Mouth Dissolving Strip)", strengths: ["60000 IU"], subGroup: "Pharmaceutical Products" },

  // Nutraceutical Products
  { srNo: 1, name: "Vitamin D3 + Vitamin K2 + Calcium MDS (Mouth Dissolving Strip)", strengths: ["1000 IU + 9 mcg + 90 mg"], subGroup: "Nutraceutical Products" },
  { srNo: 2, name: "Vitamin D3 MDS (Mouth Dissolving Strip)", strengths: ["400 IU", "600 IU", "1000 IU", "2000 IU"], subGroup: "Nutraceutical Products" },
  { srNo: 3, name: "Curcumin + Piperine MDS (Mouth Dissolving Strip)", strengths: ["45 mg + 5 mg"], subGroup: "Nutraceutical Products" },
  { srNo: 4, name: "Iron MDS (Mouth Dissolving Strip)", strengths: ["17 mg"], subGroup: "Nutraceutical Products" },
  { srNo: 5, name: "L-Methyl Folate MDS (Mouth Dissolving Strip)", strengths: ["1 mg"], subGroup: "Nutraceutical Products" },
];

export const PHARMA_SECTIONS: PharmaDosageSection[] = [
  {
    slug: "tablets",
    title: "Oral Solid Tablets Dosage Form",
    shortTitle: "Tablets",
    description: "Film-coated, dispersible, mouth-dissolving, gastro-resistant, and controlled-release tablets across key therapeutic segments.",
    iconName: "Pill",
    hasStrengthColumn: true,
    products: buildProducts(TABLETS),
  },
  {
    slug: "capsules",
    title: "Oral Solid Capsules Dosage Form",
    shortTitle: "Capsules",
    description: "Antibiotic, gastro-resistant, sustained-release, prolonged-release, and neurological hard gelatin capsules.",
    iconName: "Capsule",
    hasStrengthColumn: true,
    products: buildProducts(CAPSULES),
  },
  {
    slug: "oral-liquids",
    title: "Oral Liquid Dosage Form",
    shortTitle: "Oral Liquids",
    description: "Flavored syrups, oral suspensions, antacid gels, and pediatric antibiotic liquid formulations.",
    iconName: "FlaskConical",
    hasStrengthColumn: true,
    products: buildProducts(ORAL_LIQUIDS),
  },
  {
    slug: "external-preparations",
    title: "External Preparations",
    shortTitle: "External Prep.",
    description: "Topical gels, dermatological creams, lotions, nasal solutions/drops, and medicated mouth washes.",
    iconName: "Droplets",
    hasStrengthColumn: false,
    products: buildProducts(EXTERNAL_PREPARATIONS),
  },
  {
    slug: "beta-lactam-injections",
    title: "β-Lactam / Antibiotics Injection",
    shortTitle: "β-Lactam Injections",
    description: "Cephalosporin, penicillin, and β-lactamase inhibitor combination injectable formulations.",
    iconName: "Syringe",
    hasStrengthColumn: true,
    products: buildProducts(BETA_LACTAM_INJECTIONS),
  },
  {
    slug: "dry-injections",
    title: "Dry Injection Dosage Form",
    shortTitle: "Dry Injections",
    description: "Sterile dry powder vials including corticosteroids, PPIs, antibiotics, and antimalarials for reconstitution.",
    iconName: "Syringe",
    hasStrengthColumn: true,
    products: buildProducts(DRY_INJECTIONS),
  },
  {
    slug: "liquid-injections",
    title: "Liquid Injection Dosage Form",
    shortTitle: "Liquid Injections",
    description: "Ampoules and vials covering cardiovascular, anti-bacterial, analgesic, CNS, iron supplement, and critical care drugs.",
    iconName: "Syringe",
    hasStrengthColumn: true,
    products: buildProducts(LIQUID_INJECTIONS),
  },
  {
    slug: "eye-ear-drops",
    title: "Eye / Ear Drops",
    shortTitle: "Eye / Ear Drops",
    description: "Sterile ophthalmic and otic solutions including anti-infectives, steroids, anti-glaucoma, and lubricants.",
    iconName: "Eye",
    hasStrengthColumn: true,
    products: buildProducts(EYE_EAR_DROPS),
  },
  {
    slug: "pfs-injections",
    title: "PFS Injections",
    shortTitle: "PFS Injections",
    description: "Pre-filled syringe (PFS) sterile injections including Enoxaparin and Sodium Hyaluronate.",
    iconName: "Sparkles",
    hasStrengthColumn: true,
    products: buildProducts(PFS_INJECTIONS),
  },
  {
    slug: "mds-strips",
    title: "MDS (Mouth Dissolving Strip) Products",
    shortTitle: "MDS Strips",
    description: "Fast-dissolving oral film strips across pharmaceutical and nutraceutical active formulations.",
    iconName: "Layers",
    hasStrengthColumn: true,
    products: buildProducts(MDS_STRIPS),
  },
];

export function getPharmaSectionBySlug(slug: string): PharmaDosageSection | undefined {
  return PHARMA_SECTIONS.find((section) => section.slug === slug);
}

export function getPharmaProduct(
  sectionSlug: string,
  productSlug: string
): { section: PharmaDosageSection; product: PharmaProductItem } | undefined {
  const section = getPharmaSectionBySlug(sectionSlug);
  if (!section) return undefined;
  const product = section.products.find((p) => p.slug === productSlug);
  if (!product) return undefined;
  return { section, product };
}

export function getAllPharmaProducts(): Array<{
  sectionSlug: string;
  sectionTitle: string;
  sectionShortTitle: string;
  product: PharmaProductItem;
}> {
  return PHARMA_SECTIONS.flatMap((section) =>
    section.products.map((product) => ({
      sectionSlug: section.slug,
      sectionTitle: section.title,
      sectionShortTitle: section.shortTitle,
      product,
    }))
  );
}

export const TOTAL_PHARMA_PRODUCTS = PHARMA_SECTIONS.reduce(
  (sum, section) => sum + section.products.length,
  0
);
