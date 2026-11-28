export interface CuratedAsset {
  id: string;
  title: string;
  category: "craft" | "artisan" | "material" | "architecture" | "process";
  url: string;
  attribution: string;
  tags: string[];
}

export const CURATED_ASSETS: CuratedAsset[] = [
  {
    id: "puppet-shadow-1",
    title: "Tholpavakoothu Deerskin Shadow Puppet",
    category: "craft",
    url: "https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=1200&q=80",
    attribution: "Sapgrain Field Archive · Palakkad",
    tags: ["leather", "puppetry", "kerala", "ritual"]
  },
  {
    id: "hands-crafting-2",
    title: "Hands Shaping Terracotta Clay",
    category: "artisan",
    url: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=1200&q=80",
    attribution: "Sapgrain Field Archive · Aruvacode",
    tags: ["clay", "pottery", "artisan", "hands"]
  },
  {
    id: "metal-polishing-3",
    title: "Aranmula Metal Mirror Polishing",
    category: "process",
    url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    attribution: "Sapgrain Studio Collection",
    tags: ["bronze", "metal", "aranmula", "reflection"]
  },
  {
    id: "handloom-textile-4",
    title: "Balaramapuram Handloom Weft",
    category: "material",
    url: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=1200&q=80",
    attribution: "Sapgrain Textile Survey",
    tags: ["cotton", "zari", "loom", "weaving"]
  },
  {
    id: "wood-carver-5",
    title: "Rosewood Relief Chisel Carving",
    category: "process",
    url: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1200&q=80",
    attribution: "Sapgrain Artisan Guild",
    tags: ["wood", "carving", "detail", "traditional"]
  },
  {
    id: "natural-pigments-6",
    title: "Crushed Mineral & Ochre Pigments",
    category: "material",
    url: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?auto=format&fit=crop&w=1200&q=80",
    attribution: "Sapgrain Material Research",
    tags: ["pigments", "earth", "mural", "color"]
  },
  {
    id: "studio-object-7",
    title: "Brass Oil Lamp Minimalist Form",
    category: "craft",
    url: "https://images.unsplash.com/photo-1582562124811-c09040d0a901?auto=format&fit=crop&w=1200&q=80",
    attribution: "Sapgrain Studio Object 01",
    tags: ["brass", "object", "design", "ritual"]
  },
  {
    id: "architecture-temple-8",
    title: "Gabled Wooden Temple Ceiling",
    category: "architecture",
    url: "https://images.unsplash.com/photo-1584824486509-112e4181ff6b?auto=format&fit=crop&w=1200&q=80",
    attribution: "Sapgrain Architectural Survey",
    tags: ["timber", "sacred", "joinery", "geometry"]
  }
];
