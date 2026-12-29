export interface ServiceItem {
  number: string;
  slug: string;
  title: string;
  shortTitle: string;
  locationBadge: string;
  tags: [string, string];
  description: string;
  longDescription: string;
  image: string;
  imageAlt: string;
  items: string[];
}

export const services: ServiceItem[] = [
  {
    number: "01",
    slug: "industrial-electrical",
    title: "Industrial Electrical",
    shortTitle: "Industrial Electrical",
    locationBadge: "Chakan, Pune",
    tags: ["Industrial", "HT / LT"],
    description:
      "Reliable electrical infrastructure, testing and upgrades engineered for demanding industrial environments.",
    longDescription:
      "From underground cabling and metering kiosks to breaker servicing and harmonic diagnostics, Sunrise Engineers builds and maintains resilient power distribution tailored to heavy manufacturing plants across Maharashtra.",
    image: "/images/optimized/industrial.webp",
    imageAlt: "Industrial motor control center and electrical switchgear panel",
    items: [
      "Industrial metering kiosks",
      "Thermography testing & energy audit",
      "Earth leakage testing",
      "Cable high pressure testing",
      "ACB / VCB servicing",
      "AB switch installation",
      "Underground cable laying",
      "Harmonic testing",
      "Upgradation & expansion",
    ],
  },
  {
    number: "02",
    slug: "transformer-services",
    title: "Transformer Services",
    shortTitle: "Transformer Services",
    locationBadge: "Power Assets",
    tags: ["Equipment", "Commissioning"],
    description:
      "From erection and commissioning to oil filtration and rewinding, keep critical power equipment performing at its best.",
    longDescription:
      "Minimize unplanned downtime with end-to-end transformer care — covering erection, OLTC servicing, oil filtration, switchgear testing, and precision AC/DC motor rewinding executed by licensed technicians.",
    image: "/images/optimized/transformer.webp",
    imageAlt: "High-voltage industrial power transformer installation",
    items: [
      "Transformer rewinding",
      "Erection & commissioning",
      "OLTC servicing",
      "Transformer oil filtration",
      "AC / DC motor rewinding",
      "Hand tool repairing",
      "Switchgear testing",
      "Repairing & maintenance",
      "Load balancing & system optimization",
    ],
  },
  {
    number: "03",
    slug: "solar-power-systems",
    title: "Solar Power Systems",
    shortTitle: "Solar Power Systems",
    locationBadge: "Renewable Energy",
    tags: ["Solar", "Net Metering"],
    description:
      "Practical commercial and industrial solar systems designed around your facility roof, load profile and energy use.",
    longDescription:
      "Cut long-term electricity spend with turnkey solar installations. We handle energy consumption audits, structural mounting, inverters, lightning protection, net metering approvals, and ongoing monitoring.",
    image: "/images/optimized/solar.webp",
    imageAlt: "Commercial rooftop solar panel installation on industrial facility",
    items: [
      "Solar panel installation",
      "Inverters & solar panels",
      "Cables & mounting structures",
      "Electrical peripherals",
      "Lightning arrestors & conduits",
      "Complete solar system installation",
      "Energy audit & consumption",
      "Maintenance & monitoring",
      "Net metering & approvals",
    ],
  },
  {
    number: "04",
    slug: "msedcl-liaisoning",
    title: "MSEDCL Liaisoning",
    shortTitle: "MSEDCL Liaisoning",
    locationBadge: "Utility Approvals",
    tags: ["Compliance", "Sanctions"],
    description:
      "End-to-end support through utility coordination, HT/LT applications, inspections and electrical approvals.",
    longDescription:
      "Navigate statutory utility approvals without project delays. Our team coordinates directly with MSEDCL and the Electrical Inspector for new sanctions, charging permissions, DG plan approvals, load revisions, and annual audits.",
    image: "/images/optimized/liaison.webp",
    imageAlt: "MSEDCL electrical utility coordination and metering infrastructure",
    items: [
      "HT / LT new sanction",
      "Charging permission for transformer / DG",
      "DG plan approval & registration",
      "Electrical inspector charging permission",
      "Load addition & reduction",
      "Name change on light bill",
      "Electrical inspector annual audit",
      "Solar net metering sanctions",
    ],
  },
  {
    number: "05",
    slug: "maintenance-and-testing",
    title: "Maintenance & Testing",
    shortTitle: "Maintenance & Testing",
    locationBadge: "24/7 Support",
    tags: ["AMC", "Safety"],
    description:
      "Preventive AMC programs and responsive technical support that protect facility uptime, equipment life and safety.",
    longDescription:
      "Prevent failures before they interrupt production. Our Annual Maintenance Contracts combine thermographic inspections, insulation and earth resistance testing, generator testing, and 24-hour emergency breakdown response.",
    image: "/images/optimized/maintenance.webp",
    imageAlt: "Electrical engineer performing preventive maintenance and testing",
    items: [
      "Preventive maintenance contracts (AMC)",
      "Electrical safety audits",
      "Thermographic inspections",
      "Cable insulation & earth resistance testing",
      "Breakdown repair services",
      "Load balancing & system optimization",
      "Transformer & panel servicing",
      "Generator & backup systems testing",
    ],
  },
  {
    number: "06",
    slug: "system-audit-and-assessment",
    title: "System Audit & Assessment",
    shortTitle: "System Audits",
    locationBadge: "Engineering",
    tags: ["Audit", "Strategy"],
    description:
      "A clear engineering view of your electrical systems, safety risks and next steps for lasting performance.",
    longDescription:
      "Gain actionable visibility across your entire electrical network. We deliver structured audits covering energy efficiency, regulatory compliance, risk mitigation, capacity planning, and technical team training.",
    image: "/images/optimized/audit.webp",
    imageAlt: "Detailed industrial electrical system audit and inspection",
    items: [
      "Project design & planning",
      "Energy efficiency",
      "Risk & safety",
      "Maintenance planning",
      "Upgradation & expansion",
      "Performance monitoring & reporting",
      "Regulatory compliance & certification",
      "Training & technical support",
    ],
  },
];

export const clients = [
  { name: "Tata", logo: "/images/extracted/10-tata.svg" },
  { name: "Thermax", logo: "/images/extracted/11-thermax.svg" },
  { name: "KSB", logo: "/images/extracted/12-ksb.gif" },
  { name: "Atlas Copco", logo: "/images/extracted/13-atlas-copco.svg" },
  { name: "Prabhat Dairy", logo: "/images/extracted/14-prabhat-dairy.png" },
  { name: "Wipro", logo: "/images/extracted/15-wipro.svg" },
  { name: "Kirloskar", logo: "/images/extracted/16-kirloskar.jpg" },
  { name: "Bharat Forge", logo: "/images/extracted/17-bharat-forge.jpg" },
  { name: "Polyrub", logo: "/images/extracted/18-polyrub.jpg" },
  { name: "Garware", logo: "/images/extracted/20-garware.png" },
  { name: "SEW Eurodrive", logo: "/images/extracted/21-sew-eurodrive.png" },
  { name: "Neosym", logo: "/images/extracted/22-neosym.png" },
  { name: "Megafine", logo: "/images/extracted/25-megafine.webp" },
  { name: "Hikal", logo: "/images/extracted/27-hikal.png" },
  { name: "Potain", logo: "/images/extracted/30-potain.jpg" },
  { name: "FANUC", logo: "/images/extracted/31-fanuc.svg" },
  { name: "MK Tron", logo: "/images/extracted/33-mk-tron.jpg" },
  { name: "Indian Railways", logo: "/images/optimized/indian-rails.webp" },
  { name: "Mahavitaran", logo: "/images/extracted/35-mahavitaran.jpg" },
  { name: "Hager", logo: "/images/extracted/36-hager.png" },
];

export const stats = [
  { value: "10+", label: "Years of field experience" },
  { value: "500+", label: "Projects delivered" },
  { value: "24 hr", label: "Emergency response" },
];

export const credentials = [
  {
    title: "Electrical Contractor Licence",
    meta: "212320000410102019",
    category: "Govt. of Maharashtra",
  },
  {
    title: "GST Registration Certificate",
    meta: "27ADXPW9890J1Z1",
    category: "Verified Entity",
  },
  {
    title: "MSEDCL Utility Liaisoning & Sanctions",
    meta: "HT / LT",
    category: "Approvals",
  },
  {
    title: "Electrical Inspector Compliance Audits",
    meta: "Annual",
    category: "Safety & AMC",
  },
];

export const differentiators = [
  {
    index: "01",
    title: "Quick, Safe & Sure Service",
    role: "24/7 Emergency Response",
    quote:
      "Round-the-clock breakdown and emergency response handled directly by a qualified electrical engineer — never routed through a call centre.",
    image: "/images/optimized/about.webp",
    imageAlt: "Sunrise Engineers field technician working on electrical panel",
  },
  {
    index: "02",
    title: "Licensed & Compliant",
    role: "Licence No. 212320000410102019",
    quote:
      "Government-licensed electrical contractor operating strictly under Maharashtra statutory regulations, with complete documentation and inspector sign-off.",
    image: "/images/optimized/liaison.webp",
    imageAlt: "Utility compliance and MSEDCL metering equipment",
  },
  {
    index: "03",
    title: "Experienced Professionals",
    role: "10+ Years Industrial Fieldwork",
    quote:
      "Skilled engineers and technicians bringing hands-on execution experience across Maharashtra's leading manufacturing, automotive, and pharma plants.",
    image: "/images/optimized/industrial.webp",
    imageAlt: "Industrial switchgear and motor control center",
  },
  {
    index: "04",
    title: "Quality Materials & Equipment",
    role: "Grade-A Specification Supply",
    quote:
      "We insist on Grade-A materials and calibrated, current-specification testing gear across every site — no shortcuts and no unapproved substitutions.",
    image: "/images/optimized/transformer.webp",
    imageAlt: "High-voltage power transformer engineered for reliability",
  },
  {
    index: "05",
    title: "Transparent Pricing",
    role: "Itemised Engineering Quotes",
    quote:
      "Clear, itemised quotations approved before a single bolt is tightened. Honest scope planning with zero hidden charges at project handover.",
    image: "/images/optimized/solar.webp",
    imageAlt: "Commercial solar installation on industrial rooftop",
  },
  {
    index: "06",
    title: "Complete Project Management",
    role: "Design to Ongoing AMC",
    quote:
      "One accountable partner from system design and utility liaisoning through erection, commissioning, safety audits, and preventive maintenance.",
    image: "/images/optimized/maintenance.webp",
    imageAlt: "Preventive electrical maintenance and testing inspection",
  },
];

export const technicalHighlights = [
  {
    label: "Thermography & Safety",
    tag: "Maintenance",
    title: "Preventing Unplanned Downtime With Routine Electrical Audits",
    href: "#services",
    image: "/images/optimized/maintenance.webp",
    imageAlt: "Preventive maintenance and thermal inspection",
  },
  {
    label: "Renewable Energy",
    tag: "Solar",
    title: "Planning Industrial Rooftop Solar & Net Metering Sanctions",
    href: "#services",
    image: "/images/optimized/solar.webp",
    imageAlt: "Commercial rooftop solar array on factory roof",
  },
  {
    label: "Power Infrastructure",
    tag: "Transformers",
    title: "Extending Critical Transformer Life With Oil Filtration & OLTC Care",
    href: "#services",
    image: "/images/optimized/transformer.webp",
    imageAlt: "Industrial transformer servicing and commissioning",
  },
];

export const coreValues = [
  {
    number: "01",
    title: "Safety First",
    body: "Strict adherence to statutory electrical safety protocols protects your workforce, assets, and continuity.",
    isDark: true,
    image: "/images/optimized/about.webp",
  },
  {
    number: "02",
    title: "Precision Execution",
    body: "Calibrated testing, Grade-A materials, and disciplined workmanship on every HT/LT connection.",
    isDark: false,
    image: "/images/optimized/transformer.webp",
  },
  {
    number: "03",
    title: "Regulatory Clarity",
    body: "Smooth MSEDCL liaisoning, charging permissions, and audit readiness without project bottlenecks.",
    isDark: false,
    image: "/images/optimized/liaison.webp",
  },
  {
    number: "04",
    title: "Long-Term Reliability",
    body: "Built to keep industrial facilities moving with responsive 24/7 support and structured AMC care.",
    isDark: false,
    image: "/images/optimized/solar.webp",
  },
];

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export const contact = {
  phoneDisplay: "+91 75070 05628",
  phoneAll: "+91 75070 05628 / 70668 87480 / 97663 60513",
  phonePrimary: "+917507005628",
  phoneSecondary: "+91 70668 87480 · +91 97663 60513",
  email: "info@sunrise-engineers.co.in",
  salesEmail: "sales@sunrise-engineers.co.in",
  address:
    "Shop No. 1, Jijai Complex, Near Bank of Maharashtra, Gat No. 200, Chakan–Talegaon Road, Mahalunge, Khed, Pune, Maharashtra 410501",
  addressShort:
    "Shop No. 1, Jijai Complex, Chakan–Talegaon Rd, Mahalunge, Pune 410501",
  licenceNo: "212320000410102019",
  gstNo: "27ADXPW9890J1Z1",
  hours: "Office: Mon–Sat, 9:00 AM–6:00 PM · 24/7 Emergency Support",
  map: "https://www.google.com/maps?q=18.75563006195035,73.80901997596033",
  formEndpoint:
    "https://script.google.com/macros/s/AKfycbw5DCvKBfTu9E9SOaI7pEbwypbySXQJG1-Zyn2BHfDitTxpa2-UmuXZaozR6FX2etY3/exec",
};
