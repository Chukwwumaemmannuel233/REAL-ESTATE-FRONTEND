import PrivateListingDetailPage from "@/components/listings/PrivateListingDetailPage";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function Page({ params }: PageProps) {
  const { slug } = await params;

  return <PrivateListingDetailPage slug={slug} />;
}
