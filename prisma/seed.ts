import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const brandsToSeed = [
  {
    name: "India Gate",
    slug: "india-gate",
    tagline: "The Pride of Basmati",
    description: "Premium Basmati rice from the foothills of the Himalayas, trusted by families for over 35 years.",
    origin: "Haryana",
    established: 1985,
    logoUrl: "https://picsum.photos/seed/indiagate-logo/200/200",
    bannerUrl: "https://picsum.photos/seed/indiagate-banner/1200/400",
  },
  {
    name: "Kohinoor",
    slug: "kohinoor",
    tagline: "Aged to Perfection",
    description: "Hand-selected aged Basmati with naturally occurring aroma. The choice of professional chefs.",
    origin: "Punjab",
    established: 1972,
    logoUrl: "https://picsum.photos/seed/kohinoor-logo/200/200",
    bannerUrl: "https://picsum.photos/seed/kohinoor-banner/1200/400",
  },
  {
    name: "Dawaat",
    slug: "dawaat",
    tagline: "Every Grain Tells a Story",
    description: "Finest aged Basmati sourced directly from farm cooperatives in Uttarakhand.",
    origin: "Uttarakhand",
    established: 1990,
    logoUrl: "https://picsum.photos/seed/dawaat-logo/200/200",
    bannerUrl: "https://picsum.photos/seed/dawaat-banner/1200/400",
  },
  {
    name: "Sree Mahalakshmi",
    slug: "sree-mahalakshmi",
    tagline: "South India's Finest",
    description: "Traditional Sona Masuri and Ponni rice from the Cauvery delta. Trusted by South Indian households.",
    origin: "Tamil Nadu",
    established: 1968,
    logoUrl: "https://picsum.photos/seed/mahalakshmi-logo/200/200",
    bannerUrl: "https://picsum.photos/seed/mahalakshmi-banner/1200/400",
  },
]

const indiaGateProducts = [
  {
    name: "Classic Basmati",
    slug: "classic-basmati",
    description: "Long grain, high aroma, aged 2 years",
    longDescription: "The most premium offering from India Gate. Long grain basmati aged for 2 years to perfection for the best aroma and fluffy texture.",
    imageUrl: "https://picsum.photos/seed/ig-classic/600/600",
    imageGallery: JSON.stringify(["https://picsum.photos/seed/ig-classic-2/600/600", "https://picsum.photos/seed/ig-classic-3/600/600"]),
    riceType: "Basmati",
    grainLength: "Extra Long",
    aroma: "High",
    cookingTime: "15 min",
    origin: "Haryana",
    tags: JSON.stringify(["basmati", "aged", "premium"]),
    basePrice: 68,
    bulkPrice: 58
  },
  {
    name: "Super Basmati",
    slug: "super-basmati",
    description: "Extra-long grain, double aged",
    longDescription: "Double aged to bring out an exceptional earthy aroma and smooth texture. A favorite for biryanis.",
    imageUrl: "https://picsum.photos/seed/ig-super/600/600",
    imageGallery: JSON.stringify([]),
    riceType: "Basmati",
    grainLength: "Extra Long",
    aroma: "High",
    cookingTime: "15 min",
    origin: "Haryana",
    tags: JSON.stringify(["basmati", "extra long"]),
    basePrice: 89,
    bulkPrice: 76
  },
  {
    name: "Brown Basmati",
    slug: "brown-basmati",
    description: "Whole grain, nutty flavor",
    longDescription: "Whole grain brown basmati packing high nutrition, low GI and a distinct nutty flavor.",
    imageUrl: "https://picsum.photos/seed/ig-brown/600/600",
    imageGallery: JSON.stringify([]),
    riceType: "Basmati",
    grainLength: "Long",
    aroma: "Medium",
    cookingTime: "25 min",
    origin: "Haryana",
    tags: JSON.stringify(["brown rice", "healthy"]),
    basePrice: 95,
    bulkPrice: 82
  },
  {
    name: "Mini Mogra",
    slug: "mini-mogra",
    description: "Broken Basmati, for daily use",
    longDescription: "Affordable broken basmati rice perfect for daily consumption, khichdi, and kheer.",
    imageUrl: "https://picsum.photos/seed/ig-mogra/600/600",
    imageGallery: JSON.stringify([]),
    riceType: "Basmati",
    grainLength: "Short",
    aroma: "Medium",
    cookingTime: "10 min",
    origin: "Haryana",
    tags: JSON.stringify(["basmati", "daily", "broken"]),
    basePrice: 42,
    bulkPrice: 36
  }
];

const dawaatProducts = [
  {
    name: "Original Basmati",
    slug: "dawaat-original",
    description: "Traditional aged recipe",
    longDescription: "Sourced from the pristine foothills of the Himalayas, offering a traditional aged flavor.",
    imageUrl: "https://picsum.photos/seed/dw-original/600/600",
    imageGallery: JSON.stringify([]),
    riceType: "Basmati",
    grainLength: "Long",
    aroma: "High",
    cookingTime: "15 min",
    origin: "Uttarakhand",
    tags: JSON.stringify(["basmati", "original"]),
    basePrice: 78,
    bulkPrice: 67
  },
  {
    name: "Rozana Basmati",
    slug: "dawaat-rozana",
    description: "Everyday premium",
    longDescription: "Premium quality for daily cooking needs with great aroma and taste.",
    imageUrl: "https://picsum.photos/seed/dw-rozana/600/600",
    imageGallery: JSON.stringify([]),
    riceType: "Basmati",
    grainLength: "Medium",
    aroma: "Medium",
    cookingTime: "12 min",
    origin: "Uttarakhand",
    tags: JSON.stringify(["basmati", "daily"]),
    basePrice: 55,
    bulkPrice: 47
  },
  {
    name: "Biryani Special",
    slug: "dawaat-biryani",
    description: "Extra-long grain for biryani",
    longDescription: "Specially selected extra-long grains that remain non-sticky when cooked, perfect for Dum Biryani.",
    imageUrl: "https://picsum.photos/seed/dw-biryani/600/600",
    imageGallery: JSON.stringify([]),
    riceType: "Basmati",
    grainLength: "Extra Long",
    aroma: "High",
    cookingTime: "18 min",
    origin: "Uttarakhand",
    tags: JSON.stringify(["basmati", "biryani", "premium"]),
    basePrice: 105,
    bulkPrice: 90
  }
];

const maheProductMap = [
  {
    name: "Sona Masuri",
    slug: "sm-sona-masuri",
    description: "Medium grain, low GI",
    longDescription: "Aged Sona Masuri rice directly from the Cauvery delta. Lightweight, aromatic, and low GI.",
    imageUrl: "https://picsum.photos/seed/sm-sona/600/600",
    imageGallery: JSON.stringify([]),
    riceType: "Sona Masuri",
    grainLength: "Medium",
    aroma: "Low",
    cookingTime: "15 min",
    origin: "Tamil Nadu",
    tags: JSON.stringify(["sona masuri", "daily", "south-indian"]),
    basePrice: 52,
    bulkPrice: 44
  },
  {
    name: "Ponni Raw Rice",
    slug: "sm-ponni",
    description: "Traditional South Indian variety",
    longDescription: "Authentic Ponni raw rice widely used across South Indian cuisines.",
    imageUrl: "https://picsum.photos/seed/sm-ponni/600/600",
    imageGallery: JSON.stringify([]),
    riceType: "Ponni",
    grainLength: "Medium",
    aroma: "Low",
    cookingTime: "15 min",
    origin: "Tamil Nadu",
    tags: JSON.stringify(["ponni", "south-indian"]),
    basePrice: 48,
    bulkPrice: 40
  },
  {
    name: "Idli Rice",
    slug: "sm-idli",
    description: "Short grain, perfect for idli-dosa",
    longDescription: "Parboiled short-grain perfect for making soft idlis and crispy dosas.",
    imageUrl: "https://picsum.photos/seed/sm-idli/600/600",
    imageGallery: JSON.stringify([]),
    riceType: "Idli Rice",
    grainLength: "Short",
    aroma: "None",
    cookingTime: "25 min",
    origin: "Tamil Nadu",
    tags: JSON.stringify(["idli", "dosa", "parboiled"]),
    basePrice: 45,
    bulkPrice: 38
  },
  {
    name: "Red Rice",
    slug: "sm-red",
    description: "Traditional Matta/Kerala Red",
    longDescription: "Nutrient-rich traditional red rice bringing an earthy flavor to your everyday meals.",
    imageUrl: "https://picsum.photos/seed/sm-red/600/600",
    imageGallery: JSON.stringify([]),
    riceType: "Red Rice",
    grainLength: "Medium",
    aroma: "Earthy",
    cookingTime: "30 min",
    origin: "Kerala/TN",
    tags: JSON.stringify(["red rice", "healthy", "matta"]),
    basePrice: 62,
    bulkPrice: 54
  }
];

const kohinoorProducts = [
  {
    name: "Gold Basmati",
    slug: "ko-gold",
    description: "18-month aged, silky texture",
    longDescription: "Gold standard aged basmati offering a mesmerizing aroma and long, individual grains.",
    imageUrl: "https://picsum.photos/seed/ko-gold/600/600",
    imageGallery: JSON.stringify([]),
    riceType: "Basmati",
    grainLength: "Long",
    aroma: "High",
    cookingTime: "15 min",
    origin: "Punjab",
    tags: JSON.stringify(["basmati", "gold"]),
    basePrice: 92,
    bulkPrice: 79
  },
  {
    name: "Silver Basmati",
    slug: "ko-silver",
    description: "Value premium, light aroma",
    longDescription: "Value-packed premium basmati with a light, pleasing aroma suitable for all occasions.",
    imageUrl: "https://picsum.photos/seed/ko-silver/600/600",
    imageGallery: JSON.stringify([]),
    riceType: "Basmati",
    grainLength: "Medium",
    aroma: "Medium",
    cookingTime: "14 min",
    origin: "Punjab",
    tags: JSON.stringify(["basmati", "value"]),
    basePrice: 72,
    bulkPrice: 62
  },
  {
    name: "Platinum Basmati",
    slug: "ko-platinum",
    description: "Chef's select, restaurant grade",
    longDescription: "Restaurant grade platinum basmati rice directly selected by leading chefs for grand feasts.",
    imageUrl: "https://picsum.photos/seed/ko-platinum/600/600",
    imageGallery: JSON.stringify([]),
    riceType: "Basmati",
    grainLength: "Extra Long",
    aroma: "High",
    cookingTime: "16 min",
    origin: "Punjab",
    tags: JSON.stringify(["basmati", "chef-select", "platinum"]),
    basePrice: 115,
    bulkPrice: 98
  }
];


const getVariants = (basePrice: number, bulkPrice: number, productId: string) => {
  const multipliers = [
    { weight: 1, unit: "kg", mult: 1, skuSuffix: "1KG" },
    { weight: 5, unit: "kg", mult: 5, skuSuffix: "5KG" },
    { weight: 10, unit: "kg", mult: 10, skuSuffix: "10KG" },
    { weight: 25, unit: "kg", mult: 25, skuSuffix: "25KG" },
    { weight: 50, unit: "kg", mult: 50, skuSuffix: "50KG" },
  ];

  return multipliers.map(m => ({
    productId,
    weight: m.weight,
    unit: m.unit,
    price: basePrice * m.mult,
    bulkPrice: bulkPrice * m.mult,
    stock: 1000,
    sku: `SKU-${productId}-${m.skuSuffix}`
  }));
};

async function main() {
  console.log('Starting seed...');
  await prisma.variant.deleteMany({});
  await prisma.product.deleteMany({});
  await prisma.brand.deleteMany({});

  const allProductSpecs = [
    { brandSlug: "india-gate", products: indiaGateProducts },
    { brandSlug: "dawaat", products: dawaatProducts },
    { brandSlug: "sree-mahalakshmi", products: maheProductMap },
    { brandSlug: "kohinoor", products: kohinoorProducts }
  ];

  for (const b of brandsToSeed) {
    const brand = await prisma.brand.create({
      data: b
    });

    const specs = allProductSpecs.find(s => s.brandSlug === brand.slug);
    if (specs) {
      for (const p of specs.products) {
        const product = await prisma.product.create({
          data: {
            name: p.name,
            slug: p.slug,
            description: p.description,
            longDescription: p.longDescription,
            imageUrl: p.imageUrl,
            imageGallery: p.imageGallery,
            riceType: p.riceType,
            grainLength: p.grainLength,
            aroma: p.aroma,
            cookingTime: p.cookingTime,
            origin: p.origin,
            tags: p.tags,
            brandId: brand.id,
          }
        });

        const variants = getVariants(p.basePrice, p.bulkPrice, product.id);
        await prisma.variant.createMany({
          data: variants
        });
      }
    }
  }

  console.log('Seed completed successfully.');
}

main()
  .catch(e => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
