import PublicListingDetailPage from "@/components/listings/PublicListingDetailPage";

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return <PublicListingDetailPage slug={slug} />;
}
