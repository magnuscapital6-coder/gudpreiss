import { Product, Category, Brand, Banner, Coupon, StoreSettings, Review, BlogPost, Order } from '@/types';
import { FAHRRAD_EBIKE_BRANDS, FAHRRAD_EBIKE_PRODUCTS } from './fahrrad-ebikes';

export const INITIAL_CATEGORIES: Category[] = [
  {
    "id": "cat-ps5-konsolen",
    "name": "PlayStation Konsolen",
    "slug": "playstation-konsolen",
    "description": "Sony PlayStation 5 Pro, PS5 Slim, Digital Edition und exklusive Konsolen-Bundles.",
    "image_url": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22600%22%20viewBox%3D%220%200%20600%20600%22%20fill%3D%22none%22%3E%3Crect%20width%3D%22600%22%20height%3D%22600%22%20fill%3D%22%23020617%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22200%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2220%22%20fill%3D%22%231e293b%22%20stroke%3D%22%2310b981%22%20stroke-width%3D%224%22%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22300%22%20r%3D%2250%22%20stroke%3D%22%2334d399%22%20stroke-width%3D%226%22%2F%3E%3Ctext%20x%3D%22300%22%20y%3D%22440%22%20font-family%3D%22sans-serif%22%20font-size%3D%2222%22%20font-weight%3D%22bold%22%20fill%3D%22%2394a3b8%22%20text-anchor%3D%22middle%22%3EGudPreiss%20Premium%3C%2Ftext%3E%3C%2Fsvg%3E",
    "icon": "Gamepad2",
    "active": true,
    "sort_order": 1
},
  {
    "id": "cat-ps5-controller",
    "name": "PlayStation Controller & Zubehör",
    "slug": "playstation-controller-zubehoer",
    "description": "DualSense Wireless Controller, DualSense Edge Pro, Ladestationen und Konsolen-Cover.",
    "image_url": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22600%22%20viewBox%3D%220%200%20600%20600%22%20fill%3D%22none%22%3E%3Crect%20width%3D%22600%22%20height%3D%22600%22%20fill%3D%22%23020617%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22200%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2220%22%20fill%3D%22%231e293b%22%20stroke%3D%22%2310b981%22%20stroke-width%3D%224%22%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22300%22%20r%3D%2250%22%20stroke%3D%22%2334d399%22%20stroke-width%3D%226%22%2F%3E%3Ctext%20x%3D%22300%22%20y%3D%22440%22%20font-family%3D%22sans-serif%22%20font-size%3D%2222%22%20font-weight%3D%22bold%22%20fill%3D%22%2394a3b8%22%20text-anchor%3D%22middle%22%3EGudPreiss%20Premium%3C%2Ftext%3E%3C%2Fsvg%3E",
    "icon": "Gamepad",
    "active": true,
    "sort_order": 2
},
  {
    "id": "cat-ps5-audio-vr",
    "name": "PlayStation Audio & VR Headsets",
    "slug": "playstation-audio-vr",
    "description": "PlayStation VR2 Next-Gen VR-Headsets, Pulse Elite, Pulse Explore Earbuds & Pulse 3D.",
    "image_url": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22600%22%20viewBox%3D%220%200%20600%20600%22%20fill%3D%22none%22%3E%3Crect%20width%3D%22600%22%20height%3D%22600%22%20fill%3D%22%23020617%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22200%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2220%22%20fill%3D%22%231e293b%22%20stroke%3D%22%2310b981%22%20stroke-width%3D%224%22%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22300%22%20r%3D%2250%22%20stroke%3D%22%2334d399%22%20stroke-width%3D%226%22%2F%3E%3Ctext%20x%3D%22300%22%20y%3D%22440%22%20font-family%3D%22sans-serif%22%20font-size%3D%2222%22%20font-weight%3D%22bold%22%20fill%3D%22%2394a3b8%22%20text-anchor%3D%22middle%22%3EGudPreiss%20Premium%3C%2Ftext%3E%3C%2Fsvg%3E",
    "icon": "Headphones",
    "active": true,
    "sort_order": 3
},
  {
    "id": "cat-ps5-speicher",
    "name": "PlayStation SSD & Speichererweiterung",
    "slug": "playstation-ssd-speicher",
    "description": "Offiziell lizenzierte M.2 NVMe SSDs mit Kühlkörper für maximale PS5 Speichererweiterung.",
    "image_url": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22600%22%20viewBox%3D%220%200%20600%20600%22%20fill%3D%22none%22%3E%3Crect%20width%3D%22600%22%20height%3D%22600%22%20fill%3D%22%23020617%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22200%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2220%22%20fill%3D%22%231e293b%22%20stroke%3D%22%2310b981%22%20stroke-width%3D%224%22%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22300%22%20r%3D%2250%22%20stroke%3D%22%2334d399%22%20stroke-width%3D%226%22%2F%3E%3Ctext%20x%3D%22300%22%20y%3D%22440%22%20font-family%3D%22sans-serif%22%20font-size%3D%2222%22%20font-weight%3D%22bold%22%20fill%3D%22%2394a3b8%22%20text-anchor%3D%22middle%22%3EGudPreiss%20Premium%3C%2Ftext%3E%3C%2Fsvg%3E",
    "icon": "HardDrive",
    "active": true,
    "sort_order": 4
},
  {
    "id": "cat-ebikes",
    "name": "E-Bikes & Elektrofahrräder",
    "slug": "e-bikes",
    "description": "Premium Elektrofahrräder, E-MTBs, E-Trekking- und E-Citybikes bester Marken.",
    "image_url": "https://elektrofahrrad.de/media/3c/42/de/1756805204/108420-Cube-Reaction-Hybrid-Race-800-polarlight-n-prism-2026-EBike-Hardtail-Mountainbike-00.jpg",
    "icon": "Zap",
    "active": true,
    "sort_order": 1
},
  {
    "id": "cat-e-mtb-hardtail",
    "name": "E-Mountainbike Hardtail",
    "slug": "e-mtb-hardtail",
    "description": "Sportliche E-MTB Hardtails mit Bosch CX Antrieben für Gelände und Touren.",
    "image_url": "https://elektrofahrrad.de/media/3c/42/de/1756805204/108420-Cube-Reaction-Hybrid-Race-800-polarlight-n-prism-2026-EBike-Hardtail-Mountainbike-00.jpg",
    "icon": "Mountain",
    "active": true,
    "sort_order": 2
},
  {
    "id": "cat-e-mtb-fully",
    "name": "E-Mountainbike Fully",
    "slug": "e-mtb-fully",
    "description": "Vollgefederte E-Fully Mountainbikes für maximale Performance im steilsten Gelände.",
    "image_url": "https://elektrofahrrad.de/media/4c/76/89/1756805404/108440-Cube-Stereo-Hybrid-ONE22-Pro-800-night-n-chrome-2026-EBike-Fully-Mountainbike-00.jpg",
    "icon": "Activity",
    "active": true,
    "sort_order": 3
},
  {
    "id": "cat-e-trekking",
    "name": "E-Trekkingrad",
    "slug": "e-trekkingrad",
    "description": "Komfortable E-Trekkingräder für lange Ausflüge, Pendler und Alltagsfahrten.",
    "image_url": "https://elektrofahrrad.de/media/3c/42/de/1756805204/108420-Cube-Reaction-Hybrid-Race-800-polarlight-n-prism-2026-EBike-Hardtail-Mountainbike-00.jpg",
    "icon": "Compass",
    "active": true,
    "sort_order": 4
},
  {
    "id": "cat-e-city",
    "name": "E-Citybike",
    "slug": "e-citybike",
    "description": "Stylische City-E-Bikes für die Stadt mit tiefem Einstieg und hoher Sicherheit.",
    "image_url": "https://elektrofahrrad.de/media/3c/42/de/1756805204/108420-Cube-Reaction-Hybrid-Race-800-polarlight-n-prism-2026-EBike-Hardtail-Mountainbike-00.jpg",
    "icon": "Navigation",
    "active": true,
    "sort_order": 5
},
  {
    "id": "cat-staubsauger",
    "name": "Staubsauger & Reinigung",
    "slug": "staubsauger",
    "description": "Hochwertige Staubsauger, Saugroboter und Reinigungsgeräte für Ihr Zuhause.",
    "image_url": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22600%22%20viewBox%3D%220%200%20600%20600%22%20fill%3D%22none%22%3E%3Crect%20width%3D%22600%22%20height%3D%22600%22%20fill%3D%22%23020617%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22200%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2220%22%20fill%3D%22%231e293b%22%20stroke%3D%22%2310b981%22%20stroke-width%3D%224%22%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22300%22%20r%3D%2250%22%20stroke%3D%22%2334d399%22%20stroke-width%3D%226%22%2F%3E%3Ctext%20x%3D%22300%22%20y%3D%22440%22%20font-family%3D%22sans-serif%22%20font-size%3D%2222%22%20font-weight%3D%22bold%22%20fill%3D%22%2394a3b8%22%20text-anchor%3D%22middle%22%3EGudPreiss%20Premium%3C%2Ftext%3E%3C%2Fsvg%3E",
    "icon": "Sparkles",
    "active": true,
    "sort_order": 1
  },
  {
    "id": "cat-grill",
    "name": "Grill & Outdoor-Küche",
    "slug": "grill",
    "description": "Erstklassige Barbecues, Gasgrills und Zubehör für beste Grillergebnisse.",
    "image_url": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22600%22%20viewBox%3D%220%200%20600%20600%22%20fill%3D%22none%22%3E%3Crect%20width%3D%22600%22%20height%3D%22600%22%20fill%3D%22%23020617%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22200%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2220%22%20fill%3D%22%231e293b%22%20stroke%3D%22%2310b981%22%20stroke-width%3D%224%22%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22300%22%20r%3D%2250%22%20stroke%3D%22%2334d399%22%20stroke-width%3D%226%22%2F%3E%3Ctext%20x%3D%22300%22%20y%3D%22440%22%20font-family%3D%22sans-serif%22%20font-size%3D%2222%22%20font-weight%3D%22bold%22%20fill%3D%22%2394a3b8%22%20text-anchor%3D%22middle%22%3EGudPreiss%20Premium%3C%2Ftext%3E%3C%2Fsvg%3E",
    "icon": "Flame",
    "active": true,
    "sort_order": 2
  },
  {
    "id": "cat-sonderangebote",
    "name": "Sonderangebote & Deals",
    "slug": "sonderangebote",
    "description": "Exklusive Rabatte und Top-Angebote auf Haushaltsgeräte und Fitnessgeräte.",
    "image_url": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22600%22%20viewBox%3D%220%200%20600%20600%22%20fill%3D%22none%22%3E%3Crect%20width%3D%22600%22%20height%3D%22600%22%20fill%3D%22%23020617%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22200%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2220%22%20fill%3D%22%231e293b%22%20stroke%3D%22%2310b981%22%20stroke-width%3D%224%22%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22300%22%20r%3D%2250%22%20stroke%3D%22%2334d399%22%20stroke-width%3D%226%22%2F%3E%3Ctext%20x%3D%22300%22%20y%3D%22440%22%20font-family%3D%22sans-serif%22%20font-size%3D%2222%22%20font-weight%3D%22bold%22%20fill%3D%22%2394a3b8%22%20text-anchor%3D%22middle%22%3EGudPreiss%20Premium%3C%2Ftext%3E%3C%2Fsvg%3E",
    "icon": "Tag",
    "active": true,
    "sort_order": 3
  },
  {
    "id": "cat-gps-fahrrad",
    "name": "GPS & Fahrradcomputer",
    "slug": "gps-fahrradcomputer",
    "description": "Präzise GPS-Navigationsgeräte und Fahrradcomputer für Outdoor-Sportler.",
    "image_url": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22600%22%20viewBox%3D%220%200%20600%20600%22%20fill%3D%22none%22%3E%3Crect%20width%3D%22600%22%20height%3D%22600%22%20fill%3D%22%23020617%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22200%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2220%22%20fill%3D%22%231e293b%22%20stroke%3D%22%2310b981%22%20stroke-width%3D%224%22%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22300%22%20r%3D%2250%22%20stroke%3D%22%2334d399%22%20stroke-width%3D%226%22%2F%3E%3Ctext%20x%3D%22300%22%20y%3D%22440%22%20font-family%3D%22sans-serif%22%20font-size%3D%2222%22%20font-weight%3D%22bold%22%20fill%3D%22%2394a3b8%22%20text-anchor%3D%22middle%22%3EGudPreiss%20Premium%3C%2Ftext%3E%3C%2Fsvg%3E",
    "icon": "Navigation",
    "active": true,
    "sort_order": 4
  },
  {
    "id": "cat-gefrierschraenke",
    "name": "Gefrierschränke & Truhen",
    "slug": "gefrierschraenke",
    "description": "Gefrierschränke und Gefriertruhen mit NoFrost-Technologie.",
    "image_url": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22600%22%20viewBox%3D%220%200%20600%20600%22%20fill%3D%22none%22%3E%3Crect%20width%3D%22600%22%20height%3D%22600%22%20fill%3D%22%23020617%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22200%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2220%22%20fill%3D%22%231e293b%22%20stroke%3D%22%2310b981%22%20stroke-width%3D%224%22%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22300%22%20r%3D%2250%22%20stroke%3D%22%2334d399%22%20stroke-width%3D%226%22%2F%3E%3Ctext%20x%3D%22300%22%20y%3D%22440%22%20font-family%3D%22sans-serif%22%20font-size%3D%2222%22%20font-weight%3D%22bold%22%20fill%3D%22%2394a3b8%22%20text-anchor%3D%22middle%22%3EGudPreiss%20Premium%3C%2Ftext%3E%3C%2Fsvg%3E",
    "icon": "Snowflake",
    "active": true,
    "sort_order": 5
  },
  {
    "id": "cat-herde",
    "name": "Herde & Backöfen",
    "slug": "herde-backofen",
    "description": "Hochwertige Markenprodukte im GudPreiss.",
    "image_url": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22600%22%20viewBox%3D%220%200%20600%20600%22%20fill%3D%22none%22%3E%3Crect%20width%3D%22600%22%20height%3D%22600%22%20fill%3D%22%23020617%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22200%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2220%22%20fill%3D%22%231e293b%22%20stroke%3D%22%2310b981%22%20stroke-width%3D%224%22%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22300%22%20r%3D%2250%22%20stroke%3D%22%2334d399%22%20stroke-width%3D%226%22%2F%3E%3Ctext%20x%3D%22300%22%20y%3D%22440%22%20font-family%3D%22sans-serif%22%20font-size%3D%2222%22%20font-weight%3D%22bold%22%20fill%3D%22%2394a3b8%22%20text-anchor%3D%22middle%22%3EGudPreiss%20Premium%3C%2Ftext%3E%3C%2Fsvg%3E",
    "icon": "Package",
    "active": true,
    "sort_order": 6
  },
  {
    "id": "cat-haushaltsgeraete",
    "name": "Haushaltsgeräte",
    "slug": "haushaltsgeraete",
    "description": "Hochwertige Markenprodukte im GudPreiss.",
    "image_url": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22600%22%20viewBox%3D%220%200%20600%20600%22%20fill%3D%22none%22%3E%3Crect%20width%3D%22600%22%20height%3D%22600%22%20fill%3D%22%23020617%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22200%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2220%22%20fill%3D%22%231e293b%22%20stroke%3D%22%2310b981%22%20stroke-width%3D%224%22%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22300%22%20r%3D%2250%22%20stroke%3D%22%2334d399%22%20stroke-width%3D%226%22%2F%3E%3Ctext%20x%3D%22300%22%20y%3D%22440%22%20font-family%3D%22sans-serif%22%20font-size%3D%2222%22%20font-weight%3D%22bold%22%20fill%3D%22%2394a3b8%22%20text-anchor%3D%22middle%22%3EGudPreiss%20Premium%3C%2Ftext%3E%3C%2Fsvg%3E",
    "icon": "Package",
    "active": true,
    "sort_order": 7
  },
  {
    "id": "cat-elektronik",
    "name": "Elektronik",
    "slug": "elektronik",
    "description": "Hochwertige Markenprodukte im GudPreiss.",
    "image_url": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22600%22%20viewBox%3D%220%200%20600%20600%22%20fill%3D%22none%22%3E%3Crect%20width%3D%22600%22%20height%3D%22600%22%20fill%3D%22%23020617%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22200%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2220%22%20fill%3D%22%231e293b%22%20stroke%3D%22%2310b981%22%20stroke-width%3D%224%22%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22300%22%20r%3D%2250%22%20stroke%3D%22%2334d399%22%20stroke-width%3D%226%22%2F%3E%3Ctext%20x%3D%22300%22%20y%3D%22440%22%20font-family%3D%22sans-serif%22%20font-size%3D%2222%22%20font-weight%3D%22bold%22%20fill%3D%22%2394a3b8%22%20text-anchor%3D%22middle%22%3EGudPreiss%20Premium%3C%2Ftext%3E%3C%2Fsvg%3E",
    "icon": "Package",
    "active": true,
    "sort_order": 8
  },
  {
    "id": "cat-backwaende",
    "name": "Backwände & Einbaugeräte",
    "slug": "backwaende",
    "description": "Hochwertige Markenprodukte im GudPreiss.",
    "image_url": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22600%22%20viewBox%3D%220%200%20600%20600%22%20fill%3D%22none%22%3E%3Crect%20width%3D%22600%22%20height%3D%22600%22%20fill%3D%22%23020617%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22200%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2220%22%20fill%3D%22%231e293b%22%20stroke%3D%22%2310b981%22%20stroke-width%3D%224%22%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22300%22%20r%3D%2250%22%20stroke%3D%22%2334d399%22%20stroke-width%3D%226%22%2F%3E%3Ctext%20x%3D%22300%22%20y%3D%22440%22%20font-family%3D%22sans-serif%22%20font-size%3D%2222%22%20font-weight%3D%22bold%22%20fill%3D%22%2394a3b8%22%20text-anchor%3D%22middle%22%3EGudPreiss%20Premium%3C%2Ftext%3E%3C%2Fsvg%3E",
    "icon": "Package",
    "active": true,
    "sort_order": 9
  },
  {
    "id": "cat-fritteuse",
    "name": "Fritteuse",
    "slug": "fritteusen",
    "description": "Hochwertige Markenprodukte im GudPreiss.",
    "image_url": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22600%22%20viewBox%3D%220%200%20600%20600%22%20fill%3D%22none%22%3E%3Crect%20width%3D%22600%22%20height%3D%22600%22%20fill%3D%22%23020617%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22200%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2220%22%20fill%3D%22%231e293b%22%20stroke%3D%22%2310b981%22%20stroke-width%3D%224%22%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22300%22%20r%3D%2250%22%20stroke%3D%22%2334d399%22%20stroke-width%3D%226%22%2F%3E%3Ctext%20x%3D%22300%22%20y%3D%22440%22%20font-family%3D%22sans-serif%22%20font-size%3D%2222%22%20font-weight%3D%22bold%22%20fill%3D%22%2394a3b8%22%20text-anchor%3D%22middle%22%3EGudPreiss%20Premium%3C%2Ftext%3E%3C%2Fsvg%3E",
    "icon": "Package",
    "active": true,
    "sort_order": 10
  },
  {
    "id": "cat-heimtrainer",
    "name": "Hometrainer & Heimtrainer",
    "slug": "heimtrainer",
    "description": "Hochwertige Markenprodukte im GudPreiss.",
    "image_url": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22600%22%20viewBox%3D%220%200%20600%20600%22%20fill%3D%22none%22%3E%3Crect%20width%3D%22600%22%20height%3D%22600%22%20fill%3D%22%23020617%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22200%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2220%22%20fill%3D%22%231e293b%22%20stroke%3D%22%2310b981%22%20stroke-width%3D%224%22%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22300%22%20r%3D%2250%22%20stroke%3D%22%2334d399%22%20stroke-width%3D%226%22%2F%3E%3Ctext%20x%3D%22300%22%20y%3D%22440%22%20font-family%3D%22sans-serif%22%20font-size%3D%2222%22%20font-weight%3D%22bold%22%20fill%3D%22%2394a3b8%22%20text-anchor%3D%22middle%22%3EGudPreiss%20Premium%3C%2Ftext%3E%3C%2Fsvg%3E",
    "icon": "Package",
    "active": true,
    "sort_order": 11
  },
  {
    "id": "cat-waschmaschinen",
    "name": "Waschmaschinen",
    "slug": "waschmaschinen",
    "description": "Energieeffiziente Waschmaschinen und Waschtrockner.",
    "image_url": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22600%22%20viewBox%3D%220%200%20600%20600%22%20fill%3D%22none%22%3E%3Crect%20width%3D%22600%22%20height%3D%22600%22%20fill%3D%22%23020617%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22200%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2220%22%20fill%3D%22%231e293b%22%20stroke%3D%22%2310b981%22%20stroke-width%3D%224%22%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22300%22%20r%3D%2250%22%20stroke%3D%22%2334d399%22%20stroke-width%3D%226%22%2F%3E%3Ctext%20x%3D%22300%22%20y%3D%22440%22%20font-family%3D%22sans-serif%22%20font-size%3D%2222%22%20font-weight%3D%22bold%22%20fill%3D%22%2394a3b8%22%20text-anchor%3D%22middle%22%3EGudPreiss%20Premium%3C%2Ftext%3E%3C%2Fsvg%3E",
    "icon": "Shirt",
    "active": true,
    "sort_order": 12
  },
  {
    "id": "cat-saftraeger",
    "name": "Saftpressen & Mixer",
    "slug": "saftpressen-mixer",
    "description": "Hochwertige Markenprodukte im GudPreiss.",
    "image_url": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22600%22%20viewBox%3D%220%200%20600%20600%22%20fill%3D%22none%22%3E%3Crect%20width%3D%22600%22%20height%3D%22600%22%20fill%3D%22%23020617%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22200%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2220%22%20fill%3D%22%231e293b%22%20stroke%3D%22%2310b981%22%20stroke-width%3D%224%22%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22300%22%20r%3D%2250%22%20stroke%3D%22%2334d399%22%20stroke-width%3D%226%22%2F%3E%3Ctext%20x%3D%22300%22%20y%3D%22440%22%20font-family%3D%22sans-serif%22%20font-size%3D%2222%22%20font-weight%3D%22bold%22%20fill%3D%22%2394a3b8%22%20text-anchor%3D%22middle%22%3EGudPreiss%20Premium%3C%2Ftext%3E%3C%2Fsvg%3E",
    "icon": "Package",
    "active": true,
    "sort_order": 13
  },
  {
    "id": "cat-kaffeemaschinen",
    "name": "Kaffeevollautomaten & Maschinen",
    "slug": "kaffeemaschinen",
    "description": "Hochwertige Markenprodukte im GudPreiss.",
    "image_url": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22600%22%20viewBox%3D%220%200%20600%20600%22%20fill%3D%22none%22%3E%3Crect%20width%3D%22600%22%20height%3D%22600%22%20fill%3D%22%23020617%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22200%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2220%22%20fill%3D%22%231e293b%22%20stroke%3D%22%2310b981%22%20stroke-width%3D%224%22%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22300%22%20r%3D%2250%22%20stroke%3D%22%2334d399%22%20stroke-width%3D%226%22%2F%3E%3Ctext%20x%3D%22300%22%20y%3D%22440%22%20font-family%3D%22sans-serif%22%20font-size%3D%2222%22%20font-weight%3D%22bold%22%20fill%3D%22%2394a3b8%22%20text-anchor%3D%22middle%22%3EGudPreiss%20Premium%3C%2Ftext%3E%3C%2Fsvg%3E",
    "icon": "Package",
    "active": true,
    "sort_order": 14
  },
  {
    "id": "cat-smartwatches",
    "name": "Smartwatches",
    "slug": "smartwatches",
    "description": "Hochwertige Markenprodukte im GudPreiss.",
    "image_url": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22600%22%20viewBox%3D%220%200%20600%20600%22%20fill%3D%22none%22%3E%3Crect%20width%3D%22600%22%20height%3D%22600%22%20fill%3D%22%23020617%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22200%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2220%22%20fill%3D%22%231e293b%22%20stroke%3D%22%2310b981%22%20stroke-width%3D%224%22%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22300%22%20r%3D%2250%22%20stroke%3D%22%2334d399%22%20stroke-width%3D%226%22%2F%3E%3Ctext%20x%3D%22300%22%20y%3D%22440%22%20font-family%3D%22sans-serif%22%20font-size%3D%2222%22%20font-weight%3D%22bold%22%20fill%3D%22%2394a3b8%22%20text-anchor%3D%22middle%22%3EGudPreiss%20Premium%3C%2Ftext%3E%3C%2Fsvg%3E",
    "icon": "Package",
    "active": true,
    "sort_order": 15
  },
  {
    "id": "cat-sportuhren",
    "name": "Sportuhren & GPS",
    "slug": "sportuhren-gps",
    "description": "Hochwertige Markenprodukte im GudPreiss.",
    "image_url": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22600%22%20viewBox%3D%220%200%20600%20600%22%20fill%3D%22none%22%3E%3Crect%20width%3D%22600%22%20height%3D%22600%22%20fill%3D%22%23020617%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22200%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2220%22%20fill%3D%22%231e293b%22%20stroke%3D%22%2310b981%22%20stroke-width%3D%224%22%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22300%22%20r%3D%2250%22%20stroke%3D%22%2334d399%22%20stroke-width%3D%226%22%2F%3E%3Ctext%20x%3D%22300%22%20y%3D%22440%22%20font-family%3D%22sans-serif%22%20font-size%3D%2222%22%20font-weight%3D%22bold%22%20fill%3D%22%2394a3b8%22%20text-anchor%3D%22middle%22%3EGudPreiss%20Premium%3C%2Ftext%3E%3C%2Fsvg%3E",
    "icon": "Package",
    "active": true,
    "sort_order": 16
  },
  {
    "id": "cat-wearables",
    "name": "Wearables & Fitness-Tracker",
    "slug": "wearables",
    "description": "Hochwertige Markenprodukte im GudPreiss.",
    "image_url": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22600%22%20viewBox%3D%220%200%20600%20600%22%20fill%3D%22none%22%3E%3Crect%20width%3D%22600%22%20height%3D%22600%22%20fill%3D%22%23020617%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22200%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2220%22%20fill%3D%22%231e293b%22%20stroke%3D%22%2310b981%22%20stroke-width%3D%224%22%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22300%22%20r%3D%2250%22%20stroke%3D%22%2334d399%22%20stroke-width%3D%226%22%2F%3E%3Ctext%20x%3D%22300%22%20y%3D%22440%22%20font-family%3D%22sans-serif%22%20font-size%3D%2222%22%20font-weight%3D%22bold%22%20fill%3D%22%2394a3b8%22%20text-anchor%3D%22middle%22%3EGudPreiss%20Premium%3C%2Ftext%3E%3C%2Fsvg%3E",
    "icon": "Package",
    "active": true,
    "sort_order": 17
  },
  {
    "id": "cat-gps-smartwatches",
    "name": "GPS-Smartwatches",
    "slug": "gps-smartwatches",
    "description": "Hochwertige Markenprodukte im GudPreiss.",
    "image_url": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22600%22%20viewBox%3D%220%200%20600%20600%22%20fill%3D%22none%22%3E%3Crect%20width%3D%22600%22%20height%3D%22600%22%20fill%3D%22%23020617%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22200%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2220%22%20fill%3D%22%231e293b%22%20stroke%3D%22%2310b981%22%20stroke-width%3D%224%22%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22300%22%20r%3D%2250%22%20stroke%3D%22%2334d399%22%20stroke-width%3D%226%22%2F%3E%3Ctext%20x%3D%22300%22%20y%3D%22440%22%20font-family%3D%22sans-serif%22%20font-size%3D%2222%22%20font-weight%3D%22bold%22%20fill%3D%22%2394a3b8%22%20text-anchor%3D%22middle%22%3EGudPreiss%20Premium%3C%2Ftext%3E%3C%2Fsvg%3E",
    "icon": "Package",
    "active": true,
    "sort_order": 18
  },
  {
    "id": "cat-neuheiten",
    "name": "Neuheiten",
    "slug": "neuheiten",
    "description": "Hochwertige Markenprodukte im GudPreiss.",
    "image_url": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22600%22%20viewBox%3D%220%200%20600%20600%22%20fill%3D%22none%22%3E%3Crect%20width%3D%22600%22%20height%3D%22600%22%20fill%3D%22%23020617%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22200%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2220%22%20fill%3D%22%231e293b%22%20stroke%3D%22%2310b981%22%20stroke-width%3D%224%22%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22300%22%20r%3D%2250%22%20stroke%3D%22%2334d399%22%20stroke-width%3D%226%22%2F%3E%3Ctext%20x%3D%22300%22%20y%3D%22440%22%20font-family%3D%22sans-serif%22%20font-size%3D%2222%22%20font-weight%3D%22bold%22%20fill%3D%22%2394a3b8%22%20text-anchor%3D%22middle%22%3EGudPreiss%20Premium%3C%2Ftext%3E%3C%2Fsvg%3E",
    "icon": "Package",
    "active": true,
    "sort_order": 19
  },
  {
    "id": "cat-kochfelder",
    "name": "Kochfelder & Induktion",
    "slug": "kochfelder-induktion",
    "description": "Induktionskochfelder, Glaskeramik und Gaskochfelder.",
    "image_url": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22600%22%20viewBox%3D%220%200%20600%20600%22%20fill%3D%22none%22%3E%3Crect%20width%3D%22600%22%20height%3D%22600%22%20fill%3D%22%23020617%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22200%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2220%22%20fill%3D%22%231e293b%22%20stroke%3D%22%2310b981%22%20stroke-width%3D%224%22%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22300%22%20r%3D%2250%22%20stroke%3D%22%2334d399%22%20stroke-width%3D%226%22%2F%3E%3Ctext%20x%3D%22300%22%20y%3D%22440%22%20font-family%3D%22sans-serif%22%20font-size%3D%2222%22%20font-weight%3D%22bold%22%20fill%3D%22%2394a3b8%22%20text-anchor%3D%22middle%22%3EGudPreiss%20Premium%3C%2Ftext%3E%3C%2Fsvg%3E",
    "icon": "Flame",
    "active": true,
    "sort_order": 20
  },
  {
    "id": "cat-angebote",
    "name": "Aktionen & Rabatte",
    "slug": "angebote",
    "description": "Aktuelle Sonderaktionen und preisreduzierte Markenprodukte.",
    "image_url": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22600%22%20viewBox%3D%220%200%20600%20600%22%20fill%3D%22none%22%3E%3Crect%20width%3D%22600%22%20height%3D%22600%22%20fill%3D%22%23020617%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22200%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2220%22%20fill%3D%22%231e293b%22%20stroke%3D%22%2310b981%22%20stroke-width%3D%224%22%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22300%22%20r%3D%2250%22%20stroke%3D%22%2334d399%22%20stroke-width%3D%226%22%2F%3E%3Ctext%20x%3D%22300%22%20y%3D%22440%22%20font-family%3D%22sans-serif%22%20font-size%3D%2222%22%20font-weight%3D%22bold%22%20fill%3D%22%2394a3b8%22%20text-anchor%3D%22middle%22%3EGudPreiss%20Premium%3C%2Ftext%3E%3C%2Fsvg%3E",
    "icon": "Percent",
    "active": true,
    "sort_order": 21
  },
  {
    "id": "cat-kuehlschraenke",
    "name": "Kühlschränke",
    "slug": "kuehlschraenke",
    "description": "Kühl-Gefrierkombinationen, Side-by-Side und Einbaukühlschränke.",
    "image_url": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22600%22%20viewBox%3D%220%200%20600%20600%22%20fill%3D%22none%22%3E%3Crect%20width%3D%22600%22%20height%3D%22600%22%20fill%3D%22%23020617%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22200%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2220%22%20fill%3D%22%231e293b%22%20stroke%3D%22%2310b981%22%20stroke-width%3D%224%22%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22300%22%20r%3D%2250%22%20stroke%3D%22%2334d399%22%20stroke-width%3D%226%22%2F%3E%3Ctext%20x%3D%22300%22%20y%3D%22440%22%20font-family%3D%22sans-serif%22%20font-size%3D%2222%22%20font-weight%3D%22bold%22%20fill%3D%22%2394a3b8%22%20text-anchor%3D%22middle%22%3EGudPreiss%20Premium%3C%2Ftext%3E%3C%2Fsvg%3E",
    "icon": "Refrigerator",
    "active": true,
    "sort_order": 22
  },
  {
    "id": "cat-kuechenmaschinen",
    "name": "Küchenmaschinen",
    "slug": "kuechenmaschinen",
    "description": "Hochwertige Markenprodukte im GudPreiss.",
    "image_url": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22600%22%20viewBox%3D%220%200%20600%20600%22%20fill%3D%22none%22%3E%3Crect%20width%3D%22600%22%20height%3D%22600%22%20fill%3D%22%23020617%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22200%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2220%22%20fill%3D%22%231e293b%22%20stroke%3D%22%2310b981%22%20stroke-width%3D%224%22%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22300%22%20r%3D%2250%22%20stroke%3D%22%2334d399%22%20stroke-width%3D%226%22%2F%3E%3Ctext%20x%3D%22300%22%20y%3D%22440%22%20font-family%3D%22sans-serif%22%20font-size%3D%2222%22%20font-weight%3D%22bold%22%20fill%3D%22%2394a3b8%22%20text-anchor%3D%22middle%22%3EGudPreiss%20Premium%3C%2Ftext%3E%3C%2Fsvg%3E",
    "icon": "Package",
    "active": true,
    "sort_order": 23
  },
  {
    "id": "cat-waeschetrockner",
    "name": "Wäschetrockner",
    "slug": "waeschetrockner",
    "description": "Wärmepumpentrockner und Kondensationstrockner.",
    "image_url": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22600%22%20viewBox%3D%220%200%20600%20600%22%20fill%3D%22none%22%3E%3Crect%20width%3D%22600%22%20height%3D%22600%22%20fill%3D%22%23020617%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22200%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2220%22%20fill%3D%22%231e293b%22%20stroke%3D%22%2310b981%22%20stroke-width%3D%224%22%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22300%22%20r%3D%2250%22%20stroke%3D%22%2334d399%22%20stroke-width%3D%226%22%2F%3E%3Ctext%20x%3D%22300%22%20y%3D%22440%22%20font-family%3D%22sans-serif%22%20font-size%3D%2222%22%20font-weight%3D%22bold%22%20fill%3D%22%2394a3b8%22%20text-anchor%3D%22middle%22%3EGudPreiss%20Premium%3C%2Ftext%3E%3C%2Fsvg%3E",
    "icon": "Wind",
    "active": true,
    "sort_order": 24
  },
  {
    "id": "cat-smart-bikes",
    "name": "Smart Bikes",
    "slug": "smart-bikes",
    "description": "Hochwertige Markenprodukte im GudPreiss.",
    "image_url": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22600%22%20viewBox%3D%220%200%20600%20600%22%20fill%3D%22none%22%3E%3Crect%20width%3D%22600%22%20height%3D%22600%22%20fill%3D%22%23020617%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22200%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2220%22%20fill%3D%22%231e293b%22%20stroke%3D%22%2310b981%22%20stroke-width%3D%224%22%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22300%22%20r%3D%2250%22%20stroke%3D%22%2334d399%22%20stroke-width%3D%226%22%2F%3E%3Ctext%20x%3D%22300%22%20y%3D%22440%22%20font-family%3D%22sans-serif%22%20font-size%3D%2222%22%20font-weight%3D%22bold%22%20fill%3D%22%2394a3b8%22%20text-anchor%3D%22middle%22%3EGudPreiss%20Premium%3C%2Ftext%3E%3C%2Fsvg%3E",
    "icon": "Package",
    "active": true,
    "sort_order": 25
  },
  {
    "id": "cat-laufbaender",
    "name": "Laufbänder",
    "slug": "laufbaender",
    "description": "Profi-Laufbänder für Ausdauertraining zu Hause.",
    "image_url": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22600%22%20viewBox%3D%220%200%20600%20600%22%20fill%3D%22none%22%3E%3Crect%20width%3D%22600%22%20height%3D%22600%22%20fill%3D%22%23020617%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22200%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2220%22%20fill%3D%22%231e293b%22%20stroke%3D%22%2310b981%22%20stroke-width%3D%224%22%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22300%22%20r%3D%2250%22%20stroke%3D%22%2334d399%22%20stroke-width%3D%226%22%2F%3E%3Ctext%20x%3D%22300%22%20y%3D%22440%22%20font-family%3D%22sans-serif%22%20font-size%3D%2222%22%20font-weight%3D%22bold%22%20fill%3D%22%2394a3b8%22%20text-anchor%3D%22middle%22%3EGudPreiss%20Premium%3C%2Ftext%3E%3C%2Fsvg%3E",
    "icon": "Activity",
    "active": true,
    "sort_order": 26
  },
  {
    "id": "cat-bestseller",
    "name": "Bestseller",
    "slug": "bestseller",
    "description": "Hochwertige Markenprodukte im GudPreiss.",
    "image_url": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22600%22%20viewBox%3D%220%200%20600%20600%22%20fill%3D%22none%22%3E%3Crect%20width%3D%22600%22%20height%3D%22600%22%20fill%3D%22%23020617%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22200%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2220%22%20fill%3D%22%231e293b%22%20stroke%3D%22%2310b981%22%20stroke-width%3D%224%22%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22300%22%20r%3D%2250%22%20stroke%3D%22%2334d399%22%20stroke-width%3D%226%22%2F%3E%3Ctext%20x%3D%22300%22%20y%3D%22440%22%20font-family%3D%22sans-serif%22%20font-size%3D%2222%22%20font-weight%3D%22bold%22%20fill%3D%22%2394a3b8%22%20text-anchor%3D%22middle%22%3EGudPreiss%20Premium%3C%2Ftext%3E%3C%2Fsvg%3E",
    "icon": "Package",
    "active": true,
    "sort_order": 27
  },
  {
    "id": "cat-fitness-training",
    "name": "Ausdauertraining & Cardio",
    "slug": "fitness-training",
    "description": "Laufbänder, Ergometer, Crosstrainer und Rudergeräte.",
    "image_url": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22600%22%20viewBox%3D%220%200%20600%20600%22%20fill%3D%22none%22%3E%3Crect%20width%3D%22600%22%20height%3D%22600%22%20fill%3D%22%23020617%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22200%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2220%22%20fill%3D%22%231e293b%22%20stroke%3D%22%2310b981%22%20stroke-width%3D%224%22%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22300%22%20r%3D%2250%22%20stroke%3D%22%2334d399%22%20stroke-width%3D%226%22%2F%3E%3Ctext%20x%3D%22300%22%20y%3D%22440%22%20font-family%3D%22sans-serif%22%20font-size%3D%2222%22%20font-weight%3D%22bold%22%20fill%3D%22%2394a3b8%22%20text-anchor%3D%22middle%22%3EGudPreiss%20Premium%3C%2Ftext%3E%3C%2Fsvg%3E",
    "icon": "HeartPulse",
    "active": true,
    "sort_order": 28
  },
  {
    "id": "cat-lebensmittel",
    "name": "Lebensmittelverarbeitung",
    "slug": "lebensmittelverarbeitung",
    "description": "Hochwertige Markenprodukte im GudPreiss.",
    "image_url": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22600%22%20viewBox%3D%220%200%20600%20600%22%20fill%3D%22none%22%3E%3Crect%20width%3D%22600%22%20height%3D%22600%22%20fill%3D%22%23020617%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22200%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2220%22%20fill%3D%22%231e293b%22%20stroke%3D%22%2310b981%22%20stroke-width%3D%224%22%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22300%22%20r%3D%2250%22%20stroke%3D%22%2334d399%22%20stroke-width%3D%226%22%2F%3E%3Ctext%20x%3D%22300%22%20y%3D%22440%22%20font-family%3D%22sans-serif%22%20font-size%3D%2222%22%20font-weight%3D%22bold%22%20fill%3D%22%2394a3b8%22%20text-anchor%3D%22middle%22%3EGudPreiss%20Premium%3C%2Ftext%3E%3C%2Fsvg%3E",
    "icon": "Package",
    "active": true,
    "sort_order": 29
  },
  {
    "id": "cat-fahrraeder",
    "name": "Fahrräder & Heimtrainer",
    "slug": "fahrraeder-heimtrainer",
    "description": "Hochwertige Markenprodukte im GudPreiss.",
    "image_url": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22600%22%20viewBox%3D%220%200%20600%20600%22%20fill%3D%22none%22%3E%3Crect%20width%3D%22600%22%20height%3D%22600%22%20fill%3D%22%23020617%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22200%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2220%22%20fill%3D%22%231e293b%22%20stroke%3D%22%2310b981%22%20stroke-width%3D%224%22%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22300%22%20r%3D%2250%22%20stroke%3D%22%2334d399%22%20stroke-width%3D%226%22%2F%3E%3Ctext%20x%3D%22300%22%20y%3D%22440%22%20font-family%3D%22sans-serif%22%20font-size%3D%2222%22%20font-weight%3D%22bold%22%20fill%3D%22%2394a3b8%22%20text-anchor%3D%22middle%22%3EGudPreiss%20Premium%3C%2Ftext%3E%3C%2Fsvg%3E",
    "icon": "Package",
    "active": true,
    "sort_order": 30
  },
  {
    "id": "cat-mountainbike",
    "name": "Mountainbikes",
    "slug": "mountainbike",
    "description": "Hochwertige Markenprodukte im GudPreiss.",
    "image_url": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22600%22%20viewBox%3D%220%200%20600%20600%22%20fill%3D%22none%22%3E%3Crect%20width%3D%22600%22%20height%3D%22600%22%20fill%3D%22%23020617%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22200%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2220%22%20fill%3D%22%231e293b%22%20stroke%3D%22%2310b981%22%20stroke-width%3D%224%22%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22300%22%20r%3D%2250%22%20stroke%3D%22%2334d399%22%20stroke-width%3D%226%22%2F%3E%3Ctext%20x%3D%22300%22%20y%3D%22440%22%20font-family%3D%22sans-serif%22%20font-size%3D%2222%22%20font-weight%3D%22bold%22%20fill%3D%22%2394a3b8%22%20text-anchor%3D%22middle%22%3EGudPreiss%20Premium%3C%2Ftext%3E%3C%2Fsvg%3E",
    "icon": "Package",
    "active": true,
    "sort_order": 31
  },
  {
    "id": "cat-crosstrainer",
    "name": "Crosstrainer & Ellipsentrainer",
    "slug": "crosstrainer",
    "description": "Gelenkschonende Crosstrainer für Ganzkörper-Fitness.",
    "image_url": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22600%22%20viewBox%3D%220%200%20600%20600%22%20fill%3D%22none%22%3E%3Crect%20width%3D%22600%22%20height%3D%22600%22%20fill%3D%22%23020617%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22200%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2220%22%20fill%3D%22%231e293b%22%20stroke%3D%22%2310b981%22%20stroke-width%3D%224%22%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22300%22%20r%3D%2250%22%20stroke%3D%22%2334d399%22%20stroke-width%3D%226%22%2F%3E%3Ctext%20x%3D%22300%22%20y%3D%22440%22%20font-family%3D%22sans-serif%22%20font-size%3D%2222%22%20font-weight%3D%22bold%22%20fill%3D%22%2394a3b8%22%20text-anchor%3D%22middle%22%3EGudPreiss%20Premium%3C%2Ftext%3E%3C%2Fsvg%3E",
    "icon": "Activity",
    "active": true,
    "sort_order": 32
  },
  {
    "id": "cat-liegendraeder",
    "name": "Liegende Fahrräder",
    "slug": "liegendraeder",
    "description": "Hochwertige Markenprodukte im GudPreiss.",
    "image_url": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22600%22%20viewBox%3D%220%200%20600%20600%22%20fill%3D%22none%22%3E%3Crect%20width%3D%22600%22%20height%3D%22600%22%20fill%3D%22%23020617%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22200%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2220%22%20fill%3D%22%231e293b%22%20stroke%3D%22%2310b981%22%20stroke-width%3D%224%22%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22300%22%20r%3D%2250%22%20stroke%3D%22%2334d399%22%20stroke-width%3D%226%22%2F%3E%3Ctext%20x%3D%22300%22%20y%3D%22440%22%20font-family%3D%22sans-serif%22%20font-size%3D%2222%22%20font-weight%3D%22bold%22%20fill%3D%22%2394a3b8%22%20text-anchor%3D%22middle%22%3EGudPreiss%20Premium%3C%2Ftext%3E%3C%2Fsvg%3E",
    "icon": "Package",
    "active": true,
    "sort_order": 33
  },
  {
    "id": "cat-it-zubehoer",
    "name": "IT & Tech Zubehör",
    "slug": "it-zubehoer",
    "description": "Hüllen, Kabel, Adapter und Zubehör für IT & Smartphones.",
    "image_url": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22600%22%20viewBox%3D%220%200%20600%20600%22%20fill%3D%22none%22%3E%3Crect%20width%3D%22600%22%20height%3D%22600%22%20fill%3D%22%23020617%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22200%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2220%22%20fill%3D%22%231e293b%22%20stroke%3D%22%2310b981%22%20stroke-width%3D%224%22%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22300%22%20r%3D%2250%22%20stroke%3D%22%2334d399%22%20stroke-width%3D%226%22%2F%3E%3Ctext%20x%3D%22300%22%20y%3D%22440%22%20font-family%3D%22sans-serif%22%20font-size%3D%2222%22%20font-weight%3D%22bold%22%20fill%3D%22%2394a3b8%22%20text-anchor%3D%22middle%22%3EGudPreiss%20Premium%3C%2Ftext%3E%3C%2Fsvg%3E",
    "icon": "Plug",
    "active": true,
    "sort_order": 34
  },
  {
    "id": "cat-kameras",
    "name": "Kameras & Foto",
    "slug": "kameras-foto",
    "description": "Digitalkameras, Objektive und Foto-Zubehör.",
    "image_url": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22600%22%20viewBox%3D%220%200%20600%20600%22%20fill%3D%22none%22%3E%3Crect%20width%3D%22600%22%20height%3D%22600%22%20fill%3D%22%23020617%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22200%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2220%22%20fill%3D%22%231e293b%22%20stroke%3D%22%2310b981%22%20stroke-width%3D%224%22%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22300%22%20r%3D%2250%22%20stroke%3D%22%2334d399%22%20stroke-width%3D%226%22%2F%3E%3Ctext%20x%3D%22300%22%20y%3D%22440%22%20font-family%3D%22sans-serif%22%20font-size%3D%2222%22%20font-weight%3D%22bold%22%20fill%3D%22%2394a3b8%22%20text-anchor%3D%22middle%22%3EGudPreiss%20Premium%3C%2Ftext%3E%3C%2Fsvg%3E",
    "icon": "Camera",
    "active": true,
    "sort_order": 35
  },
  {
    "id": "cat-buero-it",
    "name": "Bürobedarf & IT",
    "slug": "buero-it",
    "description": "Bürotechnik, Dokumentenscanner und Business-Lösungen.",
    "image_url": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22600%22%20viewBox%3D%220%200%20600%20600%22%20fill%3D%22none%22%3E%3Crect%20width%3D%22600%22%20height%3D%22600%22%20fill%3D%22%23020617%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22200%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2220%22%20fill%3D%22%231e293b%22%20stroke%3D%22%2310b981%22%20stroke-width%3D%224%22%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22300%22%20r%3D%2250%22%20stroke%3D%22%2334d399%22%20stroke-width%3D%226%22%2F%3E%3Ctext%20x%3D%22300%22%20y%3D%22440%22%20font-family%3D%22sans-serif%22%20font-size%3D%2222%22%20font-weight%3D%22bold%22%20fill%3D%22%2394a3b8%22%20text-anchor%3D%22middle%22%3EGudPreiss%20Premium%3C%2Ftext%3E%3C%2Fsvg%3E",
    "icon": "Briefcase",
    "active": true,
    "sort_order": 36
  },
  {
    "id": "cat-toner-patronen",
    "name": "Toner & Druckerpatronen",
    "slug": "toner-patronen",
    "description": "Original-Toner und Tintenpatronen für Canon, HP, Epson.",
    "image_url": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22600%22%20viewBox%3D%220%200%20600%20600%22%20fill%3D%22none%22%3E%3Crect%20width%3D%22600%22%20height%3D%22600%22%20fill%3D%22%23020617%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22200%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2220%22%20fill%3D%22%231e293b%22%20stroke%3D%22%2310b981%22%20stroke-width%3D%224%22%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22300%22%20r%3D%2250%22%20stroke%3D%22%2334d399%22%20stroke-width%3D%226%22%2F%3E%3Ctext%20x%3D%22300%22%20y%3D%22440%22%20font-family%3D%22sans-serif%22%20font-size%3D%2222%22%20font-weight%3D%22bold%22%20fill%3D%22%2394a3b8%22%20text-anchor%3D%22middle%22%3EGudPreiss%20Premium%3C%2Ftext%3E%3C%2Fsvg%3E",
    "icon": "Printer",
    "active": true,
    "sort_order": 37
  },
  {
    "id": "cat-kopfhoerer",
    "name": "Kopfhörer & Earbuds",
    "slug": "kopfhoerer",
    "description": "Professionelle Headsets, Studio-Kopfhörer und Earbuds.",
    "image_url": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22600%22%20viewBox%3D%220%200%20600%20600%22%20fill%3D%22none%22%3E%3Crect%20width%3D%22600%22%20height%3D%22600%22%20fill%3D%22%23020617%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22200%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2220%22%20fill%3D%22%231e293b%22%20stroke%3D%22%2310b981%22%20stroke-width%3D%224%22%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22300%22%20r%3D%2250%22%20stroke%3D%22%2334d399%22%20stroke-width%3D%226%22%2F%3E%3Ctext%20x%3D%22300%22%20y%3D%22440%22%20font-family%3D%22sans-serif%22%20font-size%3D%2222%22%20font-weight%3D%22bold%22%20fill%3D%22%2394a3b8%22%20text-anchor%3D%22middle%22%3EGudPreiss%20Premium%3C%2Ftext%3E%3C%2Fsvg%3E",
    "icon": "Headphones",
    "active": true,
    "sort_order": 38
  },
  {
    "id": "cat-drucker-scanner",
    "name": "Drucker & Scanner",
    "slug": "drucker-scanner",
    "description": "Multifunktionsdrucker, Laserdrucker und Scanner.",
    "image_url": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22600%22%20viewBox%3D%220%200%20600%20600%22%20fill%3D%22none%22%3E%3Crect%20width%3D%22600%22%20height%3D%22600%22%20fill%3D%22%23020617%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22200%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2220%22%20fill%3D%22%231e293b%22%20stroke%3D%22%2310b981%22%20stroke-width%3D%224%22%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22300%22%20r%3D%2250%22%20stroke%3D%22%2334d399%22%20stroke-width%3D%226%22%2F%3E%3Ctext%20x%3D%22300%22%20y%3D%22440%22%20font-family%3D%22sans-serif%22%20font-size%3D%2222%22%20font-weight%3D%22bold%22%20fill%3D%22%2394a3b8%22%20text-anchor%3D%22middle%22%3EGudPreiss%20Premium%3C%2Ftext%3E%3C%2Fsvg%3E",
    "icon": "Printer",
    "active": true,
    "sort_order": 39
  },
  {
    "id": "cat-laptops-pcs",
    "name": "Laptops & Desktop-PCs",
    "slug": "laptops-pcs",
    "description": "Ultrabooks, Business Laptops und Komplett-PCs.",
    "image_url": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22600%22%20viewBox%3D%220%200%20600%20600%22%20fill%3D%22none%22%3E%3Crect%20width%3D%22600%22%20height%3D%22600%22%20fill%3D%22%23020617%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22200%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2220%22%20fill%3D%22%231e293b%22%20stroke%3D%22%2310b981%22%20stroke-width%3D%224%22%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22300%22%20r%3D%2250%22%20stroke%3D%22%2334d399%22%20stroke-width%3D%226%22%2F%3E%3Ctext%20x%3D%22300%22%20y%3D%22440%22%20font-family%3D%22sans-serif%22%20font-size%3D%2222%22%20font-weight%3D%22bold%22%20fill%3D%22%2394a3b8%22%20text-anchor%3D%22middle%22%3EGudPreiss%20Premium%3C%2Ftext%3E%3C%2Fsvg%3E",
    "icon": "Laptop",
    "active": true,
    "sort_order": 40
  },
  {
    "id": "cat-smartwatches-tracker",
    "name": "Smartwatches & Tracker",
    "slug": "smartwatches-tracker",
    "description": "Smartwatches, Fitness-Tracker und Wearables.",
    "image_url": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22600%22%20viewBox%3D%220%200%20600%20600%22%20fill%3D%22none%22%3E%3Crect%20width%3D%22600%22%20height%3D%22600%22%20fill%3D%22%23020617%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22200%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2220%22%20fill%3D%22%231e293b%22%20stroke%3D%22%2310b981%22%20stroke-width%3D%224%22%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22300%22%20r%3D%2250%22%20stroke%3D%22%2334d399%22%20stroke-width%3D%226%22%2F%3E%3Ctext%20x%3D%22300%22%20y%3D%22440%22%20font-family%3D%22sans-serif%22%20font-size%3D%2222%22%20font-weight%3D%22bold%22%20fill%3D%22%2394a3b8%22%20text-anchor%3D%22middle%22%3EGudPreiss%20Premium%3C%2Ftext%3E%3C%2Fsvg%3E",
    "icon": "Watch",
    "active": true,
    "sort_order": 41
  },
  {
    "id": "cat-smartphones-tablets",
    "name": "Smartphones & Tablets",
    "slug": "smartphones-tablets",
    "description": "Neueste Handys, Tablets und Zubehör.",
    "image_url": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22600%22%20viewBox%3D%220%200%20600%20600%22%20fill%3D%22none%22%3E%3Crect%20width%3D%22600%22%20height%3D%22600%22%20fill%3D%22%23020617%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22200%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2220%22%20fill%3D%22%231e293b%22%20stroke%3D%22%2310b981%22%20stroke-width%3D%224%22%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22300%22%20r%3D%2250%22%20stroke%3D%22%2334d399%22%20stroke-width%3D%226%22%2F%3E%3Ctext%20x%3D%22300%22%20y%3D%22440%22%20font-family%3D%22sans-serif%22%20font-size%3D%2222%22%20font-weight%3D%22bold%22%20fill%3D%22%2394a3b8%22%20text-anchor%3D%22middle%22%3EGudPreiss%20Premium%3C%2Ftext%3E%3C%2Fsvg%3E",
    "icon": "Smartphone",
    "active": true,
    "sort_order": 42
  },
  {
    "id": "cat-smart-tv",
    "name": "Smart TV & Streaming",
    "slug": "smart-tv-streaming",
    "description": "Xiaomi Fernseher, TV Sticks und Smart Media Player.",
    "image_url": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22600%22%20viewBox%3D%220%200%20600%20600%22%20fill%3D%22none%22%3E%3Crect%20width%3D%22600%22%20height%3D%22600%22%20fill%3D%22%23020617%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22200%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2220%22%20fill%3D%22%231e293b%22%20stroke%3D%22%2310b981%22%20stroke-width%3D%224%22%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22300%22%20r%3D%2250%22%20stroke%3D%22%2334d399%22%20stroke-width%3D%226%22%2F%3E%3Ctext%20x%3D%22300%22%20y%3D%22440%22%20font-family%3D%22sans-serif%22%20font-size%3D%2222%22%20font-weight%3D%22bold%22%20fill%3D%22%2394a3b8%22%20text-anchor%3D%22middle%22%3EGudPreiss%20Premium%3C%2Ftext%3E%3C%2Fsvg%3E",
    "icon": "Tv",
    "active": true,
    "sort_order": 43
  }
];

export const INITIAL_BRANDS: Brand[] = [
  {
    "id": "b-sony-playstation",
    "name": "Sony PlayStation",
    "slug": "sony-playstation",
    "logo_url": "https://upload.wikimedia.org/wikipedia/commons/4/4e/PlayStation_single_color_logo.svg",
    "description": "Offizieller Hersteller der PlayStation 5, PS VR2, DualSense und originalem Zubehör.",
    "active": true,
    "created_at": "2026-08-23T12:00:00.000Z"
},
  {
    "id": "b-logitech-g",
    "name": "Logitech G",
    "slug": "logitech-g",
    "logo_url": "https://upload.wikimedia.org/wikipedia/commons/d/d7/Logitech_logo.svg",
    "description": "High-End Lenkräder, Pedale und Gaming-Equipment für PlayStation 5 und PC.",
    "active": true,
    "created_at": "2026-08-23T12:00:00.000Z"
},
  {
    "id": "b-thrustmaster",
    "name": "Thrustmaster",
    "slug": "thrustmaster",
    "logo_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Thrustmaster_logo.svg/320px-Thrustmaster_logo.svg.png",
    "description": "Professionelles Sim-Racing Zubehör und Flight Sticks für PlayStation.",
    "active": true,
    "created_at": "2026-08-23T12:00:00.000Z"
},
  {
    "id": "b-western-digital",
    "name": "Western Digital",
    "slug": "western-digital",
    "logo_url": "https://upload.wikimedia.org/wikipedia/commons/d/d2/Western_Digital_logo.svg",
    "description": "Offiziell lizenzierte WD_BLACK High-Speed M.2 NVMe SSDs für PS5.",
    "active": true,
    "created_at": "2026-08-23T12:00:00.000Z"
},
  {
    "id": "b-cube",
    "name": "CUBE",
    "slug": "cube",
    "logo_url": "https://upload.wikimedia.org/wikipedia/commons/f/f6/Cube_Bikes_logo.svg",
    "active": true,
    "created_at": "2026-08-23T12:00:00.000Z"
},
  {
    "id": "b-scott",
    "name": "SCOTT",
    "slug": "scott",
    "logo_url": "https://upload.wikimedia.org/wikipedia/commons/e/eb/SCOTT_Sports_logo.svg",
    "active": true,
    "created_at": "2026-08-23T12:00:00.000Z"
},
  {
    "id": "b-haibike",
    "name": "Haibike",
    "slug": "haibike",
    "logo_url": "https://upload.wikimedia.org/wikipedia/commons/d/d4/Haibike_logo.svg",
    "active": true,
    "created_at": "2026-08-23T12:00:00.000Z"
},
  {
    "id": "b-kalkhoff",
    "name": "Kalkhoff",
    "slug": "kalkhoff",
    "logo_url": "https://upload.wikimedia.org/wikipedia/commons/0/07/Kalkhoff_Logo.svg",
    "active": true,
    "created_at": "2026-08-23T12:00:00.000Z"
},
  {
    "id": "b-winora",
    "name": "Winora",
    "slug": "winora",
    "logo_url": "https://upload.wikimedia.org/wikipedia/commons/9/91/Winora_Logo.svg",
    "active": true,
    "created_at": "2026-08-23T12:00:00.000Z"
},
  {
    "id": "b-conway",
    "name": "Conway",
    "slug": "conway",
    "logo_url": "https://upload.wikimedia.org/wikipedia/commons/1/1a/Conway_Bikes_Logo.png",
    "active": true,
    "created_at": "2026-08-23T12:00:00.000Z"
},
  { id: 'b-samsung', name: 'Samsung', slug: 'samsung', logo_url: '/brands/samsung.png', active: true, created_at: '2026-08-19T00:00:00.000Z' },
  { id: 'b-apple', name: 'Apple', slug: 'apple', logo_url: '/brands/apple.png', active: true, created_at: '2026-08-19T00:00:00.000Z' },
  { id: 'b-sony', name: 'Sony', slug: 'sony', logo_url: '/brands/sony.png', active: true, created_at: '2026-08-19T00:00:00.000Z' },
  { id: 'b-lg', name: 'LG', slug: 'lg', logo_url: '/brands/lg.png', active: true, created_at: '2026-08-19T00:00:00.000Z' },
  { id: 'b-bosch', name: 'Bosch', slug: 'bosch', logo_url: '/brands/bosch.png', active: true, created_at: '2026-08-19T00:00:00.000Z' },
  { id: 'b-siemens', name: 'Siemens', slug: 'siemens', logo_url: '/brands/siemens.png', active: true, created_at: '2026-08-19T00:00:00.000Z' },
  { id: 'b-dyson', name: 'Dyson', slug: 'dyson', logo_url: '/brands/dyson.png', active: true, created_at: '2026-08-19T00:00:00.000Z' },
  { id: 'b-garmin', name: 'Garmin', slug: 'garmin', logo_url: '/brands/garmin.png', active: true, created_at: '2026-08-19T00:00:00.000Z' },
  { id: 'b-fitbit', name: 'Fitbit', slug: 'fitbit', logo_url: '/brands/fitbit.png', active: true, created_at: '2026-08-19T00:00:00.000Z' },
  { id: 'b-huawei', name: 'Huawei', slug: 'huawei', logo_url: '/brands/huawei.png', active: true, created_at: '2026-08-19T00:00:00.000Z' },
  { id: 'b-xiaomi', name: 'Xiaomi', slug: 'xiaomi', logo_url: '/brands/xiaomi.png', active: true, created_at: '2026-08-19T00:00:00.000Z' },
  { id: 'b-bose', name: 'Bose', slug: 'bose', logo_url: '/brands/bose.png', active: true, created_at: '2026-08-19T00:00:00.000Z' },
  { id: 'b-philips', name: 'Philips', slug: 'philips', logo_url: '/brands/philips.png', active: true, created_at: '2026-08-19T00:00:00.000Z' },
  { id: 'b-braun', name: 'Braun', slug: 'braun', logo_url: '/brands/braun.png', active: true, created_at: '2026-08-19T00:00:00.000Z' },
  { id: 'b-miele', name: 'Miele', slug: 'miele', logo_url: '/brands/miele.png', active: true, created_at: '2026-08-19T00:00:00.000Z' },
  { id: 'b-hp', name: 'HP', slug: 'hp', logo_url: '/brands/hp.png', active: true, created_at: '2026-08-19T00:00:00.000Z' },
  { id: 'b-lenovo', name: 'Lenovo', slug: 'lenovo', logo_url: '/brands/lenovo.png', active: true, created_at: '2026-08-19T00:00:00.000Z' },
  { id: 'b-asus', name: 'ASUS', slug: 'asus', logo_url: '/brands/asus.png', active: true, created_at: '2026-08-19T00:00:00.000Z' },
  { id: 'b-canon', name: 'Canon', slug: 'canon', logo_url: '/brands/canon.png', active: true, created_at: '2026-08-19T00:00:00.000Z' },
  { id: 'b-adidas', name: 'adidas', slug: 'adidas', logo_url: '/brands/adidas.png', active: true, created_at: '2026-08-19T00:00:00.000Z' },
  { id: 'b-bh', name: 'BH Fitness', slug: 'bh-fitness', logo_url: '/brands/bh.png', active: true, created_at: '2026-08-19T00:00:00.000Z' },
  { id: 'b-technogym', name: 'Technogym', slug: 'technogym', logo_url: '/brands/technogym.png', active: true, created_at: '2026-08-19T00:00:00.000Z' },
  { id: 'b-karcher', name: 'Karcher', slug: 'karcher', logo_url: '/brands/karcher.png', active: true, created_at: '2026-08-19T00:00:00.000Z' },
  { id: 'b-tefal', name: 'Tefal', slug: 'tefal', logo_url: '/brands/tefal.png', active: true, created_at: '2026-08-19T00:00:00.000Z' },
  { id: 'b-krups', name: 'Krups', slug: 'krups', logo_url: '/brands/krups.png', active: true, created_at: '2026-08-19T00:00:00.000Z' },
  { id: 'b-kettler', name: 'Kettler', slug: 'kettler', logo_url: '/brands/kettler.png', active: true, created_at: '2026-08-19T00:00:00.000Z' },
  { id: 'b-proform', name: 'ProForm', slug: 'proform', logo_url: '/brands/proform.png', active: true, created_at: '2026-08-19T00:00:00.000Z' },
  { id: 'b-wahoo', name: 'Wahoo', slug: 'wahoo', logo_url: '/brands/wahoo.png', active: true, created_at: '2026-08-19T00:00:00.000Z' },
  { id: 'b-blackview', name: 'Blackview', slug: 'blackview', logo_url: '/brands/blackview.png', active: true, created_at: '2026-08-24T00:00:00.000Z' },
  { id: 'b-bodytone', name: 'Bodytone', slug: 'bodytone', logo_url: '/brands/bodytone.png', active: true, created_at: '2026-08-24T00:00:00.000Z' },
  { id: 'b-bureautique', name: 'Bureautique', slug: 'bureautique', logo_url: '/brands/bureautique.png', active: true, created_at: '2026-08-24T00:00:00.000Z' },
  { id: 'b-cat', name: 'CAT', slug: 'cat', logo_url: '/brands/cat.png', active: true, created_at: '2026-08-24T00:00:00.000Z' },
  { id: 'b-epson', name: 'Epson', slug: 'epson', logo_url: '/brands/epson.png', active: true, created_at: '2026-08-24T00:00:00.000Z' },
  { id: 'b-fujitsu', name: 'Fujitsu', slug: 'fujitsu', logo_url: '/brands/fujitsu.png', active: true, created_at: '2026-08-24T00:00:00.000Z' },
  { id: 'b-gaming', name: 'Gaming', slug: 'gaming', logo_url: '/brands/gaming.png', active: true, created_at: '2026-08-24T00:00:00.000Z' },
  { id: 'b-google', name: 'Google', slug: 'google', logo_url: '/brands/google.png', active: true, created_at: '2026-08-24T00:00:00.000Z' },
  { id: 'b-gunstige', name: 'Günstige', slug: 'gunstige', logo_url: '/brands/gunstige.png', active: true, created_at: '2026-08-24T00:00:00.000Z' },
  { id: 'b-hdmi', name: 'HDMI', slug: 'hdmi', logo_url: '/brands/hdmi.png', active: true, created_at: '2026-08-24T00:00:00.000Z' },
  { id: 'b-honor', name: 'Honor', slug: 'honor', logo_url: '/brands/honor.png', active: true, created_at: '2026-08-24T00:00:00.000Z' },
  { id: 'b-ipad', name: 'iPad', slug: 'ipad', logo_url: '/brands/ipad.png', active: true, created_at: '2026-08-24T00:00:00.000Z' },
  { id: 'b-iphone', name: 'iPhone', slug: 'iphone', logo_url: '/brands/iphone.png', active: true, created_at: '2026-08-24T00:00:00.000Z' },
  { id: 'b-legendares', name: 'Légendaires', slug: 'legendares', logo_url: '/brands/legendares.png', active: true, created_at: '2026-08-24T00:00:00.000Z' },
  { id: 'b-life-fitness', name: 'Life Fitness', slug: 'life-fitness', logo_url: '/brands/life-fitness.png', active: true, created_at: '2026-08-24T00:00:00.000Z' },
  { id: 'b-logitech', name: 'Logitech', slug: 'logitech', logo_url: '/brands/logitech.png', active: true, created_at: '2026-08-24T00:00:00.000Z' },
  { id: 'b-motorola', name: 'Motorola', slug: 'motorola', logo_url: '/brands/motorola.png', active: true, created_at: '2026-08-24T00:00:00.000Z' },
  { id: 'b-nordictrack', name: 'NordicTrack', slug: 'nordictrack', logo_url: '/brands/nordictrack.png', active: true, created_at: '2026-08-24T00:00:00.000Z' },
  { id: 'b-oneplus', name: 'OnePlus', slug: 'oneplus', logo_url: '/brands/oneplus.png', active: true, created_at: '2026-08-24T00:00:00.000Z' },
  { id: 'b-oppo', name: 'Oppo', slug: 'oppo', logo_url: '/brands/oppo.png', active: true, created_at: '2026-08-24T00:00:00.000Z' },
  { id: 'b-poco', name: 'Poco', slug: 'poco', logo_url: '/brands/poco.png', active: true, created_at: '2026-08-24T00:00:00.000Z' },
  { id: 'b-reebok', name: 'Reebok', slug: 'reebok', logo_url: '/brands/reebok.png', active: true, created_at: '2026-08-24T00:00:00.000Z' },
  { id: 'b-refurbished', name: 'Refurbished', slug: 'refurbished', logo_url: '/brands/refurbished.png', active: true, created_at: '2026-08-24T00:00:00.000Z' },
  { id: 'b-tapis', name: 'Tapis', slug: 'tapis', logo_url: '/brands/tapis.png', active: true, created_at: '2026-08-24T00:00:00.000Z' },
  { id: 'b-tecno', name: 'Tecno', slug: 'tecno', logo_url: '/brands/tecno.png', active: true, created_at: '2026-08-24T00:00:00.000Z' },
  { id: 'b-velo', name: 'Vélo', slug: 'velo', logo_url: '/brands/velo.png', active: true, created_at: '2026-08-24T00:00:00.000Z' },
  { id: 'b-vr', name: 'VR', slug: 'vr', logo_url: '/brands/vr.png', active: true, created_at: '2026-08-24T00:00:00.000Z' },
  { id: 'b-zte', name: 'ZTE', slug: 'zte', logo_url: '/brands/zte.png', active: true, created_at: '2026-08-24T00:00:00.000Z' },
  ...FAHRRAD_EBIKE_BRANDS,
];


export const INITIAL_PRODUCTS: Product[] = [
  ...FAHRRAD_EBIKE_PRODUCTS,
  {
    "id": "prod-import-1787572439171-0000",
    "name": "Canon MAXIFY GX3040",
    "slug": "canon-maxify-gx3040",
    "description": "Die Canon MAXIFY GX3040 ist ein 3-in-1-Farb-Multifunktionsdrucker für Fachleute, kleine Unternehmen und das Homeoffice. Sie kombiniert Drucken, Kopieren und Scannen mit dem nachfüllbaren MegaTank-Tintensystem, WLAN und automatischem Duplexdruck. Gedruckt wird bis zum Format A4 in Schwarzweiß und Farbe. Das MegaTank-System mit vier separaten Tintenbehältern (Schwarz, Cyan, Magenta, Gelb) sorgt für eine hohe Reichweite und reduziert den Austausch von Verbrauchsmaterial. Der automatische beidseitige Druck spart Papier und eignet sich für Rechnungen, Angebote, Berichte, Präsentationen und Dokumente im Büroalltag.",
    "short_description": "Die Canon MAXIFY GX3040 ist ein 3-in-1-Farb-Multifunktionsdrucker mit nachfüllbarem MegaTank-Tintensystem, WLAN und automatischem Duplexdruck für kleine Unternehmen und das Homeoffice.",
    "sku": "AMSI-10332",
    "brand_id": "b-canon",
    "brand_name": "Canon",
    "category_id": "cat-drucker-scanner",
    "price": 296.54,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": true,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 8,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/canon-maxify-gx3040.avif",
      "/images/products/canon-maxify-gx3040-2.avif",
      "/images/products/canon-maxify-gx3040-3.avif"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.366Z",
    "updated_at": "2026-08-24T11:53:59.368Z"
  },
  {
    "id": "prod-import-1787572439171-0001",
    "name": "Canon MAXIFY GX1040",
    "slug": "canon-maxify-gx1040",
    "description": "Die Canon MAXIFY GX1040 ist ein 3-in-1-Farb-Multifunktionsdrucker für Fachleute, kleine Unternehmen und das Homeoffice. Sie vereint Drucken, Scannen und Kopieren mit dem nachfüllbaren MegaTank-Tintensystem, WLAN und automatischem Duplexdruck. Das Gerät druckt bis zum Format A4 in Schwarzweiß und Farbe mit einer Auflösung von bis zu 600 × 1200 dpi. Die vier separaten Tintenbehälter in Schwarz, Cyan, Magenta und Gelb lassen sich einzeln nachfüllen, sodass nur die tatsächlich verbrauchte Farbe ersetzt werden muss. Der automatische beidseitige Druck reduziert den Papierverbrauch und eignet sich für Rechnungen, Angebote, Berichte, Präsentationen und administrative Dokumente.",
    "short_description": "Die Canon MAXIFY GX1040 ist ein 3-in-1-Farb-Multifunktionsdrucker mit nachfüllbarem MegaTank-Tintensystem, WLAN und automatischem Duplexdruck für den professionellen Büroalltag.",
    "sku": "AMSI-10326",
    "brand_id": "b-canon",
    "brand_name": "Canon",
    "category_id": "cat-drucker-scanner",
    "price": 331.17,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 8,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/canon-maxify-gx1040.avif",
      "/images/products/canon-maxify-gx1040-2.avif",
      "/images/products/canon-maxify-gx1040-3.avif"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.374Z",
    "updated_at": "2026-08-24T11:53:59.374Z"
  },
  {
    "id": "prod-import-1787572439171-0002",
    "name": "Canon i-SENSYS MF237w",
    "slug": "canon-i-sensys-mf237w",
    "description": "Die Canon i-SENSYS MF237w ist ein 4-in-1-Monochrom-Laser-Multifunktionsdrucker für kleine Unternehmen, Büros und Homeoffice. Sie kombiniert Drucken, Kopieren, Scannen und Faxen im A4-Format mit einer Geschwindigkeit von bis zu 23 Seiten pro Minute. Sie verfügt über Wi-Fi, Ethernet, einen Automatikfächer für 35 Blatt sowie einen Ausgabefächer für 100 Blatt.",
    "short_description": "Der Canon i-SENSYS MF237w integriert auch eine Faxfunktion und ist damit eine echte 4-in-1-Multifunktionslösung für professionelle Umgebungen.",
    "sku": "AMSI-10318",
    "brand_id": "b-canon",
    "brand_name": "Canon",
    "category_id": "cat-drucker-scanner",
    "price": 398.11,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 8,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/canon-i-sensys-mf237w.jpg",
      "/images/products/canon-i-sensys-mf237w-2.jpg",
      "/images/products/canon-i-sensys-mf237w-3.jpg"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.375Z",
    "updated_at": "2026-08-24T11:53:59.375Z"
  },
  {
    "id": "prod-import-1787572439171-0003",
    "name": "Canon i-SENSYS MF453dw",
    "slug": "canon-i-sensys-mf453dw",
    "description": "Die Canon i-SENSYS MF453dw ist ein Monochrom-Laser-Multifunktionsdrucker, der für Unternehmen, Büros und Fachleute konzipiert ist, die eine schnelle, zuverlässige und vielseitige Drucklösung suchen. Sie kombiniert die Funktionen Drucken, Scannen, Kopieren und Faxen in einem kompakten und leistungsstarken Gerät.",
    "short_description": "Die Canon i-SENSYS MF453dw bietet schnellen und effizienten Schwarzweißdruck, perfekt für Geschäftsdokumente, Berichte, Rechnungen und Korrespondenz.",
    "sku": "AMSI-10309",
    "brand_id": "b-canon",
    "brand_name": "Canon",
    "category_id": "cat-drucker-scanner",
    "price": 439,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 8,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/canon-i-sensys-mf453dw.png",
      "/images/products/canon-i-sensys-mf453dw-2.png",
      "/images/products/canon-i-sensys-mf453dw-3.png"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.377Z",
    "updated_at": "2026-08-24T11:53:59.377Z"
  },
  {
    "id": "prod-import-1787572439171-0004",
    "name": "Canon i-SENSYS MF664Cdw",
    "slug": "canon-i-sensys-mf664cdw",
    "description": "Die Canon i-SENSYS MF664Cdw ist ein Farblaser-Multifunktionsdrucker A4, der für Unternehmen, Büros und Fachleute konzipiert ist, die eine zuverlässige Drucklösung suchen. Sie bietet Drucken, Scannen, Kopieren und Faxen in einem kompakten Gerät.",
    "short_description": "Canon i-SENSYS MF664Cdw - Farblaser-Multifunktionsdrucker A4 für Unternehmen und Büros.",
    "sku": "AMSI-10300",
    "brand_id": "b-canon",
    "brand_name": "Canon",
    "category_id": "cat-drucker-scanner",
    "price": 428,
    "compare_at_price": 1097.63,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": true,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 8,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/canon-i-sensys-mf664cdw.png",
      "/images/products/canon-i-sensys-mf664cdw-2.png",
      "/images/products/canon-i-sensys-mf664cdw-3.png"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.382Z",
    "updated_at": "2026-08-24T11:53:59.382Z"
  },
  {
    "id": "prod-import-1787572439171-0005",
    "name": "Canon i-SENSYS LBP633Cdw",
    "slug": "canon-i-sensys-lbp633cdw",
    "description": "Die Canon i-SENSYS LBP633Cdw ist ein Farblaserdrucker A4, der für kleine und mittlere Unternehmen sowie Büros konzipiert ist, die eine professionelle, kompakte und effiziente Drucklösung suchen.",
    "short_description": "Canon i-SENSYS LBP633Cdw - Professioneller Farblaserdrucker A4.",
    "sku": "AMSI-10293",
    "brand_id": "b-canon",
    "brand_name": "Canon",
    "category_id": "cat-drucker-scanner",
    "price": 640.29,
    "compare_at_price": 686.02,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": true,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 8,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/canon-i-sensys-lbp633cdw.webp",
      "/images/products/canon-i-sensys-lbp633cdw-2.webp",
      "/images/products/canon-i-sensys-lbp633cdw-3.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.384Z",
    "updated_at": "2026-08-24T11:53:59.384Z"
  },
  {
    "id": "prod-import-1787572439171-0006",
    "name": "Canon imageRUNNER ADVANCE DX C3930i",
    "slug": "canon-imagerunner-advance-dx-c3930i",
    "description": "Der Canon imageRUNNER ADVANCE DX C3930i ist ein professionelles Farb-Multifunktionsgerät A3, das für anspruchsvolle Unternehmen und Arbeitsumgebungen konzipiert ist. Er bietet Drucken, Scannen, Kopieren und Faxen mit bis zu 30 Seiten pro Minute.",
    "short_description": "Canon imageRUNNER ADVANCE DX C3930i: Farb-Multifunktion A3 bis zu 30 ppm, schnelles Scannen, 10,1 Zoll Touchscreen und Dokumentenverwaltung.",
    "sku": "AMSI-10290",
    "brand_id": "b-canon",
    "brand_name": "Canon",
    "category_id": "cat-drucker-scanner",
    "price": 5335.72,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 8,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/canon-imagerunner-advance-dx-c3930i.jpg",
      "/images/products/canon-imagerunner-advance-dx-c3930i-2.jpg",
      "/images/products/canon-imagerunner-advance-dx-c3930i-3.jpg"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.385Z",
    "updated_at": "2026-08-24T11:53:59.385Z"
  },
  {
    "id": "prod-import-1787572439171-0007",
    "name": "Logitech Expansion Microphone",
    "slug": "logitech-expansion-microphone",
    "description": "Das Logitech Expansion Microphone ist ein Erweiterungsmikrofon, das für die Verbesserung der Audioqualität von Videokonferenzsystemen von Logitech konzipiert ist. Es erweitert den Aufnahmebereich der Stimmen, damit jeder Teilnehmer klar gehört wird, auch in mittelgroßen bis großen Konferenzräumen.",
    "short_description": "Erweiterungsmikrofon für professionelle Videokonferenzen.",
    "sku": "AMSI-10283",
    "brand_id": "b-logitech",
    "brand_name": "Logitech",
    "category_id": "cat-it-zubehoer",
    "price": 240,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.5,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/logitech-expansion-microphone.jpg",
      "/images/products/logitech-expansion-microphone-2.jpg",
      "/images/products/logitech-expansion-microphone-3.jpg"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.389Z",
    "updated_at": "2026-08-24T11:53:59.389Z"
  },
  {
    "id": "prod-import-1787572439171-0008",
    "name": "Logitech MeetUp",
    "slug": "logitech-meetup",
    "description": "Die Logitech MeetUp ist eine All-in-One-Videokonferenzkamera, die speziell für kleine Konferenzräume und Kollaborationsräume entwickelt wurde. Mit 4K Ultra HD-Auflösung, einem ultraweiten Sichtfeld von 120 Grad, einem integrierten Audiosystem und Kompatibilität mit den gängigsten Videokonferenzplattformen.",
    "short_description": "Das Logitech MeetUp ist eine professionelle 4K-Videokonferenzkamera mit 120°-Weitwinkel, leistungsstarkem Sound und Kompatibilität mit den gängigsten Kollaborationsplattformen.",
    "sku": "AMSI-10275",
    "brand_id": "b-logitech",
    "brand_name": "Logitech",
    "category_id": "cat-it-zubehoer",
    "price": 396.89,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": true,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.5,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/logitech-meetup.png",
      "/images/products/logitech-meetup-2.png",
      "/images/products/logitech-meetup-3.png",
      "/images/products/logitech-meetup-4.png"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.390Z",
    "updated_at": "2026-08-24T11:53:59.390Z"
  },
  {
    "id": "prod-import-1787572439171-0009",
    "name": "HP 645A Toner LaserJet Original",
    "slug": "hp-645a-toner-laserjet-authentique",
    "description": "Der HP 645A Toner LaserJet Original (Referenz C9730A) ist eine originale Tonerpatrone, die von HP für professionelle Druckergebnisse entwickelt wurde. Dank HP-Lasertechnologie liefert sie scharfe Texte, tiefe Schwarztöne und gleichmäßige Ergebnisse, auch bei hohen Druckvolumina.",
    "short_description": "Professionelle Druckqualität.",
    "sku": "AMSI-10264",
    "brand_id": "b-hp",
    "brand_name": "HP",
    "category_id": "cat-toner-patronen",
    "price": 205.81,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": true,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 2,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/hp-645a-toner-laserjet-authentique.webp",
      "/images/products/hp-645a-toner-laserjet-authentique-2.webp",
      "/images/products/hp-645a-toner-laserjet-authentique-3.webp",
      "/images/products/hp-645a-toner-laserjet-authentique-4.webp",
      "/images/products/hp-645a-toner-laserjet-authentique-5.webp"
    ],
    "specifications": [
      {
        "id": 1,
        "name": "Couleur",
        "taxonomy": "pa_couleur",
        "has_variations": true,
        "terms": [
          {
            "id": 29,
            "name": "Bleu",
            "slug": "bleu",
            "default": true
          },
          {
            "id": 30,
            "name": "Jaune",
            "slug": "jaune",
            "default": false
          },
          {
            "id": 26,
            "name": "Noir",
            "slug": "noir",
            "default": false
          },
          {
            "id": 31,
            "name": "Rouge",
            "slug": "rouge",
            "default": false
          }
        ]
      }
    ],
    "created_at": "2026-08-24T11:53:59.391Z",
    "updated_at": "2026-08-24T11:53:59.391Z"
  },
  {
    "id": "prod-import-1787572439171-0010",
    "name": "Canon MAXIFY GX7040",
    "slug": "canon-maxify-gx7040",
    "description": "Die Canon MAXIFY GX7040 ist ein Farb-Multifunktionsdrucker 4-in-1 für Unternehmen, Büros und Fachleute mit hohem Druckvolumen. Dank des MegaTank-Nachfüllsystem bietet er extrem niedrige Druckkosten pro Seite und eine hervorragende Produktivität.",
    "short_description": "Farb-Multifunktionsdrucker 4-in-1 für Unternehmen und Büros mit hohem Druckvolumen. Dank des MegaTank-Nachfüllsystem bietet er extrem niedrige Druckkosten pro Seite, hervorragende Druckqualität und bemerkenswerte Produktivität.",
    "sku": "AMSI-10257",
    "brand_id": "b-canon",
    "brand_name": "Canon",
    "category_id": "cat-drucker-scanner",
    "price": 579.31,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 8,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/canon-maxify-gx7040.png",
      "/images/products/canon-maxify-gx7040-2.png",
      "/images/products/canon-maxify-gx7040-3.png"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.391Z",
    "updated_at": "2026-08-24T11:53:59.391Z"
  },
  {
    "id": "prod-import-1787572439171-0011",
    "name": "Samsung Galaxy Z Fold8",
    "slug": "samsung-galaxy-z-fold8",
    "description": "Das Samsung Galaxy Z Fold8 ist ein Premium-Faltschirm-Smartphone mit Dynamic AMOLED 2X-Display mit 120 Hz, ultraschnellen Performance, fortgeschrittenem Kamerasystem, 5G-Konnektivität und intelligenten Galaxy AI-Funktionen.",
    "short_description": "Dank Galaxy AI verbessert das Samsung Galaxy Z Fold8 die Produktivität und vereinfacht den Alltag.",
    "sku": "AMSI-10244",
    "brand_id": "b-samsung",
    "brand_name": "Samsung",
    "category_id": "cat-smartphones-tablets",
    "price": 1369.9,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": true,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/samsung-galaxy-z-fold8.jpg",
      "/images/products/samsung-galaxy-z-fold8-2.jpg",
      "/images/products/samsung-galaxy-z-fold8-3.jpg",
      "/images/products/samsung-galaxy-z-fold8-4.jpg"
    ],
    "specifications": [
      {
        "id": 1,
        "name": "Couleur",
        "taxonomy": "pa_couleur",
        "has_variations": true,
        "terms": [
          {
            "id": 69,
            "name": "Blanc",
            "slug": "blanc",
            "default": true
          },
          {
            "id": 147,
            "name": "Graphite",
            "slug": "graphite",
            "default": false
          },
          {
            "id": 148,
            "name": "Lavande",
            "slug": "lavande",
            "default": false
          }
        ]
      },
      {
        "id": 2,
        "name": "Capacité",
        "taxonomy": "pa_capacite",
        "has_variations": true,
        "terms": [
          {
            "id": 104,
            "name": "12 Go + 256 Go",
            "slug": "12-go-256-go",
            "default": true
          },
          {
            "id": 62,
            "name": "12 Go + 512 Go",
            "slug": "12-go-512-go",
            "default": false
          }
        ]
      }
    ],
    "created_at": "2026-08-24T11:53:59.392Z",
    "updated_at": "2026-08-24T11:53:59.392Z"
  },
  {
    "id": "prod-import-1787572439171-0012",
    "name": "Samsung Galaxy Z Fold 8 Ultra",
    "slug": "samsung-galaxy-z-fold-8-ultra",
    "description": "Das Samsung Galaxy Z Fold 8 Ultra ist ein Premium-Faltschirm-Smartphone mit großem Dynamic AMOLED 2X-Display, ultraschnellen Performance, fortgeschrittenem Kamerasystem, 5G und Galaxy AI.",
    "short_description": "Premium-Faltschirm-Smartphone mit großem Dynamic AMOLED 2X-Display mit 120 Hz, ultraschnellen Performance, fortgeschrittener Kamera, 5G und Galaxy AI.",
    "sku": "AMSI-10232",
    "brand_id": "b-samsung",
    "brand_name": "Samsung",
    "category_id": "cat-smartphones-tablets",
    "price": 1951.35,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": true,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/samsung-galaxy-z-fold-8-ultra.png",
      "/images/products/samsung-galaxy-z-fold-8-ultra-2.png",
      "/images/products/samsung-galaxy-z-fold-8-ultra-3.png",
      "/images/products/samsung-galaxy-z-fold-8-ultra-4.png"
    ],
    "specifications": [
      {
        "id": 1,
        "name": "Couleur",
        "taxonomy": "pa_couleur",
        "has_variations": true,
        "terms": [
          {
            "id": 69,
            "name": "Blanc",
            "slug": "blanc",
            "default": true
          },
          {
            "id": 147,
            "name": "Graphite",
            "slug": "graphite",
            "default": false
          },
          {
            "id": 99,
            "name": "Violet",
            "slug": "violet",
            "default": false
          }
        ]
      },
      {
        "id": 2,
        "name": "Capacité",
        "taxonomy": "pa_capacite",
        "has_variations": true,
        "terms": [
          {
            "id": 104,
            "name": "12 Go + 256 Go",
            "slug": "12-go-256-go",
            "default": true
          },
          {
            "id": 62,
            "name": "12 Go + 512 Go",
            "slug": "12-go-512-go",
            "default": false
          }
        ]
      }
    ],
    "created_at": "2026-08-24T11:53:59.393Z",
    "updated_at": "2026-08-24T11:53:59.393Z"
  },
  {
    "id": "prod-import-1787572439171-0013",
    "name": "HP 37A Original-Tonerpatrone Schwarz",
    "slug": "cartouche-de-toner-noir-authentique-hp-37a",
    "description": "Die HP 37A Original-Tonerpatrone (CF237A) ist eine Originaltonerpatrone, die von HP für scharfe Texte und tiefes Schwarz entwickelt wurde. Für hohe Druckvolumina mit konstantem Ergebnis.",
    "short_description": "Professionelle Druckqualität.",
    "sku": "AMSI-10220",
    "brand_id": "b-hp",
    "brand_name": "HP",
    "category_id": "cat-toner-patronen",
    "price": 129.58,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 2,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/cartouche-de-toner-noir-authentique-hp-37a.webp",
      "/images/products/cartouche-de-toner-noir-authentique-hp-37a-2.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.393Z",
    "updated_at": "2026-08-24T11:53:59.393Z"
  },
  {
    "id": "prod-import-1787572439171-0014",
    "name": "HUAWEI Pura 90s Pro Max",
    "slug": "huawei-pura-90s-pro-max",
    "description": "Das HUAWEI Pura 90s Pro Max ist ein Premium-5G-Smartphone mit OLED-Display, professionellem Kamerasystem, langlebigem Akku und Schnellladefunktion.",
    "short_description": "Ein 5G-Smartphone der Oberklasse mit OLED-Display, professionellem Kamerasystem, langlebigem Akku und Schnellladefunktion.",
    "sku": "AMSI-10206",
    "brand_id": "b-huawei",
    "brand_name": "Huawei",
    "category_id": "cat-smartphones-tablets",
    "price": 990.92,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": true,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/huawei-pura-90s-pro-max.png",
      "/images/products/huawei-pura-90s-pro-max-2.png",
      "/images/products/huawei-pura-90s-pro-max-3.png",
      "/images/products/huawei-pura-90s-pro-max-4.png"
    ],
    "specifications": [
      {
        "id": 1,
        "name": "Couleur",
        "taxonomy": "pa_couleur",
        "has_variations": true,
        "terms": [
          {
            "id": 69,
            "name": "Blanc",
            "slug": "blanc",
            "default": true
          },
          {
            "id": 26,
            "name": "Noir",
            "slug": "noir",
            "default": false
          },
          {
            "id": 125,
            "name": "Or",
            "slug": "or",
            "default": false
          }
        ]
      },
      {
        "id": 2,
        "name": "Capacité",
        "taxonomy": "pa_capacite",
        "has_variations": true,
        "terms": [
          {
            "id": 62,
            "name": "12 Go + 512 Go",
            "slug": "12-go-512-go",
            "default": true
          }
        ]
      }
    ],
    "created_at": "2026-08-24T11:53:59.394Z",
    "updated_at": "2026-08-24T11:53:59.394Z"
  },
  {
    "id": "prod-import-1787572439171-0015",
    "name": "HP LaserJet Pro 4103fdw",
    "slug": "hp-laserjet-pro-4103fdw",
    "description": "Die HP LaserJet Pro 4103fdw ist ein Wi-Fi-Laser-Multifunktionsdrucker mit Duplexdruck, Scan, Kopie und Fax für kleine Büros undArbeitsgruppen.",
    "short_description": "Schneller und leistungsstärker Wi-Fi-Laser-Multifunktionsdrucker mit Duplexdruck, Scan, Kopie und Fax.",
    "sku": "AMSI-10200",
    "brand_id": "b-hp",
    "brand_name": "HP",
    "category_id": "cat-drucker-scanner",
    "price": 548.82,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 8,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/hp-laserjet-pro-4103fdw.png",
      "/images/products/hp-laserjet-pro-4103fdw-2.png",
      "/images/products/hp-laserjet-pro-4103fdw-3.png"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.397Z",
    "updated_at": "2026-08-24T11:53:59.397Z"
  },
  {
    "id": "prod-import-1787572439171-0016",
    "name": "Starlink SpaceX UTA-232",
    "slug": "starlink-spacex-uta-232",
    "description": "Das Starlink SpaceX UTA-232 ist ein Internet-Satellitenkits, das eine schnelle Internetverbindung bietet. Ideal für Standorte mit schlechter Breitbandversorgung.",
    "short_description": "Schnelle Internetverbindung für Ihre Bedürfnisse.",
    "sku": "AMSI-10195",
    "brand_id": "b-bureautique",
    "brand_name": "Bureautique",
    "category_id": "cat-it-zubehoer",
    "price": 884.2,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.5,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/starlink-spacex-uta-232.webp",
      "/images/products/starlink-spacex-uta-232-2.webp",
      "/images/products/starlink-spacex-uta-232-3.png"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.399Z",
    "updated_at": "2026-08-24T11:53:59.399Z"
  },
  {
    "id": "prod-import-1787572439171-0017",
    "name": "HP 212A Original-Toner",
    "slug": "toner-hp-212a",
    "description": "Der HP 212A Original-Toner ist eine Laser-Tonerpatrone, die von HP für hochwertige Ausdrucke entwickelt wurde.",
    "short_description": "Originale Laser-Tonerpatrone von HP für hochwertige Ausdrucke.",
    "sku": "AMSI-10181",
    "brand_id": "b-hp",
    "brand_name": "HP",
    "category_id": "cat-toner-patronen",
    "price": 243.92,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": true,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.8,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/toner-hp-212a.webp",
      "/images/products/toner-hp-212a-2.webp",
      "/images/products/toner-hp-212a-3.webp",
      "/images/products/toner-hp-212a-4.webp",
      "/images/products/toner-hp-212a-5.webp"
    ],
    "specifications": [
      {
        "id": 1,
        "name": "Couleur",
        "taxonomy": "pa_couleur",
        "has_variations": true,
        "terms": [
          {
            "id": 29,
            "name": "Bleu",
            "slug": "bleu",
            "default": true
          },
          {
            "id": 30,
            "name": "Jaune",
            "slug": "jaune",
            "default": false
          },
          {
            "id": 26,
            "name": "Noir",
            "slug": "noir",
            "default": false
          },
          {
            "id": 31,
            "name": "Rouge",
            "slug": "rouge",
            "default": false
          }
        ]
      }
    ],
    "created_at": "2026-08-24T11:53:59.400Z",
    "updated_at": "2026-08-24T11:53:59.400Z"
  },
  {
    "id": "prod-import-1787572439171-0018",
    "name": "Lenovo LOQ 17IRX10",
    "slug": "lenovo-loq-17irx10",
    "description": "Der Lenovo LOQ 17IRX10 ist ein Gaming-Laptop mit Intel Core i7, NVIDIA RTX 5060, 32GB RAM, 1TB SSD und 17-Zoll-Display.",
    "short_description": "Marke: Lenovo LOQ Modell: 17IRX10 Intel Core i7 RTX 5060 (8GB dediziert) RAM 32GB SSD 1TB Display 17 Zoll.",
    "sku": "AMSI-10170",
    "brand_id": "b-lenovo",
    "brand_name": "Lenovo",
    "category_id": "cat-laptops-pcs",
    "price": 1239,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": true,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 2.5,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/lenovo-loq-17irx10.webp",
      "/images/products/lenovo-loq-17irx10-2.webp",
      "/images/products/lenovo-loq-17irx10-3.jpg"
    ],
    "specifications": [
      {
        "id": 1,
        "name": "Couleur",
        "taxonomy": "pa_couleur",
        "has_variations": true,
        "terms": [
          {
            "id": 26,
            "name": "Noir",
            "slug": "noir",
            "default": true
          }
        ]
      },
      {
        "id": 2,
        "name": "Capacité",
        "taxonomy": "pa_capacite",
        "has_variations": true,
        "terms": [
          {
            "id": 130,
            "name": "32GB + 1TB SSD",
            "slug": "32gb-1tb-ssd",
            "default": true
          }
        ]
      }
    ],
    "created_at": "2026-08-24T11:53:59.401Z",
    "updated_at": "2026-08-24T11:53:59.401Z"
  },
  {
    "id": "prod-import-1787572439171-0019",
    "name": "Epson TM-T20III-011",
    "slug": "epson-tm-t20iii-011",
    "description": "Der Epson TM-T20III-011 ist ein schneller und zuverlässiger 80mm-Thermalquittungsdrucker. Ideal für Gastronomie, Einzelhandel und Point-of-Sale.",
    "short_description": "Schneller und zuverlässiger 80mm-Thermalquittungsdrucker. Ideal für Gastronomie, Einzelhandel und Point-of-Sale. Schnelle Lieferung und bester Preis.",
    "sku": "AMSI-10162",
    "brand_id": "b-epson",
    "brand_name": "Epson",
    "category_id": "cat-drucker-scanner",
    "price": 228.67,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": true,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 8,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/epson-tm-t20iii-011.webp",
      "/images/products/epson-tm-t20iii-011-2.webp",
      "/images/products/epson-tm-t20iii-011-3.webp",
      "/images/products/epson-tm-t20iii-011-4.webp",
      "/images/products/epson-tm-t20iii-011-5.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.406Z",
    "updated_at": "2026-08-24T11:53:59.406Z"
  },
  {
    "id": "prod-import-1787572439171-0020",
    "name": "PlayStation 5 Pro",
    "slug": "playstation-5-pro",
    "description": "Die PlayStation 5 Pro ist die leistungsstärkste Konsole von Sony Interactive Entertainment. Ein deutlich verbesserter Grafikprozessor, fortschrittliches Ray Tracing und die Technologie PlayStation Spectral Super Resolution (PSSR) sorgen für detailliertere Grafiken, flüssigeres Gameplay und sehr kurze Ladezeiten. Mit einer internen SSD mit 2 TB, Wi-Fi 7 und der vollen Kompatibilität zu PlayStation-5-Spielen richtet sie sich an anspruchsvolle Spieler, die eine Spielerfahrung der nächsten Generation suchen. Der Grafikprozessor der neuen Generation ist auf unterstützten Spielen bis zu 45 Prozent schneller als in der Standard-PlayStation 5. Ray Tracing berechnet Licht, Schatten und Reflexionen in Echtzeit und erzeugt dadurch deutlich realistischere Umgebungen. PSSR nutzt künstliche Intelligenz, um die Bildschärfe zu erhöhen und gleichzeitig eine hohe Bildrate zu erhalten. Die 2-TB-SSD ermöglicht nahezu sofortige Ladezeiten und ein flüssiges Wechseln zwischen Spielen. Auf unterstützten Titeln ist eine Ausgabe in 4K mit hoher Bildrate möglich, ausgewählte Inhalte unterstützen zudem 8K. HDMI 2.1, HDR und Bildraten bis 120 Hz werden auf kompatiblen Fernsehern unterstützt. Die Konsole bietet Wi-Fi 7, Bluetooth, Gigabit-Ethernet sowie USB Type-A und USB Type-C. Im Lieferumfang enthalten sind die Konsole, ein DualSense Wireless-Controller, ein HDMI-Kabel, ein Netzkabel, ein USB-Kabel und die Dokumentation. Die PlayStation 5 Pro ist mit PlayStation-5-Spielen, zahlreichen PlayStation-4-Titeln und kompatiblem PlayStation-Zubehör wie DualSense und PlayStation VR2 kompatibel.",
    "short_description": "Die PlayStation 5 Pro bietet einen ultraschnellen 2-TB-SSD-Speicher, eine GPU der neuen Generation, fortschrittliches Ray Tracing und PSSR für 4K-Grafik mit bis zu 120 Hz sowie sehr kurze Ladezeiten.",
    "sku": "AMSI-10156",
    "brand_id": "b-sony",
    "brand_name": "Sony",
    "category_id": "cat-ps5-konsolen",
    "price": 1036.65,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": true,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.5,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/playstation-5-pro.webp",
      "/images/products/playstation-5-pro-2.png",
      "/images/products/playstation-5-pro-3.png",
      "/images/products/playstation-5-pro-4.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.406Z",
    "updated_at": "2026-08-24T11:53:59.406Z"
  },
  {
    "id": "prod-import-1787572439171-0021",
    "name": "iMac M1 24 Zoll 8GB RAM 512GB SSD",
    "slug": "imac-m1-24-pouces-8-go-ram-512-go-ssd",
    "description": "Der Apple iMac M1 24 Zoll mit 8GB RAM und 512GB SSD bietet schnelle Leistung durch den Apple M1-Chip, ein Retina 4,5K-Display und 512GB SSD-Speicher.",
    "short_description": "Der Apple iMac M1 24 Zoll 8GB 512GB SSD bietet dank dem Apple M1-Chip schnelle Leistung, ein schönes Retina 4,5K-Display von 24 Zoll und 512GB SSD-Speicher. Ideal für Büroarbeiten, Content-Erstellung, Homeoffice und Multimedia - dieser All-in-One-Computer verbindet Leistung, elegantes Design und Fließend unter macOS.",
    "sku": "AMSI-10150",
    "brand_id": "b-apple",
    "brand_name": "Apple",
    "category_id": "cat-laptops-pcs",
    "price": 899,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 2,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/imac-m1-24-pouces-8-go-ram-512-go-ssd.png",
      "/images/products/imac-m1-24-pouces-8-go-ram-512-go-ssd-2.png",
      "/images/products/imac-m1-24-pouces-8-go-ram-512-go-ssd-3.png"
    ],
    "specifications": [
      {
        "id": 1,
        "name": "Couleur",
        "taxonomy": "pa_couleur",
        "has_variations": true,
        "terms": [
          {
            "id": 61,
            "name": "Vert",
            "slug": "vert",
            "default": true
          }
        ]
      },
      {
        "id": 2,
        "name": "Capacité",
        "taxonomy": "pa_capacite",
        "has_variations": true,
        "terms": [
          {
            "id": 36,
            "name": "8 Go + 512 Go SSD",
            "slug": "8-go-512-go-ssd",
            "default": true
          }
        ]
      }
    ],
    "created_at": "2026-08-24T11:53:59.407Z",
    "updated_at": "2026-08-24T11:53:59.407Z"
  },
  {
    "id": "prod-import-1787572439171-0022",
    "name": "HDMI-Wireless-Extender 150m",
    "slug": "hdmi-wireless-extender-150m",
    "description": "Der HDMI-Wireless-Extender 150m sendet Ihr HDMI-Signal kabellos bis zu 150 Meter in Full HD 1080p auflösung. Einfache Plug & Play-Installation.",
    "short_description": "Senden Sie Ihr HDMI-Signal kabellos bis zu 150m in Full HD 1080p. Plug & Play-Installation.",
    "sku": "AMSI-10141",
    "brand_id": "b-hdmi",
    "brand_name": "HDMI",
    "category_id": "cat-it-zubehoer",
    "price": 99.09,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.5,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/hdmi-wireless-extender-150m.png",
      "/images/products/hdmi-wireless-extender-150m-2.png",
      "/images/products/hdmi-wireless-extender-150m-3.png",
      "/images/products/hdmi-wireless-extender-150m-4.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.408Z",
    "updated_at": "2026-08-24T11:53:59.408Z"
  },
  {
    "id": "prod-import-1787572439171-0023",
    "name": "Redmi A27U",
    "slug": "redmi-a27u",
    "description": "Der Redmi A27U ist ein 27-Zoll-IPS-Monitor mit 4K Ultra HD-Auflösung (3840 x 2160 Pixel), 60 Hz Bildwiederholrate und DisplayHDR 400-Zertifizierung.",
    "short_description": "Größe: 27 Zoll | Panel: IPS | Auflösung: 3840 x 2160 Pixel (4K Ultra HD) | Format: 16:9 | Bildwiederholrate: 60 Hz | Betrachtungswinkel: 178 Grad | Helligkeit: 400 nits | Zertifizierung: DisplayHDR 400.",
    "sku": "AMSI-10134",
    "brand_id": "b-xiaomi",
    "brand_name": "Redmi",
    "category_id": "cat-laptops-pcs",
    "price": 312.52,
    "compare_at_price": 365.88,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": true,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 2.5,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/redmi-a27u.png",
      "/images/products/redmi-a27u-2.png",
      "/images/products/redmi-a27u-3.png",
      "/images/products/redmi-a27u-4.png"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.408Z",
    "updated_at": "2026-08-24T11:53:59.408Z"
  },
  {
    "id": "prod-import-1787572439171-0024",
    "name": "Motorola T92 H2O",
    "slug": "motorola-t92-h2o",
    "description": "Das Motorola T92 H2O ist ein wasserdichtes PMR446-Walkie-Talkie mit einer Reichweite von bis zu 10 km.",
    "short_description": "Motorola T92 H2O - Wasserdichter PMR446-Walkie-Talkie mit Reichweite bis zu 10 km.",
    "sku": "AMSI-10125",
    "brand_id": "b-motorola",
    "brand_name": "Motorola",
    "category_id": "cat-it-zubehoer",
    "price": 84.5,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": true,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/motorola-t92-h2o.png",
      "/images/products/motorola-t92-h2o-2.png",
      "/images/products/motorola-t92-h2o-3.png",
      "/images/products/motorola-t92-h2o-4.png",
      "/images/products/motorola-t92-h2o-5.png"
    ],
    "specifications": [
      {
        "id": 1,
        "name": "Couleur",
        "taxonomy": "pa_couleur",
        "has_variations": true,
        "terms": [
          {
            "id": 30,
            "name": "Jaune",
            "slug": "jaune",
            "default": true
          }
        ]
      }
    ],
    "created_at": "2026-08-24T11:53:59.409Z",
    "updated_at": "2026-08-24T11:53:59.409Z"
  },
  {
    "id": "prod-import-1787572439171-0025",
    "name": "HP Victus Gaming Laptop 15-fa2024nia",
    "slug": "hp-victus-gaming-laptop-15-fa2024nia",
    "description": "Der HP Victus Gaming Laptop 15-fa2024nia ist ein Gaming-Laptop mit Intel Core i7-14650HX, NVIDIA RTX 4050, 16GB RAM und 512GB SSD.",
    "short_description": "Intel Core i7 14650HX RTX 4050 16GB RAM, 512GB SSD.",
    "sku": "AMSI-10112",
    "brand_id": "b-hp",
    "brand_name": "HP",
    "category_id": "cat-laptops-pcs",
    "price": 1265.33,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": true,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 2.5,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/hp-victus-gaming-laptop-15-fa2024nia.png",
      "/images/products/hp-victus-gaming-laptop-15-fa2024nia-2.png",
      "/images/products/hp-victus-gaming-laptop-15-fa2024nia-3.png",
      "/images/products/hp-victus-gaming-laptop-15-fa2024nia-4.png"
    ],
    "specifications": [
      {
        "id": 1,
        "name": "Couleur",
        "taxonomy": "pa_couleur",
        "has_variations": true,
        "terms": [
          {
            "id": 26,
            "name": "Noir",
            "slug": "noir",
            "default": true
          }
        ]
      },
      {
        "id": 2,
        "name": "Capacité",
        "taxonomy": "pa_capacite",
        "has_variations": true,
        "terms": [
          {
            "id": 35,
            "name": "16 Go + 512 Go SSD",
            "slug": "16-go-512-go-ssd",
            "default": true
          }
        ]
      }
    ],
    "created_at": "2026-08-24T11:53:59.409Z",
    "updated_at": "2026-08-24T11:53:59.409Z"
  },
  {
    "id": "prod-import-1787572439171-0026",
    "name": "HP OmniBook X Flip",
    "slug": "hp-omnibook-x-flip",
    "description": "Das HP OmniBook X Flip ist ein Next-Gen-AI-Laptop mit 14 Zoll OLED-Touchscreen und Intel Core Ultra 7.",
    "short_description": "Next-Gen-AI-Laptop 14-kb0023dx, 14 Zoll OLED Touchscreen, Intel Core Ultra 7.",
    "sku": "AMSI-10106",
    "brand_id": "b-hp",
    "brand_name": "HP",
    "category_id": "cat-laptops-pcs",
    "price": 792.99,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 2,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/hp-omnibook-x-flip.png",
      "/images/products/hp-omnibook-x-flip-2.png",
      "/images/products/hp-omnibook-x-flip-3.png"
    ],
    "specifications": [
      {
        "id": 1,
        "name": "Couleur",
        "taxonomy": "pa_couleur",
        "has_variations": true,
        "terms": [
          {
            "id": 24,
            "name": "Gris",
            "slug": "gris",
            "default": true
          }
        ]
      },
      {
        "id": 2,
        "name": "Capacité",
        "taxonomy": "pa_capacite",
        "has_variations": true,
        "terms": [
          {
            "id": 33,
            "name": "16 Go + 1 TB SSD",
            "slug": "16-go-1-tb-ssd",
            "default": true
          }
        ]
      }
    ],
    "created_at": "2026-08-24T11:53:59.410Z",
    "updated_at": "2026-08-24T11:53:59.410Z"
  },
  {
    "id": "prod-import-1787572439171-0027",
    "name": "Google Pixel Buds A-Series",
    "slug": "google-pixel-buds-a-series",
    "description": "Die Google Pixel Buds A-Series sind True-Wireless-Kopfhörer mit hervorragender Audioqualität, optimalem Komfort und nahtloser Integration mit Android-Smartphones.",
    "short_description": "Die Google Pixel Buds A-Series sind True-Wireless-Kopfhörer, die hervorragende Audioqualität, optimalen Komfort und nahtlose Integration mit Android-Smartphones bieten.",
    "sku": "AMSI-10098",
    "brand_id": "b-google",
    "brand_name": "Google",
    "category_id": "cat-kopfhoerer",
    "price": 67.98,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/google-pixel-buds-a-series.jpg",
      "/images/products/google-pixel-buds-a-series-2.jpg",
      "/images/products/google-pixel-buds-a-series-3.png"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.410Z",
    "updated_at": "2026-08-24T11:53:59.410Z"
  },
  {
    "id": "prod-import-1787572439171-0028",
    "name": "Google Pixel Buds Pro",
    "slug": "google-pixel-buds-pro",
    "description": "Die Google Pixel Buds Pro sind High-End-True-Wireless-Kopfhörer mit hervorragender Klangqualität und aktiver Geräuschunterdrückung (ANC).",
    "short_description": "Die Google Pixel Buds Pro sind High-End-Kopfhörer mit hervorragender Klangqualität und aktiver Geräuschunterdrückung (ANC).",
    "sku": "AMSI-10091",
    "brand_id": "b-google",
    "brand_name": "Google",
    "category_id": "cat-kopfhoerer",
    "price": 83.22,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": true,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/google-pixel-buds-pro.png",
      "/images/products/google-pixel-buds-pro-2.png",
      "/images/products/google-pixel-buds-pro-3.png",
      "/images/products/google-pixel-buds-pro-4.png"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.413Z",
    "updated_at": "2026-08-24T11:53:59.413Z"
  },
  {
    "id": "prod-import-1787572439171-0029",
    "name": "Canon i-SENSYS MF461dw",
    "slug": "canon-i-sensys-mf461dw",
    "description": "Die Canon i-SENSYS MF461dw ist ein Wi-Fi-Monochrom-Laser-Multifunktionsdrucker mit automatischem Duplexdruck, Scannen und Kopierfunktion.",
    "short_description": "Wi-Fi-Monochrom-Laser-Multifunktionsdrucker mit automatischem Duplexdruck.",
    "sku": "AMSI-10082",
    "brand_id": "b-canon",
    "brand_name": "Canon",
    "category_id": "cat-drucker-scanner",
    "price": 383.97,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 8,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/canon-i-sensys-mf461dw.png",
      "/images/products/canon-i-sensys-mf461dw-2.png",
      "/images/products/canon-i-sensys-mf461dw-3.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.414Z",
    "updated_at": "2026-08-24T11:53:59.414Z"
  },
  {
    "id": "prod-import-1787572439171-0030",
    "name": "Canon i-SENSYS MF657Cdw",
    "slug": "canon-i-sensys-mf657cdw",
    "description": "Die Canon i-SENSYS MF657Cdw ist ein Wi-Fi-Farblaser-Multifunktionsdrucker mit Duplexdruck für Büros undArbeitsgruppen.",
    "short_description": "Wi-Fi-Farblaser-Multifunktionsdrucker mit Duplexdruck.",
    "sku": "AMSI-10075",
    "brand_id": "b-canon",
    "brand_name": "Canon",
    "category_id": "cat-drucker-scanner",
    "price": 499.95,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": true,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 8,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/canon-i-sensys-mf657cdw.png",
      "/images/products/canon-i-sensys-mf657cdw-2.png",
      "/images/products/canon-i-sensys-mf657cdw-3.png",
      "/images/products/canon-i-sensys-mf657cdw-4.png"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.415Z",
    "updated_at": "2026-08-24T11:53:59.415Z"
  },
  {
    "id": "prod-import-1787572439171-0031",
    "name": "Epson WorkForce DS-530II",
    "slug": "epson-workforce-ds-530ii",
    "description": "Der Epson WorkForce DS-530II ist ein schneller und duplexfähiger Profi-Dokumentenscanner für Büros undArbeitsgruppen.",
    "short_description": "Schneller und duplexfähiger Profi-Dokumentenscanner.",
    "sku": "AMSI-10066",
    "brand_id": "b-epson",
    "brand_name": "Epson",
    "category_id": "cat-drucker-scanner",
    "price": 355,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 8,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/epson-workforce-ds-530ii.jpg",
      "/images/products/epson-workforce-ds-530ii-2.webp",
      "/images/products/epson-workforce-ds-530ii-3.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.416Z",
    "updated_at": "2026-08-24T11:53:59.416Z"
  },
  {
    "id": "prod-import-1787572439171-0032",
    "name": "OPPO Find X9 Ultra",
    "slug": "oppo-find-x9-ultra",
    "description": "Das OPPO Find X9 Ultra ist ein Premium-Smartphone mit KI-unterstützter Fotografie und außergewöhnlicher Leistung.",
    "short_description": "Premium-Smartphone mit KI, professioneller Fotografie und außergewöhnlicher Leistung.",
    "sku": "AMSI-10057",
    "brand_id": "b-oppo",
    "brand_name": "Oppo",
    "category_id": "cat-smartphones-tablets",
    "price": 1489.9,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/oppo-find-x9-ultra.png",
      "/images/products/oppo-find-x9-ultra-2.png",
      "/images/products/oppo-find-x9-ultra-3.png",
      "/images/products/oppo-find-x9-ultra-4.jpg",
      "/images/products/oppo-find-x9-ultra-5.jpg"
    ],
    "specifications": [
      {
        "id": 1,
        "name": "Couleur",
        "taxonomy": "pa_couleur",
        "has_variations": true,
        "terms": [
          {
            "id": 26,
            "name": "Noir",
            "slug": "noir",
            "default": true
          },
          {
            "id": 94,
            "name": "Orange",
            "slug": "orange",
            "default": false
          }
        ]
      },
      {
        "id": 2,
        "name": "Capacité",
        "taxonomy": "pa_capacite",
        "has_variations": true,
        "terms": [
          {
            "id": 62,
            "name": "12 Go + 512 Go",
            "slug": "12-go-512-go",
            "default": true
          }
        ]
      }
    ],
    "created_at": "2026-08-24T11:53:59.417Z",
    "updated_at": "2026-08-24T11:53:59.417Z"
  },
  {
    "id": "prod-import-1787572439171-0033",
    "name": "HP Color LaserJet Pro MFP 4303fdn",
    "slug": "hp-color-laserjet-pro-mfp-4303fdn",
    "description": "Die HP Color LaserJet Pro MFP 4303fdn ist ein professioneller Farblaser-Multifunktionsdrucker für Büros undArbeitsgruppen.",
    "short_description": "Professioneller Farblaser-Multifunktionsdrucker.",
    "sku": "AMSI-10050",
    "brand_id": "b-hp",
    "brand_name": "HP",
    "category_id": "cat-drucker-scanner",
    "price": 640.29,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 8,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/hp-color-laserjet-pro-mfp-4303fdn.png",
      "/images/products/hp-color-laserjet-pro-mfp-4303fdn-2.png",
      "/images/products/hp-color-laserjet-pro-mfp-4303fdn-3.png",
      "/images/products/hp-color-laserjet-pro-mfp-4303fdn-4.png",
      "/images/products/hp-color-laserjet-pro-mfp-4303fdn-5.png"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.417Z",
    "updated_at": "2026-08-24T11:53:59.417Z"
  },
  {
    "id": "prod-import-1787572439171-0034",
    "name": "HP 27 Zoll All-in-One 27-cr0154nh",
    "slug": "hp-27-pouces-all-in-one-27",
    "description": "Der HP 27 Zoll All-in-One 27-cr0154nh ist ein All-in-One-PC mit Intel Core i7, Touchscreen Full HD IPS und Windows 11.",
    "short_description": "HP 27 Zoll All-in-One PC mit Intel Core i7, Touchscreen Full HD IPS.",
    "sku": "AMSI-10040",
    "brand_id": "b-hp",
    "brand_name": "HP",
    "category_id": "cat-laptops-pcs",
    "price": 469,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 2.5,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/hp-27-pouces-all-in-one-27.png",
      "/images/products/hp-27-pouces-all-in-one-27-2.png",
      "/images/products/hp-27-pouces-all-in-one-27-3.png",
      "/images/products/hp-27-pouces-all-in-one-27-4.png",
      "/images/products/hp-27-pouces-all-in-one-27-5.png"
    ],
    "specifications": [
      {
        "id": 1,
        "name": "Couleur",
        "taxonomy": "pa_couleur",
        "has_variations": true,
        "terms": [
          {
            "id": 69,
            "name": "Blanc",
            "slug": "blanc",
            "default": true
          }
        ]
      },
      {
        "id": 2,
        "name": "Capacité",
        "taxonomy": "pa_capacite",
        "has_variations": true,
        "terms": [
          {
            "id": 95,
            "name": "16 GB + 2 Terra SSD",
            "slug": "16-gb-2-terra-ssd",
            "default": true
          },
          {
            "id": 33,
            "name": "16 Go + 1 TB SSD",
            "slug": "16-go-1-tb-ssd",
            "default": false
          },
          {
            "id": 35,
            "name": "16 Go + 512 Go SSD",
            "slug": "16-go-512-go-ssd",
            "default": false
          }
        ]
      }
    ],
    "created_at": "2026-08-24T11:53:59.418Z",
    "updated_at": "2026-08-24T11:53:59.418Z"
  },
  {
    "id": "prod-import-1787572439171-0035",
    "name": "Canon SELPHY CP1500",
    "slug": "canon-selphy-cp1500",
    "description": "Die Canon SELPHY CP1500 ist ein kompakter und portabler Fotodrucker für hochwertige Fotodrucke zu Hause oder unterwegs.",
    "short_description": "Canon SELPHY CP1500 - Technische Merkmale des portablen Fotodruckers.",
    "sku": "AMSI-10033",
    "brand_id": "b-canon",
    "brand_name": "Canon",
    "category_id": "cat-drucker-scanner",
    "price": 118.69,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 8,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/canon-selphy-cp1500.png",
      "/images/products/canon-selphy-cp1500-2.png",
      "/images/products/canon-selphy-cp1500-3.png"
    ],
    "specifications": [
      {
        "id": 1,
        "name": "Couleur",
        "taxonomy": "pa_couleur",
        "has_variations": true,
        "terms": [
          {
            "id": 69,
            "name": "Blanc",
            "slug": "blanc",
            "default": true
          },
          {
            "id": 26,
            "name": "Noir",
            "slug": "noir",
            "default": false
          }
        ]
      }
    ],
    "created_at": "2026-08-24T11:53:59.418Z",
    "updated_at": "2026-08-24T11:53:59.418Z"
  },
  {
    "id": "prod-import-1787572439171-0036",
    "name": "REDMAGIC 11S Pro",
    "slug": "redmagic-11s-pro",
    "description": "Das REDMAGIC 11S Pro ist das ultimative Gaming-Smartphone mit Snapdragon 8 Elite-Prozessor.",
    "short_description": "Das ultimative Gaming-Smartphone mit Snapdragon 8 Elite.",
    "sku": "AMSI-10020",
    "brand_id": "b-zte",
    "brand_name": "ZTE",
    "category_id": "cat-smartphones-tablets",
    "price": 1036.65,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/redmagic-11s-pro.webp",
      "/images/products/redmagic-11s-pro-2.webp",
      "/images/products/redmagic-11s-pro-3.webp",
      "/images/products/redmagic-11s-pro-4.webp"
    ],
    "specifications": [
      {
        "id": 1,
        "name": "Couleur",
        "taxonomy": "pa_couleur",
        "has_variations": true,
        "terms": [
          {
            "id": 44,
            "name": "Argent",
            "slug": "argent",
            "default": true
          },
          {
            "id": 26,
            "name": "Noir",
            "slug": "noir",
            "default": false
          }
        ]
      },
      {
        "id": 2,
        "name": "Capacité",
        "taxonomy": "pa_capacite",
        "has_variations": true,
        "terms": [
          {
            "id": 67,
            "name": "16 Go + 512 Go",
            "slug": "16-go-512-go",
            "default": true
          }
        ]
      }
    ],
    "created_at": "2026-08-24T11:53:59.419Z",
    "updated_at": "2026-08-24T11:53:59.419Z"
  },
  {
    "id": "prod-import-1787572439171-0037",
    "name": "TP-Link Archer AX11000",
    "slug": "tp-link-archer-ax11000",
    "description": "Der TP-Link Archer AX11000 ist ein High-End-Gaming-Wi-Fi-6-Router für außergewöhnliche Netzwerkleistung.",
    "short_description": "High-End-Gaming-Wi-Fi-6-Router (802.11ax) für außergewöhnliche Netzwerkleistung.",
    "sku": "AMSI-10013",
    "brand_id": "b-bureautique",
    "brand_name": "Bureautique",
    "category_id": "cat-it-zubehoer",
    "price": 564.06,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.5,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/tp-link-archer-ax11000.jpg",
      "/images/products/tp-link-archer-ax11000-2.jpg",
      "/images/products/tp-link-archer-ax11000-3.jpg",
      "/images/products/tp-link-archer-ax11000-4.jpg",
      "/images/products/tp-link-archer-ax11000-5.jpg"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.420Z",
    "updated_at": "2026-08-24T11:53:59.420Z"
  },
  {
    "id": "prod-import-1787572439171-0038",
    "name": "REDMAGIC 10 Pro",
    "slug": "redmagic-10-pro",
    "description": "Das REDMAGIC 10 Pro ist ein 5G-Gaming-Smartphone mit Snapdragon 8 Elite, AMOLED-Display mit 144 Hz und 7050 mAh-Akku.",
    "short_description": "5G-Gaming-Smartphone mit Snapdragon 8 Elite, AMOLED-Display 144 Hz und 7050 mAh-Akku.",
    "sku": "AMSI-10004",
    "brand_id": "b-zte",
    "brand_name": "ZTE",
    "category_id": "cat-smartphones-tablets",
    "price": 1069,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/redmagic-10-pro.webp",
      "/images/products/redmagic-10-pro-2.jpg",
      "/images/products/redmagic-10-pro-3.webp"
    ],
    "specifications": [
      {
        "id": 1,
        "name": "Couleur",
        "taxonomy": "pa_couleur",
        "has_variations": true,
        "terms": [
          {
            "id": 69,
            "name": "Blanc",
            "slug": "blanc",
            "default": true
          },
          {
            "id": 26,
            "name": "Noir",
            "slug": "noir",
            "default": false
          }
        ]
      },
      {
        "id": 2,
        "name": "Capacité",
        "taxonomy": "pa_capacite",
        "has_variations": true,
        "terms": [
          {
            "id": 67,
            "name": "16 Go + 512 Go",
            "slug": "16-go-512-go",
            "default": true
          }
        ]
      }
    ],
    "created_at": "2026-08-24T11:53:59.420Z",
    "updated_at": "2026-08-24T11:53:59.420Z"
  },
  {
    "id": "prod-import-1787572439171-0039",
    "name": "OPPO Reno8 T",
    "slug": "oppo-reno8-t",
    "description": "Das OPPO Reno8 T ist ein 4G-Smartphone mit AMOLED-Display 90 Hz, 100 MP-Kamera und SUPERVOOC 33W-Schnelllade.",
    "short_description": "4G-Smartphone mit AMOLED-Display 90 Hz, 100 MP-Kamera und SUPERVOOC 33W-Schnelllade.",
    "sku": "AMSI-9995",
    "brand_id": "b-oppo",
    "brand_name": "Oppo",
    "category_id": "cat-smartphones-tablets",
    "price": 365.88,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/oppo-reno8-t.jpg",
      "/images/products/oppo-reno8-t-2.jpg",
      "/images/products/oppo-reno8-t-3.jpg"
    ],
    "specifications": [
      {
        "id": 1,
        "name": "Couleur",
        "taxonomy": "pa_couleur",
        "has_variations": true,
        "terms": [
          {
            "id": 32,
            "name": "Maron",
            "slug": "maron",
            "default": true
          },
          {
            "id": 26,
            "name": "Noir",
            "slug": "noir",
            "default": false
          }
        ]
      },
      {
        "id": 2,
        "name": "Capacité",
        "taxonomy": "pa_capacite",
        "has_variations": true,
        "terms": [
          {
            "id": 63,
            "name": "8 Go + 256 Go",
            "slug": "8-go-256-go",
            "default": true
          }
        ]
      }
    ],
    "created_at": "2026-08-24T11:53:59.421Z",
    "updated_at": "2026-08-24T11:53:59.421Z"
  },
  {
    "id": "prod-import-1787572439171-0040",
    "name": "Xiaomi Router BE3600",
    "slug": "xiaomi-router-be3600",
    "description": "Der Xiaomi Router BE3600 ist ein Wi-Fi-7-Router neuer Generation für schnelle, stabile und intelligente Verbindungen mit bis zu 3.600 Mbit/s.",
    "short_description": "Der Xiaomi Router BE3600 ist ein Wi-Fi-7-Router neuer Generation für schnelle, stabile und intelligente Verbindungen. Dank einer kabellosen Geschwindigkeit von bis zu 3.600 Mbit/s.",
    "sku": "AMSI-9988",
    "brand_id": "b-xiaomi",
    "brand_name": "Xiaomi",
    "category_id": "cat-it-zubehoer",
    "price": 56.99,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.5,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/xiaomi-router-be3600.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.421Z",
    "updated_at": "2026-08-24T11:53:59.422Z"
  },
  {
    "id": "prod-import-1787572439171-0041",
    "name": "Oppo Reno 15 Pro Max",
    "slug": "oppo-reno-15-pro-max",
    "description": "Das Oppo Reno 15 Pro Max ist ein 5G-Premium-Smartphone mit immersivem AMOLED-Display, leistungsstarker Kamera, langlebigem Akku mit Schnellladen und Premium-Design.",
    "short_description": "Das Oppo Reno 15 Pro Max ist ein 5G-Premium-Smartphone für Leistung, Agilität und Eleganz. Mit immersivem AMOLED-Display, leistungsstarker Kamera, langlebigem Akku mit Schnellladen und Premium-Design.",
    "sku": "AMSI-9972",
    "brand_id": "b-oppo",
    "brand_name": "Oppo",
    "category_id": "cat-smartphones-tablets",
    "price": 729,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/oppo-reno-15-pro-max.png"
    ],
    "specifications": [
      {
        "id": 1,
        "name": "Couleur",
        "taxonomy": "pa_couleur",
        "has_variations": true,
        "terms": [
          {
            "id": 32,
            "name": "Maron",
            "slug": "maron",
            "default": true
          },
          {
            "id": 125,
            "name": "Or",
            "slug": "or",
            "default": false
          }
        ]
      },
      {
        "id": 2,
        "name": "Capacité",
        "taxonomy": "pa_capacite",
        "has_variations": true,
        "terms": [
          {
            "id": 62,
            "name": "12 Go + 512 Go",
            "slug": "12-go-512-go",
            "default": true
          }
        ]
      }
    ],
    "created_at": "2026-08-24T11:53:59.422Z",
    "updated_at": "2026-08-24T11:53:59.422Z"
  },
  {
    "id": "prod-import-1787572439171-0042",
    "name": "Xiaomi 20W Power Strip 2C1A",
    "slug": "xiaomi-20w-power-strip-2c1a",
    "description": "Die Xiaomi 20W Power Strip 2C1A ist eine intelligente Mehrfachsteckdose mit 2 USB-C-Ports, 1 USB-A-Port und Schnellladen bis zu 20W.",
    "short_description": "Xiaomi Power Strip 20W - Intelligente Mehrfachsteckdose zum gleichzeitigen Laden mehrerer Geräte. Ausgestattet mit 2 USB-C-Ports, 1 USB-A-Port und Schnellladen bis zu 20W.",
    "sku": "AMSI-9960",
    "brand_id": "b-xiaomi",
    "brand_name": "Xiaomi",
    "category_id": "cat-it-zubehoer",
    "price": 22.5,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.5,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/xiaomi-20w-power-strip-2c1a.jpeg",
      "/images/products/xiaomi-20w-power-strip-2c1a-2.webp",
      "/images/products/xiaomi-20w-power-strip-2c1a-3.webp",
      "/images/products/xiaomi-20w-power-strip-2c1a-4.webp",
      "/images/products/xiaomi-20w-power-strip-2c1a-5.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.422Z",
    "updated_at": "2026-08-24T11:53:59.422Z"
  },
  {
    "id": "prod-import-1787572439171-0043",
    "name": "Oppo FIND N6",
    "slug": "oppo-find-n6",
    "description": "Das Oppo FIND N6 ist ein Premium-Faltschirm-Smartphone mit AMOLED-LTPO-Display und High-End-Performance.",
    "short_description": "OPPO Find N6 - Premium-Faltschirm-Smartphone mit AMOLED-LTPO-Display und High-End-Performance.",
    "sku": "AMSI-9953",
    "brand_id": "b-oppo",
    "brand_name": "Oppo",
    "category_id": "cat-smartphones-tablets",
    "price": 1808,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/oppo-find-n6.webp",
      "/images/products/oppo-find-n6-2.webp",
      "/images/products/oppo-find-n6-3.jpg"
    ],
    "specifications": [
      {
        "id": 1,
        "name": "Couleur",
        "taxonomy": "pa_couleur",
        "has_variations": true,
        "terms": [
          {
            "id": 24,
            "name": "Gris",
            "slug": "gris",
            "default": true
          },
          {
            "id": 32,
            "name": "Maron",
            "slug": "maron",
            "default": false
          }
        ]
      },
      {
        "id": 2,
        "name": "Capacité",
        "taxonomy": "pa_capacite",
        "has_variations": true,
        "terms": [
          {
            "id": 67,
            "name": "16 Go + 512 Go",
            "slug": "16-go-512-go",
            "default": true
          }
        ]
      }
    ],
    "created_at": "2026-08-24T11:53:59.423Z",
    "updated_at": "2026-08-24T11:53:59.423Z"
  },
  {
    "id": "prod-import-1787572439171-0044",
    "name": "OnePlus 15R",
    "slug": "oneplus-15r",
    "description": "Das OnePlus 15R ist ein 5G-Smartphone mit starker Performance, Snapdragon-Prozessor und großem Akku.",
    "short_description": "OnePlus 15R - 5G-Performance-Schnelllader mit Snapdragon und großem Akku.",
    "sku": "AMSI-9946",
    "brand_id": "b-oneplus",
    "brand_name": "Oneplus",
    "category_id": "cat-smartphones-tablets",
    "price": 584.9,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/oneplus-15r.webp",
      "/images/products/oneplus-15r-2.webp",
      "/images/products/oneplus-15r-3.webp"
    ],
    "specifications": [
      {
        "id": 1,
        "name": "Couleur",
        "taxonomy": "pa_couleur",
        "has_variations": true,
        "terms": [
          {
            "id": 26,
            "name": "Noir",
            "slug": "noir",
            "default": true
          },
          {
            "id": 61,
            "name": "Vert",
            "slug": "vert",
            "default": false
          }
        ]
      },
      {
        "id": 2,
        "name": "Capacité",
        "taxonomy": "pa_capacite",
        "has_variations": true,
        "terms": [
          {
            "id": 62,
            "name": "12 Go + 512 Go",
            "slug": "12-go-512-go",
            "default": true
          }
        ]
      }
    ],
    "created_at": "2026-08-24T11:53:59.424Z",
    "updated_at": "2026-08-24T11:53:59.424Z"
  },
  {
    "id": "prod-import-1787572439171-0045",
    "name": "OnePlus 15",
    "slug": "oneplus-15",
    "description": "Das OnePlus 15 ist ein Premium-5G-Smartphone mit Snapdragon 8 Elite, AMOLED-Display und Schnellladetechnologie.",
    "short_description": "OnePlus 15 - Premium-5G-Smartphone mit Snapdragon 8 Elite, AMOLED-Display und Schnellladetechnologie.",
    "sku": "AMSI-9937",
    "brand_id": "b-oneplus",
    "brand_name": "Oneplus",
    "category_id": "cat-smartphones-tablets",
    "price": 767.89,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/oneplus-15.webp"
    ],
    "specifications": [
      {
        "id": 1,
        "name": "Couleur",
        "taxonomy": "pa_couleur",
        "has_variations": true,
        "terms": [
          {
            "id": 24,
            "name": "Gris",
            "slug": "gris",
            "default": true
          },
          {
            "id": 26,
            "name": "Noir",
            "slug": "noir",
            "default": false
          }
        ]
      },
      {
        "id": 2,
        "name": "Capacité",
        "taxonomy": "pa_capacite",
        "has_variations": true,
        "terms": [
          {
            "id": 62,
            "name": "12 Go + 512 Go",
            "slug": "12-go-512-go",
            "default": true
          },
          {
            "id": 67,
            "name": "16 Go + 512 Go",
            "slug": "16-go-512-go",
            "default": false
          }
        ]
      }
    ],
    "created_at": "2026-08-24T11:53:59.424Z",
    "updated_at": "2026-08-24T11:53:59.424Z"
  },
  {
    "id": "prod-import-1787572439171-0046",
    "name": "Huawei Nova 14i",
    "slug": "huawei-nova-14i",
    "description": "Das Huawei Nova 14i ist ein 5G-Smartphone mit großem Display, langlebigem Akku und leistungsstärker Kamera.",
    "short_description": "Huawei Nova 14i - 5G-Smartphone mit großem Display, langlebigem Akku und leistungsstärker Kamera.",
    "sku": "AMSI-9930",
    "brand_id": "b-huawei",
    "brand_name": "Huawei",
    "category_id": "cat-smartphones-tablets",
    "price": 297.28,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/huawei-nova-14i.png"
    ],
    "specifications": [
      {
        "id": 1,
        "name": "Couleur",
        "taxonomy": "pa_couleur",
        "has_variations": true,
        "terms": [
          {
            "id": 29,
            "name": "Bleu",
            "slug": "bleu",
            "default": true
          },
          {
            "id": 26,
            "name": "Noir",
            "slug": "noir",
            "default": false
          }
        ]
      },
      {
        "id": 2,
        "name": "Capacité",
        "taxonomy": "pa_capacite",
        "has_variations": true,
        "terms": [
          {
            "id": 63,
            "name": "8 Go + 256 Go",
            "slug": "8-go-256-go",
            "default": true
          }
        ]
      }
    ],
    "created_at": "2026-08-24T11:53:59.426Z",
    "updated_at": "2026-08-24T11:53:59.426Z"
  },
  {
    "id": "prod-import-1787572439171-0047",
    "name": "Huawei Nova 14 Pro 5G",
    "slug": "huawei-nova-14-pro-5g",
    "description": "Das Huawei Nova 14 Pro 5G ist ein Premium-Smartphone mit KI-kamera und 5G-Konnektivität.",
    "short_description": "Huawei Nova 14 Pro 5G - Premium-Smartphone mit KI-Kamera und 5G-Konnektivität.",
    "sku": "AMSI-9923",
    "brand_id": "b-huawei",
    "brand_name": "Huawei",
    "category_id": "cat-smartphones-tablets",
    "price": 533.57,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/huawei-nova-14-pro-5g.png",
      "/images/products/huawei-nova-14-pro-5g-2.png",
      "/images/products/huawei-nova-14-pro-5g-3.png"
    ],
    "specifications": [
      {
        "id": 1,
        "name": "Couleur",
        "taxonomy": "pa_couleur",
        "has_variations": true,
        "terms": [
          {
            "id": 29,
            "name": "Bleu",
            "slug": "bleu",
            "default": true
          },
          {
            "id": 26,
            "name": "Noir",
            "slug": "noir",
            "default": false
          }
        ]
      },
      {
        "id": 2,
        "name": "Capacité",
        "taxonomy": "pa_capacite",
        "has_variations": true,
        "terms": [
          {
            "id": 62,
            "name": "12 Go + 512 Go",
            "slug": "12-go-512-go",
            "default": true
          }
        ]
      }
    ],
    "created_at": "2026-08-24T11:53:59.426Z",
    "updated_at": "2026-08-24T11:53:59.426Z"
  },
  {
    "id": "prod-import-1787572439171-0048",
    "name": "HUAWEI Mate X6",
    "slug": "huawei-mate-x6",
    "description": "Das HUAWEI Mate X6 ist ein Premium-Faltschirm-Smartphone mit großem OLED-Display und leistungsstärker Hardware.",
    "short_description": "HUAWEI Mate X6 - Premium-Faltschirm-Smartphone mit großem OLED-Display.",
    "sku": "AMSI-9915",
    "brand_id": "b-huawei",
    "brand_name": "Huawei",
    "category_id": "cat-smartphones-tablets",
    "price": 1124.81,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/huawei-mate-x6.png"
    ],
    "specifications": [
      {
        "id": 1,
        "name": "Couleur",
        "taxonomy": "pa_couleur",
        "has_variations": true,
        "terms": [
          {
            "id": 26,
            "name": "Noir",
            "slug": "noir",
            "default": true
          },
          {
            "id": 31,
            "name": "Rouge",
            "slug": "rouge",
            "default": false
          }
        ]
      },
      {
        "id": 2,
        "name": "Capacité",
        "taxonomy": "pa_capacite",
        "has_variations": true,
        "terms": [
          {
            "id": 62,
            "name": "12 Go + 512 Go",
            "slug": "12-go-512-go",
            "default": true
          }
        ]
      }
    ],
    "created_at": "2026-08-24T11:53:59.427Z",
    "updated_at": "2026-08-24T11:53:59.427Z"
  },
  {
    "id": "prod-import-1787572439171-0049",
    "name": "HUAWEI Mate X3",
    "slug": "huawei-mate-x3",
    "description": "Das HUAWEI Mate X3 ist ein ultradünnes Premium-Faltschirm-Smartphone mit großem OLED-Display.",
    "short_description": "HUAWEI Mate X3 - Ultradünnes Premium-Faltschirm-Smartphone.",
    "sku": "AMSI-9906",
    "brand_id": "b-huawei",
    "brand_name": "Huawei",
    "category_id": "cat-smartphones-tablets",
    "price": 1036.65,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/huawei-mate-x3.png"
    ],
    "specifications": [
      {
        "id": 1,
        "name": "Couleur",
        "taxonomy": "pa_couleur",
        "has_variations": true,
        "terms": [
          {
            "id": 24,
            "name": "Gris",
            "slug": "gris",
            "default": true
          },
          {
            "id": 61,
            "name": "Vert",
            "slug": "vert",
            "default": false
          }
        ]
      },
      {
        "id": 2,
        "name": "Capacité",
        "taxonomy": "pa_capacite",
        "has_variations": true,
        "terms": [
          {
            "id": 62,
            "name": "12 Go + 512 Go",
            "slug": "12-go-512-go",
            "default": true
          }
        ]
      }
    ],
    "created_at": "2026-08-24T11:53:59.430Z",
    "updated_at": "2026-08-24T11:53:59.430Z"
  },
  {
    "id": "prod-import-1787572439171-0050",
    "name": "HUAWEI Pura 80",
    "slug": "huawei-pura-80",
    "description": "Das HUAWEI Pura 80 ist ein 5G-Smartphone mit OLED-Display und leistungsstärker Kamera.",
    "short_description": "HUAWEI Pura 80 - 5G-Smartphone mit OLED-Display und leistungsstärker Kamera.",
    "sku": "AMSI-9897",
    "brand_id": "b-huawei",
    "brand_name": "Huawei",
    "category_id": "cat-smartphones-tablets",
    "price": 556.44,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/huawei-pura-80.png"
    ],
    "specifications": [
      {
        "id": 1,
        "name": "Couleur",
        "taxonomy": "pa_couleur",
        "has_variations": true,
        "terms": [
          {
            "id": 69,
            "name": "Blanc",
            "slug": "blanc",
            "default": true
          },
          {
            "id": 26,
            "name": "Noir",
            "slug": "noir",
            "default": false
          },
          {
            "id": 125,
            "name": "Or",
            "slug": "or",
            "default": false
          }
        ]
      },
      {
        "id": 2,
        "name": "Capacité",
        "taxonomy": "pa_capacite",
        "has_variations": true,
        "terms": [
          {
            "id": 104,
            "name": "12 Go + 256 Go",
            "slug": "12-go-256-go",
            "default": true
          }
        ]
      }
    ],
    "created_at": "2026-08-24T11:53:59.433Z",
    "updated_at": "2026-08-24T11:53:59.433Z"
  },
  {
    "id": "prod-import-1787572439171-0051",
    "name": "MOTOROLA Edge 60 Pro",
    "slug": "motorola-edge-60-pro",
    "description": "Das MOTOROLA Edge 60 Pro ist ein Premium-5G-Smartphone mit pOLED-Display 144 Hz, Moto AI und 50 MP-Kamera.",
    "short_description": "Premium-5G-Smartphone mit pOLED-Display 144 Hz, Moto AI und 50 MP-Kamera.",
    "sku": "AMSI-9884",
    "brand_id": "b-motorola",
    "brand_name": "Motorola",
    "category_id": "cat-smartphones-tablets",
    "price": 397,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/motorola-edge-60-pro.webp",
      "/images/products/motorola-edge-60-pro-2.jpg",
      "/images/products/motorola-edge-60-pro-3.jpg",
      "/images/products/motorola-edge-60-pro-4.webp"
    ],
    "specifications": [
      {
        "id": 1,
        "name": "Couleur",
        "taxonomy": "pa_couleur",
        "has_variations": true,
        "terms": [
          {
            "id": 29,
            "name": "Bleu",
            "slug": "bleu",
            "default": true
          },
          {
            "id": 24,
            "name": "Gris",
            "slug": "gris",
            "default": false
          },
          {
            "id": 31,
            "name": "Rouge",
            "slug": "rouge",
            "default": false
          }
        ]
      },
      {
        "id": 2,
        "name": "Capacité",
        "taxonomy": "pa_capacite",
        "has_variations": true,
        "terms": [
          {
            "id": 62,
            "name": "12 Go + 512 Go",
            "slug": "12-go-512-go",
            "default": true
          }
        ]
      }
    ],
    "created_at": "2026-08-24T11:53:59.433Z",
    "updated_at": "2026-08-24T11:53:59.433Z"
  },
  {
    "id": "prod-import-1787572439171-0052",
    "name": "HONOR Magic V5",
    "slug": "honor-magic-v5",
    "description": "Das HONOR Magic V5 ist ein Premium-Faltschirm-Smartphone mit 120 Hz OLED-Display und fortschrittlicher KI.",
    "short_description": "HONOR Magic V5 - Premium-Faltschirm-Smartphone mit 120 Hz OLED-Display und fortschrittlicher KI. 217 g, 4,1 mm dünn. Android 15, MagicOS 10. 512GB Speicher.",
    "sku": "AMSI-9875",
    "brand_id": "b-honor",
    "brand_name": "Honor",
    "category_id": "cat-smartphones-tablets",
    "price": 1015.69,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/honor-magic-v5.png",
      "/images/products/honor-magic-v5-2.png",
      "/images/products/honor-magic-v5-3.png",
      "/images/products/honor-magic-v5-4.png"
    ],
    "specifications": [
      {
        "id": 1,
        "name": "Couleur",
        "taxonomy": "pa_couleur",
        "has_variations": true,
        "terms": [
          {
            "id": 24,
            "name": "Gris",
            "slug": "gris",
            "default": true
          },
          {
            "id": 32,
            "name": "Maron",
            "slug": "maron",
            "default": false
          },
          {
            "id": 26,
            "name": "Noir",
            "slug": "noir",
            "default": false
          }
        ]
      },
      {
        "id": 2,
        "name": "Capacité",
        "taxonomy": "pa_capacite",
        "has_variations": true,
        "terms": [
          {
            "id": 67,
            "name": "16 Go + 512 Go",
            "slug": "16-go-512-go",
            "default": true
          }
        ]
      }
    ],
    "created_at": "2026-08-24T11:53:59.434Z",
    "updated_at": "2026-08-24T11:53:59.434Z"
  },
  {
    "id": "prod-import-1787572439171-0053",
    "name": "Honor MagicPad 3",
    "slug": "honor-magicpad-3",
    "description": "Die Honor MagicPad 3 ist eine High-End-Tablette mit 13,3-Zoll-Display, Android 15 und 512GB Speicher.",
    "short_description": "Honor MagicPad 3 - High-End-Tablette, 13,3 Zoll Display, 595 g, 5,8 mm dünn. Android 15, MagicOS 9. 512GB Speicher.",
    "sku": "AMSI-9866",
    "brand_id": "b-honor",
    "brand_name": "Honor",
    "category_id": "cat-smartphones-tablets",
    "price": 399,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/honor-magicpad-3.png",
      "/images/products/honor-magicpad-3-2.jpg",
      "/images/products/honor-magicpad-3-3.jpg",
      "/images/products/honor-magicpad-3-4.jpg"
    ],
    "specifications": [
      {
        "id": 1,
        "name": "Couleur",
        "taxonomy": "pa_couleur",
        "has_variations": true,
        "terms": [
          {
            "id": 24,
            "name": "Gris",
            "slug": "gris",
            "default": true
          }
        ]
      },
      {
        "id": 2,
        "name": "Capacité",
        "taxonomy": "pa_capacite",
        "has_variations": true,
        "terms": [
          {
            "id": 67,
            "name": "16 Go + 512 Go",
            "slug": "16-go-512-go",
            "default": true
          }
        ]
      }
    ],
    "created_at": "2026-08-24T11:53:59.435Z",
    "updated_at": "2026-08-24T11:53:59.435Z"
  },
  {
    "id": "prod-import-1787572439171-0054",
    "name": "Honor 400 5G",
    "slug": "honor-400-5g",
    "description": "Das Honor 400 5G ist ein leistungsstärker mit fortschrittlicher KI, 120 Hz AMOLED-Display und 200 MP-Kamera.",
    "short_description": "Honor 400 5G: Leistungsstärker mit fortschrittlicher KI, 120 Hz AMOLED-Display und 200 MP-Kamera.",
    "sku": "AMSI-9859",
    "brand_id": "b-honor",
    "brand_name": "Honor",
    "category_id": "cat-smartphones-tablets",
    "price": 299,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/honor-400-5g.png"
    ],
    "specifications": [
      {
        "id": 1,
        "name": "Couleur",
        "taxonomy": "pa_couleur",
        "has_variations": true,
        "terms": [
          {
            "id": 26,
            "name": "Noir",
            "slug": "noir",
            "default": true
          },
          {
            "id": 125,
            "name": "Or",
            "slug": "or",
            "default": false
          }
        ]
      },
      {
        "id": 2,
        "name": "Capacité",
        "taxonomy": "pa_capacite",
        "has_variations": true,
        "terms": [
          {
            "id": 62,
            "name": "12 Go + 512 Go",
            "slug": "12-go-512-go",
            "default": true
          }
        ]
      }
    ],
    "created_at": "2026-08-24T11:53:59.436Z",
    "updated_at": "2026-08-24T11:53:59.436Z"
  },
  {
    "id": "prod-import-1787572439171-0055",
    "name": "Google Pixel 10 Pro Fold",
    "slug": "google-pixel-10-pro-fold",
    "description": "Das Google Pixel 10 Pro Fold ist ein Premium-Faltschirm-Smartphone mit Google KI, immersivem Display und Android 16.",
    "short_description": "Google Pixel 10 Pro Fold: Premium-Faltschirm-Smartphone mit Google KI und immersivem Display. 258 g, 5,2 mm dünn. Android 16, bis zu 7 groß Android-Updates. 256GB Speicher.",
    "sku": "AMSI-9852",
    "brand_id": "b-google",
    "brand_name": "Google",
    "category_id": "cat-smartphones-tablets",
    "price": 1209,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/google-pixel-10-pro-fold.png"
    ],
    "specifications": [
      {
        "id": 1,
        "name": "Couleur",
        "taxonomy": "pa_couleur",
        "has_variations": true,
        "terms": [
          {
            "id": 24,
            "name": "Gris",
            "slug": "gris",
            "default": true
          },
          {
            "id": 61,
            "name": "Vert",
            "slug": "vert",
            "default": false
          }
        ]
      },
      {
        "id": 2,
        "name": "Capacité",
        "taxonomy": "pa_capacite",
        "has_variations": true,
        "terms": [
          {
            "id": 49,
            "name": "128 GB",
            "slug": "128-gb",
            "default": true
          }
        ]
      }
    ],
    "created_at": "2026-08-24T11:53:59.437Z",
    "updated_at": "2026-08-24T11:53:59.437Z"
  },
  {
    "id": "prod-import-1787572439171-0056",
    "name": "Cat S75",
    "slug": "cat-s75",
    "description": "Das Cat S75 ist ein ultra-robustes Smartphone mit Satellitenverbindung und Militärzertifizierung.",
    "short_description": "Cat S75: Ultra-robustes Smartphone mit Satellitenverbindung und Militärzertifizierung. 268 g, 11,9 mm dünn. Android 12. 128GB Speicher, microSDXC.",
    "sku": "AMSI-9845",
    "brand_id": "b-cat",
    "brand_name": "CAT",
    "category_id": "cat-smartphones-tablets",
    "price": 399.99,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/cat-s75.png"
    ],
    "specifications": [
      {
        "id": 1,
        "name": "Couleur",
        "taxonomy": "pa_couleur",
        "has_variations": true,
        "terms": [
          {
            "id": 26,
            "name": "Noir",
            "slug": "noir",
            "default": true
          }
        ]
      },
      {
        "id": 2,
        "name": "Capacité",
        "taxonomy": "pa_capacite",
        "has_variations": true,
        "terms": [
          {
            "id": 107,
            "name": "6 Go + 128 Go",
            "slug": "6-go-128-go",
            "default": true
          }
        ]
      }
    ],
    "created_at": "2026-08-24T11:53:59.437Z",
    "updated_at": "2026-08-24T11:53:59.437Z"
  },
  {
    "id": "prod-import-1787572439171-0057",
    "name": "Blackview BV8900",
    "slug": "blackview-bv8900",
    "description": "Das Blackview BV8900 ist ein ultra-robustes Smartphone mit Android 13 und 256GB Speicher.",
    "short_description": "398 g, 19,8 mm dünn. Android 13, Doke-OS 3.1. 256GB Speicher, microSDXC.",
    "sku": "AMSI-9841",
    "brand_id": "b-blackview",
    "brand_name": "BLACKVIEW",
    "category_id": "cat-smartphones-tablets",
    "price": 215.1,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/blackview-bv8900.png"
    ],
    "specifications": [
      {
        "id": 1,
        "name": "Couleur",
        "taxonomy": "pa_couleur",
        "has_variations": true,
        "terms": [
          {
            "id": 26,
            "name": "Noir",
            "slug": "noir",
            "default": true
          }
        ]
      },
      {
        "id": 2,
        "name": "Capacité",
        "taxonomy": "pa_capacite",
        "has_variations": true,
        "terms": [
          {
            "id": 63,
            "name": "8 Go + 256 Go",
            "slug": "8-go-256-go",
            "default": true
          }
        ]
      }
    ],
    "created_at": "2026-08-24T11:53:59.438Z",
    "updated_at": "2026-08-24T11:53:59.438Z"
  },
  {
    "id": "prod-import-1787572439171-0058",
    "name": "Xiaomi Black Shark Pad 6",
    "slug": "xiaomi-black-shark-pad-6",
    "description": "Die Xiaomi Black Shark Pad 6 ist eine Gaming-Tablette mit 12,1 Zoll LCD IPS-Display und 1TB Speicher.",
    "short_description": "Xiaomi Black Shark Pad 6: 12,1 Zoll LCD IPS-Display, 1TB Speicher. Die ultimative Gaming-Tablette für anspruchsvolle Spieler.",
    "sku": "AMSI-9834",
    "brand_id": "b-xiaomi",
    "brand_name": "Xiaomi",
    "category_id": "cat-smartphones-tablets",
    "price": 320.14,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/xiaomi-black-shark-pad-6.png"
    ],
    "specifications": [
      {
        "id": 1,
        "name": "Couleur",
        "taxonomy": "pa_couleur",
        "has_variations": true,
        "terms": [
          {
            "id": 29,
            "name": "Bleu",
            "slug": "bleu",
            "default": true
          },
          {
            "id": 24,
            "name": "Gris",
            "slug": "gris",
            "default": false
          }
        ]
      },
      {
        "id": 2,
        "name": "Capacité",
        "taxonomy": "pa_capacite",
        "has_variations": true,
        "terms": [
          {
            "id": 120,
            "name": "12 Go + 1 To",
            "slug": "12-go-1-to",
            "default": true
          }
        ]
      }
    ],
    "created_at": "2026-08-24T11:53:59.439Z",
    "updated_at": "2026-08-24T11:53:59.439Z"
  },
  {
    "id": "prod-import-1787572439171-0059",
    "name": "HP EliteBook x360 1030 G3",
    "slug": "hp-elitebook-x360-1030-g3",
    "description": "Das HP EliteBook x360 1030 G3 ist ein professioneller konvertierbarer Laptop mit Intel Core i7, 8. Generation und 14-Zoll-Touchscreen.",
    "short_description": "HP EliteBook x360 1030 G3, Intel Core i7, 8. Generation, 14 Zoll Touchscreen. Professioneller konvertierbarer Laptop.",
    "sku": "AMSI-9819",
    "brand_id": "b-hp",
    "brand_name": "HP",
    "category_id": "cat-laptops-pcs",
    "price": 469,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 2.5,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/hp-elitebook-x360-1030-g3.png",
      "/images/products/hp-elitebook-x360-1030-g3-2.png",
      "/images/products/hp-elitebook-x360-1030-g3-3.png",
      "/images/products/hp-elitebook-x360-1030-g3-4.png",
      "/images/products/hp-elitebook-x360-1030-g3-5.png"
    ],
    "specifications": [
      {
        "id": 1,
        "name": "Couleur",
        "taxonomy": "pa_couleur",
        "has_variations": true,
        "terms": [
          {
            "id": 44,
            "name": "Argent",
            "slug": "argent",
            "default": true
          }
        ]
      },
      {
        "id": 2,
        "name": "Capacité",
        "taxonomy": "pa_capacite",
        "has_variations": true,
        "terms": [
          {
            "id": 35,
            "name": "16 Go + 512 Go SSD",
            "slug": "16-go-512-go-ssd",
            "default": true
          },
          {
            "id": 37,
            "name": "32 Go + 512 Go SSD",
            "slug": "32-go-512-go-ssd",
            "default": false
          },
          {
            "id": 36,
            "name": "8 Go + 512 Go SSD",
            "slug": "8-go-512-go-ssd",
            "default": false
          }
        ]
      }
    ],
    "created_at": "2026-08-24T11:53:59.439Z",
    "updated_at": "2026-08-24T11:53:59.439Z"
  },
  {
    "id": "prod-import-1787572439171-0060",
    "name": "Epson LQ-2190",
    "slug": "epson-lq-2190",
    "description": "Der Epson LQ-2190 ist ein Naadelmatrixdrucker mit 24 Nadeln, bis zu 576 cps, 360 x 180 dpi und A3-Format.",
    "short_description": "Naadelmatrixdrucker 24-Nadeln mit bis zu 576 cps, 360 x 180 dpi, 136 Spalten, USB/Parallel-Anschluss, A3-Format.",
    "sku": "AMSI-9790",
    "brand_id": "b-epson",
    "brand_name": "Epson",
    "category_id": "cat-drucker-scanner",
    "price": 1489.02,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 8,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/epson-lq-2190.png",
      "/images/products/epson-lq-2190-2.png",
      "/images/products/epson-lq-2190-3.png"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.440Z",
    "updated_at": "2026-08-24T11:53:59.440Z"
  },
  {
    "id": "prod-import-1787572439171-0061",
    "name": "MacBook Pro M5 14 Zoll",
    "slug": "macbook-pro-m5-14-pouces",
    "description": "Das MacBook Pro M5 14 Zoll ist ein leistungsstärker Laptop mit Apple M5-Chip, 16GB RAM und 512GB SSD.",
    "short_description": "MacBook Pro M5 14 Zoll, 16GB RAM, 512GB SSD, QWERTY-Tastatur.",
    "sku": "AMSI-9783",
    "brand_id": "b-apple",
    "brand_name": "Apple",
    "category_id": "cat-laptops-pcs",
    "price": 1499,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 2.5,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/macbook-pro-m5-14-pouces.png"
    ],
    "specifications": [
      {
        "id": 1,
        "name": "Couleur",
        "taxonomy": "pa_couleur",
        "has_variations": true,
        "terms": [
          {
            "id": 26,
            "name": "Noir",
            "slug": "noir",
            "default": true
          }
        ]
      },
      {
        "id": 2,
        "name": "Capacité",
        "taxonomy": "pa_capacite",
        "has_variations": true,
        "terms": [
          {
            "id": 35,
            "name": "16 Go + 512 Go SSD",
            "slug": "16-go-512-go-ssd",
            "default": true
          }
        ]
      }
    ],
    "created_at": "2026-08-24T11:53:59.440Z",
    "updated_at": "2026-08-24T11:53:59.441Z"
  },
  {
    "id": "prod-import-1787572439171-0062",
    "name": "POCO X8 Pro",
    "slug": "poco-x8-pro",
    "description": "Das POCO X8 Pro ist ein leistungsstarkes 5G-Smartphone mit einem 6,59 Zoll großen AMOLED-Display in 1.5K-Auflösung und einer Bildwiederholrate von 120 Hz. Der MediaTek Dimensity 8500-Ultra mit Octa-Core-Architektur, 8 oder 12 GB LPDDR5X-Arbeitsspeicher und 256 oder 512 GB UFS-4.1-Speicher sorgt für schnelle Reaktionen bei Spielen, Streaming und Multitasking. Die 50-MP-Hauptkamera mit Sony-IMX882-Sensor und optischer Bildstabilisierung wird durch eine 8-MP-Ultraweitwinkelkamera und eine 20-MP-Frontkamera ergänzt. Videos lassen sich in 4K mit bis zu 60 fps aufnehmen. Der 6500-mAh-Akku unterstützt HyperCharge mit 100 W und kabelloses Laden mit bis zu 27 W. Das Gehäuse ist nach IP68 gegen Wasser und Staub geschützt und mit Corning Gorilla Glass 7i verstärkt. Zur Ausstattung gehören 5G, Wi-Fi 6, Bluetooth 6.0, NFC, eine Dual-SIM-Funktion, Stereo-Lautsprecher mit Dolby Atmos sowie ein Fingerabdrucksensor im Display und eine Gesichtserkennung per KI. Das POCO X8 Pro misst 157,53 × 75,19 × 8,38 mm und wiegt 201,47 g.",
    "short_description": "Das POCO X8 Pro ist ein 5G-Smartphone mit 6,59 Zoll AMOLED-Display (1.5K, 120 Hz), MediaTek Dimensity 8500-Ultra, 50-MP-Kamera mit OIS, 6500-mAh-Akku mit 100-W-Schnellladung und IP68-Schutz.",
    "sku": "AMSI-9772",
    "brand_id": "b-poco",
    "brand_name": "Poco",
    "category_id": "cat-smartphones-tablets",
    "price": 317,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/poco-x8-pro.webp"
    ],
    "specifications": [
      {
        "id": 1,
        "name": "Couleur",
        "taxonomy": "pa_couleur",
        "has_variations": true,
        "terms": [
          {
            "id": 69,
            "name": "Blanc",
            "slug": "blanc",
            "default": true
          },
          {
            "id": 29,
            "name": "Bleu",
            "slug": "bleu",
            "default": false
          },
          {
            "id": 26,
            "name": "Noir",
            "slug": "noir",
            "default": false
          }
        ]
      },
      {
        "id": 2,
        "name": "Capacité",
        "taxonomy": "pa_capacite",
        "has_variations": true,
        "terms": [
          {
            "id": 25,
            "name": "8 Go + 512 Go",
            "slug": "8-go-512-go",
            "default": true
          }
        ]
      }
    ],
    "created_at": "2026-08-24T11:53:59.441Z",
    "updated_at": "2026-08-24T11:53:59.441Z"
  },
  {
    "id": "prod-import-1787572439171-0063",
    "name": "POCO X8 Pro Max",
    "slug": "poco-x8-pro-max",
    "description": "Das POCO X8 Pro Max ist ein Premium-5G-Smartphone mit einem 6,83 Zoll großen AMOLED-Display in 1.5K-Auflösung und 120 Hz Bildwiederholrate. Der MediaTek Dimensity 9500s mit Octa-Core-Architektur, 12 GB LPDDR5X-Arbeitsspeicher und 256 oder 512 GB UFS-4.1-Speicher liefert hohe Leistung für Spiele, Multimedia und produktives Arbeiten. Die 50-MP-Hauptkamera mit optischer Bildstabilisierung, eine 8-MP-Ultraweitwinkelkamera und eine 20-MP-Frontkamera decken Foto- und Videoaufnahmen in 4K mit bis zu 60 fps ab. Der große Akku mit bis zu 8500 mAh unterstützt Schnellladung mit 100 W und kabelloses Laden mit 27 W. Das Gehäuse ist nach IP68 geschützt und mit Corning Gorilla Glass 7i verstärkt. Zur Ausstattung gehören 5G, Wi-Fi 7, Bluetooth 6.0, NFC, Dual-SIM mit eSIM, Stereo-Lautsprecher mit Dolby Atmos und Hi-Res Audio sowie ein Ultraschall-Fingerabdrucksensor im Display und KI-Gesichtserkennung. Das POCO X8 Pro Max misst 162,9 × 77,9 × 8,2 mm und wiegt 218 g.",
    "short_description": "Das POCO X8 Pro Max ist ein 5G-Smartphone mit 6,83 Zoll AMOLED-Display (1.5K, 120 Hz), MediaTek Dimensity 9500s, 50-MP-Kamera mit OIS, großem Akku mit 100-W-Schnellladung und IP68-Schutz.",
    "sku": "AMSI-9761",
    "brand_id": "b-poco",
    "brand_name": "Poco",
    "category_id": "cat-smartphones-tablets",
    "price": 392.26,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/poco-x8-pro-max.png"
    ],
    "specifications": [
      {
        "id": 1,
        "name": "Couleur",
        "taxonomy": "pa_couleur",
        "has_variations": true,
        "terms": [
          {
            "id": 69,
            "name": "Blanc",
            "slug": "blanc",
            "default": true
          },
          {
            "id": 29,
            "name": "Bleu",
            "slug": "bleu",
            "default": false
          },
          {
            "id": 26,
            "name": "Noir",
            "slug": "noir",
            "default": false
          }
        ]
      },
      {
        "id": 2,
        "name": "Capacité",
        "taxonomy": "pa_capacite",
        "has_variations": true,
        "terms": [
          {
            "id": 62,
            "name": "12 Go + 512 Go",
            "slug": "12-go-512-go",
            "default": true
          }
        ]
      }
    ],
    "created_at": "2026-08-24T11:53:59.441Z",
    "updated_at": "2026-08-24T11:53:59.441Z"
  },
  {
    "id": "prod-import-1787572439171-0064",
    "name": "HP OMEN Transcend 14 FB0013DX",
    "slug": "hp-omen-transcend-14-fb0013dx",
    "description": "Das HP OMEN Transcend 14 FB0013DX ist ein Premium-Gaming-Laptop mit 14 Zoll Display.",
    "short_description": "HP OMEN Transcend 14 FB0013DX - Premium-Gaming-Laptop 14 Zoll.",
    "sku": "AMSI-9754",
    "brand_id": "b-hp",
    "brand_name": "HP",
    "category_id": "cat-laptops-pcs",
    "price": 1341.55,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 2.5,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/hp-omen-transcend-14-fb0013dx.png",
      "/images/products/hp-omen-transcend-14-fb0013dx-2.png",
      "/images/products/hp-omen-transcend-14-fb0013dx-3.jpg"
    ],
    "specifications": [
      {
        "id": 1,
        "name": "Couleur",
        "taxonomy": "pa_couleur",
        "has_variations": true,
        "terms": [
          {
            "id": 26,
            "name": "Noir",
            "slug": "noir",
            "default": true
          }
        ]
      },
      {
        "id": 2,
        "name": "Capacité",
        "taxonomy": "pa_capacite",
        "has_variations": true,
        "terms": [
          {
            "id": 33,
            "name": "16 Go + 1 TB SSD",
            "slug": "16-go-1-tb-ssd",
            "default": true
          }
        ]
      }
    ],
    "created_at": "2026-08-24T11:53:59.442Z",
    "updated_at": "2026-08-24T11:53:59.442Z"
  },
  {
    "id": "prod-import-1787572439171-0065",
    "name": "Garmin GPSMAP 79s",
    "slug": "garmin-gpsmap-79s",
    "description": "Der Garmin GPSMAP 79s ist ein maritimer GPS-Empfänger mit internem 8GB-Speicher und microSD-Erweiterung.",
    "short_description": "Der Garmin GPSMAP 79s kann speichern: Bis zu 10.000 Wegpunkte, 250 Routen, 250 Tracks, 20.000 Tracklogpunkte. Interner Speicher: 8GB. Erweiterung per microSD bis zu 32GB.",
    "sku": "AMSI-9746",
    "brand_id": "b-bureautique",
    "brand_name": "Bureautique",
    "category_id": "cat-gps-fahrrad",
    "price": 301.99,
    "compare_at_price": 533.57,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": true,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 2,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/garmin-gpsmap-79s.jpg",
      "/images/products/garmin-gpsmap-79s-2.jpg",
      "/images/products/garmin-gpsmap-79s-3.jpg",
      "/images/products/garmin-gpsmap-79s-4.jpg"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.442Z",
    "updated_at": "2026-08-24T11:53:59.442Z"
  },
  {
    "id": "prod-import-1787572439171-0066",
    "name": "HP OmniStudio X AIO 27",
    "slug": "hp-omnistudio-x-aio-27",
    "description": "Der HP OmniStudio X AIO 27 ist ein All-in-One-Desktop-PC mit Intel Core Ultra 5, 16GB RAM und 512GB SSD.",
    "short_description": "HP OmniStudio X All-in-One Desktop Next Gen AI 27-cs1055t, Windows 11 Home, 27 Zoll, Intel Core Ultra 5, 16GB RAM, 512GB SSD.",
    "sku": "AMSI-9736",
    "brand_id": "b-hp",
    "brand_name": "HP",
    "category_id": "cat-laptops-pcs",
    "price": 990.92,
    "compare_at_price": 1067.14,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": true,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 2.5,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/hp-omnistudio-x-aio-27.png",
      "/images/products/hp-omnistudio-x-aio-27-2.png",
      "/images/products/hp-omnistudio-x-aio-27-3.jpg"
    ],
    "specifications": [
      {
        "id": 1,
        "name": "Couleur",
        "taxonomy": "pa_couleur",
        "has_variations": true,
        "terms": [
          {
            "id": 26,
            "name": "Noir",
            "slug": "noir",
            "default": true
          }
        ]
      },
      {
        "id": 2,
        "name": "Capacité",
        "taxonomy": "pa_capacite",
        "has_variations": true,
        "terms": [
          {
            "id": 35,
            "name": "16 Go + 512 Go SSD",
            "slug": "16-go-512-go-ssd",
            "default": true
          }
        ]
      }
    ],
    "created_at": "2026-08-24T11:53:59.443Z",
    "updated_at": "2026-08-24T11:53:59.443Z"
  },
  {
    "id": "prod-import-1787572439171-0067",
    "name": "Premax PM-CC35D",
    "slug": "premax-pm-cc35d",
    "description": "Die Premax PM-CC35D ist eine Banknotenzählmaschine mit schnellem Zähler, hoher Kapazität und automatischen Funktionen.",
    "short_description": "Die Premax PM-CC35D bietet eine ausgezeichnete Zählgeschwindigkeit zur Steigerung der Produktivität. Schnelles Zahlen, hohe Ladekapazität, automatisches Zahlen, Batch-Funktion, ADD-Funktion, automatischer Start.",
    "sku": "AMSI-9728",
    "brand_id": "b-bureautique",
    "brand_name": "Bureautique",
    "category_id": "cat-buero-it",
    "price": 198.18,
    "compare_at_price": 228.67,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": true,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 0.5,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/premax-pm-cc35d.webp",
      "/images/products/premax-pm-cc35d-2.png",
      "/images/products/premax-pm-cc35d-3.png",
      "/images/products/premax-pm-cc35d-4.png"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.443Z",
    "updated_at": "2026-08-24T11:53:59.443Z"
  },
  {
    "id": "prod-import-1787572439171-0068",
    "name": "PREMAX CC90D Banknotenzähler",
    "slug": "machine-a-compter-premax-cc90d",
    "description": "Der PREMAX CC90D ist ein professioneller Banknotenzähler mit schnellem und genauem Zählen, zuverlässiger Falschgelderkennung und hoher Verarbeitungskapazität. Die einfache Benutzeroberfläche und die robuste Bauweise machen ihn für den intensiven Einsatz im Handel und im Bargeldmanagement geeignet.",
    "short_description": "Der PREMAX CC90D ist ein professioneller Banknotenzähler mit schnellem und genauem Zählen, zuverlässiger Falschgelderkennung, hoher Verarbeitungskapazität, einfacher Benutzeroberfläche und ausgezeichneter Zuverlässigkeit bei intensiver Nutzung.",
    "sku": "AMSI-9725",
    "brand_id": "b-bureautique",
    "brand_name": "Bureautique",
    "category_id": "cat-buero-it",
    "price": 198.18,
    "compare_at_price": 228.67,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 0.5,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/machine-a-compter-premax-cc90d.jpg"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.449Z",
    "updated_at": "2026-08-24T11:53:59.449Z"
  },
  {
    "id": "prod-import-1787572439171-0069",
    "name": "Epson EcoTank L15150",
    "slug": "epson-ecotank-l15150",
    "description": "Der Epson EcoTank L15150 ist ein professioneller A3+-Multifunktionsdrucker mit Tintenbehälter für Büros undArbeitsgruppen.",
    "short_description": "Epson EcoTank L15150 - Professioneller A3+-Multifunktionsdrucker mit Tintenbehälter.",
    "sku": "AMSI-9716",
    "brand_id": "b-epson",
    "brand_name": "Epson",
    "category_id": "cat-drucker-scanner",
    "price": 1090.99,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 8,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/epson-ecotank-l15150.png",
      "/images/products/epson-ecotank-l15150-2.png"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.449Z",
    "updated_at": "2026-08-24T11:53:59.449Z"
  },
  {
    "id": "prod-import-1787572439171-0070",
    "name": "Epson EcoTank L18050",
    "slug": "epson-ecotank-l18050",
    "description": "Der Epson EcoTank L18050 ist ein A3+-Fotodrucker mit Tintenbehälter und hoher Ausdruckqualität.",
    "short_description": "Epson EcoTank L18050 - A3+-Fotodrucker mit Tintenbehälter und hoher Qualität.",
    "sku": "AMSI-9709",
    "brand_id": "b-epson",
    "brand_name": "Epson",
    "category_id": "cat-drucker-scanner",
    "price": 658.96,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 8,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/epson-ecotank-l18050.png",
      "/images/products/epson-ecotank-l18050-2.avif",
      "/images/products/epson-ecotank-l18050-3.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.450Z",
    "updated_at": "2026-08-24T11:53:59.450Z"
  },
  {
    "id": "prod-import-1787572439171-0071",
    "name": "HP Victus 15-fa2309TX Core i7",
    "slug": "hp-victus-15-fa2309tx-core-i7",
    "description": "Der HP Victus 15-fa2309TX ist ein Gaming-Laptop mit Intel Core i7-13620H, 24GB RAM, 1TB SSD und 15,6 Zoll 144 Hz Display.",
    "short_description": "HP Victus 15-fa2309TX Core i7-13620H, Gaming-PC, 24GB RAM, 1TB SSD, 15,6 Zoll 144 Hz Display.",
    "sku": "AMSI-9693",
    "brand_id": "b-hp",
    "brand_name": "HP",
    "category_id": "cat-laptops-pcs",
    "price": 1417.78,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 2.5,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/hp-victus-15-fa2309tx-core-i7.png",
      "/images/products/hp-victus-15-fa2309tx-core-i7-2.png",
      "/images/products/hp-victus-15-fa2309tx-core-i7-3.jpg",
      "/images/products/hp-victus-15-fa2309tx-core-i7-4.jpg"
    ],
    "specifications": [
      {
        "id": 1,
        "name": "Couleur",
        "taxonomy": "pa_couleur",
        "has_variations": true,
        "terms": [
          {
            "id": 26,
            "name": "Noir",
            "slug": "noir",
            "default": true
          }
        ]
      },
      {
        "id": 2,
        "name": "Capacité",
        "taxonomy": "pa_capacite",
        "has_variations": true,
        "terms": [
          {
            "id": 141,
            "name": "24 Go + 1 To SSD",
            "slug": "24-go-1-to-ssd",
            "default": true
          }
        ]
      }
    ],
    "created_at": "2026-08-24T11:53:59.450Z",
    "updated_at": "2026-08-24T11:53:59.450Z"
  },
  {
    "id": "prod-import-1787572439171-0072",
    "name": "Synology NAS DS423",
    "slug": "synology-nas-ds423",
    "description": "Der Synology NAS DS423 ist ein leistungsstärker und sicherer 4-Bay-Speicherserver für Privat- und Geschäftsanwender.",
    "short_description": "Synology NAS DS423 - Leistungsstärker und sicherer 4-Bay-Speicherserver.",
    "sku": "AMSI-9685",
    "brand_id": "b-bureautique",
    "brand_name": "Bureautique",
    "category_id": "cat-it-zubehoer",
    "price": 369,
    "compare_at_price": 701.27,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": true,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 0.5,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/synology-nas-ds423.jpg",
      "/images/products/synology-nas-ds423-2.jpg",
      "/images/products/synology-nas-ds423-3.jpg",
      "/images/products/synology-nas-ds423-4.jpg",
      "/images/products/synology-nas-ds423-5.jpg"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.451Z",
    "updated_at": "2026-08-24T11:53:59.451Z"
  },
  {
    "id": "prod-import-1787572439171-0073",
    "name": "Synology DiskStation DS423+",
    "slug": "synology-diskstation-ds423",
    "description": "Die Synology DiskStation DS423+ ist ein leistungsstärker und erweiterbarer 4-Bay-NAS-Server für professionelle Speicherbedürfnisse.",
    "short_description": "Synology DiskStation DS423+ - Leistungsstärker und erweiterbarer 4-Bay-NAS-Server.",
    "sku": "AMSI-9672",
    "brand_id": "b-bureautique",
    "brand_name": "Bureautique",
    "category_id": "cat-it-zubehoer",
    "price": 716.51,
    "compare_at_price": 731.76,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": true,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 0.5,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/synology-diskstation-ds423.webp",
      "/images/products/synology-diskstation-ds423-2.webp",
      "/images/products/synology-diskstation-ds423-3.webp",
      "/images/products/synology-diskstation-ds423-4.webp",
      "/images/products/synology-diskstation-ds423-5.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.451Z",
    "updated_at": "2026-08-24T11:53:59.451Z"
  },
  {
    "id": "prod-import-1787572439171-0074",
    "name": "Synology DiskStation DS925+",
    "slug": "synology-diskstation-ds925",
    "description": "Die Synology DiskStation DS925+ ist ein Hochleistungs-NAS-Server für professionellen Datenspeicher.",
    "short_description": "Synology DiskStation DS925+ - Hochleistungs-NAS-Server für professionellen Datenspeicher.",
    "sku": "AMSI-9665",
    "brand_id": "b-bureautique",
    "brand_name": "Bureautique",
    "category_id": "cat-it-zubehoer",
    "price": 764.9,
    "compare_at_price": 1036.65,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": true,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 0.5,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/synology-diskstation-ds925.jpg",
      "/images/products/synology-diskstation-ds925-2.jpg",
      "/images/products/synology-diskstation-ds925-3.jpg",
      "/images/products/synology-diskstation-ds925-4.jpg"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.451Z",
    "updated_at": "2026-08-24T11:53:59.451Z"
  },
  {
    "id": "prod-import-1787572439171-0075",
    "name": "Synology DiskStation DS223j NAS-Server",
    "slug": "synology-diskstation-ds223j-serveur-nas",
    "description": "Die Synology DiskStation DS223j ist ein 2-Bay-NAS-Server für sicheren Speicher und private Cloud.",
    "short_description": "Synology DiskStation DS223j NAS-Server, 2 Bays, sicherer Speicher und private Cloud.",
    "sku": "AMSI-9658",
    "brand_id": "b-bureautique",
    "brand_name": "Bureautique",
    "category_id": "cat-it-zubehoer",
    "price": 426.86,
    "compare_at_price": 457.35,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": true,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 2,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/synology-diskstation-ds223j-serveur-nas.jpg",
      "/images/products/synology-diskstation-ds223j-serveur-nas-2.jpg",
      "/images/products/synology-diskstation-ds223j-serveur-nas-3.jpg",
      "/images/products/synology-diskstation-ds223j-serveur-nas-4.jpg"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.452Z",
    "updated_at": "2026-08-24T11:53:59.452Z"
  },
  {
    "id": "prod-import-1787572439171-0076",
    "name": "HP 938 Tintenpatrone",
    "slug": "cartouche-dencre-hp-938",
    "description": "Die HP 938 Tintenpatrone bietet eine überlegene Druckqualität für HP-Drucker.",
    "short_description": "HP 938 Tintenpatrone - Überlegene Druckqualität.",
    "sku": "AMSI-9647",
    "brand_id": "b-hp",
    "brand_name": "HP",
    "category_id": "cat-toner-patronen",
    "price": 53.36,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.8,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/cartouche-dencre-hp-938.jpg"
    ],
    "specifications": [
      {
        "id": 1,
        "name": "Couleur",
        "taxonomy": "pa_couleur",
        "has_variations": true,
        "terms": [
          {
            "id": 29,
            "name": "Bleu",
            "slug": "bleu",
            "default": true
          },
          {
            "id": 30,
            "name": "Jaune",
            "slug": "jaune",
            "default": false
          },
          {
            "id": 26,
            "name": "Noir",
            "slug": "noir",
            "default": false
          },
          {
            "id": 31,
            "name": "Rouge",
            "slug": "rouge",
            "default": false
          }
        ]
      }
    ],
    "created_at": "2026-08-24T11:53:59.452Z",
    "updated_at": "2026-08-24T11:53:59.452Z"
  },
  {
    "id": "prod-import-1787572439171-0077",
    "name": "HP 912 Tintenpatrone",
    "slug": "cartouche-dencre-hp-912",
    "description": "Die HP 912 Tintenpatrone bietet eine professionelle Druckqualität für HP-Drucker.",
    "short_description": "HP 912 Tintenpatrone - Professionelle Druckqualität.",
    "sku": "AMSI-9637",
    "brand_id": "b-hp",
    "brand_name": "HP",
    "category_id": "cat-toner-patronen",
    "price": 27.44,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.8,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/cartouche-dencre-hp-912.jpg",
      "/images/products/cartouche-dencre-hp-912-2.jpg",
      "/images/products/cartouche-dencre-hp-912-3.jpg",
      "/images/products/cartouche-dencre-hp-912-4.jpg"
    ],
    "specifications": [
      {
        "id": 1,
        "name": "Couleur",
        "taxonomy": "pa_couleur",
        "has_variations": true,
        "terms": [
          {
            "id": 29,
            "name": "Bleu",
            "slug": "bleu",
            "default": true
          },
          {
            "id": 30,
            "name": "Jaune",
            "slug": "jaune",
            "default": false
          },
          {
            "id": 26,
            "name": "Noir",
            "slug": "noir",
            "default": false
          },
          {
            "id": 31,
            "name": "Rouge",
            "slug": "rouge",
            "default": false
          }
        ]
      }
    ],
    "created_at": "2026-08-24T11:53:59.453Z",
    "updated_at": "2026-08-24T11:53:59.453Z"
  },
  {
    "id": "prod-import-1787572439171-0078",
    "name": "HP ProBook 460 G11 U7",
    "slug": "hp-probook-460-g11-u7",
    "description": "Der HP ProBook 460 G11 ist ein 16-Zoll-Laptop mit Intel Ultra 7, 16GB RAM und 512GB SSD.",
    "short_description": "HP ProBook 460 G11 ULTRA 7, 16GB RAM, 512GB SSD, 16-Zoll-Laptop.",
    "sku": "AMSI-9630",
    "brand_id": "b-hp",
    "brand_name": "HP",
    "category_id": "cat-laptops-pcs",
    "price": 1036.65,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 2.5,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/hp-probook-460-g11-u7.webp",
      "/images/products/hp-probook-460-g11-u7-2.jpg",
      "/images/products/hp-probook-460-g11-u7-3.jpg"
    ],
    "specifications": [
      {
        "id": 1,
        "name": "Couleur",
        "taxonomy": "pa_couleur",
        "has_variations": true,
        "terms": [
          {
            "id": 24,
            "name": "Gris",
            "slug": "gris",
            "default": true
          }
        ]
      },
      {
        "id": 2,
        "name": "Capacité",
        "taxonomy": "pa_capacite",
        "has_variations": true,
        "terms": [
          {
            "id": 35,
            "name": "16 Go + 512 Go SSD",
            "slug": "16-go-512-go-ssd",
            "default": true
          }
        ]
      }
    ],
    "created_at": "2026-08-24T11:53:59.453Z",
    "updated_at": "2026-08-24T11:53:59.453Z"
  },
  {
    "id": "prod-import-1787572439171-0079",
    "name": "HP OmniBook 5 AI 16-af1017wm",
    "slug": "hp-omnibook-5-ai-16-af1017wm",
    "description": "Das HP OmniBook 5 AI ist ein 16-Zoll-Laptop mit Intel Core Ultra 7, 16GB RAM, 1TB SSD und Touchscreen.",
    "short_description": "HP OmniBook 5 AI 16-af1017wm, Intel Core Ultra 7, 16GB RAM, 1TB SSD, 16-Zoll-Touchscreen.",
    "sku": "AMSI-9622",
    "brand_id": "b-hp",
    "brand_name": "HP",
    "category_id": "cat-laptops-pcs",
    "price": 990.92,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 2.5,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/hp-omnibook-5-ai-16-af1017wm.jpg",
      "/images/products/hp-omnibook-5-ai-16-af1017wm-2.jpg",
      "/images/products/hp-omnibook-5-ai-16-af1017wm-3.jpg",
      "/images/products/hp-omnibook-5-ai-16-af1017wm-4.jpg"
    ],
    "specifications": [
      {
        "id": 1,
        "name": "Couleur",
        "taxonomy": "pa_couleur",
        "has_variations": true,
        "terms": [
          {
            "id": 24,
            "name": "Gris",
            "slug": "gris",
            "default": true
          }
        ]
      },
      {
        "id": 2,
        "name": "Capacité",
        "taxonomy": "pa_capacite",
        "has_variations": true,
        "terms": [
          {
            "id": 33,
            "name": "16 Go + 1 TB SSD",
            "slug": "16-go-1-tb-ssd",
            "default": true
          }
        ]
      }
    ],
    "created_at": "2026-08-24T11:53:59.454Z",
    "updated_at": "2026-08-24T11:53:59.454Z"
  },
  {
    "id": "prod-import-1787572439171-0080",
    "name": "TP-Link EAP610 Omada AX1800",
    "slug": "tp-link-eap610-omada-ax1800",
    "description": "Der TP-Link EAP610 Omada AX1800 ist ein professioneller Wi-Fi-6-Zugangspunkt mit 1775 Mbps, Omada SDN Cloud-Verwaltung und PoE+.",
    "short_description": "TP-Link EAP610 Omada AX1800 Wi-Fi 6: Professioneller Zugangspunkt mit 1775 Mbps, Omada SDN Cloud-Verwaltung, PoE+ und WPA3-Sicherheit. Ideal für Unternehmen und Hotels.",
    "sku": "AMSI-9618",
    "brand_id": "b-bureautique",
    "brand_name": "Bureautique",
    "category_id": "cat-it-zubehoer",
    "price": 182.94,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.5,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/tp-link-eap610-omada-ax1800.jpg"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.454Z",
    "updated_at": "2026-08-24T11:53:59.454Z"
  },
  {
    "id": "prod-import-1787572439171-0081",
    "name": "TP-Link EAP650 Omada AX3000 Wi-Fi 6",
    "slug": "tp-link-eap650-omada-ax3000-wi-fi-6",
    "description": "Der TP-Link EAP650 Omada AX3000 ist ein professioneller Wi-Fi-6-Zugangspunkt für hohe Dichten.",
    "short_description": "TP-Link EAP650 Omada AX3000 Wi-Fi 6: Professioneller Hochdichte-Zugangspunkt.",
    "sku": "AMSI-9614",
    "brand_id": "b-bureautique",
    "brand_name": "Bureautique",
    "category_id": "cat-it-zubehoer",
    "price": 213.43,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.5,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/tp-link-eap650-omada-ax3000-wi-fi-6.jpg",
      "/images/products/tp-link-eap650-omada-ax3000-wi-fi-6-2.jpg"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.454Z",
    "updated_at": "2026-08-24T11:53:59.454Z"
  },
  {
    "id": "prod-import-1787572439171-0082",
    "name": "TP-Link Omada AX3000 Wi-Fi 6",
    "slug": "tp-link-omada-ax3000-wi-fi-6",
    "description": "Der TP-Link Omada AX3000 ist ein ultraschneller professioneller Wi-Fi-6-Zugangspunkt.",
    "short_description": "TP-Link Omada AX3000 Wi-Fi 6: Ultraproduktiver professioneller Zugangspunkt.",
    "sku": "AMSI-9610",
    "brand_id": "b-bureautique",
    "brand_name": "Bureautique",
    "category_id": "cat-it-zubehoer",
    "price": 130.02,
    "compare_at_price": 243.92,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 0.5,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/tp-link-omada-ax3000-wi-fi-6.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.455Z",
    "updated_at": "2026-08-24T11:53:59.455Z"
  },
  {
    "id": "prod-import-1787572439171-0083",
    "name": "TP-Link Omada AX1800 Wi-Fi 6",
    "slug": "tp-link-omada-ax1800-wi-fi-6",
    "description": "Der TP-Link Omada AX1800 ist ein Hochleistungs-Wi-Fi-6-Zugangspunkt für professionelle Anwendungen.",
    "short_description": "TP-Link Omada AX1800 Wi-Fi 6: Hochleistungs-Zugangspunkt für professionelle Anwendungen.",
    "sku": "AMSI-9605",
    "brand_id": "b-bureautique",
    "brand_name": "Bureautique",
    "category_id": "cat-it-zubehoer",
    "price": 198.18,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.5,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/tp-link-omada-ax1800-wi-fi-6.webp",
      "/images/products/tp-link-omada-ax1800-wi-fi-6-2.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.455Z",
    "updated_at": "2026-08-24T11:53:59.455Z"
  },
  {
    "id": "prod-import-1787572439171-0084",
    "name": "Ubiquiti PBE-5AC-GEN2",
    "slug": "ubiquiti-pbe-5ac-gen2",
    "description": "Die Ubiquiti PBE-5AC-GEN2 ist eine außenmontierbare Antenne für Punkt-zu-Punkt-Verbindungen mit airMAX AC-Technologie.",
    "short_description": "Ubiquiti PBE-5AC-GEN2 ist eine außenmontierbare Antenne für Punkt-zu-Punkt-Verbindungen über große Distanzen mit airMAX AC-Technologie.",
    "sku": "AMSI-9599",
    "brand_id": "b-bureautique",
    "brand_name": "Bureautique",
    "category_id": "cat-it-zubehoer",
    "price": 116.67,
    "compare_at_price": 381.12,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 0.5,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/ubiquiti-pbe-5ac-gen2.jpg",
      "/images/products/ubiquiti-pbe-5ac-gen2-2.jpg",
      "/images/products/ubiquiti-pbe-5ac-gen2-3.jpg"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.456Z",
    "updated_at": "2026-08-24T11:53:59.456Z"
  },
  {
    "id": "prod-import-1787572439171-0085",
    "name": "Lenovo ThinkPad T14 Gen 2 11th Gen Core i7",
    "slug": "lenovo-thinkpad-t14-gen-2-11th-gen-core-i7",
    "description": "Das Lenovo ThinkPad T14 Gen 2 ist ein 14-Zoll-Laptop mit Intel Core i7 der 11. Generation, 16GB RAM und 512GB SSD.",
    "short_description": "Lenovo ThinkPad T14 Gen 2 11th Gen Core i7, 16GB RAM, 512GB SSD, 14-Zoll-Display.",
    "sku": "AMSI-9587",
    "brand_id": "b-lenovo",
    "brand_name": "Lenovo",
    "category_id": "cat-laptops-pcs",
    "price": 499,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 2.5,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/lenovo-thinkpad-t14-gen-2-11th-gen-core-i7.jpg",
      "/images/products/lenovo-thinkpad-t14-gen-2-11th-gen-core-i7-2.jpg",
      "/images/products/lenovo-thinkpad-t14-gen-2-11th-gen-core-i7-3.jpg",
      "/images/products/lenovo-thinkpad-t14-gen-2-11th-gen-core-i7-4.jpg",
      "/images/products/lenovo-thinkpad-t14-gen-2-11th-gen-core-i7-5.jpg"
    ],
    "specifications": [
      {
        "id": 1,
        "name": "Couleur",
        "taxonomy": "pa_couleur",
        "has_variations": true,
        "terms": [
          {
            "id": 26,
            "name": "Noir",
            "slug": "noir",
            "default": true
          }
        ]
      },
      {
        "id": 2,
        "name": "Capacité",
        "taxonomy": "pa_capacite",
        "has_variations": true,
        "terms": [
          {
            "id": 35,
            "name": "16 Go + 512 Go SSD",
            "slug": "16-go-512-go-ssd",
            "default": true
          }
        ]
      }
    ],
    "created_at": "2026-08-24T11:53:59.457Z",
    "updated_at": "2026-08-24T11:53:59.457Z"
  },
  {
    "id": "prod-import-1787572439171-0086",
    "name": "HP EliteBook 840 G8 11th Gen Core i7",
    "slug": "hp-elitebook-840-g8-11th-gen-core-i7",
    "description": "Das HP EliteBook 840 G8 ist ein 14-Zoll-Laptop mit Intel Core i7 der 11. Generation.",
    "short_description": "HP EliteBook 840 G8 11th Gen Core i7 - 14-Zoll-Laptop.",
    "sku": "AMSI-9579",
    "brand_id": "b-hp",
    "brand_name": "HP",
    "category_id": "cat-laptops-pcs",
    "price": 487.84,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 2.5,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/hp-elitebook-840-g8-11th-gen-core-i7.webp",
      "/images/products/hp-elitebook-840-g8-11th-gen-core-i7-2.jpg",
      "/images/products/hp-elitebook-840-g8-11th-gen-core-i7-3.webp"
    ],
    "specifications": [
      {
        "id": 1,
        "name": "Couleur",
        "taxonomy": "pa_couleur",
        "has_variations": true,
        "terms": [
          {
            "id": 24,
            "name": "Gris",
            "slug": "gris",
            "default": true
          }
        ]
      },
      {
        "id": 2,
        "name": "Capacité",
        "taxonomy": "pa_capacite",
        "has_variations": true,
        "terms": [
          {
            "id": 142,
            "name": "8 Go + 256 Go SSD",
            "slug": "8-go-256-go-ssd",
            "default": true
          },
          {
            "id": 36,
            "name": "8 Go + 512 Go SSD",
            "slug": "8-go-512-go-ssd",
            "default": false
          }
        ]
      }
    ],
    "created_at": "2026-08-24T11:53:59.457Z",
    "updated_at": "2026-08-24T11:53:59.457Z"
  },
  {
    "id": "prod-import-1787572439171-0087",
    "name": "HP EliteBook 840 G8 11th Gen Core i5",
    "slug": "hp-elitebook-840-g8-11th-gen-core-i5",
    "description": "Das HP EliteBook 840 G8 ist ein 14-Zoll-Laptop mit Intel Core i5 der 11. Generation.",
    "short_description": "HP EliteBook 840 G8 11th Gen Core i5 - 14-Zoll-Laptop.",
    "sku": "AMSI-9570",
    "brand_id": "b-hp",
    "brand_name": "HP",
    "category_id": "cat-laptops-pcs",
    "price": 369,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 2.5,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/hp-elitebook-840-g8-11th-gen-core-i5.jpg",
      "/images/products/hp-elitebook-840-g8-11th-gen-core-i5-2.jpg",
      "/images/products/hp-elitebook-840-g8-11th-gen-core-i5-3.jpg",
      "/images/products/hp-elitebook-840-g8-11th-gen-core-i5-4.jpg"
    ],
    "specifications": [
      {
        "id": 1,
        "name": "Couleur",
        "taxonomy": "pa_couleur",
        "has_variations": true,
        "terms": [
          {
            "id": 24,
            "name": "Gris",
            "slug": "gris",
            "default": true
          }
        ]
      },
      {
        "id": 2,
        "name": "Capacité",
        "taxonomy": "pa_capacite",
        "has_variations": true,
        "terms": [
          {
            "id": 142,
            "name": "8 Go + 256 Go SSD",
            "slug": "8-go-256-go-ssd",
            "default": true
          },
          {
            "id": 36,
            "name": "8 Go + 512 Go SSD",
            "slug": "8-go-512-go-ssd",
            "default": false
          }
        ]
      }
    ],
    "created_at": "2026-08-24T11:53:59.458Z",
    "updated_at": "2026-08-24T11:53:59.458Z"
  },
  {
    "id": "prod-import-1787572439171-0088",
    "name": "HP EliteBook 840 G7 10th Gen Core i7",
    "slug": "hp-elitebook-840-g7-10th-gen-core-i7",
    "description": "Das HP EliteBook 840 G7 ist ein 14-Zoll-Laptop mit Intel Core i7 der 10. Generation.",
    "short_description": "HP EliteBook 840 G7 10th Gen Core i7 - 14-Zoll-Laptop.",
    "sku": "AMSI-9566",
    "brand_id": "b-hp",
    "brand_name": "HP",
    "category_id": "cat-laptops-pcs",
    "price": 399,
    "compare_at_price": 503.08,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 2.5,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/hp-elitebook-840-g7-10th-gen-core-i7.jpg",
      "/images/products/hp-elitebook-840-g7-10th-gen-core-i7-2.jpg"
    ],
    "specifications": [
      {
        "id": 1,
        "name": "Couleur",
        "taxonomy": "pa_couleur",
        "has_variations": true,
        "terms": [
          {
            "id": 24,
            "name": "Gris",
            "slug": "gris",
            "default": true
          }
        ]
      },
      {
        "id": 2,
        "name": "Capacité",
        "taxonomy": "pa_capacite",
        "has_variations": true,
        "terms": [
          {
            "id": 142,
            "name": "8 Go + 256 Go SSD",
            "slug": "8-go-256-go-ssd",
            "default": true
          }
        ]
      }
    ],
    "created_at": "2026-08-24T11:53:59.458Z",
    "updated_at": "2026-08-24T11:53:59.458Z"
  },
  {
    "id": "prod-import-1787572439171-0089",
    "name": "HP EliteBook 840 G7 10th Gen Core i5",
    "slug": "hp-elitebook-840-g7-10th-gen-core-i5",
    "description": "Das HP EliteBook 840 G7 ist ein 14-Zoll-Laptop mit Intel Core i5 der 10. Generation.",
    "short_description": "HP EliteBook 840 G7 10th Gen Core i5 - 14-Zoll-Laptop.",
    "sku": "AMSI-9557",
    "brand_id": "b-hp",
    "brand_name": "HP",
    "category_id": "cat-laptops-pcs",
    "price": 349,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 2.5,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/hp-elitebook-840-g7-10th-gen-core-i5.jpg",
      "/images/products/hp-elitebook-840-g7-10th-gen-core-i5-2.jpg",
      "/images/products/hp-elitebook-840-g7-10th-gen-core-i5-3.jpg",
      "/images/products/hp-elitebook-840-g7-10th-gen-core-i5-4.jpg",
      "/images/products/hp-elitebook-840-g7-10th-gen-core-i5-5.jpg"
    ],
    "specifications": [
      {
        "id": 1,
        "name": "Couleur",
        "taxonomy": "pa_couleur",
        "has_variations": true,
        "terms": [
          {
            "id": 24,
            "name": "Gris",
            "slug": "gris",
            "default": true
          }
        ]
      },
      {
        "id": 2,
        "name": "Capacité",
        "taxonomy": "pa_capacite",
        "has_variations": true,
        "terms": [
          {
            "id": 142,
            "name": "8 Go + 256 Go SSD",
            "slug": "8-go-256-go-ssd",
            "default": true
          },
          {
            "id": 36,
            "name": "8 Go + 512 Go SSD",
            "slug": "8-go-512-go-ssd",
            "default": false
          }
        ]
      }
    ],
    "created_at": "2026-08-24T11:53:59.459Z",
    "updated_at": "2026-08-24T11:53:59.459Z"
  },
  {
    "id": "prod-import-1787572439171-0090",
    "name": "HP EliteBook 640 G7 10th Gen Core i5",
    "slug": "hp-elitebook-640-g7-10th-gen-core-i5",
    "description": "Das HP EliteBook 640 G7 ist ein 14-Zoll-Laptop mit Intel Core i5 der 10. Generation.",
    "short_description": "HP EliteBook 640 G7 10th Gen Core i5 - 14-Zoll-Laptop.",
    "sku": "AMSI-9550",
    "brand_id": "b-hp",
    "brand_name": "HP",
    "category_id": "cat-laptops-pcs",
    "price": 449.72,
    "compare_at_price": 472.59,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 2.5,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/hp-elitebook-640-g7-10th-gen-core-i5.png",
      "/images/products/hp-elitebook-640-g7-10th-gen-core-i5-2.png",
      "/images/products/hp-elitebook-640-g7-10th-gen-core-i5-3.png"
    ],
    "specifications": [
      {
        "id": 1,
        "name": "Couleur",
        "taxonomy": "pa_couleur",
        "has_variations": true,
        "terms": [
          {
            "id": 24,
            "name": "Gris",
            "slug": "gris",
            "default": true
          }
        ]
      },
      {
        "id": 2,
        "name": "Capacité",
        "taxonomy": "pa_capacite",
        "has_variations": true,
        "terms": [
          {
            "id": 142,
            "name": "8 Go + 256 Go SSD",
            "slug": "8-go-256-go-ssd",
            "default": true
          }
        ]
      }
    ],
    "created_at": "2026-08-24T11:53:59.459Z",
    "updated_at": "2026-08-24T11:53:59.459Z"
  },
  {
    "id": "prod-import-1787572439171-0091",
    "name": "HP EliteBook 840 G5 8th Gen Core i5",
    "slug": "hp-elitebook-840-g5-8th-gen-core-i5",
    "description": "Das HP EliteBook 840 G5 ist ein 14-Zoll-Laptop mit Intel Core i5 der 8. Generation.",
    "short_description": "HP EliteBook 840 G5 8th Gen Core i5 - 14-Zoll-Laptop.",
    "sku": "AMSI-9538",
    "brand_id": "b-hp",
    "brand_name": "HP",
    "category_id": "cat-laptops-pcs",
    "price": 219,
    "compare_at_price": 472.59,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": true,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 2.5,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/hp-elitebook-840-g5-8th-gen-core-i5.jpg",
      "/images/products/hp-elitebook-840-g5-8th-gen-core-i5-2.jpg",
      "/images/products/hp-elitebook-840-g5-8th-gen-core-i5-3.jpg",
      "/images/products/hp-elitebook-840-g5-8th-gen-core-i5-4.jpg"
    ],
    "specifications": [
      {
        "id": 1,
        "name": "Couleur",
        "taxonomy": "pa_couleur",
        "has_variations": true,
        "terms": [
          {
            "id": 24,
            "name": "Gris",
            "slug": "gris",
            "default": true
          }
        ]
      },
      {
        "id": 2,
        "name": "Capacité",
        "taxonomy": "pa_capacite",
        "has_variations": true,
        "terms": [
          {
            "id": 142,
            "name": "8 Go + 256 Go SSD",
            "slug": "8-go-256-go-ssd",
            "default": true
          }
        ]
      }
    ],
    "created_at": "2026-08-24T11:53:59.460Z",
    "updated_at": "2026-08-24T11:53:59.460Z"
  },
  {
    "id": "prod-import-1787572439171-0092",
    "name": "HP ProBook 440 G10 i5",
    "slug": "hp-probook-440-g10-i5",
    "description": "Das HP ProBook 440 G10 ist ein 14-Zoll-Business-Laptop mit Intel Core i5.",
    "short_description": "HP ProBook 440 G10 i5 - 14-Zoll-Business-Laptop.",
    "sku": "AMSI-9529",
    "brand_id": "b-hp",
    "brand_name": "HP",
    "category_id": "cat-laptops-pcs",
    "price": 884.93,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 2.5,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/hp-probook-440-g10-i5.png",
      "/images/products/hp-probook-440-g10-i5-2.png",
      "/images/products/hp-probook-440-g10-i5-3.png",
      "/images/products/hp-probook-440-g10-i5-4.png"
    ],
    "specifications": [
      {
        "id": 1,
        "name": "Couleur",
        "taxonomy": "pa_couleur",
        "has_variations": true,
        "terms": [
          {
            "id": 24,
            "name": "Gris",
            "slug": "gris",
            "default": true
          }
        ]
      },
      {
        "id": 2,
        "name": "Capacité",
        "taxonomy": "pa_capacite",
        "has_variations": true,
        "terms": [
          {
            "id": 35,
            "name": "16 Go + 512 Go SSD",
            "slug": "16-go-512-go-ssd",
            "default": false
          },
          {
            "id": 25,
            "name": "8 Go + 512 Go",
            "slug": "8-go-512-go",
            "default": true
          }
        ]
      }
    ],
    "created_at": "2026-08-24T11:53:59.460Z",
    "updated_at": "2026-08-24T11:53:59.460Z"
  },
  {
    "id": "prod-import-1787572439171-0093",
    "name": "MacBook Air M4 13,6 Zoll",
    "slug": "macbook-air-m4-136-pouces",
    "description": "Das MacBook Air M4 13,6 Zoll ist ein leichter und leistungsstärker Laptop mit Apple M4-Chip.",
    "short_description": "MacBook Air M4 13,6 Zoll - Leichter und leistungsstärker Laptop mit Apple M4-Chip.",
    "sku": "AMSI-9522",
    "brand_id": "b-apple",
    "brand_name": "Apple",
    "category_id": "cat-laptops-pcs",
    "price": 1295.82,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 2.5,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/macbook-air-m4-136-pouces.jpg",
      "/images/products/macbook-air-m4-136-pouces-2.jpg"
    ],
    "specifications": [
      {
        "id": 1,
        "name": "Couleur",
        "taxonomy": "pa_couleur",
        "has_variations": true,
        "terms": [
          {
            "id": 24,
            "name": "Gris",
            "slug": "gris",
            "default": true
          }
        ]
      },
      {
        "id": 2,
        "name": "Capacité",
        "taxonomy": "pa_capacite",
        "has_variations": true,
        "terms": [
          {
            "id": 98,
            "name": "16 GB + 256GB",
            "slug": "16-gb-256gb",
            "default": false
          },
          {
            "id": 35,
            "name": "16 Go + 512 Go SSD",
            "slug": "16-go-512-go-ssd",
            "default": true
          }
        ]
      }
    ],
    "created_at": "2026-08-24T11:53:59.462Z",
    "updated_at": "2026-08-24T11:53:59.462Z"
  },
  {
    "id": "prod-import-1787572439171-0094",
    "name": "MacBook Air M2 13 Zoll",
    "slug": "macbook-air-m2-13-pouces",
    "description": "Das MacBook Air M2 13 Zoll ist ein kompakter Laptop mit Apple M2-Chip.",
    "short_description": "MacBook Air M2 13 Zoll - Kompakter Laptop mit Apple M2-Chip.",
    "sku": "AMSI-9516",
    "brand_id": "b-apple",
    "brand_name": "Apple",
    "category_id": "cat-laptops-pcs",
    "price": 1129.15,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 2.5,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/macbook-air-m2-13-pouces.jpg"
    ],
    "specifications": [
      {
        "id": 1,
        "name": "Couleur",
        "taxonomy": "pa_couleur",
        "has_variations": true,
        "terms": [
          {
            "id": 24,
            "name": "Gris",
            "slug": "gris",
            "default": true
          }
        ]
      },
      {
        "id": 2,
        "name": "Capacité",
        "taxonomy": "pa_capacite",
        "has_variations": true,
        "terms": [
          {
            "id": 98,
            "name": "16 GB + 256GB",
            "slug": "16-gb-256gb",
            "default": true
          },
          {
            "id": 36,
            "name": "8 Go + 512 Go SSD",
            "slug": "8-go-512-go-ssd",
            "default": false
          }
        ]
      }
    ],
    "created_at": "2026-08-24T11:53:59.463Z",
    "updated_at": "2026-08-24T11:53:59.463Z"
  },
  {
    "id": "prod-import-1787572439171-0095",
    "name": "MacBook Air M3 15 Zoll",
    "slug": "macbook-air-m3-15-pouces",
    "description": "Das MacBook Air M3 15 Zoll ist ein großer und leistungsstärker Laptop mit Apple M3-Chip.",
    "short_description": "MacBook Air M3 15 Zoll - Großer und leistungsstärker Laptop mit Apple M3-Chip.",
    "sku": "AMSI-9507",
    "brand_id": "b-apple",
    "brand_name": "Apple",
    "category_id": "cat-laptops-pcs",
    "price": 1277,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 2.5,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/macbook-air-m3-15-pouces.jpg"
    ],
    "specifications": [
      {
        "id": 1,
        "name": "Couleur",
        "taxonomy": "pa_couleur",
        "has_variations": true,
        "terms": [
          {
            "id": 24,
            "name": "Gris",
            "slug": "gris",
            "default": true
          }
        ]
      },
      {
        "id": 2,
        "name": "Capacité",
        "taxonomy": "pa_capacite",
        "has_variations": true,
        "terms": [
          {
            "id": 98,
            "name": "16 GB + 256GB",
            "slug": "16-gb-256gb",
            "default": true
          },
          {
            "id": 142,
            "name": "8 Go + 256 Go SSD",
            "slug": "8-go-256-go-ssd",
            "default": false
          },
          {
            "id": 36,
            "name": "8 Go + 512 Go SSD",
            "slug": "8-go-512-go-ssd",
            "default": false
          }
        ]
      }
    ],
    "created_at": "2026-08-24T11:53:59.464Z",
    "updated_at": "2026-08-24T11:53:59.464Z"
  },
  {
    "id": "prod-import-1787572439171-0096",
    "name": "MacBook Pro M4 Max",
    "slug": "macbook-pro-m4-max",
    "description": "Das MacBook Pro M4 Max ist ein ultraschneller Laptop mit Apple M4 Max-Chip für professionelle Anwendungen.",
    "short_description": "MacBook Pro M4 Max - Ultraproduktiver Laptop mit Apple M4 Max-Chip.",
    "sku": "AMSI-9498",
    "brand_id": "b-apple",
    "brand_name": "Apple",
    "category_id": "cat-laptops-pcs",
    "price": 3353.88,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 2.5,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/macbook-pro-m4-max.jpg",
      "/images/products/macbook-pro-m4-max-2.jpg",
      "/images/products/macbook-pro-m4-max-3.jpg"
    ],
    "specifications": [
      {
        "id": 1,
        "name": "Couleur",
        "taxonomy": "pa_couleur",
        "has_variations": true,
        "terms": [
          {
            "id": 24,
            "name": "Gris",
            "slug": "gris",
            "default": true
          }
        ]
      },
      {
        "id": 2,
        "name": "Capacité",
        "taxonomy": "pa_capacite",
        "has_variations": true,
        "terms": [
          {
            "id": 140,
            "name": "36 GB + 1 TB 16 Pouces",
            "slug": "36-gb-1-tb-16-pouces",
            "default": true
          },
          {
            "id": 139,
            "name": "36 GB + 1TB 14 Pouces",
            "slug": "36-gb-1tb-14-pouces",
            "default": false
          }
        ]
      }
    ],
    "created_at": "2026-08-24T11:53:59.464Z",
    "updated_at": "2026-08-24T11:53:59.464Z"
  },
  {
    "id": "prod-import-1787572439171-0097",
    "name": "Epson CO-W01 Videoprojektor",
    "slug": "epson-co-w01-videoprojecteur",
    "description": "Der Epson CO-W01 ist ein kompakter Videoprojektor für Präsentationen und Unterhaltung.",
    "short_description": "Epson CO-W01 - Kompakter Videoprojektor für Präsentationen und Unterhaltung.",
    "sku": "AMSI-9489",
    "brand_id": "b-epson",
    "brand_name": "Epson",
    "category_id": "cat-it-zubehoer",
    "price": 434.48,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 2,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/epson-co-w01-videoprojecteur.jpg"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.465Z",
    "updated_at": "2026-08-24T11:53:59.465Z"
  },
  {
    "id": "prod-import-1787572439171-0098",
    "name": "Epson EB-X49",
    "slug": "epson-eb-x49",
    "description": "Der Epson EB-X49 ist ein XGA-Videoprojektor für Büros und Bildungseinrichtungen.",
    "short_description": "Epson EB-X49 - XGA-Videoprojektor für Büros und Schulen.",
    "sku": "AMSI-9471",
    "brand_id": "b-epson",
    "brand_name": "Epson",
    "category_id": "cat-it-zubehoer",
    "price": 495,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 2,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/epson-eb-x49.jpg",
      "/images/products/epson-eb-x49-2.jpg",
      "/images/products/epson-eb-x49-3.jpg",
      "/images/products/epson-eb-x49-4.jpg",
      "/images/products/epson-eb-x49-5.jpg"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.465Z",
    "updated_at": "2026-08-24T11:53:59.465Z"
  },
  {
    "id": "prod-import-1787572439171-0099",
    "name": "Epson EB-2250U Videoprojektor",
    "slug": "epson-eb-2250u-videoprojecteur",
    "description": "Der Epson EB-2250U ist ein WUXGA-Videoprojektor für große Räume und professionelle Präsentationen.",
    "short_description": "Epson EB-2250U - WUXGA-Videoprojektor für große Räume.",
    "sku": "AMSI-9463",
    "brand_id": "b-epson",
    "brand_name": "Epson",
    "category_id": "cat-it-zubehoer",
    "price": 1448.27,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 2,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/epson-eb-2250u-videoprojecteur.png",
      "/images/products/epson-eb-2250u-videoprojecteur-2.png",
      "/images/products/epson-eb-2250u-videoprojecteur-3.png",
      "/images/products/epson-eb-2250u-videoprojecteur-4.png"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.466Z",
    "updated_at": "2026-08-24T11:53:59.466Z"
  },
  {
    "id": "prod-import-1787572439171-0100",
    "name": "Laufband BH Milan",
    "slug": "tapis-de-course-bh-milan",
    "description": "Das Laufband BH Milan ist für ein vollständiges Training zu Hause ausgelegt und erreicht eine Geschwindigkeit von 18 km/h. Die Geschwindigkeit beginnt bei 1 km/h und lässt sich in 0,10-km/h-Schritten erhöhen, die elektrische Steigung bietet 9 % in 12 Stufen. Der bürstenlose Motor leistet 3 PS in der Spitze und 2 PS dauerhaft, die Lauffläche misst 140 x 50 cm und trägt bis zu 130 kg. Das dreifarbige LCD-Display bietet 36 voreingestellte Programme, 3 Benutzerprofile und ein HRC-Programm, per Bluetooth FTMS sind Zwift und Kinomap nutzbar. Dank Plug-and-Run ist kein Aufbau nötig, das Soft-Drop-System klappt das Laufband hydraulisch ab.",
    "short_description": "Das Laufband BH Milan bietet 18 km/h, 12 elektrische Steigungsstufen bis 9 %, eine 50 cm breite Lauffläche und einen 3-CV-Spitzenmotor für das Training zu Hause.",
    "sku": "6EN7Q5V",
    "brand_id": "b-bh",
    "brand_name": "BH",
    "category_id": "cat-laufbaender",
    "price": 899,
    "compare_at_price": 1599,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 80,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/tapis-de-course-bh-milan.webp",
      "/images/products/tapis-de-course-bh-milan-2.webp",
      "/images/products/tapis-de-course-bh-milan-3.webp",
      "/images/products/tapis-de-course-bh-milan-4.webp",
      "/images/products/tapis-de-course-bh-milan-5.webp",
      "/images/products/tapis-de-course-bh-milan-6.webp",
      "/images/products/tapis-de-course-bh-milan-7.jpg"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.466Z",
    "updated_at": "2026-08-24T11:53:59.466Z"
  },
  {
    "id": "prod-import-1787572439171-0101",
    "name": "Laufband Adidas T-24c mit Bluetooth",
    "slug": "tapis-de-course-adidas-t-24c-bluetooth",
    "description": "Das Laufband Adidas T-24c mit Bluetooth bietet ultrakompakte Leistung in einem einzigartigen Klappdesign, das sich platzsparend aufstellen lässt. Ohne Montage oder Werkzeug wird es einfach aus der Box genommen und aufgeklappt, danach ist es sofort einsatzbereit. Der 2-CV-Motor ermöglicht 1 bis 18 km/h, 12 Steigungsstufen und 36 voreingestellte Programme für alle Fitnessstufen. Die LED-Konsole liefert aktuelle Leistungsdaten, ein Drehregler steuert Tempo und Steigung, die Lauffläche misst 130 x 45 cm und trägt bis zu 110 kg. Über Bluetooth und die Adidas Console+ App sind Zwift, Kinomap und Peloton nutzbar.",
    "short_description": "Das Laufband Adidas T-24c mit Bluetooth ist besonders kompakt klappbar und bietet 1–18 km/h, 12 Steigungsstufen, 36 Programme und eine 130 x 45 cm Lauffläche.",
    "sku": "3517H57",
    "brand_id": "b-tapis",
    "brand_name": "Tapis",
    "category_id": "cat-laufbaender",
    "price": 999,
    "compare_at_price": 1200,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 80,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/tapis-de-course-adidas-t-24c-bluetooth.jpg",
      "/images/products/tapis-de-course-adidas-t-24c-bluetooth-2.webp",
      "/images/products/tapis-de-course-adidas-t-24c-bluetooth-3.webp",
      "/images/products/tapis-de-course-adidas-t-24c-bluetooth-4.webp",
      "/images/products/tapis-de-course-adidas-t-24c-bluetooth-5.webp",
      "/images/products/tapis-de-course-adidas-t-24c-bluetooth-6.webp",
      "/images/products/tapis-de-course-adidas-t-24c-bluetooth-7.webp",
      "/images/products/tapis-de-course-adidas-t-24c-bluetooth-8.webp",
      "/images/products/tapis-de-course-adidas-t-24c-bluetooth-9.webp",
      "/images/products/tapis-de-course-adidas-t-24c-bluetooth-10.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.467Z",
    "updated_at": "2026-08-24T11:53:59.467Z"
  },
  {
    "id": "prod-import-1787572439171-0102",
    "name": "Laufband BH RCM Pro TFT",
    "slug": "tapis-de-course-bh-rcm-pro-tft",
    "description": "Das Laufband BH RCM Pro TFT verbindet Technologie und Leistung für anspruchsvolle Nutzer und den semi-professionellen Einsatz. Der 3,5-hp-AC-Motor erreicht 0,8 bis 22 km/h und ermöglicht effektive Einheiten auf verschiedenen Intensitätsstufen. Der 16-Zoll-Touchscreen zeigt Multimedia-Inhalte wie Netflix, YouTube und Spotify und unterstützt die Bildschirmspiegelung. Zur Ausstattung gehören 25 voreingestellte Programme, 5 anpassbare Profile, 3 HRC-Programme sowie eine elektrische Steigung bis 15 %. Die Lauffläche misst 155 x 55 cm, das Gerät trägt bis zu 180 kg und ist für mehr als 20 Trainingsstunden pro Woche ausgelegt.",
    "short_description": "Das Laufband BH RCM Pro TFT verbindet 25 Programme und 5 eigene Profile mit einem 16-Zoll-Touchscreen für Netflix, YouTube und Spotify.",
    "sku": "TJCOMSV",
    "brand_id": "b-bh",
    "brand_name": "BH",
    "category_id": "cat-laufbaender",
    "price": 3090,
    "compare_at_price": 3490,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 80,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/tapis-de-course-bh-rcm-pro-tft.jpg",
      "/images/products/tapis-de-course-bh-rcm-pro-tft-2.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.468Z",
    "updated_at": "2026-08-24T11:53:59.468Z"
  },
  {
    "id": "prod-import-1787572439171-0103",
    "name": "Laufband BH RS300",
    "slug": "tapis-de-course-bh-rs300",
    "description": "Das Laufband BH RS300 ist ideal für das Training zu Hause und lässt sich dank Klappmechanismus platzsparend verstauen. Die elektrische Steigung bietet 15 Stufen bis 12 %, die Geschwindigkeit reicht von 1 bis 18 km/h. Das LCD-Display umfasst 8 voreingestellte Programme, 3 anpassbare Profile und 5 HRC-Programme, dazu gibt es eine Körperfettmessung. Über Bluetooth FTMS lassen sich Fitness-Apps wie Zwift und Kinomap nutzen, integrierte Lautsprecher spielen Musik vom Smartphone, MP3-Player oder Tablet. Die Lauffläche misst 125 x 48 cm, das Laufband trägt bis zu 120 kg und wiegt selbst 58,5 kg.",
    "short_description": "Das klappbare Laufband BH RS300 bietet 1–18 km/h, 15 Steigungsstufen bis 12 %, Bluetooth FTMS und eine 125 x 48 cm große Lauffläche.",
    "sku": "6Q3Q8C6",
    "brand_id": "b-bh",
    "brand_name": "BH",
    "category_id": "cat-laufbaender",
    "price": 999,
    "compare_at_price": 1299,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 80,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/tapis-de-course-bh-rs300.jpg",
      "/images/products/tapis-de-course-bh-rs300-2.webp",
      "/images/products/tapis-de-course-bh-rs300-3.webp",
      "/images/products/tapis-de-course-bh-rs300-4.webp",
      "/images/products/tapis-de-course-bh-rs300-5.webp",
      "/images/products/tapis-de-course-bh-rs300-6.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.469Z",
    "updated_at": "2026-08-24T11:53:59.469Z"
  },
  {
    "id": "prod-import-1787572439171-0104",
    "name": "Laufband BH Pioneer S1",
    "slug": "tapis-de-course-bh-pioneer-s1",
    "description": "Das Laufband BH Pioneer S1 ist der perfekte Einstieg für Anfänger, die mit einem kompletten und kompakten Trainingsgerät starten möchten. Der 2,75-CV-Motor ermöglicht eine Laufgeschwindigkeit von bis zu 16 km/h, sechs Elastomere dämpfen die Stöße für die Gelenke. Das Laufband lässt sich zusammenklappen und platzsparend verstauen, der Eco-Modus senkt den Stromverbrauch um bis zu 25 %. Das LED-Display bietet 3 Benutzerprofile und eine Körperfettmessung, angezeigt werden Distanz, Gesamtdistanz, Herzfrequenz und Zeit. Die Lauffläche misst 120 x 40 cm, das Gerät trägt bis zu 100 kg und bringt selbst 62 kg auf die Waage.",
    "short_description": "Das Laufband BH Pioneer S1 ist der kompakte Einstieg für Anfänger, mit 2,75-CV-Motor, 16 km/h und einer Lauffläche von 120 x 40 cm.",
    "sku": "ZLTVC4D",
    "brand_id": "b-bh",
    "brand_name": "BH",
    "category_id": "cat-laufbaender",
    "price": 499,
    "compare_at_price": 699,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 80,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/tapis-de-course-bh-pioneer-s1.jpg",
      "/images/products/tapis-de-course-bh-pioneer-s1-2.webp",
      "/images/products/tapis-de-course-bh-pioneer-s1-3.webp",
      "/images/products/tapis-de-course-bh-pioneer-s1-4.webp",
      "/images/products/tapis-de-course-bh-pioneer-s1-5.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.474Z",
    "updated_at": "2026-08-24T11:53:59.474Z"
  },
  {
    "id": "prod-import-1787572439171-0105",
    "name": "Laufband BH Runmill G669",
    "slug": "tapis-de-course-bh-runmill-g669",
    "description": "Das Laufband BH Runmill G669 ist ein motorloses Laufband für intensives Heimtraining mit mehr als 20 Stunden pro Woche. Ohne Motor gibt es keine Höchstgeschwindigkeit, das Tempo bestimmst du selbst über den Druck auf die Lauffläche. Sechs Widerstandsstufen und die 160 x 48 cm große Lauffläche aus Lamellen ermöglichen ruhiges, wartungsarmes Training. Der Rahmen und die Griffe bestehen aus Aluminium mit Polyurethan-Beschichtung, korrosionsbeständige Schrauben sorgen für Robustheit und Langlebigkeit. Ein 5-Zoll-LCD zeigt verschiedene Programme, der doppelte Handlauf und ein Hebel an der rechten Seite passen den Widerstand an, bis zu 180 kg sind zugelassen.",
    "short_description": "Das motorlose Laufband BH Runmill G669 ermöglicht unbegrenztes Tempo auf 160 x 48 cm Lauffläche und ist für intensives Heimtraining über 20 Stunden pro Woche ausgelegt.",
    "sku": "BDGFI4Z",
    "brand_id": "b-bh",
    "brand_name": "BH",
    "category_id": "cat-laufbaender",
    "price": 6250,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 80,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/tapis-de-course-bh-runmill-g669.jpg",
      "/images/products/tapis-de-course-bh-runmill-g669-2.webp",
      "/images/products/tapis-de-course-bh-runmill-g669-3.webp",
      "/images/products/tapis-de-course-bh-runmill-g669-4.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.475Z",
    "updated_at": "2026-08-24T11:53:59.475Z"
  },
  {
    "id": "prod-import-1787572439171-0106",
    "name": "Laufband BH Inertia G588 LED",
    "slug": "tapis-de-course-bh-inertia-g588-led",
    "description": "Das Laufband BH Inertia G588 LED aus der INERTIA-Reihe vereint die neuesten technologischen Verbesserungen mit einem überarbeiteten Design. Der 3,5-hp-Motor erreicht 22 km/h, die Steigung ist bis 15 % elektrisch verstellbar. Das 16-Zoll-LED-Display mit Punktmatrix zeigt den Trainingsverlauf und bietet 8 voreingestellte Profile, 20 Widerstandsstufen, HRC-, Benutzer- und Zufallsprogramme sowie 28 Sprachen. Die Easy-Toolbar am vorderen Handlauf umfasst Kontaktpuls-Sensoren, Ein-Finger-Tasten für Tempo und Steigung sowie einen Notstopp, dazu kommen USB-Anschluss und Audioeingang. Die Lauffläche misst 155 x 55 cm, das Gerät trägt bis zu 150 kg, wiegt 137 kg und misst 200 x 93 x 148 cm.",
    "short_description": "Das Laufband BH Inertia G588 LED bietet einen 3,5-hp-Motor, 0,8–22 km/h, 15 % Steigung und ein 16-Zoll-LED-Display mit 8 Profilen.",
    "sku": "X49K8FC",
    "brand_id": "b-bh",
    "brand_name": "BH",
    "category_id": "cat-laufbaender",
    "price": 4999,
    "compare_at_price": 5690,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 80,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/tapis-de-course-bh-inertia-g588-led.jpg",
      "/images/products/tapis-de-course-bh-inertia-g588-led-2.webp",
      "/images/products/tapis-de-course-bh-inertia-g588-led-3.webp",
      "/images/products/tapis-de-course-bh-inertia-g588-led-4.webp",
      "/images/products/tapis-de-course-bh-inertia-g588-led-5.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.475Z",
    "updated_at": "2026-08-24T11:53:59.475Z"
  },
  {
    "id": "prod-import-1787572439171-0107",
    "name": "Laufband BH RX9 G6174",
    "slug": "tapis-de-course-rx9-g6174",
    "description": "Das Laufband BH RX9 G6174 ist für intensive Trainingseinheiten ausgelegt und erreicht bis zu 22 km/h. Der Motor leistet 2,25 bis 4,0 hp, die elektrische Steigung reicht bis 15 Stufen, die Lauffläche misst 145 x 55 cm. Eine LED-Anzeige leuchtet grün im Stand und rot im Betrieb, das kabellose Laden hält Smartphone oder Tablet während des Trainings mit Strom. Über Bluetooth FTMS lassen sich Fitness-Apps wie Zwift und Kinomap verbinden, integrierte Lautsprecher spielen Musik vom gekoppelten Gerät. Das Laufband trägt bis zu 130 kg, wiegt 115 kg, ist klappbar und bietet 36 voreingestellte Programme, 3 HRC-Programme sowie eine Körperfettmessung.",
    "short_description": "Das Laufband BH RX9 G6174 bietet bis zu 22 km/h, 2,25–4,0 hp, 15 Steigungsstufen, kabelloses Laden und Bluetooth FTMS.",
    "sku": "764KXNC",
    "brand_id": "b-tapis",
    "brand_name": "Tapis",
    "category_id": "cat-laufbaender",
    "price": 2290,
    "compare_at_price": 2490,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 80,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/tapis-de-course-rx9-g6174.jpg",
      "/images/products/tapis-de-course-rx9-g6174-2.webp",
      "/images/products/tapis-de-course-rx9-g6174-3.webp",
      "/images/products/tapis-de-course-rx9-g6174-4.webp",
      "/images/products/tapis-de-course-rx9-g6174-5.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.476Z",
    "updated_at": "2026-08-24T11:53:59.476Z"
  },
  {
    "id": "prod-import-1787572439171-0108",
    "name": "Laufband BH Pioneer S3",
    "slug": "tapis-de-course-bh-pioneer-s3",
    "description": "Das Laufband BH Pioneer S3 ist ein klappbares Einsteigergerät für alle, die mit dem Laufen beginnen möchten. Der Motor leistet 2,5 PS in der Spitze und 1,25 PS dauerhaft, die Geschwindigkeit reicht von 1 bis 16 km/h. Die Lauffläche misst 130 x 41 cm und eignet sich für Gehen und leichtes Joggen, acht Elastomere dämpfen die Stöße. Das blaue LCD-Display bietet 12 voreingestellte Programme und eine Körperfettmessung, angezeigt werden Distanz, Zeit, Tempo, Kalorien, Puls und Schritte. Die mechanische Steigung hat 3 Positionen, das Laufband trägt bis zu 115 kg, wiegt 50 kg und lässt sich platzsparend zusammenklappen.",
    "short_description": "Das klappbare Laufband BH Pioneer S3 bietet 1–16 km/h, 12 Programme und eine 130 x 41 cm Lauffläche für Gehen und leichtes Joggen.",
    "sku": "PP6R78Z",
    "brand_id": "b-bh",
    "brand_name": "BH",
    "category_id": "cat-laufbaender",
    "price": 749,
    "compare_at_price": 949,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 80,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/tapis-de-course-bh-pioneer-s3.jpg",
      "/images/products/tapis-de-course-bh-pioneer-s3-2.webp",
      "/images/products/tapis-de-course-bh-pioneer-s3-3.webp",
      "/images/products/tapis-de-course-bh-pioneer-s3-4.webp",
      "/images/products/tapis-de-course-bh-pioneer-s3-5.webp",
      "/images/products/tapis-de-course-bh-pioneer-s3-6.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.476Z",
    "updated_at": "2026-08-24T11:53:59.476Z"
  },
  {
    "id": "prod-import-1787572439171-0109",
    "name": "Laufband BH i.Magna RC G6509I",
    "slug": "tapis-de-course-bh-imagna-rc-g6509i",
    "description": "Das Laufband BH i.Magna RC G6509I ist ideal für intensive Trainingseinheiten und verdankt seine Leistung einem Wechselstrommotor. Der 3,5-hp-AC-Motor ermöglicht 1 bis 22 km/h bei besonders leisem Lauf, die elektrische Steigung ist bis 15 % verstellbar. Die orthopädische Lauffläche misst 155 x 55 cm und reduziert den Aufprall auf die Fußsohle. Dank i.Concept mit Bluetooth 4.0 lassen sich virtuelle Einheiten über Fitness-Apps durchführen, das LED-Display mit Punktmatrix bietet 14 voreingestellte und 3 Benutzerprofile. Das Gerät ist für semi-professionelle Nutzung und gemeinschaftliche Aufstellung etwa in Hotels oder Schulungszentren ausgelegt, trägt bis zu 150 kg und wiegt 137 kg.",
    "short_description": "Das Laufband BH i.Magna RC G6509I ist mit 3,5-hp-AC-Motor, 1–22 km/h, 15 % Steigung und i.Concept für semi-professionellen Einsatz ausgelegt.",
    "sku": "NP39Z4S",
    "brand_id": "b-bh",
    "brand_name": "BH",
    "category_id": "cat-laufbaender",
    "price": 3490,
    "compare_at_price": 3790,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 80,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/tapis-de-course-bh-imagna-rc-g6509i.jpg",
      "/images/products/tapis-de-course-bh-imagna-rc-g6509i-2.webp",
      "/images/products/tapis-de-course-bh-imagna-rc-g6509i-3.webp",
      "/images/products/tapis-de-course-bh-imagna-rc-g6509i-4.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.477Z",
    "updated_at": "2026-08-24T11:53:59.477Z"
  },
  {
    "id": "prod-import-1787572439171-0110",
    "name": "Laufband BH Pioneer R1",
    "slug": "tapis-de-course-bh-pioneer-r1",
    "description": "Das Laufband BH Pioneer R1 ist für den regelmäßigen Einsatz zu Hause und 3 bis 7 Trainingsstunden pro Woche ausgelegt. Es erreicht 13 km/h, die Geschwindigkeit beginnt bei 1 km/h und steigt in 0,10-km/h-Schritten, die Lauffläche misst 125 x 45 cm. Der Motor leistet 2,0 PS in der Spitze und 1,0 PS dauerhaft und arbeitet mit Green-Power-Technologie, die mechanische Steigung bietet 2 Positionen mit 1 % und 4 %. Die Konsole mit 3 LED-Anzeigen und 12 voreingestellten Profilen zeigt Trainingsziele, eine Körperfettmessung ist ebenfalls vorhanden. Sechs Elastomere und das K-Dumper-Soft-Control-System dämpfen die Stöße, das Laufband trägt bis zu 100 kg und wiegt 62 kg.",
    "short_description": "Das Laufband BH Pioneer R1 ist für 3–7 Trainingsstunden pro Woche ausgelegt und bietet 13 km/h auf einer 125 x 45 cm Lauffläche.",
    "sku": "U5U87PQ",
    "brand_id": "b-bh",
    "brand_name": "BH",
    "category_id": "cat-laufbaender",
    "price": 599,
    "compare_at_price": 699,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 80,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/tapis-de-course-bh-pioneer-r1.jpg",
      "/images/products/tapis-de-course-bh-pioneer-r1-2.webp",
      "/images/products/tapis-de-course-bh-pioneer-r1-3.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.478Z",
    "updated_at": "2026-08-24T11:53:59.478Z"
  },
  {
    "id": "prod-import-1787572439171-0111",
    "name": "Laufband BH Pioneer Senior mit Handläufen",
    "slug": "tapis-de-course-pioneer-senior-mains-courantes",
    "description": "Das Laufband BH Pioneer Senior ist speziell für ältere Menschen entwickelt, die zu Hause bequem und sicher gehen möchten. Die seitlichen Sicherheitshandläufe bieten mehr Stabilität, der niedrige hintere Einstieg erleichtert auch Personen mit eingeschränkter Mobilität den Zugang. Der Motor leistet 2,0 hp in der Spitze und 1,0 hp dauerhaft, die Geschwindigkeit reicht von 1 bis 13 km/h, die Lauffläche misst 125 x 45 cm. Sechs Elastomere schützen Gelenke und Rücken, ein Sicherheitsschlüssel stoppt das Laufband jederzeit am Seilzug. Das Gerät bietet 12 voreingestellte Programme und eine Körperfettmessung, trägt bis zu 100 kg, wiegt 60 kg und ist zusammenklappbar.",
    "short_description": "Das Laufband BH Pioneer Senior mit Sicherheitshandläufen ist speziell für Senioren und Menschen mit eingeschränkter Mobilität entwickelt.",
    "sku": "8W2AHH9",
    "brand_id": "b-tapis",
    "brand_name": "Tapis",
    "category_id": "cat-laufbaender",
    "price": 699,
    "compare_at_price": 899,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 80,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/tapis-de-course-pioneer-senior-mains-courantes.jpg",
      "/images/products/tapis-de-course-pioneer-senior-mains-courantes-2.webp",
      "/images/products/tapis-de-course-pioneer-senior-mains-courantes-3.webp",
      "/images/products/tapis-de-course-pioneer-senior-mains-courantes-4.webp",
      "/images/products/tapis-de-course-pioneer-senior-mains-courantes-5.webp",
      "/images/products/tapis-de-course-pioneer-senior-mains-courantes-6.webp",
      "/images/products/tapis-de-course-pioneer-senior-mains-courantes-7.webp",
      "/images/products/tapis-de-course-pioneer-senior-mains-courantes-8.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.479Z",
    "updated_at": "2026-08-24T11:53:59.479Z"
  },
  {
    "id": "prod-import-1787572439171-0112",
    "name": "Laufband BH i.RC12 Schwarz",
    "slug": "tapis-de-course-irc12-noir",
    "description": "Das Laufband BH i.RC12 in Schwarz ist der ideale Begleiter für intensives Training und bietet dank stabilem Rahmen Profi-Eigenschaften für zu Hause. Der Motor leistet 4,5 hp in der Spitze und 3,0 hp dauerhaft, die Geschwindigkeit reicht von 1 bis 22 km/h, die elektrische Steigung von 0 bis 15. Die orthopädische Lauffläche misst 155 x 55 cm, das Smart-Konik-und-Flex-System dämpft Stöße in zwei Stufen und verringert das Verletzungsrisiko. Über i.Concept 3.0 mit FTMS sind Apps wie Zwift und Kinomap nutzbar, das LED-Display mit Punktmatrix bietet 14 voreingestellte und 3 Benutzerprofile sowie HRC- und Körperfettprogramme. Ausgelegt für semi-professionellen Einsatz über 20 Stunden pro Woche, trägt das Gerät bis zu 150 kg, wiegt 137 kg und ist nicht klappbar.",
    "short_description": "Das Laufband BH i.RC12 Schwarz bietet 1–22 km/h, 4,5 hp Spitzenleistung, 0–15 Steigung und eine 155 x 55 cm Lauffläche für intensives Training.",
    "sku": "C1E8MMY",
    "brand_id": "b-tapis",
    "brand_name": "Tapis",
    "category_id": "cat-laufbaender",
    "price": 2999,
    "compare_at_price": 3299,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 80,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/tapis-de-course-irc12-noir.jpg",
      "/images/products/tapis-de-course-irc12-noir-2.webp",
      "/images/products/tapis-de-course-irc12-noir-3.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.480Z",
    "updated_at": "2026-08-24T11:53:59.480Z"
  },
  {
    "id": "prod-import-1787572439171-0113",
    "name": "Bodytone Active Run 600 Smart Screen Laufband Grau",
    "slug": "tapis-de-course-bodytone-active-run-600-smart-screen-gris",
    "description": "Das Bodytone Active Run 600 Smart Screen ist ein vernetztes Laufband in Grau, das mit Apps wie Kinomap, Mybodytone, Volava und Zwift kompatibel ist. Die Dämpfungssysteme SHOCKS und REACT sorgen für ein komfortables Laufgefühl und reduzieren die Belastung der Gelenke. Mit automatischer Steigung von 0 bis 18 %, einer großzügigen Lauffläche von 140 x 55 cm und einem 3,8-PS-Gleichstrommotor erreicht es Geschwindigkeiten bis 20 km/h. Integrierte Herzfrequenzsensoren am Lenker, ein 16\"-TFT-Touchscreen sowie HD-Lautsprecher mit MP3- und USB-Anschluss runden das Training ab.",
    "short_description": "Smartes Laufband mit 16\"-TFT-Touchscreen, 0–18 % automatischer Steigung, 140 x 55 cm Lauffläche und 3,8-PS-Motor bis 20 km/h.",
    "sku": "RAV721F",
    "brand_id": "b-tapis",
    "brand_name": "Tapis",
    "category_id": "cat-laufbaender",
    "price": 1299,
    "compare_at_price": 1499,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 80,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/tapis-de-course-bodytone-active-run-600-smart-screen-gris.jpg",
      "/images/products/tapis-de-course-bodytone-active-run-600-smart-screen-gris-2.webp",
      "/images/products/tapis-de-course-bodytone-active-run-600-smart-screen-gris-3.webp",
      "/images/products/tapis-de-course-bodytone-active-run-600-smart-screen-gris-4.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.481Z",
    "updated_at": "2026-08-24T11:53:59.481Z"
  },
  {
    "id": "prod-import-1787572439171-0114",
    "name": "Adidas T-19 Laufband + Bluetooth",
    "slug": "tapis-de-course-adidas-t-19-bluetooth",
    "description": "Das Adidas T-19 ist ein Laufband mit einem leistungsstarken Motor (1,75 PS Dauerleistung, 3,5 PS Spitze), das Geschwindigkeiten von 0,5 bis 20 km/h und 15 Steigungsstufen bietet. Die große Lauffläche von 140 x 51 cm mit NRG-Dämpfung reduziert die Belastung empfindlicher Gelenke. Ein übersichtliches 8\"-LCD-Display zeigt alle wichtigen Trainingsdaten, während Bluetooth-Lautsprecher für guten Sound sorgen. Dank Kompatibilität mit Kinomap und Zwift sind interaktive Trainingseinheiten möglich, unterstützt durch 24 vorinstallierte Fitnessprogramme.",
    "short_description": "Robustes Laufband mit 3,5-PS-Spitzenmotor, bis 20 km/h, 15 Steigungsstufen und 140 x 51 cm Lauffläche mit NRG-Dämpfung.",
    "sku": "TTF62XD",
    "brand_id": "b-tapis",
    "brand_name": "Tapis",
    "category_id": "cat-laufbaender",
    "price": 1699,
    "compare_at_price": 1999,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 80,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/tapis-de-course-adidas-t-19-bluetooth.jpg",
      "/images/products/tapis-de-course-adidas-t-19-bluetooth-2.webp",
      "/images/products/tapis-de-course-adidas-t-19-bluetooth-3.webp",
      "/images/products/tapis-de-course-adidas-t-19-bluetooth-4.webp",
      "/images/products/tapis-de-course-adidas-t-19-bluetooth-5.webp",
      "/images/products/tapis-de-course-adidas-t-19-bluetooth-6.webp",
      "/images/products/tapis-de-course-adidas-t-19-bluetooth-7.webp",
      "/images/products/tapis-de-course-adidas-t-19-bluetooth-8.webp",
      "/images/products/tapis-de-course-adidas-t-19-bluetooth-9.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.482Z",
    "updated_at": "2026-08-24T11:53:59.482Z"
  },
  {
    "id": "prod-import-1787572439171-0115",
    "name": "Adidas T-19i Laufband + Bluetooth",
    "slug": "tapis-de-course-adidas-t-19i-bluetooth",
    "description": "Das Adidas T-19i ist ein Laufband mit 2,25-PS-Motor, das Geschwindigkeiten bis 18 km/h (11,2 mph) und 15 elektronische Steigungsstufen bietet. Die integrierte NRG-Dämpfungstechnologie in der Lauffläche mildert Aufprallkräfte und entlastet empfindliche Gelenke. Mit 24 vorinstallierten Fitnessprogrammen, 3 benutzerdefinierten Workouts und 3 Zielvorgaben bietet es vielfältige Trainingsmöglichkeiten. Ein 6-fach LED-Display zeigt Geschwindigkeit, Zeit, Distanz, Kalorien, Puls und Steigung an, und die Kompatibilität mit Zwift und Kinomap ermöglicht vernetzte Trainingserlebnisse über Smartphone oder Tablet.",
    "short_description": "Laufband mit 2,25-PS-Motor, bis 18 km/h, 15 elektronischen Steigungsstufen und NRG-Dämpfung für gelenkschonendes Training.",
    "sku": "TGVJ17C",
    "brand_id": "b-tapis",
    "brand_name": "Tapis",
    "category_id": "cat-laufbaender",
    "price": 1699,
    "compare_at_price": 1999,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 80,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/tapis-de-course-adidas-t-19i-bluetooth.jpg",
      "/images/products/tapis-de-course-adidas-t-19i-bluetooth-2.webp",
      "/images/products/tapis-de-course-adidas-t-19i-bluetooth-3.webp",
      "/images/products/tapis-de-course-adidas-t-19i-bluetooth-4.webp",
      "/images/products/tapis-de-course-adidas-t-19i-bluetooth-5.webp",
      "/images/products/tapis-de-course-adidas-t-19i-bluetooth-6.webp",
      "/images/products/tapis-de-course-adidas-t-19i-bluetooth-7.webp",
      "/images/products/tapis-de-course-adidas-t-19i-bluetooth-8.webp",
      "/images/products/tapis-de-course-adidas-t-19i-bluetooth-9.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.482Z",
    "updated_at": "2026-08-24T11:53:59.482Z"
  },
  {
    "id": "prod-import-1787572439171-0116",
    "name": "Adidas T-23 Laufband + Bluetooth",
    "slug": "tapis-de-course-adidas-t-23-bluetooth",
    "description": "Das Adidas T-23 ist ein Laufband für anspruchsvolles Cardiotraining zu Hause mit einem bürstenlosen 4,5-PS-Spitzenmotor (2,5 PS Dauerleistung) für leise und energieeffiziente Leistung. Es bietet eine Geschwindigkeit von 1 bis 20 km/h (0,6–12,4 mph), 15 elektronische Steigungsstufen und eine großzügige Lauffläche von 150 x 52 cm mit NRG-Dämpfung. Bluetooth-Lautsprecher liefern hochwertigen Sound, während die Kompatibilität mit Kinomap und Zwift interaktive Workouts ermöglicht. Ein Brustgurt-Empfänger ist nicht im Lieferumfang enthalten.",
    "short_description": "Leistungsstarkes Laufband mit 4,5-PS-Spitzenmotor, 1–20 km/h, 15 Steigungsstufen und 150 x 52 cm Lauffläche mit NRG-Dämpfung.",
    "sku": "6YO6O54",
    "brand_id": "b-tapis",
    "brand_name": "Tapis",
    "category_id": "cat-laufbaender",
    "price": 1699,
    "compare_at_price": 1999,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 80,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/tapis-de-course-adidas-t-23-bluetooth.jpg",
      "/images/products/tapis-de-course-adidas-t-23-bluetooth-2.webp",
      "/images/products/tapis-de-course-adidas-t-23-bluetooth-3.webp",
      "/images/products/tapis-de-course-adidas-t-23-bluetooth-4.webp",
      "/images/products/tapis-de-course-adidas-t-23-bluetooth-5.webp",
      "/images/products/tapis-de-course-adidas-t-23-bluetooth-6.webp",
      "/images/products/tapis-de-course-adidas-t-23-bluetooth-7.webp",
      "/images/products/tapis-de-course-adidas-t-23-bluetooth-8.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.483Z",
    "updated_at": "2026-08-24T11:53:59.483Z"
  },
  {
    "id": "prod-import-1787572439171-0117",
    "name": "Life Fitness F3 Go klappbares Laufband",
    "slug": "tapis-de-course-pliable-life-fitness-f3-go",
    "description": "Das Life Fitness F3 Go ist ein klappbares Laufband mit klaren Linien und Kontaktherzfrequenzsensoren an den Griffen. Das patentierte FlexDeck-Stoßdämpfungssystem reduziert die Gelenkbelastung um nahezu 30 % im Vergleich zu herkömmlichen Laufbändern. Die einfache Bedienung mit ergonomischen Bedienelementen und die GoSystem-Schnellstartfunktion merken sich bevorzugte Geh-, Jogging- und Laufgeschwindigkeiten sowie drei Steigungspositionen. Hochwertige Komponenten sorgen für eine lange Lebensdauer auch bei anspruchsvoller Nutzung.",
    "short_description": "Klappbares Laufband mit FlexDeck-Dämpfung, Kontaktherzfrequenzsensoren und GoSystem-Schnellstart für effizientes Heimtraining.",
    "sku": "IR27DNN",
    "brand_id": "b-life-fitness",
    "brand_name": "Life Fitness",
    "category_id": "cat-laufbaender",
    "price": 2899,
    "compare_at_price": 3245,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 80,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/tapis-de-course-pliable-life-fitness-f3-go.jpg",
      "/images/products/tapis-de-course-pliable-life-fitness-f3-go-2.webp",
      "/images/products/tapis-de-course-pliable-life-fitness-f3-go-3.webp",
      "/images/products/tapis-de-course-pliable-life-fitness-f3-go-4.webp",
      "/images/products/tapis-de-course-pliable-life-fitness-f3-go-5.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.484Z",
    "updated_at": "2026-08-24T11:53:59.484Z"
  },
  {
    "id": "prod-import-1787572439171-0118",
    "name": "Finnlo Performance Laufband mit 10,1\" TFT-Touchscreen",
    "slug": "tapis-de-course-finnlo-performance-101-tft",
    "description": "Das Finnlo Performance 10.1\" TFT ist ein komfortables Laufband mit neigbarem 10,1\"-TFT-Touchscreen und 10 vorinstallierten Programmen. Es bietet eine Steigung von bis zu 12 %, Geschwindigkeiten von 1 bis 22 km/h und eine großzügige Lauffläche von 55 x 152 cm für lange Schritte. Der verstellbare Tablet-Halter ermöglicht Unterhaltung während des Trainings, während die Konsole mit den Trainingsdaten sichtbar bleibt. Die Herzfrequenzmessung erfolgt über EKG-Handsensoren oder optional über einen Bluetooth-Smart-/5-kHz-Brustgurt.",
    "short_description": "Laufband mit 10,1\"-TFT-Touchscreen, 0–12 % Steigung, 1–22 km/h und 55 x 152 cm Lauffläche für komfortables Training.",
    "sku": "16CIG9W",
    "brand_id": "b-tapis",
    "brand_name": "Tapis",
    "category_id": "cat-laufbaender",
    "price": 3499,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 80,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/tapis-de-course-finnlo-performance-101-tft.jpg",
      "/images/products/tapis-de-course-finnlo-performance-101-tft-2.webp",
      "/images/products/tapis-de-course-finnlo-performance-101-tft-3.webp",
      "/images/products/tapis-de-course-finnlo-performance-101-tft-4.webp",
      "/images/products/tapis-de-course-finnlo-performance-101-tft-5.webp",
      "/images/products/tapis-de-course-finnlo-performance-101-tft-6.webp",
      "/images/products/tapis-de-course-finnlo-performance-101-tft-7.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.484Z",
    "updated_at": "2026-08-24T11:53:59.484Z"
  },
  {
    "id": "prod-import-1787572439171-0119",
    "name": "Bodytone Active Run 500 Smart Laufband Grau",
    "slug": "bodytone-active-run-500-smart-gris",
    "description": "Das Bodytone Active Run 500 Smart in Grau ist ein robustes, vernetztes Laufband, das sich mit virtuellen Simulatoren wie Zwift, Kinomap, MyBodytone oder Volava synchronisieren lässt. Dabei regeln sich Steigung und Intensität automatisch passend zum gewählten Streckenprofil. Die Dämpfungssysteme SHOCKS und REACT passen sich dem Laufstil an und schonen die Gelenke, während die automatische Steigung von 0 bis 18 % vielseitige Trainings ermöglicht. Eine übersichtliche Konsole mit Tastenfeld erlaubt schnellen Zugriff auf Start/Stopp, voreingestellte Geschwindigkeiten, Steigung und Lautstärke.",
    "short_description": "Smartes Laufband mit automatischer Steigung 0–18 %, doppelter Dämpfung und App-Anbindung an Zwift, Kinomap und MyBodytone.",
    "sku": "TEBP6VT",
    "brand_id": "b-bodytone",
    "brand_name": "Bodytone",
    "category_id": "cat-laufbaender",
    "price": 599,
    "compare_at_price": 799,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 80,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/bodytone-active-run-500-smart-gris.jpg",
      "/images/products/bodytone-active-run-500-smart-gris-2.webp",
      "/images/products/bodytone-active-run-500-smart-gris-3.webp",
      "/images/products/bodytone-active-run-500-smart-gris-4.webp",
      "/images/products/bodytone-active-run-500-smart-gris-5.webp",
      "/images/products/bodytone-active-run-500-smart-gris-6.webp",
      "/images/products/bodytone-active-run-500-smart-gris-7.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.485Z",
    "updated_at": "2026-08-24T11:53:59.485Z"
  },
  {
    "id": "prod-import-1787572439171-0120",
    "name": "Bodytone ZROT4 semiprofessionelles Curve-Laufband",
    "slug": "bodytone-semi-professionnel-curve-zrot4",
    "description": "Das Bodytone ZROT4 ist ein semiprofessionelles Curve-Laufband für anspruchsvolle Privatanwender sowie kleine Fitnessräume in Unternehmen, Wohnanlagen, Hotels, Physiotherapiezentren und Sportvereinen. Es wird allein durch die Energie des Nutzers angetrieben, benötigt keinen Strom und hat keine vorgegebene Höchstgeschwindigkeit, sodass Tempo und Intensität jederzeit frei gewählt werden können. Der integrierte Magnetwiderstand erhöht die Trainingsintensität zusätzlich. Die LCD-Konsole mit Tastenfeld zeigt Trainingsdaten wie Zeit, Distanz, Kalorien, Geschwindigkeit, Herzfrequenz, Pace (min/km) und Leistung (Watt) an.",
    "short_description": "Semiprofessionelles, motorloses Curve-Laufband mit Magnetwiderstand und LCD-Konsole für intensive, eigenenergiegetriebene Workouts.",
    "sku": "D8JIOUH",
    "brand_id": "b-bodytone",
    "brand_name": "Bodytone",
    "category_id": "cat-laufbaender",
    "price": 999,
    "compare_at_price": 1249,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 80,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/bodytone-semi-professionnel-curve-zrot4.jpg",
      "/images/products/bodytone-semi-professionnel-curve-zrot4-2.webp",
      "/images/products/bodytone-semi-professionnel-curve-zrot4-3.webp",
      "/images/products/bodytone-semi-professionnel-curve-zrot4-4.webp",
      "/images/products/bodytone-semi-professionnel-curve-zrot4-5.webp",
      "/images/products/bodytone-semi-professionnel-curve-zrot4-6.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.486Z",
    "updated_at": "2026-08-24T11:53:59.486Z"
  },
  {
    "id": "prod-import-1787572439171-0121",
    "name": "Bodytone Active Run 400 Laufband Grau",
    "slug": "tapis-de-course-bodytone-active-run-400-gris",
    "description": "Das Bodytone Active Run 400 in Grau ist ein vernetztes Laufband, das mit Kinomap, MyBodytone, Volava und Zwift kompatibel ist und Trainingsdaten übersichtlich auf dem Display anzeigt. Das SA-Mode-Luftkissensystem sorgt für ein angenehmes Laufgefühl und eine weichere, gelenkschonendere Abrollbewegung. Mit automatischer Steigung von 0 bis 12,4 % und einem 2,2-PS-Gleichstrommotor erreicht es Geschwindigkeiten bis 16 km/h. Herzfrequenzsensoren und Schnellbedientasten an den Griffen sowie integrierte HD-Lautsprecher mit MP3-Anschluss ergänzen die Ausstattung.",
    "short_description": "Vernetztes Laufband in Grau mit 0–12,4 % Steigung, 2,2-PS-Motor bis 16 km/h und App-Anbindung an Kinomap, MyBodytone, Volava und Zwift.",
    "sku": "328JYT4",
    "brand_id": "b-tapis",
    "brand_name": "Tapis",
    "category_id": "cat-laufbaender",
    "price": 499,
    "compare_at_price": 599,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 80,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/tapis-de-course-bodytone-active-run-400-gris.jpg",
      "/images/products/tapis-de-course-bodytone-active-run-400-gris-2.webp",
      "/images/products/tapis-de-course-bodytone-active-run-400-gris-3.webp",
      "/images/products/tapis-de-course-bodytone-active-run-400-gris-4.webp",
      "/images/products/tapis-de-course-bodytone-active-run-400-gris-5.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.486Z",
    "updated_at": "2026-08-24T11:53:59.486Z"
  },
  {
    "id": "prod-import-1787572439171-0122",
    "name": "Bodytone EVOT4 Laufband",
    "slug": "tapis-de-course-bodytone-evot4",
    "description": "Das Bodytone EVOT4 ist ein Laufband der TEAM-Linie, ideal für Hotels, Wohnanlagen oder Spas sowie anspruchsvolle Privatanwender. Sein leistungsstarker und leiser 4-PS-AC-Profimotor (bis 5 PS Spitze) ermöglicht Geschwindigkeiten bis 20 km/h. Die 55 cm breite Lauffläche mit REACT-Technologie und doppelter Dämpfung bietet komfortablen Halt, auch bei intensiven und langen Einheiten. Die Konsole mit vier weißen LED-Fenstern zeigt Zeit, Geschwindigkeit, Steigung, Distanz, Schritte, Kalorien und Puls an und unterstützt Bluetooth sowie die Verbindung mit Smartphones und Tablets.",
    "short_description": "Semiprofessionelles Laufband der TEAM-Linie mit 4-PS-AC-Motor, bis 20 km/h, 55 cm Lauffläche und REACT-Dämpfung.",
    "sku": "E17ANC9",
    "brand_id": "b-tapis",
    "brand_name": "Tapis",
    "category_id": "cat-laufbaender",
    "price": 2099,
    "compare_at_price": 2399,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 80,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/tapis-de-course-bodytone-evot4.jpg",
      "/images/products/tapis-de-course-bodytone-evot4-2.webp",
      "/images/products/tapis-de-course-bodytone-evot4-3.webp",
      "/images/products/tapis-de-course-bodytone-evot4-4.webp",
      "/images/products/tapis-de-course-bodytone-evot4-5.webp",
      "/images/products/tapis-de-course-bodytone-evot4-6.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.487Z",
    "updated_at": "2026-08-24T11:53:59.487Z"
  },
  {
    "id": "prod-import-1787572439171-0123",
    "name": "NordicTrack Commercial 2450 Laufband",
    "slug": "tapis-de-course-nordictrack-commercial-2450",
    "description": "Das NordicTrack Commercial 2450 (2024) ist ein beliebtes Premium-Laufband mit 22\" neig- und drehbarem HD-Touchscreen für immersive iFIT-Workouts. Es bietet eine Geschwindigkeit von 0 bis 19 km/h, eine Steigung von 12 % sowie ein Gefälle von -3 % und lässt sich dank SpaceSaver-Technologie platzsparend zusammenklappen. Mit iFIT passen SmartAdjust und AutoAdjust Geschwindigkeit und Steigung automatisch an das Trainingsniveau an, während ActivePulse (separat erhältlich) die Intensität steuert. Der iFIT-Zugang bietet Tausende geführte Trainings vom HIIT bis zum Yoga und verfolgt Fortschritte wie Kalorien und Herzfrequenz.",
    "short_description": "Premium-Laufband mit 22\" neig- und drehbarem HD-Touchscreen, 12 % Steigung bis -3 % Gefälle und 0–19 km/h.",
    "sku": "G13PRBC",
    "brand_id": "b-nordictrack",
    "brand_name": "NordicTrack",
    "category_id": "cat-laufbaender",
    "price": 3245,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 80,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/tapis-de-course-nordictrack-commercial-2450.jpg",
      "/images/products/tapis-de-course-nordictrack-commercial-2450-2.webp",
      "/images/products/tapis-de-course-nordictrack-commercial-2450-3.webp",
      "/images/products/tapis-de-course-nordictrack-commercial-2450-4.webp",
      "/images/products/tapis-de-course-nordictrack-commercial-2450-5.webp",
      "/images/products/tapis-de-course-nordictrack-commercial-2450-6.webp",
      "/images/products/tapis-de-course-nordictrack-commercial-2450-7.webp",
      "/images/products/tapis-de-course-nordictrack-commercial-2450-8.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.487Z",
    "updated_at": "2026-08-24T11:53:59.487Z"
  },
  {
    "id": "prod-import-1787572439171-0124",
    "name": "Life Fitness T3 Go Laufband",
    "slug": "tapis-de-course-life-fitness-t3-go",
    "description": "Das Life Fitness T3 Go ist ein langlebiges Laufband für zu Hause, das elegantes Design mit robuster Bauweise verbindet. Die intuitive Go-Konsole ermöglicht einen schnellen Trainingsstart und bietet 2 Benutzerprofile mit je 1 individuellem Programm. Insgesamt stehen 13 Trainingsroutinen zur Verfügung, darunter klassische Programme wie Manual, Random und Hill sowie fortgeschrittene Workouts wie EZ Endurance. Zur Ausstattung gehören ein drahtloser Herzfrequenz-Brustgurt, ein Energiesparmodus und ein blau-weißes LCD-Display (10 x 15 cm) mit Hinweisbereich.",
    "short_description": "Elegantes Heim-Laufband mit Go-Konsole, 13 Trainingsprogrammen, drahtlosem Herzfrequenz-Brustgurt und Energiesparmodus.",
    "sku": "44R33U1",
    "brand_id": "b-life-fitness",
    "brand_name": "Life Fitness",
    "category_id": "cat-laufbaender",
    "price": 2399,
    "compare_at_price": 2599,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 80,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/tapis-de-course-life-fitness-t3-go.jpg",
      "/images/products/tapis-de-course-life-fitness-t3-go-2.webp",
      "/images/products/tapis-de-course-life-fitness-t3-go-3.webp",
      "/images/products/tapis-de-course-life-fitness-t3-go-4.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.488Z",
    "updated_at": "2026-08-24T11:53:59.488Z"
  },
  {
    "id": "prod-import-1787572439171-0125",
    "name": "Life Fitness F3 Track+ klappbares Laufband",
    "slug": "tapis-de-course-life-fitness-f3-track",
    "description": "Das Life Fitness F3 Track+ ist ein klappbares Laufband, das die Stabilität eines festen Geräts mit platzsparender Flexibilität kombiniert. Das patentierte FlexDeck-Stoßdämpfungssystem reduziert die Gelenkbelastung um nahezu 30 %. Die Track-Connect-Konsole mit ergonomischer Bedienung und GoSystem-Schnellstart speichert Lieblingsworkouts für den Start per Knopfdruck. Ein integrierter Lesehalter, ein doppelter Getränkehalter und eine praktische Ablagefläche machen das Training zu Hause besonders komfortabel.",
    "short_description": "Klappbares Laufband mit FlexDeck-Dämpfung, Track-Connect-Konsole und GoSystem-Schnellstart für platzsparendes Heimtraining.",
    "sku": "7TH6NHR",
    "brand_id": "b-life-fitness",
    "brand_name": "Life Fitness",
    "category_id": "cat-laufbaender",
    "price": 3800,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 80,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/tapis-de-course-life-fitness-f3-track.jpg",
      "/images/products/tapis-de-course-life-fitness-f3-track-2.webp",
      "/images/products/tapis-de-course-life-fitness-f3-track-3.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.488Z",
    "updated_at": "2026-08-24T11:53:59.488Z"
  },
  {
    "id": "prod-import-1787572439171-0126",
    "name": "Life Fitness T3 Track+ Laufband",
    "slug": "tapis-de-course-life-fitness-t3-track",
    "description": "Das Life Fitness T3 Track+ ist ein semiprofessionelles Laufband mit Track-Connect-Konsole für leistungsorientiertes Training zu Hause. Es erreicht eine Spitzengeschwindigkeit von 20 km/h und bietet eine Steigung von bis zu 15 %. Das FlexDeck-Dämpfungssystem sorgt für ein gelenkschonendes Laufgefühl auf einer großen, komfortablen Lauffläche. Die Track-Connect-Konsole mit zweigeteilter Entertainment-Zone, Kompressionshalterung für Smartphones und Tablets sowie drahtloser Nahbereichsverbindung unterstützt motivierende, vernetzte Trainingseinheiten.",
    "short_description": "Leistungsstarkes Laufband mit Track-Connect-Konsole, bis 20 km/h, 15 % Steigung und gelenkschonendem FlexDeck-System.",
    "sku": "F95SQ95",
    "brand_id": "b-life-fitness",
    "brand_name": "Life Fitness",
    "category_id": "cat-laufbaender",
    "price": 3899,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 80,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/tapis-de-course-life-fitness-t3-track.jpg",
      "/images/products/tapis-de-course-life-fitness-t3-track-2.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.489Z",
    "updated_at": "2026-08-24T11:53:59.489Z"
  },
  {
    "id": "prod-import-1787572439171-0127",
    "name": "ProForm Trainer 9.0 Laufband",
    "slug": "tapis-de-course-proform-trainer-90",
    "description": "Das ProForm Trainer 9.0 ist ein klappbares Laufband für das Heimtraining mit einem 7\"-HD-Touchscreen und iFIT-Kompatibilität für geführte Workouts weltweit. Es bietet Geschwindigkeiten von 0 bis 16 km/h (0–10 mph) in feinen Schritten sowie eine Steigung von 0 bis 10 %, die sich über QuickSpeed-Tasten schnell anpassen lassen. Das ProShox-Dämpfungssystem sorgt für eine weichere Landung und schnellere Erholung. Über iFIT können Trainer Geschwindigkeit und Steigung automatisch steuern, während vorinstallierte Programme zusätzlichen Trainingskomfort bieten.",
    "short_description": "Klappbares Laufband mit 7\"-HD-Touchscreen, iFIT-Kompatibilität, 0–16 km/h, 0–10 % Steigung und ProShox-Dämpfung.",
    "sku": "A1937RR",
    "brand_id": "b-proform",
    "brand_name": "ProForm",
    "category_id": "cat-laufbaender",
    "price": 1299,
    "compare_at_price": 1599,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 80,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/tapis-de-course-proform-trainer-90.jpg",
      "/images/products/tapis-de-course-proform-trainer-90-2.webp",
      "/images/products/tapis-de-course-proform-trainer-90-3.webp",
      "/images/products/tapis-de-course-proform-trainer-90-4.webp",
      "/images/products/tapis-de-course-proform-trainer-90-5.webp",
      "/images/products/tapis-de-course-proform-trainer-90-6.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.489Z",
    "updated_at": "2026-08-24T11:53:59.489Z"
  },
  {
    "id": "prod-import-1787572439171-0128",
    "name": "NordicTrack T Series 7 Laufband",
    "slug": "tapis-de-course-nordictrack-t-series-7",
    "description": "Das NordicTrack T Series 7 ist ein kompaktes Laufband, das zusammen mit einem iFIT-TRAIN-Abonnement personalisierte, freihändige Workouts ermöglicht. iFIT verfolgt die Leistung und passt automatisch die Geschwindigkeit von 0 bis 16 km/h sowie die Steigung von 0 bis 10 % an. Die SelectFlex-Dämpfung lässt sich anpassen, um Aufprallkräfte zu absorbieren und das Gehen oder Laufen komfortabler zu machen. Ein Gerätehalter bietet optimale Sicht auf Smartphone oder Tablet für den Zugriff auf Tausende geführte iFIT-Workouts; ein Tablet ist nicht im Lieferumfang enthalten.",
    "short_description": "Kompaktes Laufband mit iFIT TRAIN, 0–16 km/h, 0–10 % Steigung und SelectFlex-Dämpfung für individuelles Training.",
    "sku": "D11FIZR",
    "brand_id": "b-nordictrack",
    "brand_name": "NordicTrack",
    "category_id": "cat-laufbaender",
    "price": 899,
    "compare_at_price": 1099,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 80,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/tapis-de-course-nordictrack-t-series-7.jpg",
      "/images/products/tapis-de-course-nordictrack-t-series-7-2.webp",
      "/images/products/tapis-de-course-nordictrack-t-series-7-3.webp",
      "/images/products/tapis-de-course-nordictrack-t-series-7-4.webp",
      "/images/products/tapis-de-course-nordictrack-t-series-7-5.webp",
      "/images/products/tapis-de-course-nordictrack-t-series-7-6.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.489Z",
    "updated_at": "2026-08-24T11:53:59.489Z"
  },
  {
    "id": "prod-import-1787572439171-0129",
    "name": "NordicTrack T Series 5 Laufband",
    "slug": "tapis-de-course-nordictrack-t-series-5",
    "description": "Das NordicTrack T Series 5 ist ein kompaktes Laufband, das mit einem iFIT-TRAIN-Abonnement smarte, personalisierte Trainingseinheiten bietet. iFIT passt Geschwindigkeit (0–16 km/h) und Steigung (0–10 %) automatisch an die Leistung des Nutzers an. Die KeyFlex-Dämpfung unterstützt eine komfortable Abfederung beim Gehen und Laufen. Mit dem integrierten Gerätehalter für Smartphone oder Tablet stehen Tausende geführte iFIT-Workouts jederzeit in optimaler Sichtposition zur Verfügung.",
    "short_description": "Kompaktes Laufband mit iFIT TRAIN, 0–16 km/h, 0–10 % Steigung und KeyFlex-Dämpfung für komfortables Heimtraining.",
    "sku": "J5L42FC",
    "brand_id": "b-nordictrack",
    "brand_name": "NordicTrack",
    "category_id": "cat-laufbaender",
    "price": 599,
    "compare_at_price": 899,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 80,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/tapis-de-course-nordictrack-t-series-5.jpg",
      "/images/products/tapis-de-course-nordictrack-t-series-5-2.webp",
      "/images/products/tapis-de-course-nordictrack-t-series-5-3.webp",
      "/images/products/tapis-de-course-nordictrack-t-series-5-4.webp",
      "/images/products/tapis-de-course-nordictrack-t-series-5-5.webp",
      "/images/products/tapis-de-course-nordictrack-t-series-5-6.webp",
      "/images/products/tapis-de-course-nordictrack-t-series-5-7.webp",
      "/images/products/tapis-de-course-nordictrack-t-series-5-8.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.490Z",
    "updated_at": "2026-08-24T11:53:59.490Z"
  },
  {
    "id": "prod-import-1787572439171-0130",
    "name": "NordicTrack T Series 10 Laufband",
    "slug": "tapis-course-nordictrack-t-series-10",
    "description": "Das NordicTrack T Series 10 ist ein vielseitiges Laufband, das mit iFIT Pro personalisierte Workouts mit automatischer Anpassung ermöglicht. iFIT steuert Geschwindigkeit von 0 bis 20 km/h sowie Steigung von 12 % bis 0 % Gefälle automatisch passend zum Training. Die RunFlex-Dämpfung absorbiert Aufprallkräfte und bietet Stabilität für Gehen, Joggen und Laufen. Über den 10\"-Bildschirm oder ein eigenes Gerät auf dem Halter lassen sich mehr als 10.000 geführte iFIT-Workouts weltweit nutzen, und das Laufband lässt sich zum Platzsparen leicht zusammenklappen und verschieben.",
    "short_description": "Laufband mit 10\"-Display, 0–20 km/h, 12 % Steigung bis 0 % Gefälle und RunFlex-Dämpfung für vielseitiges Training.",
    "sku": "QVOPTT4",
    "brand_id": "b-nordictrack",
    "brand_name": "NordicTrack",
    "category_id": "cat-laufbaender",
    "price": 1799,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 80,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/tapis-course-nordictrack-t-series-10.jpg",
      "/images/products/tapis-course-nordictrack-t-series-10-2.webp",
      "/images/products/tapis-course-nordictrack-t-series-10-3.webp",
      "/images/products/tapis-course-nordictrack-t-series-10-4.webp",
      "/images/products/tapis-course-nordictrack-t-series-10-5.webp",
      "/images/products/tapis-course-nordictrack-t-series-10-6.webp",
      "/images/products/tapis-course-nordictrack-t-series-10-7.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.491Z",
    "updated_at": "2026-08-24T11:53:59.491Z"
  },
  {
    "id": "prod-import-1787572439171-0131",
    "name": "Laufband NordicTrack Commercial 1750",
    "slug": "tapis-de-course-nordictrack-commercial-1750",
    "description": "Das NordicTrack Commercial 1750 ist ein klappbares Laufband mit SpaceSaver-Konstruktion und einem schwenkbaren 16-Zoll-HD-Touchscreen. iFIT passt Steigung und Geschwindigkeit automatisch an: von 12 % Steigung bis -3 % Gefälle und 0 bis 20 km/h. Die RunFlex-Dämpfung absorbiert Stöße und sorgt für Stabilität, während ActivePulse die Intensität anhand der Herzfrequenz regelt. Die Lauffläche misst 55 x 152 cm, der Motor leistet 4,25 CHP dauerhaft, und das Gerät trägt Nutzer bis 182 kg. Zusammengeklappt misst es 112 x 94 x 175 cm.",
    "short_description": "Das Laufband NordicTrack Commercial 1750 mit iFIT-Pro-Abonnement bietet eine Technologie, die Trainingsergebnisse für alle zugänglich macht.",
    "sku": "3ICYBS7",
    "brand_id": "b-nordictrack",
    "brand_name": "NordicTrack",
    "category_id": "cat-laufbaender",
    "price": 2799,
    "compare_at_price": 2999,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 80,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/tapis-de-course-nordictrack-commercial-1750.jpg",
      "/images/products/tapis-de-course-nordictrack-commercial-1750-2.webp",
      "/images/products/tapis-de-course-nordictrack-commercial-1750-3.webp",
      "/images/products/tapis-de-course-nordictrack-commercial-1750-4.webp",
      "/images/products/tapis-de-course-nordictrack-commercial-1750-5.webp",
      "/images/products/tapis-de-course-nordictrack-commercial-1750-6.webp",
      "/images/products/tapis-de-course-nordictrack-commercial-1750-7.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.492Z",
    "updated_at": "2026-08-24T11:53:59.492Z"
  },
  {
    "id": "prod-import-1787572439171-0132",
    "name": "Laufband NordicTrack Commercial 1250",
    "slug": "tapis-de-course-nordictrack-commercial-1250",
    "description": "Das NordicTrack Commercial 1250 ist ein klappbares Laufband mit SpaceSaver-Konstruktion und einem schwenkbaren 10-Zoll-HD-Touchscreen. iFIT passt Steigung und Geschwindigkeit automatisch an: von 12 % Steigung bis -3 % Gefälle und 0 bis 20 km/h. Die RunFlex-Dämpfung absorbiert Stöße und sorgt für Stabilität, während ActivePulse die Intensität anhand der Herzfrequenz regelt. Die Lauffläche misst 55 x 152 cm, der Motor leistet 3,6 CHP dauerhaft, und das Gerät trägt Nutzer bis 182 kg. Zusammengeklappt misst es 112 x 94 x 175 cm.",
    "short_description": "Das Laufband NordicTrack Commercial 1250 mit iFIT-Pro-Abonnement bietet eine Technologie, die Trainingsergebnisse für alle zugänglich macht.",
    "sku": "1Q4P4UA",
    "brand_id": "b-nordictrack",
    "brand_name": "NordicTrack",
    "category_id": "cat-laufbaender",
    "price": 2099,
    "compare_at_price": 2299,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 80,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/tapis-de-course-nordictrack-commercial-1250.jpg",
      "/images/products/tapis-de-course-nordictrack-commercial-1250-2.webp",
      "/images/products/tapis-de-course-nordictrack-commercial-1250-3.webp",
      "/images/products/tapis-de-course-nordictrack-commercial-1250-4.webp",
      "/images/products/tapis-de-course-nordictrack-commercial-1250-5.webp",
      "/images/products/tapis-de-course-nordictrack-commercial-1250-6.webp",
      "/images/products/tapis-de-course-nordictrack-commercial-1250-7.webp",
      "/images/products/tapis-de-course-nordictrack-commercial-1250-8.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.493Z",
    "updated_at": "2026-08-24T11:53:59.493Z"
  },
  {
    "id": "prod-import-1787572439171-0133",
    "name": "Laufband NordicTrack T Series 8",
    "slug": "tapis-de-course-nordictrack-t-series-8",
    "description": "Das NordicTrack T Series 8 ist ein klappbares Laufband mit 7-Zoll-LCD und einer Lauffläche von 152 x 51 cm. Der Motor leistet 3 PS und ermöglicht Geschwindigkeiten von 0 bis 20 km/h sowie eine Steigung von bis zu 12 %. Die SelectFlex-Dämpfung reduziert Stöße, ActivePulse und SmartAdjust passen das Training automatisch an. Das Gerät ist für Nutzer bis 147 kg ausgelegt und lässt sich platzsparend zusammenklappen.",
    "short_description": "Das Laufband NordicTrack T Series 8 bietet mit dem iFIT-TRAIN-Abonnement intelligente Trainingstechnologie für Smartphone und Tablet.",
    "sku": "38PUKGK",
    "brand_id": "b-nordictrack",
    "brand_name": "NordicTrack",
    "category_id": "cat-laufbaender",
    "price": 1199,
    "compare_at_price": 1499,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 80,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/tapis-de-course-nordictrack-t-series-8.jpg",
      "/images/products/tapis-de-course-nordictrack-t-series-8-2.webp",
      "/images/products/tapis-de-course-nordictrack-t-series-8-3.webp",
      "/images/products/tapis-de-course-nordictrack-t-series-8-4.webp",
      "/images/products/tapis-de-course-nordictrack-t-series-8-5.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.494Z",
    "updated_at": "2026-08-24T11:53:59.494Z"
  },
  {
    "id": "prod-import-1787572439171-0134",
    "name": "Laufband NordicTrack Commercial LE",
    "slug": "tapis-de-course-nordictrack-commercial-le",
    "description": "Das NordicTrack Commercial LE ist ein klappbares Laufband mit 7-Zoll-LCD und einer großzügigen Lauffläche von 152 x 56 cm. Der 3,6-CV-Motor erreicht bis zu 20 km/h, die Steigung reicht von -3 % bis +12 %. ActivePulse passt Geschwindigkeit und Steigung automatisch an die Herzfrequenz an. Das SpaceSaver-Design mit EasyLift-Unterstützung erleichtert das Aufstellen, und das Gerät trägt bis zu 182 kg.",
    "short_description": "Das Laufband NordicTrack Commercial LE bietet mit dem iFIT-TRAIN-Abonnement intelligente Trainingstechnologie für Smartphone und Tablet.",
    "sku": "4LMZMGJ",
    "brand_id": "b-nordictrack",
    "brand_name": "NordicTrack",
    "category_id": "cat-laufbaender",
    "price": 1699,
    "compare_at_price": 1999,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 80,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/tapis-de-course-nordictrack-commercial-le.jpg",
      "/images/products/tapis-de-course-nordictrack-commercial-le-2.webp",
      "/images/products/tapis-de-course-nordictrack-commercial-le-3.webp",
      "/images/products/tapis-de-course-nordictrack-commercial-le-4.webp",
      "/images/products/tapis-de-course-nordictrack-commercial-le-5.webp",
      "/images/products/tapis-de-course-nordictrack-commercial-le-6.webp",
      "/images/products/tapis-de-course-nordictrack-commercial-le-7.webp",
      "/images/products/tapis-de-course-nordictrack-commercial-le-8.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.496Z",
    "updated_at": "2026-08-24T11:53:59.496Z"
  },
  {
    "id": "prod-import-1787572439171-0135",
    "name": "Laufband NordicTrack X24 Incline Trainer",
    "slug": "tapis-de-course-nordictrack-x24-incline-trainer",
    "description": "Der NordicTrack X24 Incline Trainer kombiniert einen 4,25-CV-Motor mit einem Steigungsbereich von +40 % bis -6 % und Geschwindigkeiten von 0 bis 20 km/h. Der schwenkbare 24-Zoll-HD-Touchscreen ermöglicht iFIT-Training auch mit Kraft-, Yoga- und HIIT-Einheiten. Die SpringFlex-Dämpfung absorbiert Stöße, ActivePulse regelt die Intensität über die Herzfrequenz. Die Lauffläche misst 152 x 55 cm, das Gerät trägt bis 182 kg.",
    "short_description": "Der NordicTrack X24 Incline Trainer mit iFIT-Pro-Abonnement bietet einen schwenkbaren 24-Zoll-Touchscreen und automatische Anpassung von Steigung, Gefälle und Geschwindigkeit.",
    "sku": "691M414",
    "brand_id": "b-nordictrack",
    "brand_name": "NordicTrack",
    "category_id": "cat-laufbaender",
    "price": 4099,
    "compare_at_price": 4299,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 80,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/tapis-de-course-nordictrack-x24-incline-trainer.jpg",
      "/images/products/tapis-de-course-nordictrack-x24-incline-trainer-2.webp",
      "/images/products/tapis-de-course-nordictrack-x24-incline-trainer-3.webp",
      "/images/products/tapis-de-course-nordictrack-x24-incline-trainer-4.webp",
      "/images/products/tapis-de-course-nordictrack-x24-incline-trainer-5.webp",
      "/images/products/tapis-de-course-nordictrack-x24-incline-trainer-6.webp",
      "/images/products/tapis-de-course-nordictrack-x24-incline-trainer-7.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.497Z",
    "updated_at": "2026-08-24T11:53:59.497Z"
  },
  {
    "id": "prod-import-1787572439171-0136",
    "name": "Laufband NordicTrack X16 Incline Trainer",
    "slug": "tapis-de-course-nordictrack-x16-incline-trainer",
    "description": "Der NordicTrack X16 Incline Trainer besitzt einen schwenkbaren 16-Zoll-HD-Touchscreen und bietet Steigungen von -6 % bis +40 % bei Geschwindigkeiten von 0 bis 20 km/h. Angetrieben wird er von einem 4,25-CV-Motor, die Lauffläche misst 55 x 152 cm. Die SpringFlex-Dämpfung und der AutoBreeze-Ventilator erhöhen den Trainingskomfort, ActivePulse passt Tempo und Steigung an die Herzfrequenz an. Das Gerät ist für Nutzer bis 182 kg geeignet.",
    "short_description": "Der NordicTrack X16 Incline Trainer bietet einen schwenkbaren 16-Zoll-HD-Touchscreen, Steigungen bis 40 % und Geschwindigkeiten bis 20 km/h.",
    "sku": "OWME4FO",
    "brand_id": "b-nordictrack",
    "brand_name": "NordicTrack",
    "category_id": "cat-laufbaender",
    "price": 3499,
    "compare_at_price": 3799,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 80,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/tapis-de-course-nordictrack-x16-incline-trainer.jpg",
      "/images/products/tapis-de-course-nordictrack-x16-incline-trainer-2.webp",
      "/images/products/tapis-de-course-nordictrack-x16-incline-trainer-3.webp",
      "/images/products/tapis-de-course-nordictrack-x16-incline-trainer-4.webp",
      "/images/products/tapis-de-course-nordictrack-x16-incline-trainer-5.webp",
      "/images/products/tapis-de-course-nordictrack-x16-incline-trainer-6.webp",
      "/images/products/tapis-de-course-nordictrack-x16-incline-trainer-7.webp",
      "/images/products/tapis-de-course-nordictrack-x16-incline-trainer-8.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.498Z",
    "updated_at": "2026-08-24T11:53:59.498Z"
  },
  {
    "id": "prod-import-1787572439171-0137",
    "name": "Laufband Proform Carbon TLS",
    "slug": "tapis-de-course-proform-carbon-tls",
    "description": "Das ProForm Carbon TLS ist ein klappbares Laufband mit 5-Zoll-LCD, 46 x 140 cm Lauffläche und einer Steigung von bis zu 12 %. Der 2,6-CHP-Motor ermöglicht Geschwindigkeiten von 0 bis 16 km/h. Die ProShox-Dämpfung reduziert die Belastung der Gelenke, während iFIT Steigung und Tempo automatisch anpasst. Das SpaceSaver-Design mit EasyLift erleichtert das Verstauen, das Gerät trägt bis 136 kg.",
    "short_description": "Das Laufband ProForm Carbon TLS verbindet iFIT-Train-Training mit einem 5-Zoll-LCD und passt Steigung sowie Geschwindigkeit automatisch an.",
    "sku": "JD798DD",
    "brand_id": "b-proform",
    "brand_name": "ProForm",
    "category_id": "cat-laufbaender",
    "price": 1299,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 80,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/tapis-de-course-proform-carbon-tls.jpg",
      "/images/products/tapis-de-course-proform-carbon-tls-2.webp",
      "/images/products/tapis-de-course-proform-carbon-tls-3.webp",
      "/images/products/tapis-de-course-proform-carbon-tls-4.webp",
      "/images/products/tapis-de-course-proform-carbon-tls-5.webp",
      "/images/products/tapis-de-course-proform-carbon-tls-6.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.499Z",
    "updated_at": "2026-08-24T11:53:59.499Z"
  },
  {
    "id": "prod-import-1787572439171-0138",
    "name": "Laufband Proform Carbon Pro 2000",
    "slug": "tapis-de-course-proform-carbon-pro-2000",
    "description": "Das ProForm Carbon Pro 2000 ist ein klappbares Laufband mit 10-Zoll-HD-Touchscreen und einer Lauffläche von 152 x 51 cm. Der 3-CV-Motor erreicht bis zu 20 km/h bei einer Steigung von 12 %. Die ProShox-Dämpfung schützt die Gelenke, ActivePulse und SmartAdjust passen das Training automatisch an. Das Gerät ist für Nutzer bis 158 kg ausgelegt und lässt sich platzsparend zusammenklappen.",
    "short_description": "Das Laufband ProForm Carbon Pro 2000 bietet einen 10-Zoll-HD-Touchscreen, einen 3-CV-Motor und automatische Anpassung von Steigung und Tempo über iFIT.",
    "sku": "5G367Q1",
    "brand_id": "b-proform",
    "brand_name": "ProForm",
    "category_id": "cat-laufbaender",
    "price": 1999,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 80,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/tapis-de-course-proform-carbon-pro-2000.jpg",
      "/images/products/tapis-de-course-proform-carbon-pro-2000-2.webp",
      "/images/products/tapis-de-course-proform-carbon-pro-2000-3.webp",
      "/images/products/tapis-de-course-proform-carbon-pro-2000-4.webp",
      "/images/products/tapis-de-course-proform-carbon-pro-2000-5.webp",
      "/images/products/tapis-de-course-proform-carbon-pro-2000-6.webp",
      "/images/products/tapis-de-course-proform-carbon-pro-2000-7.webp",
      "/images/products/tapis-de-course-proform-carbon-pro-2000-8.webp",
      "/images/products/tapis-de-course-proform-carbon-pro-2000-9.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.500Z",
    "updated_at": "2026-08-24T11:53:59.500Z"
  },
  {
    "id": "prod-import-1787572439171-0139",
    "name": "Laufband Proform Sport",
    "slug": "tapis-de-course-proform-sport",
    "description": "Das ProForm Sport ist ein kompaktes Laufband mit LCD-Anzeige und einer Lauffläche von 119 x 41 cm. Es erreicht Geschwindigkeiten von 0 bis 16 km/h und eine Steigung von bis zu 10 %. Die CoreShox-Dämpfung sorgt für Komfort, während iFIT Steigung und Tempo automatisch anpasst. Das Gerät trägt Nutzer bis 102 kg und lässt sich nach dem Training platzsparend verstauen.",
    "short_description": "Das Laufband ProForm Sport bietet iFIT-Train-Training über die eigene App, eine Steigung von bis zu 10 % und Geschwindigkeiten bis 16 km/h.",
    "sku": "UAFEBEJ",
    "brand_id": "b-proform",
    "brand_name": "ProForm",
    "category_id": "cat-laufbaender",
    "price": 599,
    "compare_at_price": 799,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 80,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/tapis-de-course-proform-sport.jpg",
      "/images/products/tapis-de-course-proform-sport-2.webp",
      "/images/products/tapis-de-course-proform-sport-3.webp",
      "/images/products/tapis-de-course-proform-sport-4.webp",
      "/images/products/tapis-de-course-proform-sport-5.webp",
      "/images/products/tapis-de-course-proform-sport-6.webp",
      "/images/products/tapis-de-course-proform-sport-7.webp",
      "/images/products/tapis-de-course-proform-sport-8.webp",
      "/images/products/tapis-de-course-proform-sport-9.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.501Z",
    "updated_at": "2026-08-24T11:53:59.501Z"
  },
  {
    "id": "prod-import-1787572439171-0140",
    "name": "Laufband Proform Trainer 12.0",
    "slug": "tapis-de-course-proform-trainer-120",
    "description": "Das ProForm Trainer 12.0 ist mit einem interaktiven 10-Zoll-HD-Touchscreen und einem 3,0-CHP-Motor ausgestattet. Es erreicht bis zu 19 km/h (12 mph) und eine motorisierte Steigung von 0 bis 12 %. Die Lauffläche misst 51 x 140 cm, die Dämpfung sorgt für gelenkschonende Schritte, und der CoolAire-Ventilator erhöht den Komfort. Das SpaceSaver-Design mit EasyLift erleichtert das Zusammenklappen, das Gerät trägt bis 135 kg.",
    "short_description": "Das Laufband ProForm Trainer 12.0 bietet einen 10-Zoll-HD-Touchscreen, einen 3,0-CHP-Motor und Geschwindigkeiten bis 19 km/h für intensives iFIT-Training.",
    "sku": "GW9MK64",
    "brand_id": "b-proform",
    "brand_name": "ProForm",
    "category_id": "cat-laufbaender",
    "price": 1999,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 80,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/tapis-de-course-proform-trainer-120.jpg",
      "/images/products/tapis-de-course-proform-trainer-120-2.webp",
      "/images/products/tapis-de-course-proform-trainer-120-3.webp",
      "/images/products/tapis-de-course-proform-trainer-120-4.webp",
      "/images/products/tapis-de-course-proform-trainer-120-5.webp",
      "/images/products/tapis-de-course-proform-trainer-120-6.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.501Z",
    "updated_at": "2026-08-24T11:53:59.501Z"
  },
  {
    "id": "prod-import-1787572439171-0141",
    "name": "Laufband Proform 105 CST",
    "slug": "tapis-de-course-proform-105-cst",
    "description": "Das ProForm 105 CST ist ein klappbares Laufband mit 5-Zoll-LCD und sechs voreingestellten Programmen. Der 1,75-CV-Motor ermöglicht bis zu 16 km/h, die Steigung ist bis 6 % einstellbar. Die Lauffläche misst 41 x 127 cm, die ProShox-Dämpfung schont die Gelenke. Das Gerät wiegt 53 kg, trägt Nutzer bis 115 kg und lässt sich platzsparend zusammenklappen.",
    "short_description": "Das Laufband ProForm 105 CST bietet eine ergonomische Konsole mit 5-Zoll-LCD, sechs Programme und Geschwindigkeiten bis 16 km/h.",
    "sku": "HEARE19",
    "brand_id": "b-proform",
    "brand_name": "ProForm",
    "category_id": "cat-laufbaender",
    "price": 499,
    "compare_at_price": 599,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 80,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/tapis-de-course-proform-105-cst.jpg",
      "/images/products/tapis-de-course-proform-105-cst-2.webp",
      "/images/products/tapis-de-course-proform-105-cst-3.webp",
      "/images/products/tapis-de-course-proform-105-cst-4.webp",
      "/images/products/tapis-de-course-proform-105-cst-5.webp",
      "/images/products/tapis-de-course-proform-105-cst-6.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.502Z",
    "updated_at": "2026-08-24T11:53:59.502Z"
  },
  {
    "id": "prod-import-1787572439171-0142",
    "name": "Laufband Proform Carbon TL",
    "slug": "tapis-de-course-proform-carbon-tl",
    "description": "Das ProForm Carbon TL ist ein klappbares Laufband mit 5-Zoll-LCD und einer Lauffläche von 140 x 46 cm. Der 2,6-CV-Motor erreicht Geschwindigkeiten von 0 bis 16 km/h, die Steigung lässt sich bis 10 % einstellen. Die ProShox-Dämpfung absorbiert Stöße, und iFIT passt Steigung und Tempo automatisch an. Das SpaceSaver-Design mit EasyLift erleichtert das Verstauen, das Gerät trägt bis 136 kg.",
    "short_description": "Das Laufband ProForm Carbon TL verbindet iFIT-Train-Training mit einem 5-Zoll-LCD und passt Steigung sowie Geschwindigkeit automatisch an.",
    "sku": "M4OL9VB",
    "brand_id": "b-proform",
    "brand_name": "ProForm",
    "category_id": "cat-laufbaender",
    "price": 899,
    "compare_at_price": 1099,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 80,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/tapis-de-course-proform-carbon-tl.jpg",
      "/images/products/tapis-de-course-proform-carbon-tl-2.webp",
      "/images/products/tapis-de-course-proform-carbon-tl-3.webp",
      "/images/products/tapis-de-course-proform-carbon-tl-4.webp",
      "/images/products/tapis-de-course-proform-carbon-tl-5.webp",
      "/images/products/tapis-de-course-proform-carbon-tl-6.webp",
      "/images/products/tapis-de-course-proform-carbon-tl-7.webp",
      "/images/products/tapis-de-course-proform-carbon-tl-8.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.503Z",
    "updated_at": "2026-08-24T11:53:59.503Z"
  },
  {
    "id": "prod-import-1787572439171-0143",
    "name": "Laufband Proform Carbon Pro 9000",
    "slug": "tapis-de-course-proform-carbon-pro-9000",
    "description": "Das ProForm Carbon Pro 9000 ist ein klappbares Laufband mit 16-Zoll-HD-Touchscreen und einer Lauffläche von 152 x 51 cm. Der 3-CV-Motor erreicht bis zu 20 km/h bei einer Steigung von 12 %. Die ProShox-Dämpfung schont die Gelenke, ActivePulse und SmartAdjust passen das Training automatisch an. Der CoolAire-Ventilator sorgt für Kühlung, das Gerät trägt bis 158 kg.",
    "short_description": "Das Laufband ProForm Carbon Pro 9000 bietet einen 16-Zoll-HD-Touchscreen, einen 3-CV-Motor und automatische Anpassung von Steigung und Tempo über iFIT Pro.",
    "sku": "JQ9D4AQ",
    "brand_id": "b-proform",
    "brand_name": "ProForm",
    "category_id": "cat-laufbaender",
    "price": 2499,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 80,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/tapis-de-course-proform-carbon-pro-9000.jpg",
      "/images/products/tapis-de-course-proform-carbon-pro-9000-2.webp",
      "/images/products/tapis-de-course-proform-carbon-pro-9000-3.webp",
      "/images/products/tapis-de-course-proform-carbon-pro-9000-4.webp",
      "/images/products/tapis-de-course-proform-carbon-pro-9000-5.webp",
      "/images/products/tapis-de-course-proform-carbon-pro-9000-6.webp",
      "/images/products/tapis-de-course-proform-carbon-pro-9000-7.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.504Z",
    "updated_at": "2026-08-24T11:53:59.504Z"
  },
  {
    "id": "prod-import-1787572439171-0144",
    "name": "Laufband Proform Carbon TLX",
    "slug": "tapis-de-course-proform-carbon-tlx",
    "description": "Das ProForm Carbon TLX ist ein klappbares Laufband mit 7-Zoll-LCD und einer Lauffläche von 51 x 152 cm. Der 3,0-CHP-Motor ermöglicht Geschwindigkeiten von 0 bis 19 km/h und eine Steigung von bis zu 12 %. Die ProShox-Dämpfung reduziert Stöße, während iFIT Steigung und Tempo automatisch anpasst. Das SpaceSaver-Design mit EasyLift erleichtert das Verstauen, das Gerät trägt bis 136 kg.",
    "short_description": "Das Laufband ProForm Carbon TLX bietet einen 7-Zoll-LCD, einen 3,0-CHP-Motor und Geschwindigkeiten bis 19 km/h für abwechslungsreiches iFIT-Training.",
    "sku": "C14WAX3",
    "brand_id": "b-proform",
    "brand_name": "ProForm",
    "category_id": "cat-laufbaender",
    "price": 1599,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 80,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/tapis-de-course-proform-carbon-tlx.jpg",
      "/images/products/tapis-de-course-proform-carbon-tlx-2.webp",
      "/images/products/tapis-de-course-proform-carbon-tlx-3.webp",
      "/images/products/tapis-de-course-proform-carbon-tlx-4.webp",
      "/images/products/tapis-de-course-proform-carbon-tlx-5.webp",
      "/images/products/tapis-de-course-proform-carbon-tlx-6.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.504Z",
    "updated_at": "2026-08-24T11:53:59.504Z"
  },
  {
    "id": "prod-import-1787572439171-0145",
    "name": "Laufband Reebok SL8.0",
    "slug": "tapis-de-course-reebok-sl80",
    "description": "Das Reebok SL8.0 ist ein halbprofessionelles Laufband für kleine Fitnessstudios, Hotels, Physiotherapiezentren und Sportvereine. Der 3-CV-Motor ermöglicht bis zu 20 km/h, die 18 Steigungsstufen erreichen eine Steigung von 8,7 %. Die SubLite-Technologie dämpft jeden Schritt, die Lauffläche misst 150 x 52 cm. Zur Ausstattung gehören 24 Programme, eine LED-Konsole, Bluetooth, USB, AUX, 5-Watt-Lautsprecher und ein Flaschenhalter. Das Gerät wiegt 107 kg und trägt Nutzer bis 150 kg.",
    "short_description": "Das halbprofessionelle Laufband Reebok SL8.0 ist für intensive Nutzung bis 20 Stunden pro Woche ausgelegt und bietet 18 Steigungsstufen sowie bis zu 20 km/h.",
    "sku": "YYEJP7U",
    "brand_id": "b-reebok",
    "brand_name": "Reebok",
    "category_id": "cat-laufbaender",
    "price": 1899,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 80,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/tapis-de-course-reebok-sl80.jpg",
      "/images/products/tapis-de-course-reebok-sl80-2.webp",
      "/images/products/tapis-de-course-reebok-sl80-3.webp",
      "/images/products/tapis-de-course-reebok-sl80-4.webp",
      "/images/products/tapis-de-course-reebok-sl80-5.webp",
      "/images/products/tapis-de-course-reebok-sl80-6.webp",
      "/images/products/tapis-de-course-reebok-sl80-7.webp",
      "/images/products/tapis-de-course-reebok-sl80-8.webp",
      "/images/products/tapis-de-course-reebok-sl80-9.webp",
      "/images/products/tapis-de-course-reebok-sl80-10.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.505Z",
    "updated_at": "2026-08-24T11:53:59.505Z"
  },
  {
    "id": "prod-import-1787572439171-0146",
    "name": "Laufband Titanium Strength Commercial Curved",
    "slug": "tapis-de-course-titanium-strength-commercial-curved",
    "description": "Das Titanium Strength Commercial Curved ist ein selbstangetriebenes Curved-Laufband ohne Motor, Stromanschluss und aufwendige Wartung. Es ermöglicht bis zu 25 km/h und soll bis zu 30 % mehr Kalorien verbrennen als ein herkömmliches Laufband. Die Lauffläche misst 160 x 44 cm, das Gerät trägt bis 200 kg und wiegt 145 kg. Dank 144 Kugellagern läuft das Band besonders leise und gleichmäßig; die Konstruktion ist für eine Laufleistung von 150.000 km ausgelegt.",
    "short_description": "Das gebogene Laufband Titanium Strength Commercial Curved arbeitet ohne Motor und Strom und eignet sich für intensives, gelenkschonendes Training.",
    "sku": "L9VF6DG",
    "brand_id": "b-tapis",
    "brand_name": "Tapis",
    "category_id": "cat-laufbaender",
    "price": 5395,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 80,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/tapis-de-course-titanium-strength-commercial-curved.jpg",
      "/images/products/tapis-de-course-titanium-strength-commercial-curved-2.webp",
      "/images/products/tapis-de-course-titanium-strength-commercial-curved-3.webp",
      "/images/products/tapis-de-course-titanium-strength-commercial-curved-4.webp",
      "/images/products/tapis-de-course-titanium-strength-commercial-curved-5.webp",
      "/images/products/tapis-de-course-titanium-strength-commercial-curved-6.webp",
      "/images/products/tapis-de-course-titanium-strength-commercial-curved-7.webp",
      "/images/products/tapis-de-course-titanium-strength-commercial-curved-8.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.506Z",
    "updated_at": "2026-08-24T11:53:59.506Z"
  },
  {
    "id": "prod-import-1787572439171-0147",
    "name": "Laufband Tecnovita EVO T900",
    "slug": "tapis-de-course-tecnovita-evo-t900",
    "description": "Das Tecnovita EVO T900 ist ein klappbares Laufband mit 2,75 PS Spitzenleistung (0,8 PS Dauerleistung) und Geschwindigkeiten von 1 bis 16 km/h. Die Lauffläche misst 120 x 40 cm, die Dämpfung aus sechs Elastomeren schont die Gelenke. Das Gerät bietet drei Benutzerprofile, eine Körperfettanalyse, Pulsmessung per Handkontakt und eine LED-Anzeige. Es wiegt 62 kg und ist für Nutzer bis 100 kg geeignet.",
    "short_description": "Das Laufband Tecnovita EVO T900 bietet einen 2,75-CV-Motor, Geschwindigkeiten bis 16 km/h und eine Dämpfung aus sechs Elastomeren für gelenkschonende Einheiten.",
    "sku": "2QT3515",
    "brand_id": "b-tecno",
    "brand_name": "TECNO",
    "category_id": "cat-laufbaender",
    "price": 799,
    "compare_at_price": 999,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 80,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/tapis-de-course-tecnovita-evo-t900.jpg",
      "/images/products/tapis-de-course-tecnovita-evo-t900-2.webp",
      "/images/products/tapis-de-course-tecnovita-evo-t900-3.webp",
      "/images/products/tapis-de-course-tecnovita-evo-t900-4.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.506Z",
    "updated_at": "2026-08-24T11:53:59.506Z"
  },
  {
    "id": "prod-import-1787572439171-0148",
    "name": "Laufband Reebok i-Run 4.0",
    "slug": "tapis-de-course-reebok-i-run-40",
    "description": "Das Reebok i-Run 4.0 ist ein ultrakompaktes Laufband, das zu 100 % vormontiert geliefert wird und sich vollständig zusammenklappen lässt. Es bietet 12 Trainingsprogramme, drei Benutzerprofile, eine Körperfettanalyse und Pulsmessung an den Handgriffen. Der Motor leistet 2,0 HP und ermöglicht bis zu 16 km/h; die Steigung ist in zwei manuellen Stufen einstellbar. Das Band ist 46 cm breit, das Gerät trägt bis 120 kg und misst zusammengeklappt 153 x 75 x 31,5 cm.",
    "short_description": "Das Laufband Reebok i-Run 4.0 kommt vollständig vormontiert, lässt sich zu 100 % zusammenklappen und bietet 12 Programme sowie bis zu 16 km/h.",
    "sku": "4U583O4",
    "brand_id": "b-reebok",
    "brand_name": "Reebok",
    "category_id": "cat-laufbaender",
    "price": 699,
    "compare_at_price": 1500,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 80,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/tapis-de-course-reebok-i-run-40.jpg",
      "/images/products/tapis-de-course-reebok-i-run-40-2.webp",
      "/images/products/tapis-de-course-reebok-i-run-40-3.webp",
      "/images/products/tapis-de-course-reebok-i-run-40-4.webp"
    ],
    "specifications": [
      {
        "id": 0,
        "name": "Couleur",
        "taxonomy": null,
        "has_variations": true,
        "terms": []
      },
      {
        "id": 0,
        "name": "Etat",
        "taxonomy": null,
        "has_variations": false,
        "terms": [
          {
            "id": 0,
            "name": "Neuf",
            "slug": "Neuf"
          }
        ]
      },
      {
        "id": 0,
        "name": "Marque",
        "taxonomy": null,
        "has_variations": false,
        "terms": [
          {
            "id": 0,
            "name": "Reebok",
            "slug": "Reebok"
          }
        ]
      }
    ],
    "created_at": "2026-08-24T11:53:59.507Z",
    "updated_at": "2026-08-24T11:53:59.507Z"
  },
  {
    "id": "prod-import-1787572439171-0149",
    "name": "Laufband Reebok Z-tech AC",
    "slug": "tapis-de-course-reebok-z-tech-ac",
    "description": "Das Reebok Z-tech AC ist ein semi-professionelles Laufband für anspruchsvolle Privatnutzer sowie für kleine Firmenfitnessräume, Hotels und Rehazentren. Der AC-Motor leistet 3 PS im Dauerbetrieb und 5 PS Spitze, die Geschwindigkeit reicht von 1 bis 20 km/h. Die elektronische Steigung lässt sich in 18 Stufen verstellen, zusätzlich stehen 36 voreingestellte Programme bereit. Auf der Lauffläche von 154 x 55 cm trainieren Nutzer bis 150 kg; das Gerät misst 171,5 x 85 x 156,5 cm und wiegt netto 128 kg. Das LED-Display zeigt Geschwindigkeit, Zeit, Distanz, Kalorien, Puls, Steigung und Herzfrequenz, und über Reebok Console, Zwift und Kinomap sind interaktive Einheiten möglich.",
    "short_description": "Semi-professionelles Laufband mit AC-Motor (3 PS Dauerleistung, 5 PS Spitze), 1–20 km/h, 18 Steigungsstufen und 36 Programmen.",
    "sku": "LLJGYSX",
    "brand_id": "b-reebok",
    "brand_name": "Reebok",
    "category_id": "cat-laufbaender",
    "price": 2500,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 80,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/tapis-de-course-reebok-z-tech-ac.jpg",
      "/images/products/tapis-de-course-reebok-z-tech-ac-2.webp",
      "/images/products/tapis-de-course-reebok-z-tech-ac-3.webp",
      "/images/products/tapis-de-course-reebok-z-tech-ac-4.webp",
      "/images/products/tapis-de-course-reebok-z-tech-ac-5.webp",
      "/images/products/tapis-de-course-reebok-z-tech-ac-6.webp",
      "/images/products/tapis-de-course-reebok-z-tech-ac-7.webp",
      "/images/products/tapis-de-course-reebok-z-tech-ac-8.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.507Z",
    "updated_at": "2026-08-24T11:53:59.507Z"
  },
  {
    "id": "prod-import-1787572439171-0150",
    "name": "Laufband Reebok Jet Series 200 + Bluetooth",
    "slug": "tapis-de-course-reebok-jet-series-200-bluetooth",
    "description": "Das Reebok Jet Series 200 nutzt die Air-Motion-Technologie, bei der Luftkissen die Luft übertragen und sich so an den Laufschritt anpassen. Dadurch werden die Bodenreaktionskräfte reduziert und das Verletzungsrisiko gesenkt. Der 2,25-CV-Motor erreicht bis zu 18 km/h, die Steigung ist in 15 Stufen einstellbar und es stehen 24 Programme zur Verfügung. Die Lauffläche misst 140 x 46 cm, das maximale Nutzergewicht beträgt 120 kg. Integrierte Lautsprecher mit MP3-Anschluss, ein verstellbarer Ventilator und Transportrollen runden die Ausstattung ab; aufgebaut misst das Laufband 139 x 78 x 171 cm, zusammengeklappt 113 x 78 x 148 cm.",
    "short_description": "Laufband mit Air-Motion-Dämpfung, 140 x 46 cm Lauffläche, 2,25-CV-Motor, bis 18 km/h, 15 Steigungsstufen und 24 Programmen.",
    "sku": "ONVCV51",
    "brand_id": "b-reebok",
    "brand_name": "Reebok",
    "category_id": "cat-laufbaender",
    "price": 1350,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 80,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/tapis-de-course-reebok-jet-series-200-bluetooth.jpg",
      "/images/products/tapis-de-course-reebok-jet-series-200-bluetooth-2.webp",
      "/images/products/tapis-de-course-reebok-jet-series-200-bluetooth-3.webp",
      "/images/products/tapis-de-course-reebok-jet-series-200-bluetooth-4.webp",
      "/images/products/tapis-de-course-reebok-jet-series-200-bluetooth-5.webp",
      "/images/products/tapis-de-course-reebok-jet-series-200-bluetooth-6.webp",
      "/images/products/tapis-de-course-reebok-jet-series-200-bluetooth-7.webp",
      "/images/products/tapis-de-course-reebok-jet-series-200-bluetooth-8.webp",
      "/images/products/tapis-de-course-reebok-jet-series-200-bluetooth-9.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.508Z",
    "updated_at": "2026-08-24T11:53:59.508Z"
  },
  {
    "id": "prod-import-1787572439171-0151",
    "name": "Laufband Reebok Z-tech DC",
    "slug": "tapis-de-course-reebok-z-tech-dc",
    "description": "Das Reebok Z-tech DC ist für den Heimgebrauch ausgelegt und bietet mit seinem DC-Motor 2,5 PS Dauerleistung sowie 4 PS Spitzenleistung. Die Geschwindigkeit lässt sich von 1 bis 20 km/h regeln, die elektronische Steigung umfasst 18 Stufen und es sind 36 Programme vorinstalliert. Der LED-Bildschirm zeigt Geschwindigkeit, Zeit, Distanz, Kalorien, Puls, Steigung und Herzfrequenz in Echtzeit. Die Lauffläche misst 154 x 55 cm bei einem maximalen Nutzergewicht von 150 kg; die Abmessungen betragen 171,5 x 85 x 156,5 cm. Eine schwenkbare Halterung nimmt Tablets bis 15,6 Zoll auf, und Zwift, Kinomap sowie die Reebok-Console-App sind kompatibel.",
    "short_description": "Laufband für den Heimgebrauch mit DC-Motor (2,5 PS Dauerleistung, 4 PS Spitze), 1–20 km/h, 18 Steigungsstufen und 36 Programmen.",
    "sku": "11C5R4L",
    "brand_id": "b-reebok",
    "brand_name": "Reebok",
    "category_id": "cat-laufbaender",
    "price": 2090,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 80,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/tapis-de-course-reebok-z-tech-dc.jpg",
      "/images/products/tapis-de-course-reebok-z-tech-dc-2.webp",
      "/images/products/tapis-de-course-reebok-z-tech-dc-3.webp",
      "/images/products/tapis-de-course-reebok-z-tech-dc-4.webp",
      "/images/products/tapis-de-course-reebok-z-tech-dc-5.webp",
      "/images/products/tapis-de-course-reebok-z-tech-dc-6.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.508Z",
    "updated_at": "2026-08-24T11:53:59.508Z"
  },
  {
    "id": "prod-import-1787572439171-0152",
    "name": "Laufband Reebok FR30z Floatride",
    "slug": "tapis-de-course-reebok-fr30z-floatride",
    "description": "Das Reebok FR30z Floatride ist ein Heimlaufband, das die Stabilität und Zuverlässigkeit eines kommerziellen Geräts in ein reduziertes Design überträgt. Der Eco-Kinetic-Motor leistet maximal 4,0 PS und beschleunigt auf bis zu 20 km/h. Die Floatride+-Dämpfung mit strategisch platzierten Dämpfungszonen reduziert die Belastung der Gelenke. Zur Ausstattung gehören 15 motorisierte Steigungsstufen, 24 Motivationsprogramme, drei HRC-Programme und drei Nutzerprogramme sowie drei Zielmodi für Distanz, Zeit und Kalorien. Die Lauffläche misst 150 x 51 cm, das maximale Nutzergewicht liegt bei 150 kg, die Stellfläche bei 187 x 74 x 115 cm und das Gewicht bei 80 kg.",
    "short_description": "Laufband mit 4,0-CV-Eco-Kinetic-Motor, 0,5–20 km/h, Floatride+-Dämpfung und 15 motorisierten Steigungsstufen.",
    "sku": "MBNGI63",
    "brand_id": "b-reebok",
    "brand_name": "Reebok",
    "category_id": "cat-laufbaender",
    "price": 899,
    "compare_at_price": 1299,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 80,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/tapis-de-course-reebok-fr30z-floatride.jpg",
      "/images/products/tapis-de-course-reebok-fr30z-floatride-2.webp",
      "/images/products/tapis-de-course-reebok-fr30z-floatride-3.webp",
      "/images/products/tapis-de-course-reebok-fr30z-floatride-4.webp",
      "/images/products/tapis-de-course-reebok-fr30z-floatride-5.webp"
    ],
    "specifications": [
      {
        "id": 0,
        "name": "Couleur",
        "taxonomy": null,
        "has_variations": true,
        "terms": []
      },
      {
        "id": 0,
        "name": "Etat",
        "taxonomy": null,
        "has_variations": false,
        "terms": [
          {
            "id": 0,
            "name": "Neuf",
            "slug": "Neuf"
          }
        ]
      },
      {
        "id": 0,
        "name": "Marque",
        "taxonomy": null,
        "has_variations": false,
        "terms": [
          {
            "id": 0,
            "name": "Reebok",
            "slug": "Reebok"
          }
        ]
      }
    ],
    "created_at": "2026-08-24T11:53:59.509Z",
    "updated_at": "2026-08-24T11:53:59.509Z"
  },
  {
    "id": "prod-import-1787572439171-0153",
    "name": "Laufband Reebok Jet 100 Z",
    "slug": "tapis-de-course-reebok-jet-100-z",
    "description": "Das Reebok Jet 100 Z ist ein Laufband für das Cardiotraining zu Hause mit einem 2,0-HP-Motor und Geschwindigkeiten von 1 bis 18 km/h. Die elektronische Steigung bietet 12 Stufen, die Air-Motion-Dämpfung überträgt Luft zwischen den Dämpfungskissen und sorgt für eine stabile, komfortable Lauffläche. Die Lauffläche misst 130 x 43 cm, das maximale Nutzergewicht beträgt 110 kg. Es stehen 24 vorinstallierte Programme, ein individuelles Programm und drei Zielprogramme bereit; das LED-Display zeigt Geschwindigkeit, Zeit, Distanz, Kalorien, Puls, Steigung und Schritte. Das Laufband ist klappbar, misst aufgebaut 160 x 73,8 x 131,6 cm und zusammengeklappt 98 x 73 x 143,5 cm.",
    "short_description": "Laufband mit 2,0-HP-Motor, 1–18 km/h, 12 elektronischen Steigungsstufen, Air-Motion-Dämpfung und 24 Programmen.",
    "sku": "XAI8653",
    "brand_id": "b-reebok",
    "brand_name": "Reebok",
    "category_id": "cat-laufbaender",
    "price": 999,
    "compare_at_price": 1250,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 80,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/tapis-de-course-reebok-jet-100-z.jpg",
      "/images/products/tapis-de-course-reebok-jet-100-z-2.webp",
      "/images/products/tapis-de-course-reebok-jet-100-z-3.webp",
      "/images/products/tapis-de-course-reebok-jet-100-z-4.webp",
      "/images/products/tapis-de-course-reebok-jet-100-z-5.webp",
      "/images/products/tapis-de-course-reebok-jet-100-z-6.webp",
      "/images/products/tapis-de-course-reebok-jet-100-z-7.webp",
      "/images/products/tapis-de-course-reebok-jet-100-z-8.webp",
      "/images/products/tapis-de-course-reebok-jet-100-z-9.webp",
      "/images/products/tapis-de-course-reebok-jet-100-z-10.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.510Z",
    "updated_at": "2026-08-24T11:53:59.510Z"
  },
  {
    "id": "prod-import-1787572439171-0154",
    "name": "Laufband Reebok Jet Series 300 + Bluetooth",
    "slug": "tapis-de-course-reebok-jet-series-300-bluetooth",
    "description": "Das Reebok Jet Series 300 arbeitet mit der Air-Motion-Technologie und einer Lauffläche von 150 x 51 cm, bei der Luftkissen die Luft übertragen und sich dem Laufschritt anpassen. Der 2,5-CV-Motor erreicht Geschwindigkeiten von 1 bis 16 km/h, die Steigung ist in 15 Stufen bis maximal 10,70 Prozent verstellbar. Es stehen 27 Programme zur Verfügung, darunter Motivationsprogramme und eine Körperfettanalyse. Integrierte Lautsprecher mit MP3-Anschluss ermöglichen Training mit Musik, das maximale Nutzergewicht beträgt 140 kg. Aufgebaut misst das Gerät 192 x 86 x 143,5 cm, zusammengeklappt 124,5 x 86 x 163 cm; eine Verbindung mit Brustgurten ist nicht möglich.",
    "short_description": "Laufband mit Air-Motion-Dämpfung, 150 x 51 cm Lauffläche, 2,5-CV-Motor, 1–16 km/h, 15 Steigungsstufen und 27 Programmen.",
    "sku": "LZQXTEP",
    "brand_id": "b-reebok",
    "brand_name": "Reebok",
    "category_id": "cat-laufbaender",
    "price": 1650,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 80,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/tapis-de-course-reebok-jet-series-300-bluetooth.jpg",
      "/images/products/tapis-de-course-reebok-jet-series-300-bluetooth-2.webp",
      "/images/products/tapis-de-course-reebok-jet-series-300-bluetooth-3.webp",
      "/images/products/tapis-de-course-reebok-jet-series-300-bluetooth-4.webp",
      "/images/products/tapis-de-course-reebok-jet-series-300-bluetooth-5.webp",
      "/images/products/tapis-de-course-reebok-jet-series-300-bluetooth-6.webp",
      "/images/products/tapis-de-course-reebok-jet-series-300-bluetooth-7.webp",
      "/images/products/tapis-de-course-reebok-jet-series-300-bluetooth-8.webp",
      "/images/products/tapis-de-course-reebok-jet-series-300-bluetooth-9.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.512Z",
    "updated_at": "2026-08-24T11:53:59.512Z"
  },
  {
    "id": "prod-import-1787572439171-0155",
    "name": "Laufband Reebok FR20z Floatride",
    "slug": "tapis-de-course-reebok-fr20z-floatride",
    "description": "Das Reebok FR20z Floatride verbindet die Robustheit eines kommerziellen Laufbands mit einem eleganten, minimalistischen Design für den Heimbereich. Der Eco-Kinetic-Motor leistet maximal 2,25 PS und erreicht bis zu 18 km/h. Die Floatride+-Dämpfung mit strategisch platzierten Zonen verringert die Stoßbelastung der Gelenke und absorbiert Energie effektiv. Zur Ausstattung zählen 15 motorisierte Steigungsstufen, 24 Motivationsprogramme und drei Nutzerprogramme. Die Lauffläche misst 140 x 46 cm, das maximale Nutzergewicht beträgt 120 kg, die Stellfläche 177 x 69 x 115 cm und das Gewicht 72 kg; Zwift und Kinomap sind kompatibel.",
    "short_description": "Laufband mit 2,25-CV-Eco-Kinetic-Motor, 1–18 km/h, Floatride+-Dämpfung, 15 Steigungsstufen und 24 Programmen.",
    "sku": "A127C2F",
    "brand_id": "b-reebok",
    "brand_name": "Reebok",
    "category_id": "cat-laufbaender",
    "price": 699,
    "compare_at_price": 999,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 80,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/tapis-de-course-reebok-fr20z-floatride.jpg",
      "/images/products/tapis-de-course-reebok-fr20z-floatride-2.webp",
      "/images/products/tapis-de-course-reebok-fr20z-floatride-3.webp",
      "/images/products/tapis-de-course-reebok-fr20z-floatride-4.webp",
      "/images/products/tapis-de-course-reebok-fr20z-floatride-5.webp"
    ],
    "specifications": [
      {
        "id": 0,
        "name": "Couleur",
        "taxonomy": null,
        "has_variations": true,
        "terms": []
      },
      {
        "id": 0,
        "name": "Etat",
        "taxonomy": null,
        "has_variations": false,
        "terms": [
          {
            "id": 0,
            "name": "Neuf",
            "slug": "Neuf"
          }
        ]
      },
      {
        "id": 0,
        "name": "Marque",
        "taxonomy": null,
        "has_variations": false,
        "terms": [
          {
            "id": 0,
            "name": "Reebok",
            "slug": "Reebok"
          }
        ]
      }
    ],
    "created_at": "2026-08-24T11:53:59.513Z",
    "updated_at": "2026-08-24T11:53:59.513Z"
  },
  {
    "id": "prod-import-1787572439171-0156",
    "name": "Heimtrainer Adidas One C-21",
    "slug": "velo-dappartement-adidas-one-c-21",
    "description": "Der Adidas One C-21 ist ein komplett ausgestattetes Fitnessbike für Cardiotraining und die Kräftigung der unteren Muskelgruppen ohne Stoßbelastung der Gelenke. Das 9-kg-Schwungrad sorgt für einen gleichmäßigen Bewegungsablauf, 24 elektronische Widerstandsstufen und 12 Fitnessprogramme sowie 4 Nutzerprogramme ermöglichen Dauer- und Intervalltraining. Die integrierten Handpulssensoren messen den Puls, das LCD-Display zeigt Geschwindigkeit, Zeit, Distanz, Kalorien, Puls, Watt, Trittfrequenz und Widerstand. Eine Tablet-Halterung, Lautsprecher mit Bluetooth und ein Flaschenhalter gehören zur Ausstattung. Der breite, gepolsterte Sitz ist vertikal und horizontal verstellbar, das maximale Nutzergewicht liegt bei 150 kg und die Stellfläche bei 107 x 57 x 147 cm.",
    "short_description": "Fitnessbike mit 9-kg-Schwungrad, 24 elektronischen Widerstandsstufen, 12 Programmen sowie 4 Nutzerprogrammen und Bluetooth.",
    "sku": "9WRTKV9",
    "brand_id": "b-velo",
    "brand_name": "Vélo",
    "category_id": "cat-heimtrainer",
    "price": 699,
    "compare_at_price": 899,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 45,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/velo-dappartement-adidas-one-c-21.jpg",
      "/images/products/velo-dappartement-adidas-one-c-21-2.webp",
      "/images/products/velo-dappartement-adidas-one-c-21-3.webp",
      "/images/products/velo-dappartement-adidas-one-c-21-4.webp",
      "/images/products/velo-dappartement-adidas-one-c-21-5.webp",
      "/images/products/velo-dappartement-adidas-one-c-21-6.webp",
      "/images/products/velo-dappartement-adidas-one-c-21-7.webp",
      "/images/products/velo-dappartement-adidas-one-c-21-8.webp",
      "/images/products/velo-dappartement-adidas-one-c-21-9.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.514Z",
    "updated_at": "2026-08-24T11:53:59.514Z"
  },
  {
    "id": "prod-import-1787572439171-0157",
    "name": "Heimtrainer Adidas One C-24c",
    "slug": "velo-dappartement-adidas-one-c-24c",
    "description": "Der Adidas One C-24c vereint hochwertige Funktionen auf kompaktem Raum und ist für die Verbesserung der allgemeinen Fitness konzipiert. Das 9-kg-Schwungrad erzeugt einen flüssigen, konstanten Bewegungsablauf, der das Fahrgefühl auf offener Straße nachbildet. Über 32 elektronische Widerstandsstufen und 18 voreingestellte Programme lässt sich die Intensität am Bedienrad regeln, das LED-Display zeigt Geschwindigkeit, Zeit, Distanz, Kalorien und Umdrehungen pro Minute. Eine Bluetooth-Verbindung, eine Tablet-Halterung und ein USB-Ladeport sind vorhanden. Der Sitz ist doppelt verstellbar, das maximale Nutzergewicht beträgt 120 kg, die Sitzhöhe reicht von 83,5 bis 109,5 cm und die Stellfläche misst 110 x 58 x 154,5 cm.",
    "short_description": "Kompaktes Fitnessbike mit 9-kg-Schwungrad, 32 elektronischen Widerstandsstufen, 18 Programmen und LED-Display.",
    "sku": "4VF4CVJ",
    "brand_id": "b-velo",
    "brand_name": "Vélo",
    "category_id": "cat-heimtrainer",
    "price": 500,
    "compare_at_price": 600,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 45,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/velo-dappartement-adidas-one-c-24c.jpg",
      "/images/products/velo-dappartement-adidas-one-c-24c-2.webp",
      "/images/products/velo-dappartement-adidas-one-c-24c-3.webp",
      "/images/products/velo-dappartement-adidas-one-c-24c-4.webp",
      "/images/products/velo-dappartement-adidas-one-c-24c-5.webp",
      "/images/products/velo-dappartement-adidas-one-c-24c-6.webp",
      "/images/products/velo-dappartement-adidas-one-c-24c-7.webp",
      "/images/products/velo-dappartement-adidas-one-c-24c-8.webp",
      "/images/products/velo-dappartement-adidas-one-c-24c-9.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.515Z",
    "updated_at": "2026-08-24T11:53:59.515Z"
  },
  {
    "id": "prod-import-1787572439171-0158",
    "name": "Heimtrainer BH Berlin SC100",
    "slug": "velo-dappartement-bh-berlin-sc100",
    "description": "Der BH Berlin SC100 ist ein ergometrisches Fitnessbike mit magnetischer Bremse und einem 9-kg-Schwungrad für regelmäßiges Heimtraining von drei bis sieben Stunden pro Woche. Das wartungsfreie Magnetbremssystem ermöglicht ein leises, gleichmäßiges Treten mit unterschiedlichen Widerständen. Das LCD-Display zeigt Zeit, Geschwindigkeit, zurückgelegte Distanz, verbrannte Kalorien und Herzfrequenz, der Widerstand lässt sich in 24 Stufen regeln. Zu den Programmen gehören ein manuelles Programm, 12 voreingestellte Programme, ein Wattprogramm und vier herzfrequenzgesteuerte Programme. Sitz und Lenker sind verstellbar, das maximale Nutzergewicht beträgt 130 kg, das Gerätegewicht 31 kg und die Stellfläche 110 x 52 x 146 cm.",
    "short_description": "Ergometer mit magnetischer Bremse, 9-kg-Schwungrad, 24 Intensitätsstufen und LCD-Display für regelmäßiges Heimtraining.",
    "sku": "SZ73Z22",
    "brand_id": "b-bh",
    "brand_name": "BH",
    "category_id": "cat-heimtrainer",
    "price": 399,
    "compare_at_price": 499,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 45,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/velo-dappartement-bh-berlin-sc100.jpg",
      "/images/products/velo-dappartement-bh-berlin-sc100-2.webp",
      "/images/products/velo-dappartement-bh-berlin-sc100-3.webp",
      "/images/products/velo-dappartement-bh-berlin-sc100-4.webp",
      "/images/products/velo-dappartement-bh-berlin-sc100-5.webp",
      "/images/products/velo-dappartement-bh-berlin-sc100-6.webp",
      "/images/products/velo-dappartement-bh-berlin-sc100-7.webp",
      "/images/products/velo-dappartement-bh-berlin-sc100-8.webp",
      "/images/products/velo-dappartement-bh-berlin-sc100-9.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.516Z",
    "updated_at": "2026-08-24T11:53:59.516Z"
  },
  {
    "id": "prod-import-1787572439171-0159",
    "name": "Heimtrainer BH Carbon Bike RS",
    "slug": "velo-dappartement-bh-carbon-bike-rs",
    "description": "Das BH Carbon Bike RS ist für intensive Trainingseinheiten ausgelegt und bietet ein LCD-Display mit 24 Intensitätsstufen sowie 30 voreingestellten Programmen. Über Bluetooth FTMS lassen sich Fitness-Apps wie Zwift oder Kinomap nutzen. Der verstärkte Rahmen sorgt für Sicherheit und Stabilität, der XXL-Sitz und die ergonomische Form erhöhen den Komfort. Integrierte Lautsprecher geben die Musik vom Smartphone oder Tablet wieder. Das 14-kg-Schwungrad, zwei Nutzerprofile, drei HRC-Programme und ein Körperfett-Test gehören zur Ausstattung; das maximale Nutzergewicht liegt bei 130 kg, das Gerätegewicht bei 53 kg und die Stellfläche bei 115 x 54 x 153 cm.",
    "short_description": "Fitnessbike für intensives Training mit 14-kg-Schwungrad, 24 Intensitätsstufen, 30 Programmen und Bluetooth FTMS.",
    "sku": "98293KC",
    "brand_id": "b-bh",
    "brand_name": "BH",
    "category_id": "cat-heimtrainer",
    "price": 649,
    "compare_at_price": 849,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 45,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/velo-dappartement-bh-carbon-bike-rs.jpg",
      "/images/products/velo-dappartement-bh-carbon-bike-rs-2.webp",
      "/images/products/velo-dappartement-bh-carbon-bike-rs-3.webp",
      "/images/products/velo-dappartement-bh-carbon-bike-rs-4.webp",
      "/images/products/velo-dappartement-bh-carbon-bike-rs-5.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.517Z",
    "updated_at": "2026-08-24T11:53:59.517Z"
  },
  {
    "id": "prod-import-1787572439171-0160",
    "name": "Heimtrainer BH i.TFB Schwarz",
    "slug": "velo-dappartement-bh-itfb-noir",
    "description": "Der BH i.TFB ist ein semi-professionelles Fitnessbike für hochintensive Trainingseinheiten und für den Dauereinsatz von mehr als 20 Stunden pro Woche geeignet. Der offene Rahmen erleichtert den Einstieg und ist damit auch für die Rehabilitation geeignet. Die i.Concept-3.0-FTMS-Technologie verbindet das Gerät mit Apps wie Zwift oder Kinomap. Der Monitor M10 bietet 12 voreingestellte Programme, 24 Intensitätsstufen, vier Zufallsprogramme, anpassbare Profile und eine herzfrequenzgesteuerte Funktion. Das 14-kg-Schwungrad und die magnetische Bremse sorgen für einen ruhigen Lauf; das maximale Nutzergewicht beträgt 130 kg, das Gerätegewicht 53 kg und die Stellfläche 130 x 62 x 156 cm.",
    "short_description": "Semi-professionelles Fitnessbike mit offenem Rahmen, 14-kg-Schwungrad, i.Concept 3.0 FTMS und 12 Programmen.",
    "sku": "Y749E1H",
    "brand_id": "b-bh",
    "brand_name": "BH",
    "category_id": "cat-heimtrainer",
    "price": 999,
    "compare_at_price": 1199,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 45,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/velo-dappartement-bh-itfb-noir.jpg",
      "/images/products/velo-dappartement-bh-itfb-noir-2.webp",
      "/images/products/velo-dappartement-bh-itfb-noir-3.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.517Z",
    "updated_at": "2026-08-24T11:53:59.517Z"
  },
  {
    "id": "prod-import-1787572439171-0161",
    "name": "Heimtrainer BH Vanquish",
    "slug": "velo-dappartement-bh-vanquish",
    "description": "Der BH Vanquish ist ein semi-professionelles Fitnessbike für hochintensive Einheiten mit einer Belastbarkeit von mehr als 20 Stunden pro Woche. Der offene Rahmen und der ergonomische Lenker erleichtern den Zugang und eignen sich auch für Rehabilitationsübungen. Die i.Concept-3.0-FTMS-Technologie stellt die Verbindung zu Zwift oder Kinomap her. Der LCD-Monitor m12i bietet 24 Intensitätsstufen, 30 voreingestellte Programme, zwei Nutzerprofile, drei HRC-Programme und einen Körperfett-Test. Das 14-kg-Schwungrad arbeitet mit magnetischer Bremse, das maximale Nutzergewicht beträgt 130 kg, das Gerätegewicht 53 kg und die Stellfläche 130 x 62 x 156 cm.",
    "short_description": "Semi-professionelles Fitnessbike mit offenem Rahmen, 14-kg-Schwungrad, LCD-Monitor mit 30 Programmen und Bluetooth FTMS.",
    "sku": "5OAVRSG",
    "brand_id": "b-bh",
    "brand_name": "BH",
    "category_id": "cat-heimtrainer",
    "price": 999,
    "compare_at_price": 1199,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 45,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/velo-dappartement-bh-vanquish.jpg",
      "/images/products/velo-dappartement-bh-vanquish-2.webp",
      "/images/products/velo-dappartement-bh-vanquish-3.webp",
      "/images/products/velo-dappartement-bh-vanquish-4.webp",
      "/images/products/velo-dappartement-bh-vanquish-5.webp",
      "/images/products/velo-dappartement-bh-vanquish-6.webp",
      "/images/products/velo-dappartement-bh-vanquish-7.webp",
      "/images/products/velo-dappartement-bh-vanquish-8.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.518Z",
    "updated_at": "2026-08-24T11:53:59.518Z"
  },
  {
    "id": "prod-import-1787572439171-0162",
    "name": "Heimtrainer BH Vanquish Multimedia",
    "slug": "velo-dappartement-bh-vanquish-multimedia",
    "description": "Der BH Vanquish Multimedia ist ein verstärktes Fitnessbike mit offenem Rahmen, 10-Zoll-Touchscreen und 16 voreingestellten Trainingsmodi. Über den Multimedia-Bildschirm lassen sich integrierte Apps wie Netflix, YouTube, Disney+ und Spotify nutzen, außerdem sind Screen Mirroring und Bluetooth FTMS möglich. Fünf Nutzerprofile erlauben die unabhängige Nutzung durch bis zu fünf Personen, Kopfhörer lassen sich kabellos verbinden. Der Monitor bietet 24 Intensitätsstufen, 16 Programme, drei HRC-Programme und einen Fitnesstest. Das 14-kg-Schwungrad arbeitet mit magnetischer Bremse, das maximale Nutzergewicht beträgt 130 kg, das Gerätegewicht 53 kg und die Stellfläche 130 x 62 x 156 cm.",
    "short_description": "Semi-professionelles Fitnessbike mit offenem Rahmen, 10-Zoll-Touchscreen, 16 Programmen und Multimedia-Apps.",
    "sku": "LX756ZK",
    "brand_id": "b-bh",
    "brand_name": "BH",
    "category_id": "cat-heimtrainer",
    "price": 1399,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 45,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/velo-dappartement-bh-vanquish-multimedia.jpg",
      "/images/products/velo-dappartement-bh-vanquish-multimedia-2.webp",
      "/images/products/velo-dappartement-bh-vanquish-multimedia-3.webp",
      "/images/products/velo-dappartement-bh-vanquish-multimedia-4.webp",
      "/images/products/velo-dappartement-bh-vanquish-multimedia-5.webp",
      "/images/products/velo-dappartement-bh-vanquish-multimedia-6.webp",
      "/images/products/velo-dappartement-bh-vanquish-multimedia-7.webp",
      "/images/products/velo-dappartement-bh-vanquish-multimedia-8.webp",
      "/images/products/velo-dappartement-bh-vanquish-multimedia-9.webp",
      "/images/products/velo-dappartement-bh-vanquish-multimedia-10.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.518Z",
    "updated_at": "2026-08-24T11:53:59.518Z"
  },
  {
    "id": "prod-import-1787572439171-0163",
    "name": "Heimtrainer BH Berlin Connect",
    "slug": "velo-dappartement-bh-berlin-connect",
    "description": "Der BH Berlin Connect ist ein ergometrisches Fitnessbike mit magnetischer Bremse und 9-kg-Schwungrad für regelmäßiges Heimtraining von drei bis sieben Stunden pro Woche. Das LED-Display zeigt Geschwindigkeit beziehungsweise Trittfrequenz, Zeit, Distanz, Watt beziehungsweise Kalorien und Puls; der Widerstand ist in 24 Stufen einstellbar. Der Monitor bietet sechs Modi: manuell, Programme, Watt, Nutzer, Herzfrequenz und Zufall, dazu neun voreingestellte Programme, ein Wattprogramm und vier HRC-Programme. Sitz und Lenker sind verstellbar, der Lenker lässt sich zusätzlich drehen. Das maximale Nutzergewicht beträgt 130 kg, das Gerätegewicht 31 kg und die Stellfläche 110 x 52 x 146 cm; Bluetooth FTMS ist integriert.",
    "short_description": "Ergometer mit magnetischer Bremse, 9-kg-Schwungrad, 24 Intensitätsstufen, LED-Display und Bluetooth FTMS.",
    "sku": "VC1F6JF",
    "brand_id": "b-bh",
    "brand_name": "BH",
    "category_id": "cat-heimtrainer",
    "price": 499,
    "compare_at_price": 599,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 45,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/velo-dappartement-bh-berlin-connect.jpg",
      "/images/products/velo-dappartement-bh-berlin-connect-2.webp",
      "/images/products/velo-dappartement-bh-berlin-connect-3.webp",
      "/images/products/velo-dappartement-bh-berlin-connect-4.webp",
      "/images/products/velo-dappartement-bh-berlin-connect-5.webp",
      "/images/products/velo-dappartement-bh-berlin-connect-6.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.519Z",
    "updated_at": "2026-08-24T11:53:59.519Z"
  },
  {
    "id": "prod-import-1787572439171-0164",
    "name": "Heimtrainer BH Boston",
    "slug": "velo-dappartement-bh-boston",
    "description": "Der BH Boston ist ein vielseitiges Fitnessbike für ein vollständiges Training zu Hause, mit 9-kg-Schwungrad und magnetischem Widerstand. Der LED-OMA-Monitor bietet 32 Intensitätsstufen und voreingestellte Programme, darunter manuell, Anfänger, Fortgeschritten, Sport, Cardio mit Bluetooth, Watt-Erholung und Körperfettanalyse. Über den FTMS-Standard und Bluetooth lassen sich Trainings-Apps wie Zwift und Kinomap nutzen. Zu den Funktionen gehören ein Konstantleistungsprogramm, ein Flaschenhalter und eine Bodenhöhenverstellung. Das maximale Nutzergewicht beträgt 150 kg, das Gerätegewicht 40 kg, die Stellfläche 109 x 56 x 149 cm und der Abstand zwischen Sattel und Pedale 71 bis 94 cm.",
    "short_description": "Fitnessbike mit 9-kg-Schwungrad, 32 Intensitätsstufen, LED-OMA-Monitor und 12 Programmen für das Training zu Hause.",
    "sku": "N3E3U4K",
    "brand_id": "b-bh",
    "brand_name": "BH",
    "category_id": "cat-heimtrainer",
    "price": 949,
    "compare_at_price": 1149,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 45,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/velo-dappartement-bh-boston.jpg",
      "/images/products/velo-dappartement-bh-boston-2.webp",
      "/images/products/velo-dappartement-bh-boston-3.webp",
      "/images/products/velo-dappartement-bh-boston-4.webp",
      "/images/products/velo-dappartement-bh-boston-5.webp",
      "/images/products/velo-dappartement-bh-boston-6.webp",
      "/images/products/velo-dappartement-bh-boston-7.webp",
      "/images/products/velo-dappartement-bh-boston-8.webp",
      "/images/products/velo-dappartement-bh-boston-9.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.520Z",
    "updated_at": "2026-08-24T11:53:59.520Z"
  },
  {
    "id": "prod-import-1787572439171-0165",
    "name": "Heimtrainer BH Inertia H720 LED",
    "slug": "velo-dappartement-bh-inertia-h720-led",
    "description": "Der BH Inertia H720 LED ist auf maximalen Komfort ausgelegt und verbessert die Nutzererfahrung durch vollständige Konnektivität und eine optimale Sitzposition. Die horizontale und vertikale Sitzverstellung sowie das ergonomische Design richten Hüfte, Knie und Pedale aufeinander aus. Der Poly-V-Riemen sorgt für eine kraftvolle und sehr leise Kraftübertragung ohne Wartungsaufwand. Der 16-Zoll-LED-Monitor (SK2000L) zeigt den Trainingsverlauf über eine LED-Punktmatrix und arbeitet mit Selbsterregung, sodass kein Stromanschluss nötig ist. Er bietet acht vordefinierte Profile, 25 Widerstandsstufen, HRC-, manuelle und Nutzerprogramme sowie einen Fitnesstest; das maximale Nutzergewicht beträgt 180 kg, das Gerätegewicht 66 kg und die Stellfläche 130 x 62 x 159 cm.",
    "short_description": "Fitnessbike mit Poly-V-Riemen, 25 Widerstandsstufen, 16-Zoll-LED-Monitor und Selbsterregung für den Dauereinsatz.",
    "sku": "T1L992Y",
    "brand_id": "b-bh",
    "brand_name": "BH",
    "category_id": "cat-heimtrainer",
    "price": 2749,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 45,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/velo-dappartement-bh-inertia-h720-led.jpg",
      "/images/products/velo-dappartement-bh-inertia-h720-led-2.webp",
      "/images/products/velo-dappartement-bh-inertia-h720-led-3.webp",
      "/images/products/velo-dappartement-bh-inertia-h720-led-4.webp",
      "/images/products/velo-dappartement-bh-inertia-h720-led-5.webp",
      "/images/products/velo-dappartement-bh-inertia-h720-led-6.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.521Z",
    "updated_at": "2026-08-24T11:53:59.521Z"
  },
  {
    "id": "prod-import-1787572439171-0166",
    "name": "Heimtrainer BH Rhone",
    "slug": "velo-dappartement-bh-rhone",
    "description": "Der BH Rhone H1205 bietet 32 Intensitätsstufen und drei voreingestellte Programme für unterschiedliche Trainingsarten. Der Widerstand lässt sich direkt am Lenker verstellen. Über Bluetooth FTMS kommuniziert das Fitnessbike mit Trainings-Apps wie Zwift oder Kinomap. Ein LED-Ring wechselt die Farbe je nach Widerstand, das dreifarbig hinterleuchtete LCD-Display zeigt die Trainingsdaten und ist mit einer universellen Halterung für Smartphone oder Tablet ausgestattet. Der offene Rahmen, der XXL-Sitz und der Multifunktionslenker erhöhen den Komfort; das 8-kg-Schwungrad arbeitet mit magnetischer Bremse, das maximale Nutzergewicht beträgt 120 kg, das Gerätegewicht 39 kg und die Stellfläche 115 x 80 x 136 cm.",
    "short_description": "Fitnessbike mit 32 Intensitätsstufen, 3 Programmen, Widerstandsregelung am Lenker und Bluetooth FTMS.",
    "sku": "FS19XS1",
    "brand_id": "b-bh",
    "brand_name": "BH",
    "category_id": "cat-heimtrainer",
    "price": 549,
    "compare_at_price": 749,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 45,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/velo-dappartement-bh-rhone.jpg",
      "/images/products/velo-dappartement-bh-rhone-2.webp",
      "/images/products/velo-dappartement-bh-rhone-3.webp",
      "/images/products/velo-dappartement-bh-rhone-4.webp",
      "/images/products/velo-dappartement-bh-rhone-5.webp",
      "/images/products/velo-dappartement-bh-rhone-6.webp",
      "/images/products/velo-dappartement-bh-rhone-7.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.522Z",
    "updated_at": "2026-08-24T11:53:59.522Z"
  },
  {
    "id": "prod-import-1787572439171-0167",
    "name": "Heimtrainer BH SK8000",
    "slug": "velo-dappartement-bh-sk8000",
    "description": "Der BH SK8000 ist ein robuster Upright-Heimtrainer, der das Tretgef?hl auf der Stra?e realistisch nachbildet. Er ist f?r intensiven Einsatz konzipiert und bietet Leistung und Komfort f?r alle Nutzer. Der Mehrpositionslenker erm?glicht eine nat?rliche Haltung w?hrend des Trainings, w?hrend die verstellbare Sitzposition f?r eine optimale K?rperhaltung sorgt. Die LED-Konsole bietet eine gro?e Auswahl an Trainingsprogrammen; das Ger?t verf?gt ?ber einen Poly-V-Riemenantrieb, Handpulssensoren, Transportrollen und eine maximale Nutzergewichtskapazit?t von 190 kg.",
    "short_description": "Robuster Upright-Heimtrainer f?r intensiven Einsatz mit nat?rlichem Tretgef?hl, multipositions-Lenker und LED-Konsole mit vielf?ltigen Trainingsprogrammen.",
    "sku": "1WA2N62",
    "brand_id": "b-bh",
    "brand_name": "BH",
    "category_id": "cat-heimtrainer",
    "price": 3554,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 45,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/velo-dappartement-bh-sk8000.jpg",
      "/images/products/velo-dappartement-bh-sk8000-2.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.523Z",
    "updated_at": "2026-08-24T11:53:59.523Z"
  },
  {
    "id": "prod-import-1787572439171-0168",
    "name": "Heimtrainer BH TFB Multimedia",
    "slug": "velo-dappartement-bh-tfb-multimedia",
    "description": "Der BH TFB Multimedia ist ein verst?rkter Heimtrainer mit offenem Rahmen, der einen leichten Zugang erm?glicht und sich ideal auch f?r Rehabilitationszwecke eignet. Der 10-Zoll-Multimedia-Touchscreen bietet 16 voreingestellte Trainingsmodi, 24 Intensit?tsstufen und die M?glichkeit, eigene Programme zu speichern. ?ber den Bildschirm k?nnen Apps wie Netflix, YouTube, Disney+ und Spotify genutzt werden, zudem unterst?tzt er Screen Mirroring, Bluetooth FTMS sowie die Verbindung mit Kopfh?rern, Herzfrequenzsensoren und Smartwatches. Das Ger?t bietet einen Magnetbremswiderstand mit 14-kg-Schwungrad, horizontal und vertikal verstellbaren Sitz, Kontaktpulsmessung, Ventilator, Flaschenhalter und Transportrollen bei einer maximalen Nutzerlast von 130 kg.",
    "short_description": "Verst?rkter Heimtrainer mit offenem Rahmen f?r leichten Zugang, 10-Zoll-Touchscreen und 16 voreingestellten Trainingsmodi inklusive Multimedia-Funktionen.",
    "sku": "2G7W1ZX",
    "brand_id": "b-bh",
    "brand_name": "BH",
    "category_id": "cat-heimtrainer",
    "price": 1399,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 45,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/velo-dappartement-bh-tfb-multimedia.jpg",
      "/images/products/velo-dappartement-bh-tfb-multimedia-2.webp",
      "/images/products/velo-dappartement-bh-tfb-multimedia-3.webp",
      "/images/products/velo-dappartement-bh-tfb-multimedia-4.webp",
      "/images/products/velo-dappartement-bh-tfb-multimedia-5.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.523Z",
    "updated_at": "2026-08-24T11:53:59.523Z"
  },
  {
    "id": "prod-import-1787572439171-0169",
    "name": "Heimtrainer BH Carbon Bike RS Multimedia",
    "slug": "velo-dappartement-bh-carbon-bike-rs-multimedia",
    "description": "Das BH Carbon Bike RS Multimedia ist ein Heimtrainer f?r den Heimgebrauch, der mit einem Carbonriemenantrieb und einem Magnetbremssystem ein leises und geschmeidiges Training erm?glicht. Die 7 kg ?quivalente Schwungmasse sorgt f?r eine gleichm??ige Trittbewegung, w?hrend der 5,5-Zoll-LCD-Monitor Trainingsdaten wie Zeit, Geschwindigkeit, Distanz, Kalorien und Puls anzeigt. Der Sattel ist vertikal und horizontal verstellbar, die Pedale sind mit Riemen ausgestattet und das Ger?t verf?gt ?ber Handpulssensoren, Transportrollen, einen Flaschenhalter und Nivellierf??e. Mit einer maximalen Nutzerlast von 110 kg eignet es sich ideal f?r regelm??iges Cardio-Training zu Hause.",
    "short_description": "Leiser Heimtrainer mit Carbonriemenantrieb, 7-kg-Schwungmasse und 5,5-Zoll-LCD-Monitor f?r effizientes Cardio-Training zu Hause.",
    "sku": "IOT263B",
    "brand_id": "b-bh",
    "brand_name": "BH",
    "category_id": "cat-heimtrainer",
    "price": 899,
    "compare_at_price": 1099,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 45,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/velo-dappartement-bh-carbon-bike-rs-multimedia.jpg",
      "/images/products/velo-dappartement-bh-carbon-bike-rs-multimedia-2.webp",
      "/images/products/velo-dappartement-bh-carbon-bike-rs-multimedia-3.webp",
      "/images/products/velo-dappartement-bh-carbon-bike-rs-multimedia-4.webp",
      "/images/products/velo-dappartement-bh-carbon-bike-rs-multimedia-5.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.524Z",
    "updated_at": "2026-08-24T11:53:59.524Z"
  },
  {
    "id": "prod-import-1787572439171-0170",
    "name": "Heimtrainer BH Inertia H720R SmartFocus",
    "slug": "velo-dappartement-bh-ergo-ems",
    "description": "Das BH Inertia H720R SmartFocus ist ein Sitzergometer, das maximalen Komfort mit einfacher Zug?nglichkeit durch den offenen Rahmen kombiniert. Der horizontal und vertikal verstellbare Sitz mit R?ckenlehne sowie die ergonomische Konstruktion sorgen f?r eine optimale Trainingshaltung. Dank Poly-V-Riemenantrieb und Magnetbremssystem arbeitet das Ger?t leise und wartungsarm, unterst?tzt durch 24 Widerstandsstufen und vielf?ltige Programme. Die SmartFocus-16-Zoll-Konsole bietet Touch-Bedienung, Internetzugang, Multimedia-Funktionen und Trainings?berwachung bei einer maximalen Nutzerlast von 130 kg.",
    "short_description": "Komfortables Sitzergometer mit SmartFocus-16-Zoll-Konsole, horizontal und vertikal verstellbarem Sitz und leiser Poly-V-Riemen?bertragung.",
    "sku": "HGKBIS2",
    "brand_id": "b-bh",
    "brand_name": "BH",
    "category_id": "cat-heimtrainer",
    "price": 799,
    "compare_at_price": 999,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 45,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/velo-dappartement-bh-ergo-ems.jpg",
      "/images/products/velo-dappartement-bh-ergo-ems-2.webp",
      "/images/products/velo-dappartement-bh-ergo-ems-3.webp",
      "/images/products/velo-dappartement-bh-ergo-ems-4.webp",
      "/images/products/velo-dappartement-bh-ergo-ems-5.webp",
      "/images/products/velo-dappartement-bh-ergo-ems-6.webp",
      "/images/products/velo-dappartement-bh-ergo-ems-7.webp",
      "/images/products/velo-dappartement-bh-ergo-ems-8.webp",
      "/images/products/velo-dappartement-bh-ergo-ems-9.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.525Z",
    "updated_at": "2026-08-24T11:53:59.525Z"
  },
  {
    "id": "prod-import-1787572439171-0171",
    "name": "Heimtrainer BH i.Pixel Program",
    "slug": "velo-dappartement-bh-artic",
    "description": "Der BH i.Pixel Program ist ein eleganter, faltbarer Heimtrainer, der sich leicht verstauen l?sst und dennoch ein stabiles, komfortables Training bietet. Mit 24 elektronisch gesteuerten Widerstandsstufen, 12 voreingestellten Programmen und Handpulssensoren l?sst sich das Training individuell anpassen. Dank i.Concept-Technologie kann ein Smartphone oder Tablet per Bluetooth verbunden werden, um Apps wie Kinomap oder Run on Earth f?r interaktive Strecken und Workouts zu nutzen. Das Ger?t verf?gt ?ber einen verstellbaren Sattel, rutschfeste Pedale, Transportrollen und unterst?tzt ein maximales Nutzergewicht von 90 kg.",
    "short_description": "Elegantes, faltbares Heimfahrrad mit i.Concept-Technologie, 24 Widerstandsstufen und App-Kompatibilit?t f?r interaktives Training zu Hause.",
    "sku": "8D5DF7D",
    "brand_id": "b-bh",
    "brand_name": "BH",
    "category_id": "cat-heimtrainer",
    "price": 349,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 45,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/velo-dappartement-bh-artic.jpg",
      "/images/products/velo-dappartement-bh-artic-2.webp",
      "/images/products/velo-dappartement-bh-artic-3.webp",
      "/images/products/velo-dappartement-bh-artic-4.webp",
      "/images/products/velo-dappartement-bh-artic-5.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.526Z",
    "updated_at": "2026-08-24T11:53:59.526Z"
  },
  {
    "id": "prod-import-1787572439171-0172",
    "name": "Heimtrainer BH Artic Comfort Program",
    "slug": "velo-dappartement-bh-artic-dual",
    "description": "Der BH Artic Comfort Program ist ein komfortabler Heimtrainer, der durch seinen offenen Rahmen und den XXL-Sitz mit R?ckenlehne besonders leicht zug?nglich ist. Das Magnetbremssystem mit 8 kg ?quivalenter Schwungmasse sorgt f?r einen leisen, gleichm??igen Tritt, w?hrend 24 Widerstandsstufen und 12 Profile abwechslungsreiche Workouts erm?glichen. Die LCD-Konsole zeigt Trainingsdaten wie Zeit, Geschwindigkeit, Distanz, Kalorien und Puls an und unterst?tzt die Herzfrequenzmessung per Handkontakt oder optionalem Gurt. Mit verstellbarem Lenker und Sitz, Transportrollen und einer maximalen Nutzerlast von 110 kg ist er ideal f?r regelm??iges Training zu Hause.",
    "short_description": "Komfortabler Heimtrainer mit XXL-Sitz, R?ckenlehne, Magnetbremssystem und LCD-Konsole f?r gelenkschonendes Cardio-Training.",
    "sku": "UAUJ2UN",
    "brand_id": "b-bh",
    "brand_name": "BH",
    "category_id": "cat-heimtrainer",
    "price": 399,
    "compare_at_price": 479,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 45,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/velo-dappartement-bh-artic-dual.jpg",
      "/images/products/velo-dappartement-bh-artic-dual-2.webp",
      "/images/products/velo-dappartement-bh-artic-dual-3.webp",
      "/images/products/velo-dappartement-bh-artic-dual-4.webp",
      "/images/products/velo-dappartement-bh-artic-dual-5.webp",
      "/images/products/velo-dappartement-bh-artic-dual-6.webp",
      "/images/products/velo-dappartement-bh-artic-dual-7.webp",
      "/images/products/velo-dappartement-bh-artic-dual-8.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.526Z",
    "updated_at": "2026-08-24T11:53:59.526Z"
  },
  {
    "id": "prod-import-1787572439171-0173",
    "name": "Heimtrainer Reebok Jet 100 Series",
    "slug": "velo-dappartement-bh-nexor-multimedia-h1065tftm",
    "description": "Der Reebok Jet 100 Series ist ein Heimtrainer f?r ambitioniertes Cardio-Training zu Hause. Das 9-kg-Schwungrad und die Air Motion-Technologie sorgen f?r einen fl?ssigen, gleichm??igen Tritt ?ber 32 elektronische Widerstandsstufen. Die Konsole mit 5,75-Zoll-LCD-Display bietet 19 Programme und zeigt wichtige Trainingsdaten wie Geschwindigkeit, Zeit, Distanz, Kalorien, Puls, Watt und U/min an. Dank verstellbarem Sitz, Handpulssensoren, integriertem Tablethalter, Transportrollen und einer maximalen Nutzerlast von 120 kg ist er eine zuverl?ssige Wahl f?r regelm??ige Workouts.",
    "short_description": "Solider Heimtrainer mit 9-kg-Schwungrad, 32 Widerstandsstufen und Air Motion-Technologie f?r ein fl?ssiges, forderndes Training.",
    "sku": "8TJQ7D6",
    "brand_id": "b-bh",
    "brand_name": "BH",
    "category_id": "cat-heimtrainer",
    "price": 599,
    "compare_at_price": 849,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 45,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/velo-dappartement-bh-nexor-multimedia-h1065tftm.jpg"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.527Z",
    "updated_at": "2026-08-24T11:53:59.527Z"
  },
  {
    "id": "prod-import-1787572439171-0174",
    "name": "Heimtrainer Reebok A4.0 Astroride",
    "slug": "velo-dappartement-bh-carbon-bike-rs-manual",
    "description": "Der Reebok A4.0 Astroride ist ein leistungsstarker Heimtrainer f?r anspruchsvolles Training zu Hause. Das 7-kg-Schwungrad und der elektronische Motorwiderstand mit 32 Stufen erm?glichen pr?zise anpassbare Trainingseinheiten. ?ber die 6-Fenster-LED-Konsole stehen 18 Programme zur Verf?gung, w?hrend Handpulssensoren und ein optionales drahtloses Pulsempf?ngersystem die Herzfrequenz ?berwachen. Der vertikal und horizontal verstellbare, gepolsterte Sattel, selbstnivellierende Pedale, ein Flaschenhalter und Transportrollen sorgen f?r Komfort und einfache Handhabung bei einer maximalen Nutzerlast von 120 kg.",
    "short_description": "Stabiler Heimtrainer mit elektronischer Motorwiderstandseinstellung, 32 Stufen und 18 Programmen f?r abwechslungsreiches Heimtraining.",
    "sku": "KDV1S5S",
    "brand_id": "b-bh",
    "brand_name": "BH",
    "category_id": "cat-heimtrainer",
    "price": 599,
    "compare_at_price": 699,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 45,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/velo-dappartement-bh-carbon-bike-rs-manual.jpg",
      "/images/products/velo-dappartement-bh-carbon-bike-rs-manual-2.webp",
      "/images/products/velo-dappartement-bh-carbon-bike-rs-manual-3.webp",
      "/images/products/velo-dappartement-bh-carbon-bike-rs-manual-4.webp",
      "/images/products/velo-dappartement-bh-carbon-bike-rs-manual-5.webp",
      "/images/products/velo-dappartement-bh-carbon-bike-rs-manual-6.webp",
      "/images/products/velo-dappartement-bh-carbon-bike-rs-manual-7.webp",
      "/images/products/velo-dappartement-bh-carbon-bike-rs-manual-8.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.528Z",
    "updated_at": "2026-08-24T11:53:59.528Z"
  },
  {
    "id": "prod-import-1787572439171-0175",
    "name": "Heimtrainer BH Inertia H720 12\"",
    "slug": "velo-dappartement-bh-inertia-h720-12",
    "description": "Der BH Inertia H720 12\" ist ein hochwertiger Heimtrainer, der auf maximalen Komfort und ein professionelles Trainingserlebnis ausgelegt ist. Der horizontal und vertikal verstellbare Sitz sowie das ergonomische Design unterst?tzen eine optimale Ausrichtung von H?fte, Knie und Pedalen. Die leise Poly-V-Riemen?bertragung, 25 Widerstandsstufen und 24 voreingestellte Profile sorgen f?r vielseitige und wartungsarme Workouts. Die SmartFocus-12-Zoll-Konsole mit Touchscreen bietet Internetzugang, Multimedia-Funktionen und Trainingssteuerung, w?hrend das Ger?t bis zu 180 kg Nutzergewicht tr?gt.",
    "short_description": "Hochwertiger Heimtrainer mit 12-Zoll-SmartFocus-Konsole, verstellbarem Sitz und leiser Poly-V-Riemen?bertragung f?r maximalen Komfort.",
    "sku": "ZTYN8EL",
    "brand_id": "b-bh",
    "brand_name": "BH",
    "category_id": "cat-heimtrainer",
    "price": 4899,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 45,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/velo-dappartement-bh-inertia-h720-12.jpg",
      "/images/products/velo-dappartement-bh-inertia-h720-12-2.webp",
      "/images/products/velo-dappartement-bh-inertia-h720-12-3.webp",
      "/images/products/velo-dappartement-bh-inertia-h720-12-4.webp",
      "/images/products/velo-dappartement-bh-inertia-h720-12-5.webp",
      "/images/products/velo-dappartement-bh-inertia-h720-12-6.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.529Z",
    "updated_at": "2026-08-24T11:53:59.529Z"
  },
  {
    "id": "prod-import-1787572439171-0176",
    "name": "Klappbarer Heimtrainer ION Fitness Axel",
    "slug": "velo-dappartement-pliable-ion-fitness-axel",
    "description": "Der ION Fitness Axel ist ein klappbarer Heimtrainer, der sich ideal f?r Fitnessaufbau, Gewichtsabnahme oder Rehabilitation zu Hause eignet. Das Magnetbremssystem und das Doppelantrieb-Pedalsystem mit einem 8 kg ?quivalenten Schwungrad sorgen f?r einen leisen und gleichm??igen Tritt. Der gut ablesbare LCD-Monitor zeigt Geschwindigkeit, Zeit, Distanz und Kalorien an und bietet eine Scan-Funktion f?r einen schnellen ?berblick ?ber das Training. Mit 8 Widerstandsstufen, verstellbarem Sattel, klappbarem Rahmen, Transportrollen und einer maximalen Nutzerlast von 95 kg ist er platzsparend und einfach zu nutzen.",
    "short_description": "Kompakter, klappbarer Heimtrainer mit Magnetbremssystem, 8 Widerstandsstufen und leicht ablesbarem LCD-Monitor f?r das Training zu Hause.",
    "sku": "K4Q8LQG",
    "brand_id": "b-velo",
    "brand_name": "Vélo",
    "category_id": "cat-heimtrainer",
    "price": 229,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 45,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/velo-dappartement-pliable-ion-fitness-axel.jpg",
      "/images/products/velo-dappartement-pliable-ion-fitness-axel-2.webp",
      "/images/products/velo-dappartement-pliable-ion-fitness-axel-3.webp",
      "/images/products/velo-dappartement-pliable-ion-fitness-axel-4.webp",
      "/images/products/velo-dappartement-pliable-ion-fitness-axel-5.webp",
      "/images/products/velo-dappartement-pliable-ion-fitness-axel-6.webp",
      "/images/products/velo-dappartement-pliable-ion-fitness-axel-7.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.530Z",
    "updated_at": "2026-08-24T11:53:59.530Z"
  },
  {
    "id": "prod-import-1787572439171-0177",
    "name": "Heimtrainer Life Fitness C1 Track+",
    "slug": "velo-dappartement-life-fitness-c1-track",
    "description": "Der Life Fitness C1 Track+ ist ein hochwertiger Upright-Heimtrainer f?r ambitionierte Sportler im Heimbereich. Der stabile Stahlrahmen tr?gt bis zu 135 kg Nutzergewicht und bietet zusammen mit dem komfortablen, 14-fach verstellbaren Sattel und dem Mehrpositionslenker eine ergonomische Trainingsposition. Der wartungsarme Poly-V-Riemenantrieb und das magnetische Widerstandssystem mit 20 Stufen sorgen f?r einen gleichm??igen, leisen Lauf. Die Track Connect-Konsole mit blau hintergrundbeleuchtetem LCD-Display bietet 14 Trainingsprogramme, USB-Schnittstelle, iPod-Kompatibilit?t und eine ?bersichtliche Anzeige aller wichtigen Trainingsdaten.",
    "short_description": "Hochwertiger Upright-Heimtrainer mit Track Connect-Konsole, 20 Widerstandsstufen und robuster Konstruktion f?r anspruchsvolles Heimtraining.",
    "sku": "E1EQ138",
    "brand_id": "b-life-fitness",
    "brand_name": "Life Fitness",
    "category_id": "cat-heimtrainer",
    "price": 1670,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 45,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/velo-dappartement-life-fitness-c1-track.jpg",
      "/images/products/velo-dappartement-life-fitness-c1-track-2.webp",
      "/images/products/velo-dappartement-life-fitness-c1-track-3.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.531Z",
    "updated_at": "2026-08-24T11:53:59.531Z"
  },
  {
    "id": "prod-import-1787572439171-0178",
    "name": "Klappbarer Heimtrainer ION Fitness XTri",
    "slug": "velo-dappartement-pliable-ion-fitness-xtri",
    "description": "Der ION Fitness XTri ist ein vielseitiger klappbarer Heimtrainer, der drei Nutzungspositionen bietet: aufrecht, leicht geneigt und st?rker geneigt. Dadurch eignet er sich besonders f?r Nutzer mit R?cken-, H?ft- oder Kreislaufproblemen sowie f?r alle, die ein komfortables Heimtraining suchen. Das Magnetbremssystem sorgt f?r einen leisen, wartungsarmen Lauf, w?hrend 8 manuelle Widerstandsstufen die Trainingsintensit?t steuern. Mit LCD-Konsole, verstellbarem Lenker und Sattel, klappbarem Rahmen und einer maximalen Nutzerlast von 105 kg ist er praktisch und platzsparend.",
    "short_description": "Vielseitiger klappbarer Heimtrainer mit drei Trainingspositionen, Magnetwiderstand und einfacher Bedienung f?r komfortables Training zu Hause.",
    "sku": "VZSV35D",
    "brand_id": "b-velo",
    "brand_name": "Vélo",
    "category_id": "cat-heimtrainer",
    "price": 349,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 45,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/velo-dappartement-pliable-ion-fitness-xtri.jpg",
      "/images/products/velo-dappartement-pliable-ion-fitness-xtri-2.webp",
      "/images/products/velo-dappartement-pliable-ion-fitness-xtri-3.webp",
      "/images/products/velo-dappartement-pliable-ion-fitness-xtri-4.webp",
      "/images/products/velo-dappartement-pliable-ion-fitness-xtri-5.webp",
      "/images/products/velo-dappartement-pliable-ion-fitness-xtri-6.webp",
      "/images/products/velo-dappartement-pliable-ion-fitness-xtri-7.webp",
      "/images/products/velo-dappartement-pliable-ion-fitness-xtri-8.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.532Z",
    "updated_at": "2026-08-24T11:53:59.532Z"
  },
  {
    "id": "prod-import-1787572439171-0179",
    "name": "Heimtrainer Reebok Serie One GB40S",
    "slug": "velo-dappartement-reebok-serie-one-gb40s",
    "description": "Der Reebok Serie One GB40S ist ein Heimtrainer f?r effektives, gelenkschonendes Cardio-Training zu Hause. Das 9-kg-Schwungrad und der elektromagnetische Widerstand mit 32 Stufen sorgen f?r einen ruhigen, gleichm??igen Tritt. Die 5,5-Zoll-LCD-Konsole bietet 12 voreingestellte Programme und zeigt unter anderem Geschwindigkeit, Zeit, Distanz, Kalorien, Puls, Watt und U/min an. Mit horizontal und vertikal verstellbarem Sattel, Handpulssensoren, Flaschenhalter, Transportrollen und einer maximalen Nutzerlast von 120 kg bietet er ein gutes Preis-Leistungs-Verh?ltnis.",
    "short_description": "Komfortabler Heimtrainer mit 9-kg-Schwungrad, 32 Widerstandsstufen und 12 Programmen f?r gelenkschonendes Cardio-Training zu Hause.",
    "sku": "9951S3H",
    "brand_id": "b-reebok",
    "brand_name": "Reebok",
    "category_id": "cat-heimtrainer",
    "price": 400,
    "compare_at_price": 500,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 45,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/velo-dappartement-reebok-serie-one-gb40s.jpg",
      "/images/products/velo-dappartement-reebok-serie-one-gb40s-2.webp",
      "/images/products/velo-dappartement-reebok-serie-one-gb40s-3.webp",
      "/images/products/velo-dappartement-reebok-serie-one-gb40s-4.webp",
      "/images/products/velo-dappartement-reebok-serie-one-gb40s-5.webp",
      "/images/products/velo-dappartement-reebok-serie-one-gb40s-6.webp",
      "/images/products/velo-dappartement-reebok-serie-one-gb40s-7.webp",
      "/images/products/velo-dappartement-reebok-serie-one-gb40s-8.webp",
      "/images/products/velo-dappartement-reebok-serie-one-gb40s-9.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.532Z",
    "updated_at": "2026-08-24T11:53:59.532Z"
  },
  {
    "id": "prod-import-1787572439171-0180",
    "name": "Heimtrainer ProForm 225 CSX 2024",
    "slug": "velo-dappartement-proform-225-csx-2024",
    "description": "Der ProForm 225 CSX 2024 ist ein Heimtrainer f?r effektives Fitness- und Reha-Training zu Hause. Das LED-Round-Watts-Display visualisiert Leistung und Trainingsfortschritt, w?hrend 20 digitale Silent-Magnetic-Resistance-Widerstandsstufen eine pr?zise Anpassung der Intensit?t erm?glichen. Dank iFIT-Kompatibilit?t (Abonnement erforderlich) lassen sich interaktive Workouts nutzen, erg?nzt durch Tablet-Halterung, Intermix-Acoustics-2.0-Soundsystem und CoolAire-Ventilator. Das 7-kg-Schwungrad, die komfortable verstellbare Sitzposition und Transportrollen sorgen f?r ein angenehmes und praktisches Trainingserlebnis.",
    "short_description": "Moderner Heimtrainer mit 20 digitalen Widerstandsstufen, LED-Round-Watts-Display und iFIT-Kompatibilit?t f?r motivierendes Training.",
    "sku": "W4JXCAV",
    "brand_id": "b-proform",
    "brand_name": "ProForm",
    "category_id": "cat-heimtrainer",
    "price": 499,
    "compare_at_price": 599,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 45,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/velo-dappartement-proform-225-csx-2024.jpg",
      "/images/products/velo-dappartement-proform-225-csx-2024-2.webp",
      "/images/products/velo-dappartement-proform-225-csx-2024-3.webp",
      "/images/products/velo-dappartement-proform-225-csx-2024-4.webp",
      "/images/products/velo-dappartement-proform-225-csx-2024-5.webp",
      "/images/products/velo-dappartement-proform-225-csx-2024-6.webp",
      "/images/products/velo-dappartement-proform-225-csx-2024-7.webp",
      "/images/products/velo-dappartement-proform-225-csx-2024-8.webp",
      "/images/products/velo-dappartement-proform-225-csx-2024-9.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.533Z",
    "updated_at": "2026-08-24T11:53:59.533Z"
  },
  {
    "id": "prod-import-1787572439171-0181",
    "name": "Heimtrainer NordicTrack GX LE",
    "slug": "velo-dappartement-nordictrack-gx-le",
    "description": "Der NordicTrack GX LE ist ein kompakter Heimtrainer, der zusammen mit iFIT personalisierte Workouts f?r zu Hause erm?glicht. Mit 24 digitalen Widerstandsstufen und der Silent Magnetic Resistance l?sst sich die Trainingsintensit?t fein anpassen und angenehm leise trainieren. Das 5-Zoll-LCD-Display zeigt Trainingsdaten in Echtzeit an, w?hrend ein Ger?tehalter die Nutzung der iFIT-App auf dem eigenen Smartphone oder Tablet unterst?tzt. Ergonomische Pedale mit Riemen, ein verstellbarer gepolsterter Sattel, integrierte Lautsprecher und ein USB-C-Ladeanschluss runden das Ger?t ab, das bis 147 kg Nutzergewicht tr?gt.",
    "short_description": "Kompakter Heimtrainer mit 24 digitalen Widerstandsstufen, iFIT-Kompatibilit?t und 5-Zoll-LCD f?r personalisiertes Training.",
    "sku": "985711A",
    "brand_id": "b-nordictrack",
    "brand_name": "NordicTrack",
    "category_id": "cat-heimtrainer",
    "price": 599,
    "compare_at_price": 799,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 45,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/velo-dappartement-nordictrack-gx-le.jpg",
      "/images/products/velo-dappartement-nordictrack-gx-le-2.webp",
      "/images/products/velo-dappartement-nordictrack-gx-le-3.webp",
      "/images/products/velo-dappartement-nordictrack-gx-le-4.webp",
      "/images/products/velo-dappartement-nordictrack-gx-le-5.webp",
      "/images/products/velo-dappartement-nordictrack-gx-le-6.webp",
      "/images/products/velo-dappartement-nordictrack-gx-le-7.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.533Z",
    "updated_at": "2026-08-24T11:53:59.533Z"
  },
  {
    "id": "prod-import-1787572439171-0182",
    "name": "Heimtrainer ProForm 225 CSX",
    "slug": "velo-dappartement-proform-225-csx",
    "description": "Der ProForm 225 CSX ist ein kompakter Heimtrainer, der gemeinsam mit iFIT Train ein personalisiertes Trainingserlebnis bietet. Die Silent Magnetic Resistance und 20 digitale Widerstandsstufen erm?glichen einen leisen, gleichm??igen Tritt mit pr?ziser Intensit?tssteuerung. ?ber das LCD-Display lassen sich Trainingswerte in Echtzeit verfolgen, w?hrend ein integrierter Ger?tehalter die Nutzung der iFIT-App auf dem eigenen Endger?t unterst?tzt. Mit extrabreiten ergonomischen Pedalen, verstellbarem Sattel und einer maximalen Nutzerlast von 125 kg ist er f?r regelm??iges Training zu Hause gut geeignet.",
    "short_description": "Kompakter Heimtrainer mit 20 digitalen Widerstandsstufen, Silent Magnetic Resistance und iFIT-Unterst?tzung f?r effektives Heimtraining.",
    "sku": "ZO9PCM7",
    "brand_id": "b-proform",
    "brand_name": "ProForm",
    "category_id": "cat-heimtrainer",
    "price": 549,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 45,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/velo-dappartement-proform-225-csx.jpg",
      "/images/products/velo-dappartement-proform-225-csx-2.webp",
      "/images/products/velo-dappartement-proform-225-csx-3.webp",
      "/images/products/velo-dappartement-proform-225-csx-4.webp",
      "/images/products/velo-dappartement-proform-225-csx-5.webp",
      "/images/products/velo-dappartement-proform-225-csx-6.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.534Z",
    "updated_at": "2026-08-24T11:53:59.534Z"
  },
  {
    "id": "prod-import-1787572439171-0183",
    "name": "Heimtrainer Tecnovita X Tri 2 YF910",
    "slug": "velo-dappartement-tecnovita-x-tri-2-yf910",
    "description": "Der Tecnovita X Tri 2 YF910 ist ein vielseitiger Heimtrainer, der drei Nutzungspositionen bietet: aufrecht, geneigt und st?rker geneigt. Damit eignet er sich besonders f?r Nutzer mit R?cken-, H?ft- oder Kreislaufproblemen und f?r komfortables Training im Sitzen. Das wartungsarme Magnetbremssystem mit 8 manuellen Widerstandsstufen sorgt f?r einen leisen, gleichm??igen Bewegungsablauf. Mit LCD-Konsole, verstellbarem Lenker und Sattel, klappbarer Konstruktion und einer maximalen Nutzerlast von 105 kg ist das Ger?t praktisch f?r den Heimgebrauch.",
    "short_description": "Vielseitiger Heimtrainer mit drei Trainingspositionen, Magnetwiderstand und klappbarem Rahmen f?r komfortables Training zu Hause.",
    "sku": "O556E27",
    "brand_id": "b-tecno",
    "brand_name": "TECNO",
    "category_id": "cat-heimtrainer",
    "price": 349,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 45,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/velo-dappartement-tecnovita-x-tri-2-yf910.jpg",
      "/images/products/velo-dappartement-tecnovita-x-tri-2-yf910-2.webp",
      "/images/products/velo-dappartement-tecnovita-x-tri-2-yf910-3.webp",
      "/images/products/velo-dappartement-tecnovita-x-tri-2-yf910-4.webp",
      "/images/products/velo-dappartement-tecnovita-x-tri-2-yf910-5.webp",
      "/images/products/velo-dappartement-tecnovita-x-tri-2-yf910-6.webp",
      "/images/products/velo-dappartement-tecnovita-x-tri-2-yf910-7.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.534Z",
    "updated_at": "2026-08-24T11:53:59.534Z"
  },
  {
    "id": "prod-import-1787572439171-0184",
    "name": "Heimtrainer Reebok FR30",
    "slug": "velo-dappartement-reebok-fr30",
    "description": "Der Reebok FR30 ist ein stabiler Heimtrainer f?r intensives Cardio-Training zu Hause. Das 9-kg-Schwungrad und 32 elektronische Widerstandsstufen sorgen f?r einen gleichm??igen Tritt und erm?glichen sowohl Ausdauer- als auch Intervalltraining. Die LED-Konsole mit 18 voreingestellten Programmen zeigt Trainingsdaten wie Geschwindigkeit, Zeit, Distanz, Kalorien, Puls und U/min an und ist kompatibel mit Apps wie Zwift und Kinomap. Mit verstellbarem Komfortsattel, Handpulssensoren, Tablet-/Handyhalterung, Transportrollen und einer maximalen Nutzerlast von 120 kg bietet er hohen Komfort und Flexibilit?t.",
    "short_description": "Stabiler Heimtrainer mit 9-kg-Schwungrad, 32 Widerstandsstufen und App-Kompatibilit?t f?r abwechslungsreiches Cardio-Training.",
    "sku": "W1HVFD3",
    "brand_id": "b-reebok",
    "brand_name": "Reebok",
    "category_id": "cat-heimtrainer",
    "price": 799,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 45,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/velo-dappartement-reebok-fr30.jpg",
      "/images/products/velo-dappartement-reebok-fr30-2.webp",
      "/images/products/velo-dappartement-reebok-fr30-3.webp",
      "/images/products/velo-dappartement-reebok-fr30-4.webp",
      "/images/products/velo-dappartement-reebok-fr30-5.webp",
      "/images/products/velo-dappartement-reebok-fr30-6.webp",
      "/images/products/velo-dappartement-reebok-fr30-7.webp",
      "/images/products/velo-dappartement-reebok-fr30-8.webp",
      "/images/products/velo-dappartement-reebok-fr30-9.webp",
      "/images/products/velo-dappartement-reebok-fr30-10.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.535Z",
    "updated_at": "2026-08-24T11:53:59.535Z"
  },
  {
    "id": "prod-import-1787572439171-0185",
    "name": "Heimtrainer Reebok SL8.0 Bike",
    "slug": "velo-dappartement-reebok-sl80-bike",
    "description": "Der Reebok SL8.0 Bike ist ein halbprofessioneller Heimtrainer, der das Pedalieren auf der Straße täuschend echt nachbildet und sich für kleine Firmenfitnessräume, Nachbarschaftsgemeinschaften, Hotels, Physiotherapie- und Rehabilitationseinrichtungen, Kommunen, Sportvereine sowie Armee, Polizei und Feuerwehr eignet. Ausgestattet ist er mit einem 7-kg-Schwungrad, 24 elektrischen Widerstandsstufen und 12 vorinstallierten Programmen. Hinzu kommen eine Erholungsfunktion, ein LED-Touchscreen mit integriertem Pulssensor, verstellbare Gurte, ein bequemer Gel-Sattel, Transportrollen, ein Flaschenhalter und ein höhenverstellbarer Bodenausgleich. Der Sattel lässt sich in Höhe und Tiefe verstellen, das maximale Benutzergewicht liegt bei 130 kg, die Maße betragen 113,5 x 56 x 146,5 cm. Über die Reebok-Console-App lassen sich beliebte Trainings-Apps wie Zwift, Kinomap und Peloton verbinden.",
    "short_description": "Der Reebok SL8.0 Bike vermittelt ein reales Straßenfahrgefühl und eignet sich für kleine Firmenfitnessräume, Hotels, Physio- und Reha-Zentren sowie Vereine.",
    "sku": "1UW5YM6",
    "brand_id": "b-reebok",
    "brand_name": "Reebok",
    "category_id": "cat-heimtrainer",
    "price": 599,
    "compare_at_price": 799,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 45,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/velo-dappartement-reebok-sl80-bike.jpg",
      "/images/products/velo-dappartement-reebok-sl80-bike-2.jpg",
      "/images/products/velo-dappartement-reebok-sl80-bike-3.jpg"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.536Z",
    "updated_at": "2026-08-24T11:53:59.536Z"
  },
  {
    "id": "prod-import-1787572439171-0186",
    "name": "Indoor-Cycling-Fahrrad Adidas One C-21x (Bluetooth)",
    "slug": "velo-indoor-cycling-adidas-one-c-21x-bluetooth",
    "description": "Das Adidas One C-21x wurde für ein erstklassiges Indoor-Cycling-Erlebnis entwickelt und besitzt ein großes Schwungrad von 16 kg (35 lb), das die Bewegungsenergie speichert und so ein flüssiges, gleichmäßiges Pedalieren wie auf einem Außenfahrrad simuliert. Die Intensität lässt sich über eine Achtstufen-Widerstandswippe schnell und manuell regeln. Die intuitive Konsole mit klarem LCD-Display bietet volle Kontrolle, der mitgelieferte Brustgurt überträgt präzise Herzfrequenzdaten, und über Bluetooth stehen Kinomap, Zwift und Peloton für interaktive Trainingseinheiten bereit (Peloton erfordert ein Abonnement und ist nur in Deutschland, Großbritannien und der Schweiz aktiv). Der vollständig verstellbare Lenker mit Armauflagen, der horizontal und vertikal verstellbare Sattel sowie die Jendel-Pedale mit Riemen und Käfig sorgen für eine gute Anpassung; Transportrollen und ein Haltegriff erleichtern das Verschieben. Die Maße betragen 151 x 56,9 x 137 cm, das maximale Benutzergewicht 150 kg, die Sitzhöhe ist auf 77–92 cm einstellbar.",
    "short_description": "Das Adidas C-21x bietet mit 16-kg-Schwungrad (35 lb) ein realistisches Indoor-Cycling-Erlebnis und verbindet sich per Bluetooth mit Kinomap, Zwift und Peloton.",
    "sku": "6OSUW2L",
    "brand_id": "b-velo",
    "brand_name": "Vélo",
    "category_id": "cat-heimtrainer",
    "price": 999,
    "compare_at_price": 1199,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 45,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/velo-indoor-cycling-adidas-one-c-21x-bluetooth.jpg",
      "/images/products/velo-indoor-cycling-adidas-one-c-21x-bluetooth-2.webp",
      "/images/products/velo-indoor-cycling-adidas-one-c-21x-bluetooth-3.webp",
      "/images/products/velo-indoor-cycling-adidas-one-c-21x-bluetooth-4.webp",
      "/images/products/velo-indoor-cycling-adidas-one-c-21x-bluetooth-5.webp",
      "/images/products/velo-indoor-cycling-adidas-one-c-21x-bluetooth-6.webp",
      "/images/products/velo-indoor-cycling-adidas-one-c-21x-bluetooth-7.webp",
      "/images/products/velo-indoor-cycling-adidas-one-c-21x-bluetooth-8.webp",
      "/images/products/velo-indoor-cycling-adidas-one-c-21x-bluetooth-9.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.536Z",
    "updated_at": "2026-08-24T11:53:59.536Z"
  },
  {
    "id": "prod-import-1787572439171-0187",
    "name": "Indoor-Cycling-Fahrrad BH Vanquish",
    "slug": "velo-indoor-bh-vanquish-cycling",
    "description": "Das BH Vanquish ist ein halbprofessionelles Indoor-Cycling-Fahrrad, das sich an unterschiedliche Bedürfnisse anpasst und mit verstärkter Rahmenstruktur sowie einem 20-kg-Schwungrad die Trainingsleistung erhöht. Es richtet sich an anspruchsvolle Privatnutzer sowie an kleine Firmenfitnessräume, Hotels, Physiotherapie- und Reha-Zentren, Kommunen und Sportvereine. Mehrfach verstellbare Sattel- und Lenkerpositionen ermöglichen eine ergonomische Sitzhaltung, die Reibungsbremse erlaubt intensive Einheiten, und ein Pulssensor überwacht die Herzfrequenz. Die Sitz-zu-Pedal-Distanz reicht von 71 bis 91 cm, der Lenker ist vertikal, der Sattel horizontal und vertikal verstellbar; das maximale Benutzergewicht beträgt 150 kg, die Maße 128 x 50,3 x 112,7 cm, das Gewicht 61 kg, die Mindestkörpergröße 1,60 m.",
    "short_description": "Das BH Vanquish passt sich Ihren Bedürfnissen an und steigert mit verstärktem Rahmen und 20-kg-Schwungrad die Leistung Ihrer Indoor-Trainings.",
    "sku": "C7H91H8",
    "brand_id": "b-bh",
    "brand_name": "BH",
    "category_id": "cat-heimtrainer",
    "price": 999,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 45,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/velo-indoor-bh-vanquish-cycling.jpg",
      "/images/products/velo-indoor-bh-vanquish-cycling-2.webp",
      "/images/products/velo-indoor-bh-vanquish-cycling-3.webp",
      "/images/products/velo-indoor-bh-vanquish-cycling-4.webp",
      "/images/products/velo-indoor-bh-vanquish-cycling-5.webp",
      "/images/products/velo-indoor-bh-vanquish-cycling-6.webp",
      "/images/products/velo-indoor-bh-vanquish-cycling-7.webp",
      "/images/products/velo-indoor-bh-vanquish-cycling-8.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.537Z",
    "updated_at": "2026-08-24T11:53:59.537Z"
  },
  {
    "id": "prod-import-1787572439171-0188",
    "name": "Indoor-Cycling-Fahrrad BH REX",
    "slug": "velo-indoor-cycling-bh-rex",
    "description": "Der neue BH REX ist für alle Sportler gedacht, die mehr Intensität in ihren Trainingseinheiten wünschen, und bietet eine robuste Struktur mit Funktionen, die Radsport- und Fitnessprofis überzeugen. Der übergroße Stahlrahmen sorgt für Sicherheit und Stabilität, die Schwungscheibenabdeckung schützt das Schwungrad vor Schweiß und Stößen, und die Mikroverstellung hilft, die optimale Sitzposition zu finden und Verletzungen vorzubeugen. Das Pedalieren vermittelt ein realistisches Fahrgefühl wie auf der Straße. Technische Daten: Nutzung professionell, maximales Benutzergewicht 150 kg, Reibungswiderstand, 20-kg-Schwungrad, Poly-V-Riemen, Triathlon-Lenker, horizontal und vertikal verstellbarer Lenker und Sattel, gemischte Pedale, Maße 104 x 63 x 117 cm, Gewicht 57 kg.",
    "short_description": "Der neue BH REX richtet sich an alle Sportler, die mehr Intensität in ihren Trainingseinheiten suchen, mit robuster Profi-Struktur und zahlreichen Funktionen.",
    "sku": "HJY5NP6",
    "brand_id": "b-bh",
    "brand_name": "BH",
    "category_id": "cat-heimtrainer",
    "price": 1399,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 45,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/velo-indoor-cycling-bh-rex.gif",
      "/images/products/velo-indoor-cycling-bh-rex-2.gif"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.537Z",
    "updated_at": "2026-08-24T11:53:59.537Z"
  },
  {
    "id": "prod-import-1787572439171-0189",
    "name": "Indoor-Cycling-Fahrrad BH H925 Duke Magnetic",
    "slug": "velo-indoor-cycling-bh-h925-duke-magnetic",
    "description": "Das BH H925 Duke Magnetic ist die neueste Entwicklung von BH im professionellen Indoor-Cycling-Segment und wurde für anspruchsvolle Sportler entwickelt. Es vereint innovative Technologien mit einer hochentwickelten biomechanischen Konstruktion für ein effektives Herz-Kreislauf-Training. Das magnetische Bremssystem mit 16-stufigem Hebel ermöglicht ein leises, sanftes Pedalieren, der selbstversorgende LCD-Monitor am zentralen Lenker zeigt Stufe, Umdrehungen pro Minute, Puls, Kalorien, Watt, Distanz, Zeit und Uhrzeit an. Lenker und Sattel sind jeweils bis zu 17 Stufen in der Höhe und 19 Stufen in der Tiefe verstellbar, hinzu kommen ein Schweißschutz am Vorderrad, eine Notstopp-Vorrichtung, gemischte SPD-Trekking-Pedale und ein extrem widerstandsfähiges Stahl-Kettenblatt. Die Maße betragen 104 x 63 x 117 cm, das Gewicht 43 kg, das maximale Benutzergewicht 115 kg, die Sattel-Pedal-Distanz 76–107 cm.",
    "short_description": "Das BH H925 Duke Magnetic wurde für anspruchsvolle Sportler entwickelt und verbindet innovative Technik mit biomechanisch durchdachtem Design für das Herz-Kreislauf-Training.",
    "sku": "L7B48RC",
    "brand_id": "b-bh",
    "brand_name": "BH",
    "category_id": "cat-heimtrainer",
    "price": 2490,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 45,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/velo-indoor-cycling-bh-h925-duke-magnetic.jpg",
      "/images/products/velo-indoor-cycling-bh-h925-duke-magnetic-2.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.538Z",
    "updated_at": "2026-08-24T11:53:59.538Z"
  },
  {
    "id": "prod-import-1787572439171-0190",
    "name": "Indoor-Cycling-Fahrrad BH Airmag",
    "slug": "velo-indoor-cycling-bh-airmag",
    "description": "Das BH Airmag kombiniert ein magnetisches Bremssystem mit einer Luftbremse, sodass Sie Ihre Trainingseinheiten maximal ausnutzen können. Die erhöhte Robustheit und Stabilität verdankt es einem professionellen Design und hochwertigen Komponenten. Der Triathlon-Lenker ist sowohl in der Länge als auch in der Höhe verstellbar, und die Mehrfachverstellung von Sattel und Lenker ermöglicht eine komfortable Sitzposition; der Abstand zwischen Sattel und Pedalen beträgt 82 bis 100 cm. Technische Daten: intensive Nutzung, maximales Benutzergewicht 150 kg, Schwungradäquivalent 18 kg, magnetische und luftbasierte Bremse, Poly-V-Riemen, LCD-Monitor, Schwungscheibenabdeckung, Triathlon-Lenker, gemischte Pedale, Maße 128 x 51 x 126 cm, Gewicht 56 kg.",
    "short_description": "Das BH Airmag kombiniert magnetische und luftbasierte Bremsung für maximale Trainingsintensität und ein völlig neues Indoor-Cycling-Gefühl.",
    "sku": "5LQ5G5S",
    "brand_id": "b-bh",
    "brand_name": "BH",
    "category_id": "cat-heimtrainer",
    "price": 1099,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 45,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/velo-indoor-cycling-bh-airmag.jpg",
      "/images/products/velo-indoor-cycling-bh-airmag-2.webp",
      "/images/products/velo-indoor-cycling-bh-airmag-3.webp",
      "/images/products/velo-indoor-cycling-bh-airmag-4.webp",
      "/images/products/velo-indoor-cycling-bh-airmag-5.webp",
      "/images/products/velo-indoor-cycling-bh-airmag-6.webp",
      "/images/products/velo-indoor-cycling-bh-airmag-7.webp",
      "/images/products/velo-indoor-cycling-bh-airmag-8.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.538Z",
    "updated_at": "2026-08-24T11:53:59.538Z"
  },
  {
    "id": "prod-import-1787572439171-0191",
    "name": "Indoor-Cycling-Fahrrad BH SB2.6",
    "slug": "velo-indoor-cycling-bh-sb26",
    "description": "Das BH SB2.6 bietet das Gefühl eines Straßenrads, ohne dass Sie Ihr Zuhause verlassen müssen, und seine straßenradähnlichen Maße verbessern Erlebnis und Realismus der Trainingseinheiten. Die telemetrische Pulsempfangseinheit ermöglicht eine präzise Herzfrequenzkontrolle, gemischte Pedale mit Automatik- und Zehenklemmen sind vorhanden, und das 22-kg-Schwungrad ist auf regelmäßige Nutzung ausgelegt. Sattel und Lenker sind mehrfach verstellbar, der Lenker horizontal und vertikal, der Sattel horizontal und vertikal; der Sattel hat eine Prostatasattelform. Weitere Daten: maximales Benutzergewicht 105 kg, Reibungsbremse, Poly-V-Riemen, LCD-Anzeige, Smartphone-/Tablet-Halterung, Transportrollen, Maße 104 x 52 x 119 cm, Gewicht 45 kg.",
    "short_description": "Das BH SB2.6 vermittelt das Gefühl eines Straßenrads im eigenen Zuhause und überzeugt mit straßenradähnlichen Maßen für realistische Trainingseinheiten.",
    "sku": "T5P33IJ",
    "brand_id": "b-bh",
    "brand_name": "BH",
    "category_id": "cat-heimtrainer",
    "price": 599,
    "compare_at_price": 699,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 45,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/velo-indoor-cycling-bh-sb26.jpg",
      "/images/products/velo-indoor-cycling-bh-sb26-2.webp",
      "/images/products/velo-indoor-cycling-bh-sb26-3.webp",
      "/images/products/velo-indoor-cycling-bh-sb26-4.webp",
      "/images/products/velo-indoor-cycling-bh-sb26-5.webp",
      "/images/products/velo-indoor-cycling-bh-sb26-6.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.538Z",
    "updated_at": "2026-08-24T11:53:59.538Z"
  },
  {
    "id": "prod-import-1787572439171-0192",
    "name": "Indoor-Cycling-Fahrrad BH Duke H920",
    "slug": "velo-indoor-cycling-bh-duke-h920",
    "description": "Das BH Duke H920 ist das meistverkaufte Indoor-Cycling-Fahrrad und bringt die Leistung eines Profi-Geräts in Ihr Zuhause. Bremssystem, kraftvolles Schwungrad und flüssige Kraftübertragung vermitteln ein intensives Pedaliergefühl. Der übergroße Stahlrahmen sorgt für Sicherheit und Stabilität, die Speziallackierung mit Korrosionsschutz erhöht die Widerstandsfähigkeit gegen Rost, und die Mikroverstellung ermöglicht die optimale Sitzposition. Ausgestattet ist es mit gemischten Pedalen (Automatik und Zehenklemmen), Triathlon-Lenker und Prostatasattel; Lenker und Sattel sind horizontal und vertikal verstellbar, der Sattel-Pedal-Abstand beträgt 76–98 cm. Technische Daten: professionelle Nutzung, maximales Benutzergewicht 115 kg, 20-kg-Schwungrad, Reibungsbremse, Poly-V-Riemen, Transportrollen, Maße 104 x 63 x 117 cm, Gewicht 53 kg.",
    "short_description": "Das meistverkaufte BH Duke H920 bringt Profi-Leistung ins eigene Zuhause und sorgt mit kraftvollem Schwungrad und flüssiger Kraftübertragung für intensive Pedalier-Momente.",
    "sku": "JOGA36S",
    "brand_id": "b-bh",
    "brand_name": "BH",
    "category_id": "cat-heimtrainer",
    "price": 1850,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 45,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/velo-indoor-cycling-bh-duke-h920.jpg"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.539Z",
    "updated_at": "2026-08-24T11:53:59.539Z"
  },
  {
    "id": "prod-import-1787572439171-0193",
    "name": "Indoor-Cycling-Fahrrad BH Duke H920E mit Monitor",
    "slug": "velo-indoor-cycling-bh-duke-h920e-moniteur",
    "description": "Das BH Duke H920E mit Monitor ist der Bestseller unter den Indoor-Cycling-Fahrrädern und steht für Solidität, Zuverlässigkeit und das beste Fahrgefühl nahe einem Straßenrad. Der übergroße Stahlrahmen bietet Sicherheit und Stabilität, der LCD-Monitor hält Ihre Trainingsdaten fest, und die Speziallackierung schützt maximal vor Korrosion und Rost. Die Mikroverstellung erlaubt die optimale Sitzposition, der Sattel-Pedal-Abstand liegt bei 76–98 cm. Technische Daten: professionelle Nutzung, maximales Benutzergewicht 150 kg, 20-kg-Schwungrad, Reibungsbremse, Poly-V-Riemen, Triathlon-Lenker, Prostatasattel, horizontal und vertikal verstellbarer Lenker und Sattel, Transportrollen, Maße 104 x 63 x 117 cm, Gewicht 53 kg.",
    "short_description": "Der Bestseller unter den Indoor-Cycling-Fahrrädern: Das BH Duke H920E mit Monitor steht für Solidität, Zuverlässigkeit und ein straßenradnahes Fahrgefühl.",
    "sku": "HD33SWD",
    "brand_id": "b-bh",
    "brand_name": "BH",
    "category_id": "cat-heimtrainer",
    "price": 1950,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 45,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/velo-indoor-cycling-bh-duke-h920e-moniteur.jpg",
      "/images/products/velo-indoor-cycling-bh-duke-h920e-moniteur-2.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.539Z",
    "updated_at": "2026-08-24T11:53:59.539Z"
  },
  {
    "id": "prod-import-1787572439171-0194",
    "name": "Indoor-Cycling-Fahrrad BH Stratos H9178B",
    "slug": "velo-indoor-cycling-bh-stratos-h9178b",
    "description": "Die BH Stratos H9178B wurde entwickelt, um sich Ihren Zielen anzupassen und Ihre Leistung zu maximieren. Die verstärkte, robuste Struktur und das 22-kg-Schwungrad ermöglichen ein herausragendes Indoor-Trainingserlebnis, und das Mehrfachverstellsystem für Lenker und Sattel lässt sich für maximalen Komfort und Effizienz anpassen. Reibungsbremse und Notbremse erlauben intensive Einheiten bei hoher Sicherheit, ein Herzfrequenzempfänger überwacht den Puls, und der LCD-Monitor zeigt Kalorien, Distanz, Herzfrequenz, Zeit, Watt und Geschwindigkeit/U/min. Technische Daten: halbprofessionelle Nutzung, maximales Benutzergewicht 130 kg, Poly-V-Riemen, Triathlon-Lenker, gemischte Pedale, Flaschenhalter, Transportrollen, Maße 128 x 57 x 131 cm, Gewicht 63 kg.",
    "short_description": "Die BH Stratos H9178B passt sich Ihren Zielen an und bietet mit verstärkter Struktur und 22-kg-Schwungrad ein herausragendes Indoor-Trainingserlebnis.",
    "sku": "X91Y989",
    "brand_id": "b-bh",
    "brand_name": "BH",
    "category_id": "cat-heimtrainer",
    "price": 899,
    "compare_at_price": 1099,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 45,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/velo-indoor-cycling-bh-stratos-h9178b.jpg",
      "/images/products/velo-indoor-cycling-bh-stratos-h9178b-2.webp",
      "/images/products/velo-indoor-cycling-bh-stratos-h9178b-3.webp",
      "/images/products/velo-indoor-cycling-bh-stratos-h9178b-4.webp",
      "/images/products/velo-indoor-cycling-bh-stratos-h9178b-5.webp",
      "/images/products/velo-indoor-cycling-bh-stratos-h9178b-6.webp",
      "/images/products/velo-indoor-cycling-bh-stratos-h9178b-7.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.540Z",
    "updated_at": "2026-08-24T11:53:59.540Z"
  },
  {
    "id": "prod-import-1787572439171-0195",
    "name": "Indoor-Cycling-Fahrrad BH Khronos Basic II",
    "slug": "velo-indoor-cycling-bh-khronos-basic-ii",
    "description": "Das BH Khronos Basic II unterstützt Sie beim Abnehmen, beim Kraftaufbau und bei der Steigerung Ihrer Ausdauer und eignet sich für Einsteiger wie für Fortgeschrittene. Es ist für den regelmäßigen Heimgebrauch mit 3 bis 7 Stunden Training pro Woche ausgelegt und besitzt eine exklusive Designlinie für den Einstieg ins Indoor Cycling; die straßenradähnlichen Maße ermöglichen ein realitätsnahes Training. Die Reibungsbremse mit Notstopp sorgt für Sicherheit, der Poly-V-Riemen für eine kraftvolle und sehr leise, wartungsfreie Übertragung. Der einfach bedienbare LCD-Computer zeigt Dauer, Distanz, Kalorien und Geschwindigkeit, der ergonomisch vertikal verstellbare Lenker beugt Armermüdung vor, der mikroverstellbare Sattel bietet hohen Komfort, und Transportrollen sowie vier höhenverstellbare Stellfüße sorgen auf jeder Oberfläche für maximalen Halt. Maße 104 x 49 x 107 cm, Gewicht 32 kg, Schwungrad 20 kg, maximales Benutzergewicht 100 kg.",
    "short_description": "Das BH Khronos Basic II hilft beim Abnehmen, beim Kraftaufbau und bei der Steigerung der Ausdauer – für Einsteiger und Fortgeschrittene bei 3 bis 7 Stunden pro Woche.",
    "sku": "HO4W13O",
    "brand_id": "b-bh",
    "brand_name": "BH",
    "category_id": "cat-heimtrainer",
    "price": 399,
    "compare_at_price": 499,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 45,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/velo-indoor-cycling-bh-khronos-basic-ii.jpg",
      "/images/products/velo-indoor-cycling-bh-khronos-basic-ii-2.webp",
      "/images/products/velo-indoor-cycling-bh-khronos-basic-ii-3.webp",
      "/images/products/velo-indoor-cycling-bh-khronos-basic-ii-4.webp",
      "/images/products/velo-indoor-cycling-bh-khronos-basic-ii-5.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.540Z",
    "updated_at": "2026-08-24T11:53:59.540Z"
  },
  {
    "id": "prod-import-1787572439171-0196",
    "name": "Indoor-Cycling-Fahrrad BH Khronos",
    "slug": "velo-indoor-cycling-bh-khronos",
    "description": "Der BH Khronos ist ein Heimtrainer mit 20-kg-Schwungrad und leisem Poly-V-Riemenantrieb, der sich für den regelmäßigen Heimgebrauch mit 3 bis 7 Stunden pro Woche eignet. Das große Schwungrad sorgt für einen flüssigen, gleichmäßigen Pedalierlauf, der manuell mikroverstellbare Widerstandsregler erlaubt jederzeit eine Anpassung der Intensität, und die Notbremse stoppt das Schwungrad sofort. Der Poly-V-Riemen arbeitet leise und wartungsfrei, der LCD-Monitor zeigt Geschwindigkeit, Umdrehungen, verbrannte Kalorien, Distanz und Trainingszeit. Der robuste Stahlrahmen trägt Nutzer bis 105 kg, verstellbare Füße gewährleisten einen stabilen Stand, und Lenker sowie Sattel sind vertikal und horizontal verstellbar; der anatomische Sattel und der Triathlon-Lenker mit Fußriemen sorgen für Komfort und Sicherheit. Maße 104 x 52 x 119 cm, Gewicht 43 kg, Sattel-Pedal-Abstand 76–90 cm.",
    "short_description": "Der BH Khronos überzeugt mit 20-kg-Schwungrad und leisem Poly-V-Riemenantrieb und ist ein zuverlässiger Heimtrainer für regelmäßige Einheiten.",
    "sku": "URIPZW9",
    "brand_id": "b-bh",
    "brand_name": "BH",
    "category_id": "cat-heimtrainer",
    "price": 599,
    "compare_at_price": 699,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 45,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/velo-indoor-cycling-bh-khronos.jpg",
      "/images/products/velo-indoor-cycling-bh-khronos-2.webp",
      "/images/products/velo-indoor-cycling-bh-khronos-3.webp",
      "/images/products/velo-indoor-cycling-bh-khronos-4.webp",
      "/images/products/velo-indoor-cycling-bh-khronos-5.webp",
      "/images/products/velo-indoor-cycling-bh-khronos-6.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.541Z",
    "updated_at": "2026-08-24T11:53:59.541Z"
  },
  {
    "id": "prod-import-1787572439171-0197",
    "name": "Indoor-Cycling-Fahrrad BH Vienna",
    "slug": "velo-indoor-cycling-bh-vienna",
    "description": "Das BH Vienna ist ein Trainingsfahrrad mit magnetischer Bremse und 20-kg-Schwungrad, das Ihre Trainingseinheiten angenehmer gestaltet und sich für Einsteiger wie für Sportler mit gewissem Niveau eignet. Das vordere Schwungrad ist auf anspruchsvolle Einheiten ausgelegt, der Poly-V-Riemen bietet eine größere Kontaktfläche als Keil- oder Flachriemen und ermöglicht einen besonders leisen, wartungsarmen Lauf. Sattel und Lenker sind mehrfach verstellbar, der Lenker vertikal, der Sattel horizontal und vertikal; Transportrollen erleichtern das Verschieben. Zur Ausstattung gehören Flaschenhalter, Schwungscheibenabdeckung, Triathlon-Lenker, gemischte Pedale, ein monochromer LCD-Monitor und telemetrische Pulsmessung (Brustgurt optional, nicht enthalten). Die Nutzung ist bis 20 Stunden pro Woche möglich, Maße 119 x 52 x 126 cm, Gewicht 38,5 kg, maximales Benutzergewicht 130 kg, Sattel-Pedal-Abstand 71–94 cm.",
    "short_description": "Das BH Vienna mit magnetischer Bremse und 20-kg-Schwungrad macht Trainingseinheiten angenehmer und eignet sich für Einsteiger ebenso wie für geübte Sportler.",
    "sku": "284786L",
    "brand_id": "b-bh",
    "brand_name": "BH",
    "category_id": "cat-heimtrainer",
    "price": 749,
    "compare_at_price": 949,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": true,
    "weight_kg": 45,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/velo-indoor-cycling-bh-vienna.jpg",
      "/images/products/velo-indoor-cycling-bh-vienna-2.webp",
      "/images/products/velo-indoor-cycling-bh-vienna-3.webp",
      "/images/products/velo-indoor-cycling-bh-vienna-4.webp",
      "/images/products/velo-indoor-cycling-bh-vienna-5.webp",
      "/images/products/velo-indoor-cycling-bh-vienna-6.webp",
      "/images/products/velo-indoor-cycling-bh-vienna-7.webp",
      "/images/products/velo-indoor-cycling-bh-vienna-8.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.541Z",
    "updated_at": "2026-08-24T11:53:59.541Z"
  },
  {
    "id": "prod-import-1787572439171-0198",
    "name": "Indoor-Cycling-Fahrrad BH Tokyo",
    "slug": "velo-indoor-cycling-bh-tokyo",
    "description": "Das BH Tokyo besitzt ein 20-kg-Schwungrad und ermöglicht hochintensive Trainingseinheiten zu Hause. Die magnetische Bremse ist wartungsfrei und sorgt mit verschiedenen Widerstandsstufen für ein leises, sanftes Pedalieren; die Intensität lässt sich individuell einstellen. Transportrollen erleichtern das Verschieben. Technische Daten: intensive Nutzung, maximales Benutzergewicht 130 kg, Widerstandssystem 20 kg, Magnetbremse, Poly-V-Riemen, Schwungscheibenabdeckung, Triathlon-Lenker, vertikal verstellbarer Lenker, horizontal und vertikal verstellbarer Sattel, gemischte Pedale, LCD-Monitor, telemetrische Herzfrequenzmessung (Gurt optional), Maße 119 x 52 x 126 cm, Gewicht 38,5 kg.",
    "short_description": "Das BH Tokyo mit 20-kg-Schwungrad ermöglicht hochintensive Trainingseinheiten zu Hause und arbeitet mit wartungsfreier Magnetbremse besonders leise.",
    "sku": "282CNN4",
    "brand_id": "b-bh",
    "brand_name": "BH",
    "category_id": "cat-heimtrainer",
    "price": 649,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 45,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/velo-indoor-cycling-bh-tokyo.jpg",
      "/images/products/velo-indoor-cycling-bh-tokyo-2.webp",
      "/images/products/velo-indoor-cycling-bh-tokyo-3.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.541Z",
    "updated_at": "2026-08-24T11:53:59.541Z"
  },
  {
    "id": "prod-import-1787572439171-0199",
    "name": "Indoor-Cycling-Fahrrad BH SuperDuke Magnetic FTMS",
    "slug": "velo-indoor-cycling-bh-superduke-magnetic-ftms",
    "description": "Das BH SuperDuke Magnetic FTMS ist für den professionellen Bereich konzipiert und bietet mit 16 magnetischen Widerstandsstufen, einem 20-kg-Schwungrad und einem maximalen Benutzergewicht von 150 kg robuste Profi-Ausstattung. Der Poly-V-Riemenantrieb arbeitet leiser und wartungsärmer als eine Kette, die kathodische Tauchlackierung bietet optimalen Korrosions- und Rostschutz, und der gelgepolsterte Sattel ist vertikal und horizontal mikroverstellbar. Eine magnetische Widerstandsregelung mit Notstopp, verstellbare Stützfüße, gemischte SPD-Trekking-Pedale, Transportrollen und zwei Flaschenhalter runden die Ausstattung ab. Der 5-Zoll-LCD-Monitor mit FTMS-Konnektivität zeigt Watt, Trainingszeit, Puls, Kalorien und Distanz und lässt sich in vier Ansichten umschalten; die Maße betragen 112 x 62 x 120 cm.",
    "short_description": "Das BH SuperDuke Magnetic FTMS ist für den professionellen Bereich konzipiert und bietet 16 magnetische Widerstandsstufen, 20-kg-Schwungrad und FTMS-Konnektivität.",
    "sku": "78WNUNM",
    "brand_id": "b-bh",
    "brand_name": "BH",
    "category_id": "cat-heimtrainer",
    "price": 3225,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 45,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/velo-indoor-cycling-bh-superduke-magnetic-ftms.jpg",
      "/images/products/velo-indoor-cycling-bh-superduke-magnetic-ftms-2.webp",
      "/images/products/velo-indoor-cycling-bh-superduke-magnetic-ftms-3.webp"
    ],
    "specifications": [],
    "created_at": "2026-08-24T11:53:59.542Z",
    "updated_at": "2026-08-24T11:53:59.542Z"
  },
  {
    "id": "prod-import-1787572439171-0200",
    "name": "Legendäres Design trifft auf Meta AI",
    "slug": "legendares-design-trifft-auf-meta-ai",
    "description": "Schnell zugreifen & im Paket sparen: Ray Ban Meta Brille mit Handyvertrag ✓ Allnet-Flat ✓ EU-Roaming ✓ 5G ᐅ Jetzt bei o2 kaufen.",
    "short_description": "Schnell zugreifen & im Paket sparen: Ray Ban Meta Brille mit Handyvertrag ✓ Allnet-Flat ✓ EU-Roaming ✓ 5G ᐅ Jetzt bei o2 kaufen.",
    "sku": "O2-Legend-res-Design-trifft-auf-M",
    "brand_id": "b-legendares",
    "brand_name": "Legendäres",
    "category_id": "cat-smartphones-tablets",
    "price": 27.99,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "archived",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/legendares-design-trifft-auf-meta-ai.webp",
      "/images/products/legendares-design-trifft-auf-meta-ai-2.webp",
      "/images/products/legendares-design-trifft-auf-meta-ai-3.webp",
      "/images/products/legendares-design-trifft-auf-meta-ai-4.webp",
      "/images/products/legendares-design-trifft-auf-meta-ai-5.webp",
      "/images/products/legendares-design-trifft-auf-meta-ai-6.webp",
      "/images/products/legendares-design-trifft-auf-meta-ai-7.webp",
      "/images/products/legendares-design-trifft-auf-meta-ai-8.webp",
      "/images/products/legendares-design-trifft-auf-meta-ai-9.webp",
      "/images/products/legendares-design-trifft-auf-meta-ai-10.webp"
    ],
    "created_at": "2026-08-24T11:53:59.542Z",
    "updated_at": "2026-08-24T11:53:59.542Z"
  },
  {
    "id": "prod-import-1787572439171-0201",
    "name": "VR Brillen bei O2",
    "slug": "vr-brillen-bei-o2",
    "description": "Ab in die Virtual Reality mit der passenden VR Brille ✓ Verschiedene Modelle im Angebot ✓ VR Brillen für PS4, PS5 und PC ᐅ Jetzt VR Brille bei o2 kaufen",
    "short_description": "Ab in die Virtual Reality mit der passenden VR Brille ✓ Verschiedene Modelle im Angebot ✓ VR Brillen für PS4, PS5 und PC ᐅ Jetzt VR Brille bei o2 kaufen",
    "sku": "O2-VR-Brillen-bei-O2",
    "brand_id": "b-vr",
    "brand_name": "VR",
    "category_id": "cat-smartphones-tablets",
    "price": 23.99,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "archived",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/vr-brillen-bei-o2.webp",
      "/images/products/vr-brillen-bei-o2-2.webp",
      "/images/products/vr-brillen-bei-o2-3.webp",
      "/images/products/vr-brillen-bei-o2-4.webp",
      "/images/products/vr-brillen-bei-o2-5.webp",
      "/images/products/vr-brillen-bei-o2-6.webp",
      "/images/products/vr-brillen-bei-o2-7.webp",
      "/images/products/vr-brillen-bei-o2-8.webp",
      "/images/products/vr-brillen-bei-o2-9.webp",
      "/images/products/vr-brillen-bei-o2-10.webp"
    ],
    "created_at": "2026-08-24T11:53:59.542Z",
    "updated_at": "2026-08-24T11:53:59.542Z"
  },
  {
    "id": "prod-import-1787572439171-0202",
    "name": "Gaming & VR",
    "slug": "gaming-vr",
    "description": "Gaming & VR entdecken: ✓ Konsolen & Handhelds ✓ Gaming‑Laptops ✓ VR‑ & Smart Glasses ✓ mit & ohne Vertrag ᐅ o2 can do.",
    "short_description": "Gaming & VR entdecken: ✓ Konsolen & Handhelds ✓ Gaming‑Laptops ✓ VR‑ & Smart Glasses ✓ mit & ohne Vertrag ᐅ o2 can do.",
    "sku": "O2-Gaming---VR",
    "brand_id": "b-gaming",
    "brand_name": "Gaming",
    "category_id": "cat-smartphones-tablets",
    "price": 13,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "archived",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/gaming-vr.webp",
      "/images/products/gaming-vr-2.webp",
      "/images/products/gaming-vr-3.webp",
      "/images/products/gaming-vr-4.webp",
      "/images/products/gaming-vr-5.webp",
      "/images/products/gaming-vr-6.webp",
      "/images/products/gaming-vr-7.webp",
      "/images/products/gaming-vr-8.webp",
      "/images/products/gaming-vr-9.webp",
      "/images/products/gaming-vr-10.webp"
    ],
    "created_at": "2026-08-24T11:53:59.542Z",
    "updated_at": "2026-08-24T11:53:59.542Z"
  },
  {
    "id": "prod-import-1787572439171-0203",
    "name": "Günstige Handytarife",
    "slug": "gunstige-handytarife",
    "description": "Jetzt vergleichen: Günstige Handytarife ✓ Laufzeit, Flex & Prepaid ✓ Highspeed-Datenvolumen ✓ Inkl. EU-Roaming ᐅ Blau Tarif sichern & sparen",
    "short_description": "Jetzt vergleichen: Günstige Handytarife ✓ Laufzeit, Flex & Prepaid ✓ Highspeed-Datenvolumen ✓ Inkl. EU-Roaming ᐅ Blau Tarif sichern & sparen",
    "sku": "OTB-G-nstige-Handytarife",
    "brand_id": "b-gunstige",
    "brand_name": "Günstige",
    "category_id": "cat-smartphones-tablets",
    "price": 12.99,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "archived",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/gunstige-handytarife.webp",
      "/images/products/gunstige-handytarife-2.webp",
      "/images/products/gunstige-handytarife-3.webp",
      "/images/products/gunstige-handytarife-4.webp",
      "/images/products/gunstige-handytarife-5.webp",
      "/images/products/gunstige-handytarife-6.webp",
      "/images/products/gunstige-handytarife-7.webp",
      "/images/products/gunstige-handytarife-8.webp",
      "/images/products/gunstige-handytarife-9.webp",
      "/images/products/gunstige-handytarife-10.webp"
    ],
    "specifications": {
      "GB": "AGB & Pflichtinformationen",
      "MP": "Impressum"
    },
    "created_at": "2026-08-24T11:53:59.542Z",
    "updated_at": "2026-08-24T11:53:59.542Z"
  },
  {
    "id": "prod-import-1787572439171-0204",
    "name": "Günstige Handy-Angebote & Tarif-Deals",
    "slug": "gunstige-handy-angebote-tarif-deals",
    "description": "Unsere günstigen Handy-Angebote: ✓ Deals & Aktionen im Überblick ✓ Extra günstige Smartphones mit Vertrag ᐅ Aktuelle Blau Angebote entdecken",
    "short_description": "Unsere günstigen Handy-Angebote: ✓ Deals & Aktionen im Überblick ✓ Extra günstige Smartphones mit Vertrag ᐅ Aktuelle Blau Angebote entdecken",
    "sku": "OTB-G-nstige-Handy-Angebote---Tari",
    "brand_id": "b-gunstige",
    "brand_name": "Günstige",
    "category_id": "cat-smartphones-tablets",
    "price": 28.99,
    "stock": 10,
    "low_stock_threshold": 3,
    "status": "archived",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.5,
    "review_count": 0,
    "images": [
      "/images/products/gunstige-handy-angebote-tarif-deals.webp",
      "/images/products/gunstige-handy-angebote-tarif-deals-2.webp",
      "/images/products/gunstige-handy-angebote-tarif-deals-3.webp",
      "/images/products/gunstige-handy-angebote-tarif-deals-4.webp",
      "/images/products/gunstige-handy-angebote-tarif-deals-5.webp",
      "/images/products/gunstige-handy-angebote-tarif-deals-6.webp",
      "/images/products/gunstige-handy-angebote-tarif-deals-7.webp",
      "/images/products/gunstige-handy-angebote-tarif-deals-8.webp",
      "/images/products/gunstige-handy-angebote-tarif-deals-9.webp",
      "/images/products/gunstige-handy-angebote-tarif-deals-10.webp"
    ],
    "specifications": {
      "GB": "AGB & Pflichtinformationen",
      "Display": "Mit einer Internet-Flatrate und großem GB Datenvolumen kannst du auf deinem iPhone oder Android-Smartphone entspannt surfen, Fotos versenden, Filme aufs Display streamen oder Apps downloaden.",
      "display": "Mit einer Internet-Flatrate und großem GB Datenvolumen kannst du auf deinem iPhone oder Android-Smartphone entspannt surfen, Fotos versenden, Filme aufs Display streamen oder Apps downloaden.",
      "MP": "Impressum"
    },
    "created_at": "2026-08-24T11:53:59.542Z",
    "updated_at": "2026-08-24T11:53:59.542Z"
  },
  {
    "id": "prod-import-1787572439171-0205",
    "name": "Refurbished iPhones – günstiger als neu, besser als gebraucht, min. 12 Monate Garantie",
    "slug": "refurbished-iphones-gunstiger-als-neu-besser-als-gebraucht-min-12-monate-garantie",
    "description": "Refurbished & gebrauchte iPhones günstig kaufen – geprüft mit Garantie & 30 Tagen Rückgaberecht. Günstiger als neu, besser als gebraucht.",
    "short_description": "Refurbished & gebrauchte iPhones günstig kaufen – geprüft mit Garantie & 30 Tagen Rückgaberecht. Günstiger als neu, besser als gebraucht.",
    "sku": "REF-Refurbished-iPhones---g-nstige",
    "brand_id": "b-refurbished",
    "brand_name": "Refurbished",
    "category_id": "cat-smartphones-tablets",
    "price": 117,
    "stock": 5,
    "low_stock_threshold": 3,
    "status": "archived",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.3,
    "review_count": 0,
    "images": [
      "/images/products/refurbished-iphones-gunstiger-als-neu-besser-als-gebraucht-min-12-monate-garantie.jpg"
    ],
    "specifications": {
      "condition": "refurbished"
    },
    "created_at": "2026-08-24T11:53:59.542Z",
    "updated_at": "2026-08-24T11:53:59.542Z"
  },
  {
    "id": "prod-import-1787572439171-0206",
    "name": "iPhone 15",
    "slug": "iphone-15",
    "description": "Refurbished & gebrauchte iPhones günstig kaufen – geprüft mit Garantie & 30 Tagen Rückgaberecht. Günstiger als neu, besser als gebraucht.",
    "short_description": "Refurbished & gebrauchte iPhones günstig kaufen – geprüft mit Garantie & 30 Tagen Rückgaberecht. Günstiger als neu, besser als gebraucht.",
    "sku": "REF-iPhone-15",
    "brand_id": "b-iphone",
    "brand_name": "iPhone",
    "category_id": "cat-smartphones-tablets",
    "price": 438.99,
    "stock": 5,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.3,
    "review_count": 0,
    "images": [
      "/images/products/iphone-15.jpg"
    ],
    "specifications": {
      "condition": "refurbished"
    },
    "created_at": "2026-08-24T11:53:59.542Z",
    "updated_at": "2026-08-24T11:53:59.542Z"
  },
  {
    "id": "prod-import-1787572439171-0207",
    "name": "iPhone 15 Pro",
    "slug": "iphone-15-pro",
    "description": "Refurbished & gebrauchte iPhones günstig kaufen – geprüft mit Garantie & 30 Tagen Rückgaberecht. Günstiger als neu, besser als gebraucht.",
    "short_description": "Refurbished & gebrauchte iPhones günstig kaufen – geprüft mit Garantie & 30 Tagen Rückgaberecht. Günstiger als neu, besser als gebraucht.",
    "sku": "REF-iPhone-15-Pro",
    "brand_id": "b-iphone",
    "brand_name": "iPhone",
    "category_id": "cat-smartphones-tablets",
    "price": 574,
    "stock": 5,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.3,
    "review_count": 0,
    "images": [
      "/images/products/iphone-15-pro.jpg"
    ],
    "specifications": {
      "condition": "refurbished"
    },
    "created_at": "2026-08-24T11:53:59.542Z",
    "updated_at": "2026-08-24T11:53:59.542Z"
  },
  {
    "id": "prod-import-1787572439171-0208",
    "name": "iPhone 14",
    "slug": "iphone-14",
    "description": "Refurbished & gebrauchte iPhones günstig kaufen – geprüft mit Garantie & 30 Tagen Rückgaberecht. Günstiger als neu, besser als gebraucht.",
    "short_description": "Refurbished & gebrauchte iPhones günstig kaufen – geprüft mit Garantie & 30 Tagen Rückgaberecht. Günstiger als neu, besser als gebraucht.",
    "sku": "REF-iPhone-14",
    "brand_id": "b-iphone",
    "brand_name": "iPhone",
    "category_id": "cat-smartphones-tablets",
    "price": 309.99,
    "stock": 5,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.3,
    "review_count": 0,
    "images": [
      "/images/products/iphone-14.jpg"
    ],
    "specifications": {
      "condition": "refurbished"
    },
    "created_at": "2026-08-24T11:53:59.542Z",
    "updated_at": "2026-08-24T11:53:59.542Z"
  },
  {
    "id": "prod-import-1787572439171-0209",
    "name": "iPhone 16 Pro",
    "slug": "iphone-16-pro",
    "description": "Refurbished & gebrauchte iPhones günstig kaufen – geprüft mit Garantie & 30 Tagen Rückgaberecht. Günstiger als neu, besser als gebraucht.",
    "short_description": "Refurbished & gebrauchte iPhones günstig kaufen – geprüft mit Garantie & 30 Tagen Rückgaberecht. Günstiger als neu, besser als gebraucht.",
    "sku": "REF-iPhone-16-Pro",
    "brand_id": "b-iphone",
    "brand_name": "iPhone",
    "category_id": "cat-smartphones-tablets",
    "price": 722.89,
    "stock": 5,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.3,
    "review_count": 0,
    "images": [
      "/images/products/iphone-16-pro.jpg"
    ],
    "specifications": {
      "condition": "refurbished"
    },
    "created_at": "2026-08-24T11:53:59.542Z",
    "updated_at": "2026-08-24T11:53:59.542Z"
  },
  {
    "id": "prod-import-1787572439171-0210",
    "name": "iPhone 13",
    "slug": "iphone-13",
    "description": "Refurbished & gebrauchte iPhones günstig kaufen – geprüft mit Garantie & 30 Tagen Rückgaberecht. Günstiger als neu, besser als gebraucht.",
    "short_description": "Refurbished & gebrauchte iPhones günstig kaufen – geprüft mit Garantie & 30 Tagen Rückgaberecht. Günstiger als neu, besser als gebraucht.",
    "sku": "REF-iPhone-13",
    "brand_id": "b-iphone",
    "brand_name": "iPhone",
    "category_id": "cat-smartphones-tablets",
    "price": 262.4,
    "stock": 5,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.3,
    "review_count": 0,
    "images": [
      "/images/products/iphone-13.jpg"
    ],
    "specifications": {
      "condition": "refurbished"
    },
    "created_at": "2026-08-24T11:53:59.542Z",
    "updated_at": "2026-08-24T11:53:59.542Z"
  },
  {
    "id": "prod-import-1787572439171-0211",
    "name": "iPhone 16",
    "slug": "iphone-16",
    "description": "Refurbished & gebrauchte iPhones günstig kaufen – geprüft mit Garantie & 30 Tagen Rückgaberecht. Günstiger als neu, besser als gebraucht.",
    "short_description": "Refurbished & gebrauchte iPhones günstig kaufen – geprüft mit Garantie & 30 Tagen Rückgaberecht. Günstiger als neu, besser als gebraucht.",
    "sku": "REF-iPhone-16",
    "brand_id": "b-iphone",
    "brand_name": "iPhone",
    "category_id": "cat-smartphones-tablets",
    "price": 580,
    "stock": 5,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.3,
    "review_count": 0,
    "images": [
      "/images/products/iphone-16.jpg"
    ],
    "specifications": {
      "condition": "refurbished"
    },
    "created_at": "2026-08-24T11:53:59.542Z",
    "updated_at": "2026-08-24T11:53:59.542Z"
  },
  {
    "id": "prod-import-1787572439171-0212",
    "name": "iPhone SE (2022)",
    "slug": "iphone-se-2022",
    "description": "Refurbished & gebrauchte iPhones günstig kaufen – geprüft mit Garantie & 30 Tagen Rückgaberecht. Günstiger als neu, besser als gebraucht.",
    "short_description": "Refurbished & gebrauchte iPhones günstig kaufen – geprüft mit Garantie & 30 Tagen Rückgaberecht. Günstiger als neu, besser als gebraucht.",
    "sku": "REF-iPhone-SE--2022-",
    "brand_id": "b-iphone",
    "brand_name": "iPhone",
    "category_id": "cat-smartphones-tablets",
    "price": 124.66,
    "stock": 5,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.3,
    "review_count": 0,
    "images": [
      "/images/products/iphone-se-2022.jpg"
    ],
    "specifications": {
      "condition": "refurbished"
    },
    "created_at": "2026-08-24T11:53:59.542Z",
    "updated_at": "2026-08-24T11:53:59.542Z"
  },
  {
    "id": "prod-import-1787572439171-0213",
    "name": "iPhone 17 Pro",
    "slug": "iphone-17-pro",
    "description": "Refurbished & gebrauchte iPhones günstig kaufen – geprüft mit Garantie & 30 Tagen Rückgaberecht. Günstiger als neu, besser als gebraucht.",
    "short_description": "Refurbished & gebrauchte iPhones günstig kaufen – geprüft mit Garantie & 30 Tagen Rückgaberecht. Günstiger als neu, besser als gebraucht.",
    "sku": "REF-iPhone-17-Pro",
    "brand_id": "b-iphone",
    "brand_name": "iPhone",
    "category_id": "cat-smartphones-tablets",
    "price": 1019,
    "stock": 5,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.3,
    "review_count": 0,
    "images": [
      "/images/products/iphone-17-pro.jpg"
    ],
    "specifications": {
      "condition": "refurbished"
    },
    "created_at": "2026-08-24T11:53:59.542Z",
    "updated_at": "2026-08-24T11:53:59.542Z"
  },
  {
    "id": "prod-import-1787572439171-0214",
    "name": "iPhone 15 Pro Max",
    "slug": "iphone-15-pro-max",
    "description": "Refurbished & gebrauchte iPhones günstig kaufen – geprüft mit Garantie & 30 Tagen Rückgaberecht. Günstiger als neu, besser als gebraucht.",
    "short_description": "Refurbished & gebrauchte iPhones günstig kaufen – geprüft mit Garantie & 30 Tagen Rückgaberecht. Günstiger als neu, besser als gebraucht.",
    "sku": "REF-iPhone-15-Pro-Max",
    "brand_id": "b-iphone",
    "brand_name": "iPhone",
    "category_id": "cat-smartphones-tablets",
    "price": 672,
    "stock": 5,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.3,
    "review_count": 0,
    "images": [
      "/images/products/iphone-15-pro-max.jpg"
    ],
    "specifications": {
      "condition": "refurbished"
    },
    "created_at": "2026-08-24T11:53:59.542Z",
    "updated_at": "2026-08-24T11:53:59.542Z"
  },
  {
    "id": "prod-import-1787572439171-0215",
    "name": "Refurbished Apple Macbooks – günstiger als neu, besser als gebraucht, min. 12 Monate Garantie",
    "slug": "refurbished-apple-macbooks-gunstiger-als-neu-besser-als-gebraucht-min-12-monate-garantie",
    "description": "Besser als gebraucht: MacBook, MacBook Pro und MacBook Air mit min. 12 Monaten Garantie refurbished kaufen ✓ bis zu 40% günstiger ✓ nachhaltiger als neu",
    "short_description": "Besser als gebraucht: MacBook, MacBook Pro und MacBook Air mit min. 12 Monaten Garantie refurbished kaufen ✓ bis zu 40% günstiger ✓ nachhaltiger als neu",
    "sku": "REF-Refurbished-Apple-Macbooks---g",
    "brand_id": "b-apple",
    "brand_name": "Apple",
    "category_id": "cat-laptops-pcs",
    "price": 650,
    "stock": 5,
    "low_stock_threshold": 3,
    "status": "archived",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.3,
    "review_count": 0,
    "images": [
      "/images/products/refurbished-apple-macbooks-gunstiger-als-neu-besser-als-gebraucht-min-12-monate-garantie.jpg"
    ],
    "specifications": {
      "condition": "refurbished"
    },
    "created_at": "2026-08-24T11:53:59.542Z",
    "updated_at": "2026-08-24T11:53:59.542Z"
  },
  {
    "id": "prod-import-1787572439171-0216",
    "name": "Apple MacBook Air 2020 | 13.3\" | M1",
    "slug": "apple-macbook-air-2020-133-m1",
    "description": "Besser als gebraucht: MacBook, MacBook Pro und MacBook Air mit min. 12 Monaten Garantie refurbished kaufen ✓ bis zu 40% günstiger ✓ nachhaltiger als neu",
    "short_description": "Besser als gebraucht: MacBook, MacBook Pro und MacBook Air mit min. 12 Monaten Garantie refurbished kaufen ✓ bis zu 40% günstiger ✓ nachhaltiger als neu",
    "sku": "REF-Apple-MacBook-Air-2020---13-3-",
    "brand_id": "b-apple",
    "brand_name": "Apple",
    "category_id": "cat-laptops-pcs",
    "price": 634.99,
    "stock": 5,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.3,
    "review_count": 0,
    "images": [
      "/images/products/apple-macbook-air-2020-133-m1.jpg"
    ],
    "specifications": {
      "condition": "refurbished"
    },
    "created_at": "2026-08-24T11:53:59.543Z",
    "updated_at": "2026-08-24T11:53:59.543Z"
  },
  {
    "id": "prod-import-1787572439171-0217",
    "name": "Apple MacBook Air 2022 | 13.6\" | M2",
    "slug": "apple-macbook-air-2022-136-m2",
    "description": "Besser als gebraucht: MacBook, MacBook Pro und MacBook Air mit min. 12 Monaten Garantie refurbished kaufen ✓ bis zu 40% günstiger ✓ nachhaltiger als neu",
    "short_description": "Besser als gebraucht: MacBook, MacBook Pro und MacBook Air mit min. 12 Monaten Garantie refurbished kaufen ✓ bis zu 40% günstiger ✓ nachhaltiger als neu",
    "sku": "REF-Apple-MacBook-Air-2022---13-6-",
    "brand_id": "b-apple",
    "brand_name": "Apple",
    "category_id": "cat-laptops-pcs",
    "price": 979,
    "stock": 5,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.3,
    "review_count": 0,
    "images": [
      "/images/products/apple-macbook-air-2022-136-m2.jpg"
    ],
    "specifications": {
      "condition": "refurbished"
    },
    "created_at": "2026-08-24T11:53:59.543Z",
    "updated_at": "2026-08-24T11:53:59.543Z"
  },
  {
    "id": "prod-import-1787572439171-0218",
    "name": "Apple MacBook Air 2024 | 15.3\" | M3",
    "slug": "apple-macbook-air-2024-153-m3",
    "description": "Besser als gebraucht: MacBook, MacBook Pro und MacBook Air mit min. 12 Monaten Garantie refurbished kaufen ✓ bis zu 40% günstiger ✓ nachhaltiger als neu",
    "short_description": "Besser als gebraucht: MacBook, MacBook Pro und MacBook Air mit min. 12 Monaten Garantie refurbished kaufen ✓ bis zu 40% günstiger ✓ nachhaltiger als neu",
    "sku": "REF-Apple-MacBook-Air-2024---15-3-",
    "brand_id": "b-apple",
    "brand_name": "Apple",
    "category_id": "cat-laptops-pcs",
    "price": 655,
    "stock": 5,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.3,
    "review_count": 0,
    "images": [
      "/images/products/apple-macbook-air-2024-153-m3.jpg"
    ],
    "specifications": {
      "condition": "refurbished"
    },
    "created_at": "2026-08-24T11:53:59.543Z",
    "updated_at": "2026-08-24T11:53:59.543Z"
  },
  {
    "id": "prod-import-1787572439171-0219",
    "name": "Apple MacBook Pro 2021 M1 | 14.2\"",
    "slug": "apple-macbook-pro-2021-m1-142",
    "description": "Besser als gebraucht: MacBook, MacBook Pro und MacBook Air mit min. 12 Monaten Garantie refurbished kaufen ✓ bis zu 40% günstiger ✓ nachhaltiger als neu",
    "short_description": "Besser als gebraucht: MacBook, MacBook Pro und MacBook Air mit min. 12 Monaten Garantie refurbished kaufen ✓ bis zu 40% günstiger ✓ nachhaltiger als neu",
    "sku": "REF-Apple-MacBook-Pro-2021-M1---14",
    "brand_id": "b-apple",
    "brand_name": "Apple",
    "category_id": "cat-laptops-pcs",
    "price": 1039,
    "stock": 5,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.3,
    "review_count": 0,
    "images": [
      "/images/products/apple-macbook-pro-2021-m1-142.jpg"
    ],
    "specifications": {
      "condition": "refurbished"
    },
    "created_at": "2026-08-24T11:53:59.543Z",
    "updated_at": "2026-08-24T11:53:59.543Z"
  },
  {
    "id": "prod-import-1787572439171-0220",
    "name": "Apple MacBook Air 2020 | 13.3\"",
    "slug": "apple-macbook-air-2020-133",
    "description": "Besser als gebraucht: MacBook, MacBook Pro und MacBook Air mit min. 12 Monaten Garantie refurbished kaufen ✓ bis zu 40% günstiger ✓ nachhaltiger als neu",
    "short_description": "Besser als gebraucht: MacBook, MacBook Pro und MacBook Air mit min. 12 Monaten Garantie refurbished kaufen ✓ bis zu 40% günstiger ✓ nachhaltiger als neu",
    "sku": "REF-Apple-MacBook-Air-2020---13-3--szun",
    "brand_id": "b-apple",
    "brand_name": "Apple",
    "category_id": "cat-laptops-pcs",
    "price": 403.95,
    "stock": 5,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.3,
    "review_count": 0,
    "images": [
      "/images/products/apple-macbook-air-2020-133.jpg"
    ],
    "specifications": {
      "condition": "refurbished"
    },
    "created_at": "2026-08-24T11:53:59.543Z",
    "updated_at": "2026-08-24T11:53:59.543Z"
  },
  {
    "id": "prod-import-1787572439171-0221",
    "name": "Apple MacBook Air 2024 | 13.6\" | M3",
    "slug": "apple-macbook-air-2024-136-m3",
    "description": "Besser als gebraucht: MacBook, MacBook Pro und MacBook Air mit min. 12 Monaten Garantie refurbished kaufen ✓ bis zu 40% günstiger ✓ nachhaltiger als neu",
    "short_description": "Besser als gebraucht: MacBook, MacBook Pro und MacBook Air mit min. 12 Monaten Garantie refurbished kaufen ✓ bis zu 40% günstiger ✓ nachhaltiger als neu",
    "sku": "REF-Apple-MacBook-Air-2024---13-6-",
    "brand_id": "b-apple",
    "brand_name": "Apple",
    "category_id": "cat-laptops-pcs",
    "price": 1150,
    "stock": 5,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.3,
    "review_count": 0,
    "images": [
      "/images/products/apple-macbook-air-2024-136-m3.jpg"
    ],
    "specifications": {
      "condition": "refurbished"
    },
    "created_at": "2026-08-24T11:53:59.543Z",
    "updated_at": "2026-08-24T11:53:59.543Z"
  },
  {
    "id": "prod-import-1787572439171-0222",
    "name": "Apple MacBook Air 2023 | 15\" | M2",
    "slug": "apple-macbook-air-2023-15-m2",
    "description": "Besser als gebraucht: MacBook, MacBook Pro und MacBook Air mit min. 12 Monaten Garantie refurbished kaufen ✓ bis zu 40% günstiger ✓ nachhaltiger als neu",
    "short_description": "Besser als gebraucht: MacBook, MacBook Pro und MacBook Air mit min. 12 Monaten Garantie refurbished kaufen ✓ bis zu 40% günstiger ✓ nachhaltiger als neu",
    "sku": "REF-Apple-MacBook-Air-2023---15---",
    "brand_id": "b-apple",
    "brand_name": "Apple",
    "category_id": "cat-laptops-pcs",
    "price": 1210.95,
    "stock": 5,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.3,
    "review_count": 0,
    "images": [
      "/images/products/apple-macbook-air-2023-15-m2.jpg"
    ],
    "specifications": {
      "condition": "refurbished"
    },
    "created_at": "2026-08-24T11:53:59.543Z",
    "updated_at": "2026-08-24T11:53:59.543Z"
  },
  {
    "id": "prod-import-1787572439171-0223",
    "name": "Apple MacBook Pro 2024 M4 | 16\"",
    "slug": "apple-macbook-pro-2024-m4-16",
    "description": "Besser als gebraucht: MacBook, MacBook Pro und MacBook Air mit min. 12 Monaten Garantie refurbished kaufen ✓ bis zu 40% günstiger ✓ nachhaltiger als neu",
    "short_description": "Besser als gebraucht: MacBook, MacBook Pro und MacBook Air mit min. 12 Monaten Garantie refurbished kaufen ✓ bis zu 40% günstiger ✓ nachhaltiger als neu",
    "sku": "REF-Apple-MacBook-Pro-2024-M4---16",
    "brand_id": "b-apple",
    "brand_name": "Apple",
    "category_id": "cat-laptops-pcs",
    "price": 2299,
    "stock": 5,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.3,
    "review_count": 0,
    "images": [
      "/images/products/apple-macbook-pro-2024-m4-16.jpg"
    ],
    "specifications": {
      "condition": "refurbished"
    },
    "created_at": "2026-08-24T11:53:59.543Z",
    "updated_at": "2026-08-24T11:53:59.543Z"
  },
  {
    "id": "prod-import-1787572439171-0224",
    "name": "Apple MacBook Pro 2019 | 16\"",
    "slug": "apple-macbook-pro-2019-16",
    "description": "Besser als gebraucht: MacBook, MacBook Pro und MacBook Air mit min. 12 Monaten Garantie refurbished kaufen ✓ bis zu 40% günstiger ✓ nachhaltiger als neu",
    "short_description": "Besser als gebraucht: MacBook, MacBook Pro und MacBook Air mit min. 12 Monaten Garantie refurbished kaufen ✓ bis zu 40% günstiger ✓ nachhaltiger als neu",
    "sku": "REF-Apple-MacBook-Pro-2019---16-",
    "brand_id": "b-apple",
    "brand_name": "Apple",
    "category_id": "cat-laptops-pcs",
    "price": 499,
    "stock": 5,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.3,
    "review_count": 0,
    "images": [
      "/images/products/apple-macbook-pro-2019-16.jpg"
    ],
    "specifications": {
      "condition": "refurbished"
    },
    "created_at": "2026-08-24T11:53:59.543Z",
    "updated_at": "2026-08-24T11:53:59.543Z"
  },
  {
    "id": "prod-import-1787572439171-0225",
    "name": "Refurbished iPads – günstiger als neu, besser als gebraucht, min. 12 Monate Garantie",
    "slug": "refurbished-ipads-gunstiger-als-neu-besser-als-gebraucht-min-12-monate-garantie",
    "description": "Gebrauchte iPads ➔ komplett erneuert ✔ mind. 12 Monate Garantie ✔ keine Versandkosten ✔ gratis Rückversand ✔ 30 Tage Rückgaberecht ✔ Ratenzahlung ✔ nachhaltig",
    "short_description": "Gebrauchte iPads ➔ komplett erneuert ✔ mind. 12 Monate Garantie ✔ keine Versandkosten ✔ gratis Rückversand ✔ 30 Tage Rückgaberecht ✔ Ratenzahlung ✔ nachhaltig",
    "sku": "REF-Refurbished-iPads---g-nstiger-",
    "brand_id": "b-refurbished",
    "brand_name": "Refurbished",
    "category_id": "cat-smartphones-tablets",
    "price": 183,
    "stock": 5,
    "low_stock_threshold": 3,
    "status": "archived",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.3,
    "review_count": 0,
    "images": [
      "/images/products/refurbished-ipads-gunstiger-als-neu-besser-als-gebraucht-min-12-monate-garantie.jpg"
    ],
    "specifications": {
      "condition": "refurbished"
    },
    "created_at": "2026-08-24T11:53:59.543Z",
    "updated_at": "2026-08-24T11:53:59.543Z"
  },
  {
    "id": "prod-import-1787572439171-0226",
    "name": "iPad 11 (2025) | 10.9\"",
    "slug": "ipad-11-2025-109",
    "description": "Gebrauchte iPads ➔ komplett erneuert ✔ mind. 12 Monate Garantie ✔ keine Versandkosten ✔ gratis Rückversand ✔ 30 Tage Rückgaberecht ✔ Ratenzahlung ✔ nachhaltig",
    "short_description": "Gebrauchte iPads ➔ komplett erneuert ✔ mind. 12 Monate Garantie ✔ keine Versandkosten ✔ gratis Rückversand ✔ 30 Tage Rückgaberecht ✔ Ratenzahlung ✔ nachhaltig",
    "sku": "REF-iPad-11--2025----10-9-",
    "brand_id": "b-ipad",
    "brand_name": "iPad",
    "category_id": "cat-smartphones-tablets",
    "price": 464.99,
    "stock": 5,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.3,
    "review_count": 0,
    "images": [
      "/images/products/ipad-11-2025-109.jpg"
    ],
    "specifications": {
      "condition": "refurbished"
    },
    "created_at": "2026-08-24T11:53:59.543Z",
    "updated_at": "2026-08-24T11:53:59.543Z"
  },
  {
    "id": "prod-import-1787572439171-0227",
    "name": "iPad Pro (2024) | 13\"",
    "slug": "ipad-pro-2024-13",
    "description": "Gebrauchte iPads ➔ komplett erneuert ✔ mind. 12 Monate Garantie ✔ keine Versandkosten ✔ gratis Rückversand ✔ 30 Tage Rückgaberecht ✔ Ratenzahlung ✔ nachhaltig",
    "short_description": "Gebrauchte iPads ➔ komplett erneuert ✔ mind. 12 Monate Garantie ✔ keine Versandkosten ✔ gratis Rückversand ✔ 30 Tage Rückgaberecht ✔ Ratenzahlung ✔ nachhaltig",
    "sku": "REF-iPad-Pro--2024----13-",
    "brand_id": "b-ipad",
    "brand_name": "iPad",
    "category_id": "cat-smartphones-tablets",
    "price": 965,
    "stock": 5,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.3,
    "review_count": 0,
    "images": [
      "/images/products/ipad-pro-2024-13.jpg"
    ],
    "specifications": {
      "condition": "refurbished"
    },
    "created_at": "2026-08-24T11:53:59.543Z",
    "updated_at": "2026-08-24T11:53:59.543Z"
  },
  {
    "id": "prod-import-1787572439171-0228",
    "name": "iPad 9 (2021) | 10.2\"",
    "slug": "ipad-9-2021-102",
    "description": "Gebrauchte iPads ➔ komplett erneuert ✔ mind. 12 Monate Garantie ✔ keine Versandkosten ✔ gratis Rückversand ✔ 30 Tage Rückgaberecht ✔ Ratenzahlung ✔ nachhaltig",
    "short_description": "Gebrauchte iPads ➔ komplett erneuert ✔ mind. 12 Monate Garantie ✔ keine Versandkosten ✔ gratis Rückversand ✔ 30 Tage Rückgaberecht ✔ Ratenzahlung ✔ nachhaltig",
    "sku": "REF-iPad-9--2021----10-2-",
    "brand_id": "b-ipad",
    "brand_name": "iPad",
    "category_id": "cat-smartphones-tablets",
    "price": 198.9,
    "stock": 5,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.3,
    "review_count": 0,
    "images": [
      "/images/products/ipad-9-2021-102.jpg"
    ],
    "specifications": {
      "condition": "refurbished"
    },
    "created_at": "2026-08-24T11:53:59.543Z",
    "updated_at": "2026-08-24T11:53:59.543Z"
  },
  {
    "id": "prod-import-1787572439171-0229",
    "name": "iPad Air (2024) | 13\"",
    "slug": "ipad-air-2024-13",
    "description": "Gebrauchte iPads ➔ komplett erneuert ✔ mind. 12 Monate Garantie ✔ keine Versandkosten ✔ gratis Rückversand ✔ 30 Tage Rückgaberecht ✔ Ratenzahlung ✔ nachhaltig",
    "short_description": "Gebrauchte iPads ➔ komplett erneuert ✔ mind. 12 Monate Garantie ✔ keine Versandkosten ✔ gratis Rückversand ✔ 30 Tage Rückgaberecht ✔ Ratenzahlung ✔ nachhaltig",
    "sku": "REF-iPad-Air--2024----13-",
    "brand_id": "b-ipad",
    "brand_name": "iPad",
    "category_id": "cat-smartphones-tablets",
    "price": 669,
    "stock": 5,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.3,
    "review_count": 0,
    "images": [
      "/images/products/ipad-air-2024-13.jpg"
    ],
    "specifications": {
      "condition": "refurbished"
    },
    "created_at": "2026-08-24T11:53:59.543Z",
    "updated_at": "2026-08-24T11:53:59.543Z"
  },
  {
    "id": "prod-import-1787572439171-0230",
    "name": "iPad Air (2024) | 11\"",
    "slug": "ipad-air-2024-11",
    "description": "Gebrauchte iPads ➔ komplett erneuert ✔ mind. 12 Monate Garantie ✔ keine Versandkosten ✔ gratis Rückversand ✔ 30 Tage Rückgaberecht ✔ Ratenzahlung ✔ nachhaltig",
    "short_description": "Gebrauchte iPads ➔ komplett erneuert ✔ mind. 12 Monate Garantie ✔ keine Versandkosten ✔ gratis Rückversand ✔ 30 Tage Rückgaberecht ✔ Ratenzahlung ✔ nachhaltig",
    "sku": "REF-iPad-Air--2024----11-",
    "brand_id": "b-ipad",
    "brand_name": "iPad",
    "category_id": "cat-smartphones-tablets",
    "price": 544,
    "stock": 5,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.3,
    "review_count": 0,
    "images": [
      "/images/products/ipad-air-2024-11.jpg"
    ],
    "specifications": {
      "condition": "refurbished"
    },
    "created_at": "2026-08-24T11:53:59.543Z",
    "updated_at": "2026-08-24T11:53:59.543Z"
  },
  {
    "id": "prod-import-1787572439171-0231",
    "name": "iPad Air (2025) | 11\"",
    "slug": "ipad-air-2025-11",
    "description": "Gebrauchte iPads ➔ komplett erneuert ✔ mind. 12 Monate Garantie ✔ keine Versandkosten ✔ gratis Rückversand ✔ 30 Tage Rückgaberecht ✔ Ratenzahlung ✔ nachhaltig",
    "short_description": "Gebrauchte iPads ➔ komplett erneuert ✔ mind. 12 Monate Garantie ✔ keine Versandkosten ✔ gratis Rückversand ✔ 30 Tage Rückgaberecht ✔ Ratenzahlung ✔ nachhaltig",
    "sku": "REF-iPad-Air--2025----11-",
    "brand_id": "b-ipad",
    "brand_name": "iPad",
    "category_id": "cat-smartphones-tablets",
    "price": 585.19,
    "stock": 5,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.3,
    "review_count": 0,
    "images": [
      "/images/products/ipad-air-2025-11.jpg"
    ],
    "specifications": {
      "condition": "refurbished"
    },
    "created_at": "2026-08-24T11:53:59.543Z",
    "updated_at": "2026-08-24T11:53:59.543Z"
  },
  {
    "id": "prod-import-1787572439171-0232",
    "name": "iPad Pro (2025) | 13\"",
    "slug": "ipad-pro-2025-13",
    "description": "Gebrauchte iPads ➔ komplett erneuert ✔ mind. 12 Monate Garantie ✔ keine Versandkosten ✔ gratis Rückversand ✔ 30 Tage Rückgaberecht ✔ Ratenzahlung ✔ nachhaltig",
    "short_description": "Gebrauchte iPads ➔ komplett erneuert ✔ mind. 12 Monate Garantie ✔ keine Versandkosten ✔ gratis Rückversand ✔ 30 Tage Rückgaberecht ✔ Ratenzahlung ✔ nachhaltig",
    "sku": "REF-iPad-Pro--2025----13-",
    "brand_id": "b-ipad",
    "brand_name": "iPad",
    "category_id": "cat-smartphones-tablets",
    "price": 1087.7,
    "stock": 5,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.3,
    "review_count": 0,
    "images": [
      "/images/products/ipad-pro-2025-13.jpg"
    ],
    "specifications": {
      "condition": "refurbished"
    },
    "created_at": "2026-08-24T11:53:59.543Z",
    "updated_at": "2026-08-24T11:53:59.543Z"
  },
  {
    "id": "prod-import-1787572439171-0233",
    "name": "iPad Air (2025) | 13\"",
    "slug": "ipad-air-2025-13",
    "description": "Gebrauchte iPads ➔ komplett erneuert ✔ mind. 12 Monate Garantie ✔ keine Versandkosten ✔ gratis Rückversand ✔ 30 Tage Rückgaberecht ✔ Ratenzahlung ✔ nachhaltig",
    "short_description": "Gebrauchte iPads ➔ komplett erneuert ✔ mind. 12 Monate Garantie ✔ keine Versandkosten ✔ gratis Rückversand ✔ 30 Tage Rückgaberecht ✔ Ratenzahlung ✔ nachhaltig",
    "sku": "REF-iPad-Air--2025----13-",
    "brand_id": "b-ipad",
    "brand_name": "iPad",
    "category_id": "cat-smartphones-tablets",
    "price": 694.02,
    "stock": 5,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.3,
    "review_count": 0,
    "images": [
      "/images/products/ipad-air-2025-13.jpg"
    ],
    "specifications": {
      "condition": "refurbished"
    },
    "created_at": "2026-08-24T11:53:59.543Z",
    "updated_at": "2026-08-24T11:53:59.543Z"
  },
  {
    "id": "prod-import-1787572439171-0234",
    "name": "iPad 8 (2020) | 10.2\"",
    "slug": "ipad-8-2020-102",
    "description": "Gebrauchte iPads ➔ komplett erneuert ✔ mind. 12 Monate Garantie ✔ keine Versandkosten ✔ gratis Rückversand ✔ 30 Tage Rückgaberecht ✔ Ratenzahlung ✔ nachhaltig",
    "short_description": "Gebrauchte iPads ➔ komplett erneuert ✔ mind. 12 Monate Garantie ✔ keine Versandkosten ✔ gratis Rückversand ✔ 30 Tage Rückgaberecht ✔ Ratenzahlung ✔ nachhaltig",
    "sku": "REF-iPad-8--2020----10-2-",
    "brand_id": "b-ipad",
    "brand_name": "iPad",
    "category_id": "cat-smartphones-tablets",
    "price": 119,
    "stock": 5,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.3,
    "review_count": 0,
    "images": [
      "/images/products/ipad-8-2020-102.jpg"
    ],
    "specifications": {
      "condition": "refurbished"
    },
    "created_at": "2026-08-24T11:53:59.543Z",
    "updated_at": "2026-08-24T11:53:59.543Z"
  },
  {
    "id": "prod-import-1787572439171-0235",
    "name": "Refurbished Smartwatches – günstiger als neu, besser als gebraucht, min. 12 Monate Garantie",
    "slug": "refurbished-smartwatches-gunstiger-als-neu-besser-als-gebraucht-min-12-monate-garantie",
    "description": "Gebrauchte Smartwatches ➔ komplett erneuert ✔ mind. 12 Monate Garantie ✔ keine Versandkosten ✔ gratis Rückversand ✔ 30 Tage Rückgaberecht ✔ Ratenzahlung ✔ nachhaltig",
    "short_description": "Gebrauchte Smartwatches ➔ komplett erneuert ✔ mind. 12 Monate Garantie ✔ keine Versandkosten ✔ gratis Rückversand ✔ 30 Tage Rückgaberecht ✔ Ratenzahlung ✔ nachhaltig",
    "sku": "REF-Refurbished-Smartwatches---g-n",
    "brand_id": "b-refurbished",
    "brand_name": "Refurbished",
    "category_id": "cat-smartwatches",
    "price": 170.99,
    "stock": 5,
    "low_stock_threshold": 3,
    "status": "archived",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.3,
    "review_count": 0,
    "images": [
      "/images/products/refurbished-smartwatches-gunstiger-als-neu-besser-als-gebraucht-min-12-monate-garantie.jpg"
    ],
    "specifications": {
      "condition": "refurbished"
    },
    "created_at": "2026-08-24T11:53:59.543Z",
    "updated_at": "2026-08-24T11:53:59.543Z"
  },
  {
    "id": "prod-import-1787572439171-0236",
    "name": "Apple Watch Ultra 2 (2024)",
    "slug": "apple-watch-ultra-2-2024",
    "description": "Gebrauchte Smartwatches ➔ komplett erneuert ✔ mind. 12 Monate Garantie ✔ keine Versandkosten ✔ gratis Rückversand ✔ 30 Tage Rückgaberecht ✔ Ratenzahlung ✔ nachhaltig",
    "short_description": "Gebrauchte Smartwatches ➔ komplett erneuert ✔ mind. 12 Monate Garantie ✔ keine Versandkosten ✔ gratis Rückversand ✔ 30 Tage Rückgaberecht ✔ Ratenzahlung ✔ nachhaltig",
    "sku": "REF-Apple-Watch-Ultra-2--2024-",
    "brand_id": "b-apple",
    "brand_name": "Apple",
    "category_id": "cat-smartwatches",
    "price": 449.9,
    "stock": 5,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.3,
    "review_count": 0,
    "images": [
      "/images/products/apple-watch-ultra-2-2024.jpg"
    ],
    "specifications": {
      "condition": "refurbished"
    },
    "created_at": "2026-08-24T11:53:59.543Z",
    "updated_at": "2026-08-24T11:53:59.543Z"
  },
  {
    "id": "prod-import-1787572439171-0237",
    "name": "Apple Watch Series 10 Aluminium 46 mm (2024)",
    "slug": "apple-watch-series-10-aluminium-46-mm-2024",
    "description": "Gebrauchte Smartwatches ➔ komplett erneuert ✔ mind. 12 Monate Garantie ✔ keine Versandkosten ✔ gratis Rückversand ✔ 30 Tage Rückgaberecht ✔ Ratenzahlung ✔ nachhaltig",
    "short_description": "Gebrauchte Smartwatches ➔ komplett erneuert ✔ mind. 12 Monate Garantie ✔ keine Versandkosten ✔ gratis Rückversand ✔ 30 Tage Rückgaberecht ✔ Ratenzahlung ✔ nachhaltig",
    "sku": "REF-Apple-Watch-Series-10-Aluminiu",
    "brand_id": "b-apple",
    "brand_name": "Apple",
    "category_id": "cat-smartwatches",
    "price": 295,
    "stock": 5,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.3,
    "review_count": 0,
    "images": [
      "/images/products/apple-watch-series-10-aluminium-46-mm-2024.jpg"
    ],
    "specifications": {
      "condition": "refurbished"
    },
    "created_at": "2026-08-24T11:53:59.543Z",
    "updated_at": "2026-08-24T11:53:59.543Z"
  },
  {
    "id": "prod-import-1787572439171-0238",
    "name": "Apple Watch Series 10 Aluminium 42 mm (2024)",
    "slug": "apple-watch-series-10-aluminium-42-mm-2024",
    "description": "Gebrauchte Smartwatches ➔ komplett erneuert ✔ mind. 12 Monate Garantie ✔ keine Versandkosten ✔ gratis Rückversand ✔ 30 Tage Rückgaberecht ✔ Ratenzahlung ✔ nachhaltig",
    "short_description": "Gebrauchte Smartwatches ➔ komplett erneuert ✔ mind. 12 Monate Garantie ✔ keine Versandkosten ✔ gratis Rückversand ✔ 30 Tage Rückgaberecht ✔ Ratenzahlung ✔ nachhaltig",
    "sku": "REF-Apple-Watch-Series-10-Aluminiu-mfcx",
    "brand_id": "b-apple",
    "brand_name": "Apple",
    "category_id": "cat-smartwatches",
    "price": 305,
    "stock": 5,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.3,
    "review_count": 0,
    "images": [
      "/images/products/apple-watch-series-10-aluminium-42-mm-2024.jpg"
    ],
    "specifications": {
      "condition": "refurbished"
    },
    "created_at": "2026-08-24T11:53:59.543Z",
    "updated_at": "2026-08-24T11:53:59.543Z"
  },
  {
    "id": "prod-import-1787572439171-0239",
    "name": "Apple Watch SE 40 mm (2022)",
    "slug": "apple-watch-se-40-mm-2022",
    "description": "Gebrauchte Smartwatches ➔ komplett erneuert ✔ mind. 12 Monate Garantie ✔ keine Versandkosten ✔ gratis Rückversand ✔ 30 Tage Rückgaberecht ✔ Ratenzahlung ✔ nachhaltig",
    "short_description": "Gebrauchte Smartwatches ➔ komplett erneuert ✔ mind. 12 Monate Garantie ✔ keine Versandkosten ✔ gratis Rückversand ✔ 30 Tage Rückgaberecht ✔ Ratenzahlung ✔ nachhaltig",
    "sku": "REF-Apple-Watch-SE-40-mm--2022-",
    "brand_id": "b-apple",
    "brand_name": "Apple",
    "category_id": "cat-smartwatches",
    "price": 149,
    "stock": 5,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.3,
    "review_count": 0,
    "images": [
      "/images/products/apple-watch-se-40-mm-2022.jpg"
    ],
    "specifications": {
      "condition": "refurbished"
    },
    "created_at": "2026-08-24T11:53:59.543Z",
    "updated_at": "2026-08-24T11:53:59.543Z"
  },
  {
    "id": "prod-import-1787572439171-0240",
    "name": "Apple Watch Series 10 Titan 46 mm (2024)",
    "slug": "apple-watch-series-10-titan-46-mm-2024",
    "description": "Gebrauchte Smartwatches ➔ komplett erneuert ✔ mind. 12 Monate Garantie ✔ keine Versandkosten ✔ gratis Rückversand ✔ 30 Tage Rückgaberecht ✔ Ratenzahlung ✔ nachhaltig",
    "short_description": "Gebrauchte Smartwatches ➔ komplett erneuert ✔ mind. 12 Monate Garantie ✔ keine Versandkosten ✔ gratis Rückversand ✔ 30 Tage Rückgaberecht ✔ Ratenzahlung ✔ nachhaltig",
    "sku": "REF-Apple-Watch-Series-10-Titan-46",
    "brand_id": "b-apple",
    "brand_name": "Apple",
    "category_id": "cat-smartwatches",
    "price": 343,
    "stock": 5,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.3,
    "review_count": 0,
    "images": [
      "/images/products/apple-watch-series-10-titan-46-mm-2024.jpg"
    ],
    "specifications": {
      "condition": "refurbished"
    },
    "created_at": "2026-08-24T11:53:59.543Z",
    "updated_at": "2026-08-24T11:53:59.543Z"
  },
  {
    "id": "prod-import-1787572439171-0241",
    "name": "Apple Watch Series 10 Titan 42 mm (2024)",
    "slug": "apple-watch-series-10-titan-42-mm-2024",
    "description": "Gebrauchte Smartwatches ➔ komplett erneuert ✔ mind. 12 Monate Garantie ✔ keine Versandkosten ✔ gratis Rückversand ✔ 30 Tage Rückgaberecht ✔ Ratenzahlung ✔ nachhaltig",
    "short_description": "Gebrauchte Smartwatches ➔ komplett erneuert ✔ mind. 12 Monate Garantie ✔ keine Versandkosten ✔ gratis Rückversand ✔ 30 Tage Rückgaberecht ✔ Ratenzahlung ✔ nachhaltig",
    "sku": "REF-Apple-Watch-Series-10-Titan-42",
    "brand_id": "b-apple",
    "brand_name": "Apple",
    "category_id": "cat-smartwatches",
    "price": 388.03,
    "stock": 5,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.3,
    "review_count": 0,
    "images": [
      "/images/products/apple-watch-series-10-titan-42-mm-2024.jpg"
    ],
    "specifications": {
      "condition": "refurbished"
    },
    "created_at": "2026-08-24T11:53:59.543Z",
    "updated_at": "2026-08-24T11:53:59.543Z"
  },
  {
    "id": "prod-import-1787572439171-0242",
    "name": "Apple Watch Series 9 Aluminium 45 mm (2023)",
    "slug": "apple-watch-series-9-aluminium-45-mm-2023",
    "description": "Gebrauchte Smartwatches ➔ komplett erneuert ✔ mind. 12 Monate Garantie ✔ keine Versandkosten ✔ gratis Rückversand ✔ 30 Tage Rückgaberecht ✔ Ratenzahlung ✔ nachhaltig",
    "short_description": "Gebrauchte Smartwatches ➔ komplett erneuert ✔ mind. 12 Monate Garantie ✔ keine Versandkosten ✔ gratis Rückversand ✔ 30 Tage Rückgaberecht ✔ Ratenzahlung ✔ nachhaltig",
    "sku": "REF-Apple-Watch-Series-9-Aluminium",
    "brand_id": "b-apple",
    "brand_name": "Apple",
    "category_id": "cat-smartwatches",
    "price": 212.09,
    "stock": 5,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.3,
    "review_count": 0,
    "images": [
      "/images/products/apple-watch-series-9-aluminium-45-mm-2023.jpg"
    ],
    "specifications": {
      "condition": "refurbished"
    },
    "created_at": "2026-08-24T11:53:59.543Z",
    "updated_at": "2026-08-24T11:53:59.543Z"
  },
  {
    "id": "prod-import-1787572439171-0243",
    "name": "Samsung Galaxy Watch 7 (2024)",
    "slug": "samsung-galaxy-watch-7-2024",
    "description": "Gebrauchte Smartwatches ➔ komplett erneuert ✔ mind. 12 Monate Garantie ✔ keine Versandkosten ✔ gratis Rückversand ✔ 30 Tage Rückgaberecht ✔ Ratenzahlung ✔ nachhaltig",
    "short_description": "Gebrauchte Smartwatches ➔ komplett erneuert ✔ mind. 12 Monate Garantie ✔ keine Versandkosten ✔ gratis Rückversand ✔ 30 Tage Rückgaberecht ✔ Ratenzahlung ✔ nachhaltig",
    "sku": "REF-Samsung-Galaxy-Watch-7--2024-",
    "brand_id": "b-samsung",
    "brand_name": "Samsung",
    "category_id": "cat-smartwatches",
    "price": 137.14,
    "stock": 5,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.3,
    "review_count": 0,
    "images": [
      "/images/products/samsung-galaxy-watch-7-2024.jpg"
    ],
    "specifications": {
      "condition": "refurbished"
    },
    "created_at": "2026-08-24T11:53:59.543Z",
    "updated_at": "2026-08-24T11:53:59.543Z"
  },
  {
    "id": "prod-import-1787572439171-0244",
    "name": "Samsung Galaxy Watch Ultra (2024)",
    "slug": "samsung-galaxy-watch-ultra-2024",
    "description": "Gebrauchte Smartwatches ➔ komplett erneuert ✔ mind. 12 Monate Garantie ✔ keine Versandkosten ✔ gratis Rückversand ✔ 30 Tage Rückgaberecht ✔ Ratenzahlung ✔ nachhaltig",
    "short_description": "Gebrauchte Smartwatches ➔ komplett erneuert ✔ mind. 12 Monate Garantie ✔ keine Versandkosten ✔ gratis Rückversand ✔ 30 Tage Rückgaberecht ✔ Ratenzahlung ✔ nachhaltig",
    "sku": "REF-Samsung-Galaxy-Watch-Ultra--20",
    "brand_id": "b-samsung",
    "brand_name": "Samsung",
    "category_id": "cat-smartwatches",
    "price": 184.19,
    "stock": 5,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.3,
    "review_count": 0,
    "images": [
      "/images/products/samsung-galaxy-watch-ultra-2024.jpg"
    ],
    "specifications": {
      "condition": "refurbished"
    },
    "created_at": "2026-08-24T11:53:59.543Z",
    "updated_at": "2026-08-24T11:53:59.543Z"
  },
  {
    "id": "prod-import-1787572439171-0245",
    "name": "Refurbished Laptops – günstiger als neu, besser als gebraucht, min. 12 Monate Garantie",
    "slug": "refurbished-laptops-gunstiger-als-neu-besser-als-gebraucht-min-12-monate-garantie",
    "description": "Gebrauchte Laptops ➔ komplett erneuert ✔ mind. 12 Monate Garantie ✔ keine Versandkosten ✔ gratis Rückversand ✔ 30 Tage Rückgaberecht ✔ Ratenzahlung ✔ nachhaltig",
    "short_description": "Gebrauchte Laptops ➔ komplett erneuert ✔ mind. 12 Monate Garantie ✔ keine Versandkosten ✔ gratis Rückversand ✔ 30 Tage Rückgaberecht ✔ Ratenzahlung ✔ nachhaltig",
    "sku": "REF-Refurbished-Laptops---g-nstige",
    "brand_id": "b-refurbished",
    "brand_name": "Refurbished",
    "category_id": "cat-laptops-pcs",
    "price": 129,
    "stock": 5,
    "low_stock_threshold": 3,
    "status": "archived",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.3,
    "review_count": 0,
    "images": [
      "/images/products/refurbished-laptops-gunstiger-als-neu-besser-als-gebraucht-min-12-monate-garantie.jpg"
    ],
    "specifications": {
      "condition": "refurbished"
    },
    "created_at": "2026-08-24T11:53:59.543Z",
    "updated_at": "2026-08-24T11:53:59.543Z"
  },
  {
    "id": "prod-import-1787572439171-0248",
    "name": "Lenovo ThinkPad T490 | i5-8365U | 14\"",
    "slug": "lenovo-thinkpad-t490-i5-8365u-14",
    "description": "Gebrauchte Laptops ➔ komplett erneuert ✔ mind. 12 Monate Garantie ✔ keine Versandkosten ✔ gratis Rückversand ✔ 30 Tage Rückgaberecht ✔ Ratenzahlung ✔ nachhaltig",
    "short_description": "Gebrauchte Laptops ➔ komplett erneuert ✔ mind. 12 Monate Garantie ✔ keine Versandkosten ✔ gratis Rückversand ✔ 30 Tage Rückgaberecht ✔ Ratenzahlung ✔ nachhaltig",
    "sku": "REF-Lenovo-ThinkPad-T490---i5-8365",
    "brand_id": "b-lenovo",
    "brand_name": "Lenovo",
    "category_id": "cat-laptops-pcs",
    "price": 304.99,
    "stock": 5,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.3,
    "review_count": 0,
    "images": [
      "/images/products/lenovo-thinkpad-t490-i5-8365u-14.jpg"
    ],
    "specifications": {
      "condition": "refurbished"
    },
    "created_at": "2026-08-24T11:53:59.543Z",
    "updated_at": "2026-08-24T11:53:59.543Z"
  },
  {
    "id": "prod-import-1787572439171-0249",
    "name": "HP EliteBook 850 G8 | i5-1145G7 | 15.6\"",
    "slug": "hp-elitebook-850-g8-i5-1145g7-156",
    "description": "Gebrauchte Laptops ➔ komplett erneuert ✔ mind. 12 Monate Garantie ✔ keine Versandkosten ✔ gratis Rückversand ✔ 30 Tage Rückgaberecht ✔ Ratenzahlung ✔ nachhaltig",
    "short_description": "Gebrauchte Laptops ➔ komplett erneuert ✔ mind. 12 Monate Garantie ✔ keine Versandkosten ✔ gratis Rückversand ✔ 30 Tage Rückgaberecht ✔ Ratenzahlung ✔ nachhaltig",
    "sku": "REF-HP-EliteBook-850-G8---i5-1145G",
    "brand_id": "b-hp",
    "brand_name": "HP",
    "category_id": "cat-laptops-pcs",
    "price": 400,
    "stock": 5,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.3,
    "review_count": 0,
    "images": [
      "/images/products/hp-elitebook-850-g8-i5-1145g7-156.jpg"
    ],
    "specifications": {
      "condition": "refurbished"
    },
    "created_at": "2026-08-24T11:53:59.543Z",
    "updated_at": "2026-08-24T11:53:59.543Z"
  },
  {
    "id": "prod-import-1787572439171-0250",
    "name": "Fujitsu Lifebook U758 | i5-8350U | 15.6\"",
    "slug": "fujitsu-lifebook-u758-i5-8350u-156",
    "description": "Gebrauchte Laptops ➔ komplett erneuert ✔ mind. 12 Monate Garantie ✔ keine Versandkosten ✔ gratis Rückversand ✔ 30 Tage Rückgaberecht ✔ Ratenzahlung ✔ nachhaltig",
    "short_description": "Gebrauchte Laptops ➔ komplett erneuert ✔ mind. 12 Monate Garantie ✔ keine Versandkosten ✔ gratis Rückversand ✔ 30 Tage Rückgaberecht ✔ Ratenzahlung ✔ nachhaltig",
    "sku": "REF-Fujitsu-Lifebook-U758---i5-835",
    "brand_id": "b-fujitsu",
    "brand_name": "Fujitsu",
    "category_id": "cat-laptops-pcs",
    "price": 129,
    "stock": 5,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.3,
    "review_count": 0,
    "images": [
      "/images/products/fujitsu-lifebook-u758-i5-8350u-156.jpg"
    ],
    "specifications": {
      "condition": "refurbished"
    },
    "created_at": "2026-08-24T11:53:59.543Z",
    "updated_at": "2026-08-24T11:53:59.543Z"
  },
  {
    "id": "prod-import-1787572439171-0251",
    "name": "Lenovo ThinkPad T14 G2 | i5-1145G7 | 14\"",
    "slug": "lenovo-thinkpad-t14-g2-i5-1145g7-14",
    "description": "Gebrauchte Laptops ➔ komplett erneuert ✔ mind. 12 Monate Garantie ✔ keine Versandkosten ✔ gratis Rückversand ✔ 30 Tage Rückgaberecht ✔ Ratenzahlung ✔ nachhaltig",
    "short_description": "Gebrauchte Laptops ➔ komplett erneuert ✔ mind. 12 Monate Garantie ✔ keine Versandkosten ✔ gratis Rückversand ✔ 30 Tage Rückgaberecht ✔ Ratenzahlung ✔ nachhaltig",
    "sku": "REF-Lenovo-ThinkPad-T14-G2---i5-11",
    "brand_id": "b-lenovo",
    "brand_name": "Lenovo",
    "category_id": "cat-laptops-pcs",
    "price": 400.49,
    "stock": 5,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.3,
    "review_count": 0,
    "images": [
      "/images/products/lenovo-thinkpad-t14-g2-i5-1145g7-14.jpg"
    ],
    "specifications": {
      "condition": "refurbished"
    },
    "created_at": "2026-08-24T11:53:59.543Z",
    "updated_at": "2026-08-24T11:53:59.543Z"
  },
  {
    "id": "prod-import-1787572439171-0254",
    "name": "HP EliteBook 830 G8 | i5-1145G7 | 13.3\"",
    "slug": "hp-elitebook-830-g8-i5-1145g7-133",
    "description": "Gebrauchte Laptops ➔ komplett erneuert ✔ mind. 12 Monate Garantie ✔ keine Versandkosten ✔ gratis Rückversand ✔ 30 Tage Rückgaberecht ✔ Ratenzahlung ✔ nachhaltig",
    "short_description": "Gebrauchte Laptops ➔ komplett erneuert ✔ mind. 12 Monate Garantie ✔ keine Versandkosten ✔ gratis Rückversand ✔ 30 Tage Rückgaberecht ✔ Ratenzahlung ✔ nachhaltig",
    "sku": "REF-HP-EliteBook-830-G8---i5-1145G",
    "brand_id": "b-hp",
    "brand_name": "HP",
    "category_id": "cat-laptops-pcs",
    "price": 387,
    "stock": 5,
    "low_stock_threshold": 3,
    "status": "active",
    "featured": false,
    "best_seller": false,
    "new_arrival": true,
    "on_sale": false,
    "weight_kg": 0.3,
    "rating": 4.3,
    "review_count": 0,
    "images": [
      "/images/products/hp-elitebook-830-g8-i5-1145g7-133.jpg"
    ],
    "specifications": {
      "condition": "refurbished"
    },
    "created_at": "2026-08-24T11:53:59.543Z",
    "updated_at": "2026-08-24T11:53:59.543Z"
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    product_id: 'prod-abt-6568',
    user_id: 'u-1',
    user_name: 'Markus Weber',
    rating: 5,
    title: 'Hervorragendes Produkt!',
    comment: 'Super Qualität, schnelle Lieferung und beste Performance.',
    verified_purchase: true,
    status: 'approved',
    created_at: new Date().toISOString(),
  }
];

export const INITIAL_BLOG_POSTS: BlogPost[] = [
  {
    id: 'post-1',
    title: 'Die besten E-Bikes & Elektrofahrräder 2026: Kaufberater & Vergleich',
    slug: 'beste-e-bikes-elektrofahrraeder-2026',
    excerpt: 'Welches E-Bike passt zu Ihrem Fahrstil? Entdecken Sie die Top-Modelle von CUBE, SCOTT und Haibike mit Bosch CX Antrieben im großen GudPreiss Test.',
    content: `## Einleitung: Die E-Bike Revolution im Jahr 2026

Elektrofahrräder haben das Mobilitätsverhalten in Deutschland nachhaltig verändert. Egal ob tägliches Pendeln in der Stadt, sportliche Ausfahrten im Gelände oder ausgedehnte Wochenendtouren: Moderne E-Bikes bieten dank leistungsstarker Akkus und intelligenter Motoren eine unvergleichliche Freiheit.

In unserem großen **[GudPreiss E-Bike Kaufberater](/shop?category=e-bikes)** stellen wir Ihnen die wichtigsten Kriterien für die perfekte Wahl vor und vergleichen die aktuellen Spitzenmodelle führender Hersteller wie **SCOTT, CUBE und Haibike**.

---

## 1. Worauf müssen Sie beim E-Bike Kauf achten?

Wer heute ein E-Bike kaufen möchte, steht vor einer großen Auswahl verschiedener Kategorien und Antriebssysteme. Hier sind die 4 wichtigsten Kaufkriterien im Überblick:

### A. Der passende Motortyp (Bosch Performance CX vs. Yamaha)
Der Motor ist das Herzstück jedes E-Bikes. Hersteller wie Bosch setzen mit der Performance Line CX Serie Maßstäbe in Sachen Drehmoment (bis zu 85 Nm) und feinfühliger Unterstützung.

### B. Akkukapazität & Reichweite (625Wh bis 800Wh)
Für lange Touren empfiehlt sich ein integrierter Akku mit mindestens 625 Wh oder 800 Wh Kapazität. Damit erreichen Sie mühelos Reichweiten von über 120 Kilometern pro Ladung.

### C. Rahmenform & Ergonomie
Ob Tiefeinsteiger (Wave-Rahmen), Diamantrahmen für Herren oder sportliches E-MTB Hardtail: Die richtige Rahmengeometrie garantiert schmerzfreies Fahren auch auf langen Strecken.

---

## 2. Unsere Top-Empfehlung: SCOTT Aspect eRIDE 930

Für Geländefahrer und Tourenliebhaber ist das **[SCOTT Aspect eRIDE 930](/shop/scott-aspect-eride-930)** unser absoluter Testsieger. 

- **Motor**: Bosch Performance CX (85 Nm)
- **Akku**: PowerTube 625Wh
- **Schaltung**: SRAM Eagle 12-Gang
- **Besonderheit**: Extrem robuster Aluminiumrahmen und hervorragende Dämpfung.

👉 **[Jetzt Produktdetails ansehen & SCOTT Aspect eRIDE 930 bei GudPreiss kaufen](/shop/scott-aspect-eride-930)**

---

## 3. Vor- und Nachteile im Vergleich

| E-Bike Kategorie | Ideal geeignet für | Preisbereich bei GudPreiss |
| :--- | :--- | :--- |
| **E-MTB Hardtail** | Sportliche Touren & Waldwege | Ab 2.499 € |
| **E-Trekkingbike** | Langstrecken, Pendeln & Alltag | Ab 2.199 € |
| **E-Citybike** | Stadtverkehr & Einkäufe | Ab 1.899 € |

---

## Fazit & Kaufempfehlung

Ein gutes E-Bike ist eine Investition in Ihre Gesundheit und Mobilität. Profitieren Sie bei **GudPreiss** von schnellem Versand aus Deutschland, 30 Tagen Rückgaberecht und persönlichem Support!`,
    cover_image: 'https://elektrofahrrad.de/media/3c/42/de/1756805204/108420-Cube-Reaction-Hybrid-Race-800-polarlight-n-prism-2026-EBike-Hardtail-Mountainbike-00.jpg',
    author_name: 'GudPreiss Redaktion',
    category: 'E-Bikes',
    tags: ['E-Bike', 'SCOTT', 'Bosch CX', 'Kaufberater'],
    status: 'published',
    published_at: new Date().toISOString(),
    seo_title: 'Die besten E-Bikes 2026: Kaufberater & Test - GudPreiss',
    seo_description: 'E-Bike Kaufberater 2026: Alle Testsieger von SCOTT, CUBE & Haibike im Vergleich. Jetzt Top-Angebote bei GudPreiss entdecken!',
    keywords: ['E-Bike Test 2026', 'SCOTT E-Bike', 'CUBE E-Bike', 'Kaufberater E-Bike', 'GudPreiss'],
    seo_score: 96,
    read_time_minutes: 6,
    featured: true,
  },
  {
    id: 'post-2',
    title: 'PlayStation 5 Pro im Praxistest: Raytracing & 4K Gaming auf neuem Niveau',
    slug: 'playstation-5-pro-praxistest-review',
    excerpt: 'Lohnt sich das Upgrade auf die PS5 Pro? Wir haben Grafikleistung, PSSR Upscaling und Ladezeiten im ausführlichen Testbericht analysiert.',
    content: `## Einleitung: Die leistungsstärkste Konsole auf dem Markt

Mit der Einführung der **[PlayStation 5 Pro](/shop/playstation-5-pro-konsole)** hebt Sony das Konsolengaming auf ein bisher unerreichtes Level. Höhere Bildraten bei gleichzeitig voller 4K-Auflösung, erweitertes Raytracing und das KI-gestützte Upscaling PSSR (PlayStation Spectral Super Resolution) machen die Pro-Variante zum Traum jedes Gamers.

In diesem ausführlichen Testbericht beleuchten wir alle Vorteile der Konsole und zeigen Ihnen, wo Sie die Konsole und das beste Zubehör bei **GudPreiss** sichern können.

---

## 1. Was ist neu bei der PS5 Pro?

Im Vergleich zur regulären PS5 Slim bietet die Pro-Version entscheidende Hardware-Upgrades:

- **67% mehr Compute Units**: Die Grafikkarte liefert bis zu 45% schnelleres Rendering.
- **Fortgeschrittenes Raytracing**: Dynamische Lichtreflexionen und Schattenwurf mit doppelter bis dreifacher Geschwindigkeit.
- **2 TB NVMe SSD integriert**: Doppelter Speicherplatz ab Werk für Ihre Spielebibliothek.
- **Wi-Fi 7 Unterstützung**: Extrem schnelle Online-Downloads und stabilere Verbindung.

---

## 2. DualSense Edge & Must-Have Zubehör

Um das volle Potenzial der **[PS5 Pro](/shop/playstation-5-pro-konsole)** auszuschöpfen, empfiehlt sich die Kombination mit dem offiziellen Pro-Equipment:

- **[DualSense Edge Wireless Controller](/shop/dualsense-edge-wireless-controller)**: Mit anpassbaren Tasten, austauschbaren Stick-Modulen und Trigger-Stopps für kompetitives Gaming.
- **[PlayStation VR2 Headset](/shop/playstation-vr2-headset)**: Next-Gen VR-Erlebnis mit OLED 4K HDR Displays und Augen-Tracking.

👉 **[Jetzt PS5 Konsolen & Zubehör bei GudPreiss entdecken](/shop?category=playstation-konsolen)**

---

## Fazit: Für wen lohnt sich der Kauf?

Die PS5 Pro richtet sich an anspruchsvolle Spieler, die keine Kompromisse bei Bildrate und Grafikqualität eingehen wollen. Bestellen Sie Ihre Konsole jetzt bei GudPreiss mit garantiert schnellem Versand!`,
    cover_image: 'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22600%22%20viewBox%3D%220%200%20600%20600%22%20fill%3D%22none%22%3E%3Crect%20width%3D%22600%22%20height%3D%22600%22%20fill%3D%22%23020617%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22200%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2220%22%20fill%3D%22%231e293b%22%20stroke%3D%22%2310b981%22%20stroke-width%3D%224%22%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22300%22%20r%3D%2250%22%20stroke%3D%22%2334d399%22%20stroke-width%3D%226%22%2F%3E%3Ctext%20x%3D%22300%22%20y%3D%22440%22%20font-family%3D%22sans-serif%22%20font-size%3D%2222%22%20font-weight%3D%22bold%22%20fill%3D%22%2394a3b8%22%20text-anchor%3D%22middle%22%3EGudPreiss%20Premium%3C%2Ftext%3E%3C%2Fsvg%3E',
    author_name: 'GudPreiss Redaktion',
    category: 'Gaming',
    tags: ['PS5 Pro', 'PlayStation', 'DualSense Edge', 'Testbericht'],
    status: 'published',
    published_at: new Date().toISOString(),
    seo_title: 'PS5 Pro im Test: Lohnt sich der Kauf? - GudPreiss',
    seo_description: 'Ausführlicher Testbericht zur PlayStation 5 Pro: PSSR, Raytracing, Ladezeiten & Zubehör im Vergleich. Jetzt bei GudPreiss bestellen!',
    keywords: ['PS5 Pro Test', 'PlayStation 5 Pro kaufen', 'DualSense Edge', 'GudPreiss'],
    seo_score: 95,
    read_time_minutes: 5,
    featured: false,
  }
];

export const INITIAL_ORDERS: Order[] = [];

export const INITIAL_BANNERS: Banner[] = [
  {
    id: 'ban-1',
    title: 'Top-Technologie Angebote',
    subtitle: 'Bis zu 15% Rabatt',
    description: 'Die neuste Technologie. Die besten Angebote im GudPreiss.',
    price_text: 'Ab 160 €',
    image_url: 'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22600%22%20viewBox%3D%220%200%20600%20600%22%20fill%3D%22none%22%3E%3Crect%20width%3D%22600%22%20height%3D%22600%22%20fill%3D%22%23020617%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22200%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2220%22%20fill%3D%22%231e293b%22%20stroke%3D%22%2310b981%22%20stroke-width%3D%224%22%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22300%22%20r%3D%2250%22%20stroke%3D%22%2334d399%22%20stroke-width%3D%226%22%2F%3E%3Ctext%20x%3D%22300%22%20y%3D%22440%22%20font-family%3D%22sans-serif%22%20font-size%3D%2222%22%20font-weight%3D%22bold%22%20fill%3D%22%2394a3b8%22%20text-anchor%3D%22middle%22%3EGudPreiss%20Premium%3C%2Ftext%3E%3C%2Fsvg%3E',
    cta_text: 'JETZT EINKAUFEN',
    cta_link: '/shop?on_sale=true',
    position: 'hero',
    sort_order: 1,
    active: true,
    created_at: new Date().toISOString(),
  },
];

export const INITIAL_COUPONS: Coupon[] = [
  {
    id: 'c-1',
    code: 'WELCOME10',
    discount_type: 'percentage',
    discount_value: 10,
    min_order_amount: 50,
    times_used: 12,
    active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: 'c-2',
    code: 'TECH2026',
    discount_type: 'fixed',
    discount_value: 25,
    min_order_amount: 200,
    times_used: 5,
    active: true,
    created_at: new Date().toISOString(),
  },
];

export const DEFAULT_STORE_SETTINGS: StoreSettings = {
  store_name: 'GudPreiss',
  contact_email: 'kontakt@gudpreiss.de',
  contact_phone: '+49 15731294173',
  currency: 'EUR',
  currency_symbol: '€',
  tax_rate: 0.19,
  free_shipping_threshold: 500,
  default_shipping_fee: 49,
  stripe_enabled: false,
  cod_enabled: false,
  iban: 'DE44 5001 0517 5422 3901 12',
  bic: 'INGDDEFFXXX',
  bank_name: 'ING-DiBa AG',
  account_holder: 'GudPreiss',
  vat_number: 'DE 358 921 476',
  logo_url: '/logo.png',
  logo_dark_url: '/logo-dark.png',
  logo_mobile_url: '/logo-mobile.png',
  favicon_url: '/favicon.ico',
  apple_touch_icon_url: '/apple-touch-icon.png',
  primary_color: '#065f46',
  secondary_color: '#0284c7',
};
