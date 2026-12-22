import { SITE_COPY, SITE_DOCUMENT_TITLE } from "./siteCopy.js";

export const DEFAULT_LANGUAGE = "en";
export const SUPPORTED_LANGUAGES = ["en", "ms"];

function siteAttributionPhrase() {
  return `\u201c${SITE_COPY.title} by hafiy.my\u201d`;
}

function dataUseBodyEn() {
  return `The Sarawak Digital Economy Blueprint 2030 remains the work of the Sarawak Government and its named publishers. This independent explorer does not copy or reissue the original publication, or give anyone a new licence to use it. This explorer's own organisation of the information, and the extra details added here, may be reused with credit to ${siteAttributionPhrase()} and a link to sde2030.com. Wording taken from the original publication remains subject to the rights of its original publisher. This information must not be presented as official, or as a checked record of current progress.`;
}

function dataUseBodyMs() {
  return `Sarawak Digital Economy Blueprint 2030 kekal sebagai karya Kerajaan Sarawak dan penerbit yang dinamakan. Peneroka bebas ini tidak mengedar atau melesenkan semula penerbitan asal. Struktur, susunan dan metadata tambahan asal bagi set data peneroka boleh digunakan semula dengan atribusi kepada ${siteAttributionPhrase()} serta pautan ke sde2030.com. Perkataan yang bersumberkan Blueprint kekal tertakluk pada hak penerbit asal. Set data ini tidak boleh digambarkan sebagai rasmi atau sebagai status pelaksanaan semasa yang telah disahkan.`;
}

const shared = {
  themeToggle: {
    switchToDark: "Switch to dark mode",
    switchToLight: "Switch to light mode",
  },
  languageControl: { label: "Language" },
  accessibility: {
    environment: (name) => `${name} environment`,
  },
};

const EN = {
  ...shared,
  metadata: {
    title: SITE_DOCUMENT_TITLE,
    description: SITE_COPY.description,
  },
  navigation: { methodology: "About" },
  header: {
    kicker: "Sarawak Development Monitor",
    contextTitle: "SDE 2030",
    productTitle: "Blueprint Explorer",
    title: SITE_COPY.title,
    programmeName: "Sarawak Digital Economy Blueprint 2030",
    intro: SITE_COPY.tagline,
    baselineNotice:
      "An independent explorer with original targets, timelines and lead agencies.",
  },
  metrics: {
    label: "Blueprint summary",
    pillars: "Strategic pillars",
    actions: "Strategic actions",
    initiatives: "Initiatives",
    phases: "Roadmap phases",
  },
  context: { label: "Blueprint roadmap and outcomes" },
  roadmap: {
    label: "Blueprint roadmap phases",
    title: "Roadmap phases",
    source: "Table 4.2, printed page 82. Original 2023 commitments from the Sarawak Digital Economy Blueprint 2030, not current progress.",
  },
  outcomes: {
    title: "Blueprint outcomes",
    source: "Section 4.5, printed pages 77–78. Original 2023 commitments from the Sarawak Digital Economy Blueprint 2030, including the published RM and job figures. These are not current progress.",
  },
  namingNote: {
    title: "Naming note",
    body: "The Sarawak Digital Economy Blueprint 2030, first published in 2023, names SIOC as the Sarawak Integrated Operation Centre. Later Sarawak 13th Malaysia Plan (2026–2030) text uses Sarawak Intelligent Operations Centre. PEDi, named in that 2023 document, was later renamed NADI (Pusat Sebaran Maklumat Nasional) from 1 March 2024. This explorer keeps the 2023 names.",
    sioc: "Naming note: the 2023 Blueprint uses Sarawak Integrated Operation Centre (SIOC). Later 13MP text uses Sarawak Intelligent Operations Centre. This card keeps the 2023 Blueprint name.",
    pedi: "Naming note: the 2023 Blueprint uses PEDi. PEDi was later renamed NADI. This card keeps the 2023 Blueprint name.",
  },
  filters: {
    label: "Filter initiatives",
    search: "Search",
    searchPlaceholder: "Search initiatives",
    clearSearch: "Clear search",
    scrollFiltersBackward: "Scroll filters backward",
    scrollFiltersForward: "Scroll filters forward",
    pillar: "Pillar",
    phase: "Phase",
    action: "Strategic action",
    roadmapPhase: "Roadmap phase",
    all: "All",
    allPillars: "All pillars",
    allRoadmapPhases: "All roadmap phases",
    filteredBy: "Filtered by",
    pillarLabel: (name) => `Pillar: ${name}`,
    showAllPillars: "Show all pillars",
    showPillar: (name) => `Show ${name} initiatives`,
    clearPillar: (name) => `Clear ${name} pillar filter`,
    results: (count) => `${count} ${count === 1 ? "initiative" : "initiatives"} shown`,
    none: "No initiatives match these filters.",
  },
  horizons: { short: "Short term", medium: "Medium term", long: "Long term" },
  initiatives: { title: "Initiatives" },
  card: {
    pillar: "Pillar",
    action: "Strategic action",
    timelineBadge: "Timeline",
    leadAgencies: "Lead agencies",
    objective: "Objective",
    description: "Description",
    outcomes: "Intended outcomes",
    target: "Blueprint target",
    targetSummary: "Target",
    blueprintPage: "Printed Blueprint page",
    expand: (name) => `View Blueprint commitment for ${name}`,
    collapse: (name) => `Hide Blueprint commitment for ${name}`,
  },
  footer: {
    explore: "Explore",
    tracker: "Explorer",
    methodologyLink: "About",
    dataUse: "Data use",
    contact: "Contact",
    independent:
      "Built by hafiy.my, an independent explorer. Not affiliated with the Sarawak Government.",
  },
  accessibility: {
    ...shared.accessibility,
    backToTop: "Back to top",
    skipToInitiatives: "Skip to initiatives",
    initiatives: "Blueprint initiatives",
  },
  notFoundPage: {
    title: "Page not found",
    body: "The page you're looking for doesn't exist or has moved.",
    homeLink: "Home",
    documentTitle: `Page not found | ${SITE_COPY.title}`,
    documentDescription: `The page you're looking for doesn't exist or has moved on the ${SITE_COPY.title}.`,
  },
  methodologyPage: {
    back: "Blueprint explorer",
    title: "About this site",
    intro: SITE_COPY.about_lead,
    sections: [
      [
        "What this site contains",
        "This site contains the original five pillars, 31 strategic actions, 106 initiatives, three roadmap phases, seven outcomes and printed page references from the Sarawak Digital Economy Blueprint 2030. The seven outcomes and Table 4.2 phase targets are listed on this page.",
      ],
      [
        "What this site does not do",
        "This site does not judge current progress, confirm that work is finished, or treat an original target or timeline as proof of progress.",
      ],
      [
        "How initiative cards are structured",
        "Each card preserves its pillar, strategic action, objective, description, intended outcomes, original target, timeline and named lead agencies. Printed pages from the Sarawak Digital Economy Blueprint 2030 remain recorded with each initiative.",
      ],
      [
        "Source",
        "The source is the Sarawak Digital Economy Blueprint 2030, first published in 2023 by Economic Planning Unit Sarawak and Sarawak Multimedia Authority.",
      ],
      [
        "Source and data use",
        dataUseBodyEn(),
        "data-use",
      ],
      [
        "Language",
        "This site is currently available in English only.",
      ],
    ],
  },
};

const MS = {
  ...EN,
  metadata: {
    title: "Peneroka Blueprint SDE 2030 | Sarawak Development Monitor",
    description:
      "Peneroka bebas Blueprint Ekonomi Digital Sarawak 2030 tahun 2023 yang merangkumi teras, inisiatif, sasaran, garis masa asal dan agensi peneraju.",
  },
  languageControl: { label: "Bahasa" },
  navigation: { methodology: "Tentang" },
  header: {
    kicker: "Sarawak Development Monitor",
    contextTitle: "SDE 2030",
    productTitle: "Peneroka Blueprint",
    title: "Peneroka Blueprint SDE 2030",
    programmeName: "Blueprint Ekonomi Digital Sarawak 2030",
    intro: "Inisiatif di bawah Blueprint Ekonomi Digital Sarawak 2030, di satu tempat.",
    baselineNotice:
      "Peneroka bebas dengan sasaran, garis masa asal dan agensi peneraju.",
  },
  metrics: {
    label: "Ringkasan Blueprint",
    pillars: "Teras strategik",
    actions: "Tindakan strategik",
    initiatives: "Inisiatif",
    phases: "Fasa hala tuju",
  },
  context: { label: "Hala tuju dan hasil Blueprint" },
  roadmap: {
    label: "Fasa hala tuju Blueprint",
    title: "Fasa hala tuju",
    source: "Jadual 4.2, halaman bercetak 82. Komitmen asas Blueprint 2023 yang asal, bukan status pelaksanaan semasa.",
  },
  outcomes: {
    title: "Hasil Blueprint",
    source: "Seksyen 4.5, halaman bercetak 77–78. Komitmen asas Blueprint 2023 yang asal, termasuk angka RM dan pekerjaan yang diterbitkan. Bukan status pelaksanaan semasa.",
  },
  namingNote: {
    title: "Nota penamaan",
    body: "Blueprint 2023 menamakan SIOC sebagai Sarawak Integrated Operation Centre. Teks Pelan Malaysia Ketiga Belas Sarawak (2026–2030) kemudian menggunakan Sarawak Intelligent Operations Centre. PEDi, yang dinamakan dalam Blueprint 2023, kemudian dinamakan semula sebagai NADI (Pusat Sebaran Maklumat Nasional) mulai 1 Mac 2024. Peneroka ini mengekalkan nama Blueprint 2023.",
    sioc: "Nota penamaan: Blueprint 2023 menggunakan Sarawak Integrated Operation Centre (SIOC). Teks 13MP kemudian menggunakan Sarawak Intelligent Operations Centre. Kad ini mengekalkan nama Blueprint 2023.",
    pedi: "Nota penamaan: Blueprint 2023 menggunakan PEDi. PEDi kemudian dinamakan semula sebagai NADI. Kad ini mengekalkan nama Blueprint 2023.",
  },
  filters: {
    label: "Tapis inisiatif",
    search: "Carian",
    searchPlaceholder: "Cari inisiatif",
    clearSearch: "Kosongkan carian",
    scrollFiltersBackward: "Tatal penapis ke belakang",
    scrollFiltersForward: "Tatal penapis ke hadapan",
    pillar: "Teras",
    phase: "Fasa",
    action: "Tindakan strategik",
    roadmapPhase: "Fasa hala tuju",
    all: "Semua",
    allPillars: "Semua teras",
    allRoadmapPhases: "Semua fasa hala tuju",
    filteredBy: "Ditapis mengikut",
    pillarLabel: (name) => `Teras: ${name}`,
    showAllPillars: "Tunjukkan semua teras",
    showPillar: (name) => `Tunjukkan inisiatif ${name}`,
    clearPillar: (name) => `Kosongkan penapis teras ${name}`,
    results: (count) => `${count} inisiatif dipaparkan`,
    none: "Tiada inisiatif sepadan dengan penapis ini.",
  },
  horizons: {
    short: "Jangka pendek",
    medium: "Jangka sederhana",
    long: "Jangka panjang",
  },
  initiatives: { title: "Inisiatif" },
  card: {
    pillar: "Teras",
    action: "Tindakan strategik",
    timelineBadge: "Garis masa",
    leadAgencies: "Agensi peneraju",
    objective: "Objektif",
    description: "Huraian",
    outcomes: "Hasil yang dimaksudkan",
    target: "Sasaran Blueprint",
    targetSummary: "Sasaran",
    blueprintPage: "Halaman Blueprint bercetak",
    expand: (name) => `Lihat komitmen Blueprint untuk ${name}`,
    collapse: (name) => `Sembunyikan komitmen Blueprint untuk ${name}`,
  },
  footer: {
    explore: "Terokai",
    tracker: "Peneroka",
    methodologyLink: "Tentang",
    dataUse: "Penggunaan data",
    contact: "Hubungi",
    independent:
      "Dibina oleh hafiy.my sebagai peneroka bebas. Tidak berafiliasi dengan Kerajaan Sarawak.",
  },
  accessibility: {
    environment: (name) => `persekitaran ${name}`,
    backToTop: "Kembali ke atas",
    skipToInitiatives: "Langkau ke inisiatif",
    initiatives: "Inisiatif Blueprint",
  },
  methodologyPage: {
    back: "Peneroka Blueprint",
    title: "Asas & metodologi",
    intro:
      "Blueprint 2023 kekal sebagai sumber asas bagi setiap inisiatif dan komitmen asal yang dipaparkan dalam peneroka ini.",
    sections: [
      [
        "Kandungan keluaran ini",
        "Lima teras asal, 31 tindakan strategik, 106 inisiatif, tiga fasa hala tuju, tujuh hasil Blueprint dan rujukan halaman bercetak. Tujuh hasil dan sasaran fasa Jadual 4.2 disenaraikan pada halaman ini.",
      ],
      [
        "Perkara yang tidak dituntut",
        "Keluaran ini tidak menilai pelaksanaan semasa, mengesahkan penyiapan atau membuat inferens kemajuan daripada sasaran atau garis masa asal.",
      ],
      [
        "Struktur kad inisiatif",
        "Setiap kad mengekalkan teras, tindakan strategik, objektif, huraian, hasil yang dimaksudkan, sasaran, garis masa asal dan agensi peneraju. Halaman Blueprint bercetak kekal direkod dalam set data asas.",
      ],
      [
        "Batas sumber",
        "Sumber asas ialah Sarawak Digital Economy Blueprint 2030 (2023), diterbitkan oleh Economic Planning Unit Sarawak dan Sarawak Multimedia Authority.",
      ],
      [
        "Sumber dan penggunaan data",
        dataUseBodyMs(),
        "data-use",
      ],
      [
        "Batas bahasa",
        "Kawalan antara muka tersedia dalam bahasa Inggeris dan Bahasa Melayu. Perkataan kanonik Blueprint kekal dalam bahasa Inggeris sehingga terjemahan yang disemak tersedia.",
      ],
    ],
  },
};

export function getUiCopy(language = DEFAULT_LANGUAGE) {
  return language === "ms" ? MS : EN;
}
