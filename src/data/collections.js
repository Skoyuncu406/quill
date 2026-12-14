export const collections = [
  {
    id: "silva",
    slug: "silva",
    name: "Silva",

    category: "Yatak Odası",

    image: "/images/collections/silva.jpg",

    imageAlt: "QUILL HOME Silva yatak odası koleksiyonu",

    featured: true,
    order: 1,

    gallery: [
      {
        id: "silva-1",
        image: "/images/collections/silva/silva-1.jpg",
        alt: "Silva koleksiyonu detay görünümü",
      },
      {
        id: "silva-2",
        image: "/images/collections/silva/silva-2.jpg",
        alt: "Silva koleksiyonu mobilya görünümü",
      },
      {
        id: "silva-3",
        image: "/images/collections/silva/silva-3.jpg",
        alt: "Silva koleksiyonu tasarım detayları",
      },
      {
        id: "silva-4",
        image: "/images/collections/silva/silva-4.jpg",
        alt: "Silva koleksiyonu alternatif görünümü",
      },
    ],
  },

  {
    id: "venedik",
    slug: "venedik",
    name: "Venedik",

    category: "Yatak Odası",

    image: "/images/collections/venedik.jpg",

    imageAlt: "QUILL HOME Venedik yatak odası koleksiyonu",

    featured: true,
    order: 2,

    gallery: [
      {
        id: "venedik-1",
        image: "/images/collections/venedik/venedik-1.jpg",
        alt: "Venedik koleksiyonu detay görünümü",
      },
      {
        id: "venedik-2",
        image: "/images/collections/venedik/venedik-2.jpg",
        alt: "Venedik koleksiyonu mobilya görünümü",
      },
      {
        id: "venedik-3",
        image: "/images/collections/venedik/venedik-3.jpg",
        alt: "Venedik koleksiyonu tasarım detayları",
      },
      {
        id: "venedik-4",
        image: "/images/collections/venedik/venedik-4.jpg",
        alt: "Venedik koleksiyonu alternatif görünümü",
      },
    ],
  },
];

/* =========================================
   ORDERED COLLECTIONS
========================================= */

export const orderedCollections = [...collections].sort(
  (a, b) => a.order - b.order,
);

/* =========================================
   FEATURED COLLECTIONS
========================================= */

export const featuredCollections = orderedCollections.filter(
  (collection) => collection.featured,
);

/* =========================================
   GET COLLECTION BY SLUG
========================================= */

export function getCollectionBySlug(slug) {
  return collections.find((collection) => collection.slug === slug);
}

/* =========================================
   COLLECTION URL
========================================= */

export function getCollectionUrl(slug) {
  if (!slug) {
    return "/koleksiyonlar";
  }

  return `/koleksiyonlar?koleksiyon=${encodeURIComponent(slug)}`;
}
