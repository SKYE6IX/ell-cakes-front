import Collection from "@/components/collection/Collection";

async function page() {
  const CATEGORY_SLUG = "torty";
  return (
    <Collection
      categorySlug={CATEGORY_SLUG}
      where={{
        categories: { some: { parent: { slug: { equals: CATEGORY_SLUG } } } },
      }}
    />
  );
}

export default page;
