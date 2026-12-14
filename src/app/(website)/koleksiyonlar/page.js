import CollectionsDirectory from "@/components/sections/CollectionsDirectory";

export const metadata = {
  title: "Koleksiyonlar | QUILL HOME",

  description:
    "QUILL HOME Silva ve Venedik yatak odası koleksiyonlarını keşfedin.",
};

export default async function CollectionsPage({ searchParams }) {
  const params = await searchParams;

  const selectedSlug =
    typeof params?.koleksiyon === "string" ? params.koleksiyon : "";

  return <CollectionsDirectory selectedSlug={selectedSlug} />;
}
