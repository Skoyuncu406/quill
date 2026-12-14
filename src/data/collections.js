export const collections = [
  {
    id: "silva",
    slug: "silva",
    name: "Silva",

    image: "/images/collections/silva.jpg",
    imageAlt: "QUILL HOME Silva yatak odası koleksiyonu",

    category: "Yatak Odası",
    featured: true,
    order: 1,
  },
  {
    id: "venedik",
    slug: "venedik",
    name: "Venedik",

    image: "/images/collections/venedik.jpg",
    imageAlt: "QUILL HOME Venedik yatak odası koleksiyonu",

    category: "Yatak Odası",
    featured: true,
    order: 2,
  },
];

export const orderedCollections = [...collections].sort(
  (a, b) => a.order - b.order,
);

export const featuredCollections = orderedCollections.filter(
  (collection) => collection.featured,
);

export function getCollectionBySlug(slug) {
  return collections.find((collection) => collection.slug === slug);
}

export function getCollectionUrl(slug) {
  if (!slug) {
    return "/koleksiyonlar";
  }

  return `/koleksiyonlar?koleksiyon=${encodeURIComponent(slug)}`;
}
